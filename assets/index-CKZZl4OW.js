(function(){const _=document.createElement("link").relList;if(_&&_.supports&&_.supports("modulepreload"))return;for(const D of document.querySelectorAll('link[rel="modulepreload"]'))f(D);new MutationObserver(D=>{for(const j of D)if(j.type==="childList")for(const k of j.addedNodes)k.tagName==="LINK"&&k.rel==="modulepreload"&&f(k)}).observe(document,{childList:!0,subtree:!0});function T(D){const j={};return D.integrity&&(j.integrity=D.integrity),D.referrerPolicy&&(j.referrerPolicy=D.referrerPolicy),D.crossOrigin==="use-credentials"?j.credentials="include":D.crossOrigin==="anonymous"?j.credentials="omit":j.credentials="same-origin",j}function f(D){if(D.ep)return;D.ep=!0;const j=T(D);fetch(D.href,j)}})();function rv(v){return v&&v.__esModule&&Object.prototype.hasOwnProperty.call(v,"default")?v.default:v}var Es={exports:{}},sn={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var r0;function fv(){if(r0)return sn;r0=1;var v=Symbol.for("react.transitional.element"),_=Symbol.for("react.fragment");function T(f,D,j){var k=null;if(j!==void 0&&(k=""+j),D.key!==void 0&&(k=""+D.key),"key"in D){j={};for(var Y in D)Y!=="key"&&(j[Y]=D[Y])}else j=D;return D=j.ref,{$$typeof:v,type:f,key:k,ref:D!==void 0?D:null,props:j}}return sn.Fragment=_,sn.jsx=T,sn.jsxs=T,sn}var f0;function dv(){return f0||(f0=1,Es.exports=fv()),Es.exports}var u=dv(),Ts={exports:{}},J={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var d0;function mv(){if(d0)return J;d0=1;var v=Symbol.for("react.transitional.element"),_=Symbol.for("react.portal"),T=Symbol.for("react.fragment"),f=Symbol.for("react.strict_mode"),D=Symbol.for("react.profiler"),j=Symbol.for("react.consumer"),k=Symbol.for("react.context"),Y=Symbol.for("react.forward_ref"),V=Symbol.for("react.suspense"),ze=Symbol.for("react.memo"),U=Symbol.for("react.lazy"),x=Symbol.for("react.activity"),H=Symbol.for("react.view_transition"),be=Symbol.iterator;function ce(d){return d===null||typeof d!="object"?null:(d=be&&d[be]||d["@@iterator"],typeof d=="function"?d:null)}var fe={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},K=Object.assign,Me={};function Ce(d,N,B){this.props=d,this.context=N,this.refs=Me,this.updater=B||fe}Ce.prototype.isReactComponent={},Ce.prototype.setState=function(d,N){if(typeof d!="object"&&typeof d!="function"&&d!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,d,N,"setState")},Ce.prototype.forceUpdate=function(d){this.updater.enqueueForceUpdate(this,d,"forceUpdate")};function ia(){}ia.prototype=Ce.prototype;function ta(d,N,B){this.props=d,this.context=N,this.refs=Me,this.updater=B||fe}var ra=ta.prototype=new ia;ra.constructor=ta,K(ra,Ce.prototype),ra.isPureReactComponent=!0;var Xe=Array.isArray;function C(){}var w={H:null,A:null,T:null,S:null},Ye=Object.prototype.hasOwnProperty;function pe(d,N,B){var q=B.ref;return{$$typeof:v,type:d,key:N,ref:q!==void 0?q:null,props:B}}function Re(d,N){return pe(d.type,N,d.props)}function Ue(d){return typeof d=="object"&&d!==null&&d.$$typeof===v}function fa(d){var N={"=":"=0",":":"=2"};return"$"+d.replace(/[=:]/g,function(B){return N[B]})}var Qe=/\/+/g;function xe(d,N){return typeof d=="object"&&d!==null&&d.key!=null?fa(""+d.key):N.toString(36)}function A(d){switch(d.status){case"fulfilled":return d.value;case"rejected":throw d.reason;default:switch(typeof d.status=="string"?d.then(C,C):(d.status="pending",d.then(function(N){d.status==="pending"&&(d.status="fulfilled",d.value=N)},function(N){d.status==="pending"&&(d.status="rejected",d.reason=N)})),d.status){case"fulfilled":return d.value;case"rejected":throw d.reason}}throw d}function X(d,N,B,q,ne){var ue=typeof d;(ue==="undefined"||ue==="boolean")&&(d=null);var se=!1;if(d===null)se=!0;else switch(ue){case"bigint":case"string":case"number":se=!0;break;case"object":switch(d.$$typeof){case v:case _:se=!0;break;case U:return se=d._init,X(se(d._payload),N,B,q,ne)}}if(se)return ne=ne(d),se=q===""?"."+xe(d,0):q,Xe(ne)?(B="",se!=null&&(B=se.replace(Qe,"$&/")+"/"),X(ne,N,B,"",function(ct){return ct})):ne!=null&&(Ue(ne)&&(ne=Re(ne,B+(ne.key==null||d&&d.key===ne.key?"":(""+ne.key).replace(Qe,"$&/")+"/")+se)),N.push(ne)),1;se=0;var R=q===""?".":q+":";if(Xe(d))for(var Z=0;Z<d.length;Z++)q=d[Z],ue=R+xe(q,Z),se+=X(q,N,B,ue,ne);else if(Z=ce(d),typeof Z=="function")for(d=Z.call(d),Z=0;!(q=d.next()).done;)q=q.value,ue=R+xe(q,Z++),se+=X(q,N,B,ue,ne);else if(ue==="object"){if(typeof d.then=="function")return X(A(d),N,B,q,ne);throw N=String(d),Error("Objects are not valid as a React child (found: "+(N==="[object Object]"?"object with keys {"+Object.keys(d).join(", ")+"}":N)+"). If you meant to render a collection of children, use an array instead.")}return se}function Q(d,N,B){if(d==null)return d;var q=[],ne=0;return X(d,q,"","",function(ue){return N.call(B,ue,ne++)}),q}function _e(d){if(d._status===-1){var N=d._result,B=N();B.then(function(q){(d._status===0||d._status===-1)&&(d._status=1,d._result=q,B.status===void 0&&(B.status="fulfilled",B.value=q))},function(q){(d._status===0||d._status===-1)&&(d._status=2,d._result=q,B.status===void 0&&(B.status="rejected",B.reason=q))}),d._status===-1&&(d._status=0,d._result=B)}if(d._status===1)return d._result.default;throw d._result}var de=typeof reportError=="function"?reportError:function(d){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var N=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof d=="object"&&d!==null&&typeof d.message=="string"?String(d.message):String(d),error:d});if(!window.dispatchEvent(N))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",d);return}console.error(d)};function qa(d){var N=w.T,B={};B.types=N!==null?N.types:null,w.T=B;try{var q=d(),ne=w.S;ne!==null&&ne(B,q),typeof q=="object"&&q!==null&&typeof q.then=="function"&&q.then(C,de)}catch(ue){de(ue)}finally{N!==null&&B.types!==null&&(N.types=B.types),w.T=N}}function nt(d){var N=w.T;if(N!==null){var B=N.types;B===null?N.types=[d]:B.indexOf(d)===-1&&B.push(d)}else qa(nt.bind(null,d))}var Wt={map:Q,forEach:function(d,N,B){Q(d,function(){N.apply(this,arguments)},B)},count:function(d){var N=0;return Q(d,function(){N++}),N},toArray:function(d){return Q(d,function(N){return N})||[]},only:function(d){if(!Ue(d))throw Error("React.Children.only expected to receive a single React element child.");return d}};return J.Activity=x,J.Children=Wt,J.Component=Ce,J.Fragment=T,J.Profiler=D,J.PureComponent=ta,J.StrictMode=f,J.Suspense=V,J.ViewTransition=H,J.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=w,J.__COMPILER_RUNTIME={__proto__:null,c:function(d){return w.H.useMemoCache(d)}},J.addTransitionType=nt,J.cache=function(d){return function(){return d.apply(null,arguments)}},J.cacheSignal=function(){return null},J.cloneElement=function(d,N,B){if(d==null)throw Error("The argument must be a React element, but you passed "+d+".");var q=K({},d.props),ne=d.key;if(N!=null)for(ue in N.key!==void 0&&(ne=""+N.key),N)!Ye.call(N,ue)||ue==="key"||ue==="__self"||ue==="__source"||ue==="ref"&&N.ref===void 0||(q[ue]=N[ue]);var ue=arguments.length-2;if(ue===1)q.children=B;else if(1<ue){for(var se=Array(ue),R=0;R<ue;R++)se[R]=arguments[R+2];q.children=se}return pe(d.type,ne,q)},J.createContext=function(d){return d={$$typeof:k,_currentValue:d,_currentValue2:d,_threadCount:0,Provider:null,Consumer:null},d.Provider=d,d.Consumer={$$typeof:j,_context:d},d},J.createElement=function(d,N,B){var q,ne={},ue=null;if(N!=null)for(q in N.key!==void 0&&(ue=""+N.key),N)Ye.call(N,q)&&q!=="key"&&q!=="__self"&&q!=="__source"&&(ne[q]=N[q]);var se=arguments.length-2;if(se===1)ne.children=B;else if(1<se){for(var R=Array(se),Z=0;Z<se;Z++)R[Z]=arguments[Z+2];ne.children=R}if(d&&d.defaultProps)for(q in se=d.defaultProps,se)ne[q]===void 0&&(ne[q]=se[q]);return pe(d,ue,ne)},J.createRef=function(){return{current:null}},J.forwardRef=function(d){return{$$typeof:Y,render:d}},J.isValidElement=Ue,J.lazy=function(d){return{$$typeof:U,_payload:{_status:-1,_result:d},_init:_e}},J.memo=function(d,N){return{$$typeof:ze,type:d,compare:N===void 0?null:N}},J.startTransition=qa,J.unstable_useCacheRefresh=function(){return w.H.useCacheRefresh()},J.use=function(d){return w.H.use(d)},J.useActionState=function(d,N,B){return w.H.useActionState(d,N,B)},J.useCallback=function(d,N){return w.H.useCallback(d,N)},J.useContext=function(d){return w.H.useContext(d)},J.useDebugValue=function(){},J.useDeferredValue=function(d,N){return w.H.useDeferredValue(d,N)},J.useEffect=function(d,N){return w.H.useEffect(d,N)},J.useEffectEvent=function(d){return w.H.useEffectEvent(d)},J.useId=function(){return w.H.useId()},J.useImperativeHandle=function(d,N,B){return w.H.useImperativeHandle(d,N,B)},J.useInsertionEffect=function(d,N){return w.H.useInsertionEffect(d,N)},J.useLayoutEffect=function(d,N){return w.H.useLayoutEffect(d,N)},J.useMemo=function(d,N){return w.H.useMemo(d,N)},J.useOptimistic=function(d,N){return w.H.useOptimistic(d,N)},J.useReducer=function(d,N,B){return w.H.useReducer(d,N,B)},J.useRef=function(d){return w.H.useRef(d)},J.useState=function(d){return w.H.useState(d)},J.useSyncExternalStore=function(d,N,B){return w.H.useSyncExternalStore(d,N,B)},J.useTransition=function(){return w.H.useTransition()},J.version="19.3.1",J}var m0;function Gs(){return m0||(m0=1,Ts.exports=mv()),Ts.exports}var I=Gs();const hv=rv(I);var As={exports:{}},rn={},Cs={exports:{}},Os={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var h0;function gv(){return h0||(h0=1,(function(v){function _(A,X){var Q=A.length;A.push(X);e:for(;0<Q;){var _e=Q-1>>>1,de=A[_e];if(0<D(de,X))A[_e]=X,A[Q]=de,Q=_e;else break e}}function T(A){return A.length===0?null:A[0]}function f(A){if(A.length===0)return null;var X=A[0],Q=A.pop();if(Q!==X){A[0]=Q;e:for(var _e=0,de=A.length,qa=de>>>1;_e<qa;){var nt=2*(_e+1)-1,Wt=A[nt],d=nt+1,N=A[d];if(0>D(Wt,Q))d<de&&0>D(N,Wt)?(A[_e]=N,A[d]=Q,_e=d):(A[_e]=Wt,A[nt]=Q,_e=nt);else if(d<de&&0>D(N,Q))A[_e]=N,A[d]=Q,_e=d;else break e}}return X}function D(A,X){var Q=A.sortIndex-X.sortIndex;return Q!==0?Q:A.id-X.id}if(v.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var j=performance;v.unstable_now=function(){return j.now()}}else{var k=Date,Y=k.now();v.unstable_now=function(){return k.now()-Y}}var V=[],ze=[],U=1,x=null,H=3,be=!1,ce=!1,fe=!1,K=!1,Me=typeof setTimeout=="function"?setTimeout:null,Ce=typeof clearTimeout=="function"?clearTimeout:null,ia=typeof setImmediate<"u"?setImmediate:null;function ta(A){for(var X=T(ze);X!==null;){if(X.callback===null)f(ze);else if(X.startTime<=A)f(ze),X.sortIndex=X.expirationTime,_(V,X);else break;X=T(ze)}}function ra(A){if(fe=!1,ta(A),!ce)if(T(V)!==null)ce=!0,Xe||(Xe=!0,Ue());else{var X=T(ze);X!==null&&xe(ra,X.startTime-A)}}var Xe=!1,C=-1,w=5,Ye=-1;function pe(){return K?!0:!(v.unstable_now()-Ye<w)}function Re(){if(K=!1,Xe){var A=v.unstable_now();Ye=A;var X=!0;try{e:{ce=!1,fe&&(fe=!1,Ce(C),C=-1),be=!0;var Q=H;try{a:{for(ta(A),x=T(V);x!==null&&!(x.expirationTime>A&&pe());){var _e=x.callback;if(typeof _e=="function"){x.callback=null,H=x.priorityLevel;var de=_e(x.expirationTime<=A);if(A=v.unstable_now(),typeof de=="function"){x.callback=de,ta(A),X=!0;break a}x===T(V)&&f(V),ta(A)}else f(V);x=T(V)}if(x!==null)X=!0;else{var qa=T(ze);qa!==null&&xe(ra,qa.startTime-A),X=!1}}break e}finally{x=null,H=Q,be=!1}X=void 0}}finally{X?Ue():Xe=!1}}}var Ue;if(typeof ia=="function")Ue=function(){ia(Re)};else if(typeof MessageChannel<"u"){var fa=new MessageChannel,Qe=fa.port2;fa.port1.onmessage=Re,Ue=function(){Qe.postMessage(null)}}else Ue=function(){Me(Re,0)};function xe(A,X){C=Me(function(){A(v.unstable_now())},X)}v.unstable_IdlePriority=5,v.unstable_ImmediatePriority=1,v.unstable_LowPriority=4,v.unstable_NormalPriority=3,v.unstable_Profiling=null,v.unstable_UserBlockingPriority=2,v.unstable_cancelCallback=function(A){A.callback=null},v.unstable_forceFrameRate=function(A){0>A||125<A?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):w=0<A?Math.floor(1e3/A):5},v.unstable_getCurrentPriorityLevel=function(){return H},v.unstable_next=function(A){switch(H){case 1:case 2:case 3:var X=3;break;default:X=H}var Q=H;H=X;try{return A()}finally{H=Q}},v.unstable_requestPaint=function(){K=!0},v.unstable_runWithPriority=function(A,X){switch(A){case 1:case 2:case 3:case 4:case 5:break;default:A=3}var Q=H;H=A;try{return X()}finally{H=Q}},v.unstable_scheduleCallback=function(A,X,Q){var _e=v.unstable_now();switch(typeof Q=="object"&&Q!==null?(Q=Q.delay,Q=typeof Q=="number"&&0<Q?_e+Q:_e):Q=_e,A){case 1:var de=-1;break;case 2:de=250;break;case 5:de=1073741823;break;case 4:de=1e4;break;default:de=5e3}return de=Q+de,A={id:U++,callback:X,priorityLevel:A,startTime:Q,expirationTime:de,sortIndex:-1},Q>_e?(A.sortIndex=Q,_(ze,A),T(V)===null&&A===T(ze)&&(fe?(Ce(C),C=-1):fe=!0,xe(ra,Q-_e))):(A.sortIndex=de,_(V,A),ce||be||(ce=!0,Xe||(Xe=!0,Ue()))),A},v.unstable_shouldYield=pe,v.unstable_wrapCallback=function(A){var X=H;return function(){var Q=H;H=X;try{return A.apply(this,arguments)}finally{H=Q}}}})(Os)),Os}var g0;function vv(){return g0||(g0=1,Cs.exports=gv()),Cs.exports}var Ds={exports:{}},aa={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var v0;function bv(){if(v0)return aa;v0=1;var v=Gs();function _(U){var x="https://react.dev/errors/"+U;if(1<arguments.length){x+="?args[]="+encodeURIComponent(arguments[1]);for(var H=2;H<arguments.length;H++)x+="&args[]="+encodeURIComponent(arguments[H])}return"Minified React error #"+U+"; visit "+x+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function T(){}var f={d:{f:T,r:function(){throw Error(_(522))},D:T,C:T,L:T,m:T,X:T,S:T,M:T},p:0,findDOMNode:null},D=Symbol.for("react.portal"),j=Symbol.for("react.recoverable"),k=Symbol.for("react.optimistic_key");function Y(U,x,H){var be=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:D,key:be==null?null:be===k?k:""+be,children:U,containerInfo:x,implementation:H}}var V=v.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function ze(U,x){if(U==="font")return"";if(typeof x=="string")return x==="use-credentials"?x:""}return aa.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=f,aa.browser=function(U){return{$$typeof:j,_reason:U}},aa.createPortal=function(U,x){var H=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!x||x.nodeType!==1&&x.nodeType!==9&&x.nodeType!==11)throw Error(_(299));return Y(U,x,null,H)},aa.flushSync=function(U){var x=V.T,H=f.p;try{if(V.T=null,f.p=2,U)return U()}finally{V.T=x,f.p=H,f.d.f()}},aa.preconnect=function(U,x){typeof U=="string"&&(x?(x=x.crossOrigin,x=typeof x=="string"?x==="use-credentials"?x:"":void 0):x=null,f.d.C(U,x))},aa.prefetchDNS=function(U){typeof U=="string"&&f.d.D(U)},aa.preinit=function(U,x){if(typeof U=="string"&&x&&typeof x.as=="string"){var H=x.as,be=ze(H,x.crossOrigin),ce=typeof x.integrity=="string"?x.integrity:void 0,fe=typeof x.fetchPriority=="string"?x.fetchPriority:void 0;H==="style"?f.d.S(U,typeof x.precedence=="string"?x.precedence:void 0,{crossOrigin:be,integrity:ce,fetchPriority:fe}):H==="script"&&f.d.X(U,{crossOrigin:be,integrity:ce,fetchPriority:fe,nonce:typeof x.nonce=="string"?x.nonce:void 0})}},aa.preinitModule=function(U,x){if(typeof U=="string")if(typeof x=="object"&&x!==null){if(x.as==null||x.as==="script"){var H=ze(x.as,x.crossOrigin);f.d.M(U,{crossOrigin:H,integrity:typeof x.integrity=="string"?x.integrity:void 0,nonce:typeof x.nonce=="string"?x.nonce:void 0,fetchPriority:typeof x.fetchPriority=="string"?x.fetchPriority:void 0})}}else x==null&&f.d.M(U)},aa.preload=function(U,x){if(typeof U=="string"&&typeof x=="object"&&x!==null&&typeof x.as=="string"){var H=x.as,be=ze(H,x.crossOrigin);f.d.L(U,H,{crossOrigin:be,integrity:typeof x.integrity=="string"?x.integrity:void 0,nonce:typeof x.nonce=="string"?x.nonce:void 0,type:typeof x.type=="string"?x.type:void 0,fetchPriority:typeof x.fetchPriority=="string"?x.fetchPriority:void 0,referrerPolicy:typeof x.referrerPolicy=="string"?x.referrerPolicy:void 0,imageSrcSet:typeof x.imageSrcSet=="string"?x.imageSrcSet:void 0,imageSizes:typeof x.imageSizes=="string"?x.imageSizes:void 0,media:typeof x.media=="string"?x.media:void 0})}},aa.preloadModule=function(U,x){if(typeof U=="string")if(x){var H=ze(x.as,x.crossOrigin);f.d.m(U,{as:typeof x.as=="string"&&x.as!=="script"?x.as:void 0,crossOrigin:H,integrity:typeof x.integrity=="string"?x.integrity:void 0,nonce:typeof x.nonce=="string"?x.nonce:void 0,fetchPriority:typeof x.fetchPriority=="string"?x.fetchPriority:void 0})}else f.d.m(U)},aa.requestFormReset=function(U){f.d.r(U)},aa.unstable_batchedUpdates=function(U,x){return U(x)},aa.useFormState=function(U,x,H){return V.H.useFormState(U,x,H)},aa.useFormStatus=function(){return V.H.useHostTransitionStatus()},aa.version="19.3.1",aa}var b0;function pv(){if(b0)return Ds.exports;b0=1;function v(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(v)}catch(_){console.error(_)}}return v(),Ds.exports=bv(),Ds.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var p0;function yv(){if(p0)return rn;p0=1;var v=vv(),_=Gs(),T=pv();function f(e){var a="https://react.dev/errors/"+e;if(1<arguments.length){a+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)a+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+a+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function D(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function j(e){for(var a=e,t=a;t&&!t.alternate;)a=t,(a.flags&4098)!==0&&(e=a.return),t=a.return;for(;a.return;)a=a.return;return a.tag===3?e:null}function k(e){if(e.tag===13){var a=e.memoizedState;if(a===null&&(e=e.alternate,e!==null&&(a=e.memoizedState)),a!==null)return a.dehydrated}return null}function Y(e){if(e.tag===31){var a=e.memoizedState;if(a===null&&(e=e.alternate,e!==null&&(a=e.memoizedState)),a!==null)return a.dehydrated}return null}function V(e){if(j(e)!==e)throw Error(f(188))}function ze(e){var a=e.alternate;if(!a){if(a=j(e),a===null)throw Error(f(188));return a!==e?null:e}for(var t=e,l=a;;){var i=t.return;if(i===null)break;var n=i.alternate;if(n===null){if(l=i.return,l!==null){t=l;continue}break}if(i.child===n.child){for(n=i.child;n;){if(n===t)return V(i),e;if(n===l)return V(i),a;n=n.sibling}throw Error(f(188))}if(t.return!==l.return)t=i,l=n;else{for(var c=!1,o=i.child;o;){if(o===t){c=!0,t=i,l=n;break}if(o===l){c=!0,l=i,t=n;break}o=o.sibling}if(!c){for(o=n.child;o;){if(o===t){c=!0,t=n,l=i;break}if(o===l){c=!0,l=n,t=i;break}o=o.sibling}if(!c)throw Error(f(189))}}if(t.alternate!==l)throw Error(f(190))}if(t.tag!==3)throw Error(f(188));return t.stateNode.current===t?e:a}function U(e){var a=e.tag;if(a===5||a===26||a===27||a===6)return e;for(e=e.child;e!==null;){if(a=U(e),a!==null)return a;e=e.sibling}return null}function x(e,a,t,l,i,n){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&t(e,l,i,n)||(e.tag!==22||e.memoizedState===null)&&(a||e.tag!==5&&e.tag!==27)&&x(e.child,a,t,l,i,n))return!0;e=e.sibling}return!1}function H(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function be(e){var a=!1;for(e=e.return;e!==null&&(e.tag===4&&(a=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return a}function ce(e){var a=[null,null],t=H(e);return t===null||fe(a,e,t.child,{foundSelf:!1}),a}function fe(e,a,t,l){for(;t!==null;){if(t===a)l.foundSelf=!0;else if(t.tag===5||t.tag===27||t.tag===6){if(l.foundSelf)return e[1]=t,!0;e[0]=t}else if((t.tag!==22||t.memoizedState===null)&&fe(e,a,t.child,l))return!0;t=t.sibling}return!1}function K(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(f(559))}}var Me=null,Ce=null;function ia(e,a,t){return e===t?!0:e===a?(Me=e,!0):!1}function ta(e,a,t){return e===t?(Ce=e,!1):e===a?(Ce!==null&&(Me=e),!0):!1}function ra(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Xe(e,a,t){for(var l=0,i=e;i;i=t(i))l++;i=0;for(var n=a;n;n=t(n))i++;for(;0<l-i;)e=t(e),l--;for(;0<i-l;)a=t(a),i--;for(;l--;){if(e===a||a!==null&&e===a.alternate)return e;e=t(e),a=t(a)}return null}var C=Object.assign,w=Symbol.for("react.element"),Ye=Symbol.for("react.transitional.element"),pe=Symbol.for("react.portal"),Re=Symbol.for("react.fragment"),Ue=Symbol.for("react.strict_mode"),fa=Symbol.for("react.profiler"),Qe=Symbol.for("react.consumer"),xe=Symbol.for("react.context"),A=Symbol.for("react.forward_ref"),X=Symbol.for("react.suspense"),Q=Symbol.for("react.suspense_list"),_e=Symbol.for("react.memo"),de=Symbol.for("react.lazy"),qa=Symbol.for("react.activity"),nt=Symbol.for("react.legacy_hidden"),Wt=Symbol.for("react.memo_cache_sentinel"),d=Symbol.for("react.view_transition"),N=Symbol.for("react.recoverable"),B=Symbol.iterator;function q(e){return e===null||typeof e!="object"?null:(e=B&&e[B]||e["@@iterator"],typeof e=="function"?e:null)}var ne=Symbol.for("react.client.reference");function ue(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===ne?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Re:return"Fragment";case fa:return"Profiler";case Ue:return"StrictMode";case X:return"Suspense";case Q:return"SuspenseList";case qa:return"Activity";case d:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case pe:return"Portal";case xe:return e.displayName||"Context";case Qe:return(e._context.displayName||"Context")+".Consumer";case A:var a=e.render;return e=e.displayName,e||(e=a.displayName||a.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case _e:return a=e.displayName||null,a!==null?a:ue(e.type)||"Memo";case de:a=e._payload,e=e._init;try{return ue(e(a))}catch{}}return null}var se=Array.isArray,R=_.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Z=T.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ct={pending:!1,data:null,method:null,action:null},Vc=[],Sl=-1;function Ja(e){return{current:e}}function ke(e){0>Sl||(e.current=Vc[Sl],Vc[Sl]=null,Sl--)}function Ne(e,a){Sl++,Vc[Sl]=e.current,e.current=a}var Ka=Ja(null),hi=Ja(null),St=Ja(null),mn=Ja(null);function hn(e,a){switch(Ne(St,a),Ne(hi,e),Ne(Ka,null),a.nodeType){case 9:case 11:e=(e=a.documentElement)&&(e=e.namespaceURI)?ym(e):0;break;default:if(e=a.tagName,a=a.namespaceURI)a=ym(a),e=xm(a,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}ke(Ka),Ne(Ka,e)}function zl(){ke(Ka),ke(hi),ke(St)}function Zc(e){var a=e.memoizedState;a!==null&&(ri._currentValue=a.memoizedState,Ne(mn,e)),a=Ka.current;var t=xm(a,e.type);a!==t&&(Ne(hi,e),Ne(Ka,t))}function gn(e){hi.current===e&&(ke(Ka),ke(hi)),mn.current===e&&(ke(mn),ri._currentValue=ct)}var Jc,qs;function zt(e){if(Jc===void 0)try{throw Error()}catch(t){var a=t.stack.trim().match(/\n( *(at )?)/);Jc=a&&a[1]||"",qs=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Jc+e+qs}var Kc=!1;function kc(e,a){if(!e||Kc)return"";Kc=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(a){var z=function(){throw Error()};if(Object.defineProperty(z.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(z,[])}catch(E){var m=E}Reflect.construct(e,[],z)}else{try{z.call()}catch(E){m=E}z=!1;try{var p=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),z=!0,new e}finally{z&&(p!==void 0?Object.defineProperty(e.prototype,"props",p):delete e.prototype.props)}}}else{try{throw Error()}catch(E){m=E}(z=e())&&typeof z.catch=="function"&&z.catch(function(){})}}catch(E){if(E&&m&&typeof E.stack=="string")return[E.stack,m.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var n=l.DetermineComponentFrameRoot(),c=n[0],o=n[1];if(c&&o){var s=c.split(`
`),g=o.split(`
`);for(i=l=0;l<s.length&&!s[l].includes("DetermineComponentFrameRoot");)l++;for(;i<g.length&&!g[i].includes("DetermineComponentFrameRoot");)i++;if(l===s.length||i===g.length)for(l=s.length-1,i=g.length-1;1<=l&&0<=i&&s[l]!==g[i];)i--;for(;1<=l&&0<=i;l--,i--)if(s[l]!==g[i]){if(l!==1||i!==1)do if(l--,i--,0>i||s[l]!==g[i]){var y=`
`+s[l].replace(" at new "," at ");return e.displayName&&y.includes("<anonymous>")&&(y=y.replace("<anonymous>",e.displayName)),y}while(1<=l&&0<=i);break}}}finally{Kc=!1,Error.prepareStackTrace=t}return(t=e?e.displayName||e.name:"")?zt(t):""}function hh(e,a){switch(e.tag){case 26:case 27:case 5:return zt(e.type);case 16:return zt("Lazy");case 13:return e.child!==a&&a!==null?zt("Suspense Fallback"):zt("Suspense");case 19:return zt("SuspenseList");case 0:case 15:return kc(e.type,!1);case 11:return kc(e.type.render,!1);case 1:return kc(e.type,!0);case 31:return zt("Activity");case 30:return zt("ViewTransition");default:return""}}function Ys(e){try{var a="",t=null;do a+=hh(e,t),t=e,e=e.return;while(e);return a}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var $c=Object.prototype.hasOwnProperty,Fc=v.unstable_scheduleCallback,Wc=v.unstable_cancelCallback,gh=v.unstable_shouldYield,vh=v.unstable_requestPaint,ya=v.unstable_now,bh=v.unstable_getCurrentPriorityLevel,Ls=v.unstable_ImmediatePriority,Xs=v.unstable_UserBlockingPriority,vn=v.unstable_NormalPriority,ph=v.unstable_LowPriority,Qs=v.unstable_IdlePriority,yh=v.log,xh=v.unstable_setDisableYieldValue,gi=null,xa=null;function Nt(e){if(typeof yh=="function"&&xh(e),xa&&typeof xa.setStrictMode=="function")try{xa.setStrictMode(gi,e)}catch{}}var _a=Math.clz32?Math.clz32:zh,_h=Math.log,Sh=Math.LN2;function zh(e){return e>>>=0,e===0?32:31-(_h(e)/Sh|0)|0}var bn=256,pn=262144,yn=4194304;function It(e){var a=e&42;if(a!==0)return a;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function xn(e,a,t){var l=e.pendingLanes;if(l===0)return 0;var i=0,n=e.suspendedLanes,c=e.pingedLanes;e=e.warmLanes;var o=l&134217727;return o!==0?(l=o&~n,l!==0?i=It(l):(c&=o,c!==0?i=It(c):t||(t=o&~e,t!==0&&(i=It(t))))):(o=l&~n,o!==0?i=It(o):c!==0?i=It(c):t||(t=l&~e,t!==0&&(i=It(t)))),i===0?0:a!==0&&a!==i&&(a&n)===0&&(n=i&-i,t=a&-a,n>=t||n===32&&(t&4194048)!==0)?a:i}function vi(e,a){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&a)===0}function Vs(e,a){(a&8)!==0&&(a|=a&32);var t=e.entangledLanes;if(t!==0)for(e=e.entanglements,t&=a;0<t;){var l=31-_a(t),i=1<<l;a|=e[l],t&=~i}return a}function Nh(e,a){switch(e){case 1:case 2:case 4:case 8:case 64:return a+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return a+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Zs(){var e=yn;return yn<<=1,(yn&62914560)===0&&(yn=4194304),e}function Ic(e){for(var a=[],t=0;31>t;t++)a.push(e);return a}function bi(e,a){e.pendingLanes|=a,a!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function jh(e,a,t,l,i,n){var c=e.pendingLanes;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=t,e.entangledLanes&=t,e.errorRecoveryDisabledLanes&=t,e.shellSuspendCounter=0;var o=e.entanglements,s=e.expirationTimes,g=e.hiddenUpdates;for(t=c&~t;0<t;){var y=31-_a(t),z=1<<y;o[y]=0,s[y]=-1;var m=g[y];if(m!==null)for(g[y]=null,y=0;y<m.length;y++){var p=m[y];p!==null&&(p.lane&=-536870913)}t&=~z}l!==0&&Js(e,l,0),n!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=n&~(c&~a))}function Js(e,a,t){e.pendingLanes|=a,e.suspendedLanes&=~a;var l=31-_a(a);e.entangledLanes|=a,e.entanglements[l]=e.entanglements[l]|1073741824|t&261930}function Ks(e,a){var t=e.entangledLanes|=a;for(e=e.entanglements;t;){var l=31-_a(t),i=1<<l;i&a|e[l]&a&&(e[l]|=a),t&=~i}}function ks(e,a){var t=a&-a;return t=(t&42)!==0?1:Pc(t),(t&(e.suspendedLanes|a))!==0?0:t}function Pc(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function eu(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function $s(){var e=Z.p;return e!==0?e:(e=window.event,e===void 0?32:l0(e.type))}function Fs(e,a){var t=Z.p;try{return Z.p=e,a()}finally{Z.p=t}}var ut=Math.random().toString(36).slice(2),$e="__reactFiber$"+ut,da="__reactProps$"+ut,Nl="__reactContainer$"+ut,Ws="__reactEvents$"+ut,Eh="__reactListeners$"+ut,Th="__reactHandles$"+ut,Is="__reactResources$"+ut,pi="__reactMarker$"+ut,_n="__reactLoad$"+ut;function Sn(e){delete e[$e],delete e[da],delete e[Eh],delete e[Th]}function Pt(e){var a;if(a=e[$e])return a;for(var t=e.parentNode;t;){if(a=t[Nl]||t[$e]){if(t=a.alternate,a.child!==null||t!==null&&t.child!==null)for(e=Gm(e);e!==null;){if(t=e[$e])return t;e=Gm(e)}return a}e=t,t=e.parentNode}return null}function jl(e){if(e=e[$e]||e[Nl]){var a=e.tag;if(a===5||a===6||a===13||a===31||a===26||a===27||a===3)return e}return null}function yi(e){var a=e.tag;if(a===5||a===26||a===27||a===6)return e.stateNode;throw Error(f(33))}function El(e){var a=e[Is];return a||(a=e[Is]={hoistableStyles:new Map,hoistableScripts:new Map}),a}function Ve(e){e[pi]=!0}function Ps(e){e[_n]=void 0}var er=new Set,ar={};function el(e,a){Tl(e,a),Tl(e+"Capture",a)}function Tl(e,a){for(ar[e]=a,e=0;e<a.length;e++)er.add(a[e])}var Ah=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),tr={},lr={};function Ch(e){return $c.call(lr,e)?!0:$c.call(tr,e)?!1:Ah.test(e)?lr[e]=!0:(tr[e]=!0,!1)}var oe=!1;function ir(){var e=oe;return oe=!1,e}function zn(e,a,t){if(Ch(a))if(t===null)e.removeAttribute(a);else{switch(typeof t){case"undefined":case"function":case"symbol":e.removeAttribute(a);return;case"boolean":var l=a.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){e.removeAttribute(a);return}}e.setAttribute(a,t)}}function Nn(e,a,t){if(t===null)e.removeAttribute(a);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttribute(a,t)}}function ot(e,a,t,l){if(l===null)e.removeAttribute(t);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttributeNS(a,t,l)}}function Sa(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function nr(e){var a=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(a==="checkbox"||a==="radio")}function Oh(e,a,t){var l=Object.getOwnPropertyDescriptor(e.constructor.prototype,a);if(!e.hasOwnProperty(a)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var i=l.get,n=l.set;return Object.defineProperty(e,a,{configurable:!0,get:function(){return i.call(this)},set:function(c){t=""+c,n.call(this,c)}}),Object.defineProperty(e,a,{enumerable:l.enumerable}),{getValue:function(){return t},setValue:function(c){t=""+c},stopTracking:function(){e._valueTracker=null,delete e[a]}}}}function au(e){if(!e._valueTracker){var a=nr(e)?"checked":"value";e._valueTracker=Oh(e,a,""+e[a])}}function cr(e){if(!e)return!1;var a=e._valueTracker;if(!a)return!0;var t=a.getValue(),l="";return e&&(l=nr(e)?e.checked?"true":"false":e.value),e=l,e!==t?(a.setValue(e),!0):!1}var Dh=/[\n"\\]/g;function Oa(e){return e.replace(Dh,function(a){return"\\"+a.charCodeAt(0).toString(16)+" "})}function tu(e,a,t,l,i,n,c,o){e.name="",c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?e.type=c:e.removeAttribute("type"),a!=null?c==="number"?(a===0&&e.value===""||e.value!=a)&&(e.value=""+Sa(a)):e.value!==""+Sa(a)&&(e.value=""+Sa(a)):c!=="submit"&&c!=="reset"||e.removeAttribute("value"),a!=null?c==="number"&&e.value==a?lu(e,Sa(e.value)):lu(e,Sa(a)):t!=null?lu(e,Sa(t)):l!=null&&e.removeAttribute("value"),i==null&&n!=null&&(e.defaultChecked=!!n),i!=null&&(e.checked=i&&typeof i!="function"&&typeof i!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+Sa(o):e.removeAttribute("name")}function ur(e,a,t,l,i,n,c,o){if(n!=null&&typeof n!="function"&&typeof n!="symbol"&&typeof n!="boolean"&&(e.type=n),a!=null||t!=null){if(!(n!=="submit"&&n!=="reset"||a!=null)){au(e);return}t=t!=null?""+Sa(t):"",a=a!=null?""+Sa(a):t,o||a===e.value||(e.value=a),e.defaultValue=a}l=l??i,l=typeof l!="function"&&typeof l!="symbol"&&!!l,e.checked=o?e.checked:!!l,e.defaultChecked=!!l,c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(e.name=c),au(e)}function lu(e,a){e.defaultValue!==""+a&&(e.defaultValue=""+a)}function Al(e,a,t,l){if(e=e.options,a){a={};for(var i=0;i<t.length;i++)a["$"+t[i]]=!0;for(t=0;t<e.length;t++)i=a.hasOwnProperty("$"+e[t].value),e[t].selected!==i&&(e[t].selected=i),i&&l&&(e[t].defaultSelected=!0)}else{for(t=""+Sa(t),a=null,i=0;i<e.length;i++){if(e[i].value===t){e[i].selected=!0,l&&(e[i].defaultSelected=!0);return}a!==null||e[i].disabled||(a=e[i])}a!==null&&(a.selected=!0)}}function or(e,a,t){if(a!=null&&(a=""+Sa(a),a!==e.value&&(e.value=a),t==null)){e.defaultValue!==a&&(e.defaultValue=a);return}e.defaultValue=t!=null?""+Sa(t):""}function sr(e,a,t,l){if(a==null){if(l!=null){if(t!=null)throw Error(f(92));if(se(l)){if(1<l.length)throw Error(f(93));l=l[0]}t=l}t==null&&(t=""),a=t}t=Sa(a),e.defaultValue=t,l=e.textContent,l===t&&l!==""&&l!==null&&(e.value=l),au(e)}function Cl(e,a){if(a){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=a;return}}e.textContent=a}var Mh=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function rr(e,a,t){var l=a.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?l?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="":l?e.setProperty(a,t):typeof t!="number"||t===0||Mh.has(a)?a==="float"?e.cssFloat=t:e[a]=(""+t).trim():e[a]=t+"px"}function fr(e,a,t){if(a!=null&&typeof a!="object")throw Error(f(62));if(e=e.style,t!=null){for(var l in t)!t.hasOwnProperty(l)||a!=null&&a.hasOwnProperty(l)||(l.indexOf("--")===0?e.setProperty(l,""):l==="float"?e.cssFloat="":e[l]="",oe=!0);for(var i in a)l=a[i],a.hasOwnProperty(i)&&t[i]!==l&&(rr(e,i,l),oe=!0)}else for(var n in a)a.hasOwnProperty(n)&&rr(e,n,a[n])}function iu(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Rh=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Uh=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function jn(e){return Uh.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function ka(){}var nu=null;function cu(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ol=null,Dl=null;function dr(e){var a=jl(e);if(a&&(e=a.stateNode)){var t=e[da]||null;e:switch(e=a.stateNode,a.type){case"input":if(tu(e,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),a=t.name,t.type==="radio"&&a!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+Oa(""+a)+'"][type="radio"]'),a=0;a<t.length;a++){var l=t[a];if(l!==e&&l.form===e.form){var i=l[da]||null;if(!i)throw Error(f(90));tu(l,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(a=0;a<t.length;a++)l=t[a],l.form===e.form&&cr(l)}break e;case"textarea":or(e,t.value,t.defaultValue);break e;case"select":a=t.value,a!=null&&Al(e,!!t.multiple,a,!1)}}}var uu=!1;function mr(e,a,t){if(uu)return e(a,t);uu=!0;try{var l=e(a);return l}finally{if(uu=!1,(Ol!==null||Dl!==null)&&(jc(),Ol&&(a=Ol,e=Dl,Dl=Ol=null,dr(a),e)))for(a=0;a<e.length;a++)dr(e[a])}}function xi(e,a){var t=e.stateNode;if(t===null)return null;var l=t[da]||null;if(l===null)return null;t=l[a];e:switch(a){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(e=e.type,l=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!l;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(f(231,a,typeof t));return t}var st=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ou=!1;if(st)try{var _i={};Object.defineProperty(_i,"passive",{get:function(){ou=!0}}),window.addEventListener("test",_i,_i),window.removeEventListener("test",_i,_i)}catch{ou=!1}var jt=null,su=null,En=null;function hr(){if(En)return En;var e,a=su,t=a.length,l,i="value"in jt?jt.value:jt.textContent,n=i.length;for(e=0;e<t&&a[e]===i[e];e++);var c=t-e;for(l=1;l<=c&&a[t-l]===i[n-l];l++);return En=i.slice(e,1<l?1-l:void 0)}function Tn(e){var a=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&a===13&&(e=13)):e=a,e===10&&(e=13),32<=e||e===13?e:0}function An(){return!0}function gr(){return!1}function na(e){function a(t,l,i,n,c){this._reactName=t,this._targetInst=i,this.type=l,this.nativeEvent=n,this.target=c,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(n):n[o]);return this.isDefaultPrevented=(n.defaultPrevented!=null?n.defaultPrevented:n.returnValue===!1)?An:gr,this.isPropagationStopped=gr,this}return C(a.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=An)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=An)},persist:function(){},isPersistent:An}),a}var Et={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Cn=na(Et),Si=C({},Et,{view:0,detail:0}),Hh=na(Si),ru,fu,zi,On=C({},Si,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:mu,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==zi&&(zi&&e.type==="mousemove"?(ru=e.screenX-zi.screenX,fu=e.screenY-zi.screenY):fu=ru=0,zi=e),ru)},movementY:function(e){return"movementY"in e?e.movementY:fu}}),vr=na(On),wh=C({},On,{dataTransfer:0}),Gh=na(wh),Bh=C({},Si,{relatedTarget:0}),du=na(Bh),qh=C({},Et,{animationName:0,elapsedTime:0,pseudoElement:0}),Yh=na(qh),Lh=C({},Et,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Xh=na(Lh),Qh=C({},Et,{data:0}),br=na(Qh),Vh={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Zh={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Jh={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Kh(e){var a=this.nativeEvent;return a.getModifierState?a.getModifierState(e):(e=Jh[e])?!!a[e]:!1}function mu(){return Kh}var kh=C({},Si,{key:function(e){if(e.key){var a=Vh[e.key]||e.key;if(a!=="Unidentified")return a}return e.type==="keypress"?(e=Tn(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Zh[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:mu,charCode:function(e){return e.type==="keypress"?Tn(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Tn(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),$h=na(kh),Fh=C({},On,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),pr=na(Fh),Wh=C({},Et,{submitter:0}),Ih=na(Wh),Ph=C({},Si,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:mu}),e1=na(Ph),a1=C({},Et,{propertyName:0,elapsedTime:0,pseudoElement:0}),t1=na(a1),l1=C({},On,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),i1=na(l1),n1=C({},Et,{newState:0,oldState:0,source:0}),c1=na(n1),u1=[9,13,27,32],hu=st&&"CompositionEvent"in window,Ni=null;st&&"documentMode"in document&&(Ni=document.documentMode);var o1=st&&"TextEvent"in window&&!Ni,yr=st&&(!hu||Ni&&8<Ni&&11>=Ni),xr=" ",_r=!1;function Sr(e,a){switch(e){case"keyup":return u1.indexOf(a.keyCode)!==-1;case"keydown":return a.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function zr(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Ml=!1;function s1(e,a){switch(e){case"compositionend":return zr(a);case"keypress":return a.which!==32?null:(_r=!0,xr);case"textInput":return e=a.data,e===xr&&_r?null:e;default:return null}}function r1(e,a){if(Ml)return e==="compositionend"||!hu&&Sr(e,a)?(e=hr(),En=su=jt=null,Ml=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(a.ctrlKey||a.altKey||a.metaKey)||a.ctrlKey&&a.altKey){if(a.char&&1<a.char.length)return a.char;if(a.which)return String.fromCharCode(a.which)}return null;case"compositionend":return yr&&a.locale!=="ko"?null:a.data;default:return null}}var f1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Nr(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a==="input"?!!f1[e.type]:a==="textarea"}function jr(e,a,t,l){Ol?Dl?Dl.push(l):Dl=[l]:Ol=l,a=Dc(a,"onChange"),0<a.length&&(t=new Cn("onChange","change",null,t,l),e.push({event:t,listeners:a}))}var ji=null,Ei=null;function d1(e){mm(e,0)}function Dn(e){var a=yi(e);if(cr(a))return e}function Er(e,a){if(e==="change")return a}var Tr=!1;if(st){var gu;if(st){var vu="oninput"in document;if(!vu){var Ar=document.createElement("div");Ar.setAttribute("oninput","return;"),vu=typeof Ar.oninput=="function"}gu=vu}else gu=!1;Tr=gu&&(!document.documentMode||9<document.documentMode)}function Cr(){ji&&(ji.detachEvent("onpropertychange",Or),Ei=ji=null)}function Or(e){if(e.propertyName==="value"&&Dn(Ei)){var a=[];jr(a,Ei,e,cu(e)),mr(d1,a)}}function m1(e,a,t){e==="focusin"?(Cr(),ji=a,Ei=t,ji.attachEvent("onpropertychange",Or)):e==="focusout"&&Cr()}function h1(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Dn(Ei)}function g1(e,a){if(e==="click")return Dn(a)}function v1(e,a){if(e==="input"||e==="change")return Dn(a)}function b1(e,a){return e===a&&(e!==0||1/e===1/a)||e!==e&&a!==a}var za=typeof Object.is=="function"?Object.is:b1;function Ti(e,a){if(za(e,a))return!0;if(typeof e!="object"||e===null||typeof a!="object"||a===null)return!1;var t=Object.keys(e),l=Object.keys(a);if(t.length!==l.length)return!1;for(l=0;l<t.length;l++){var i=t[l];if(!$c.call(a,i)||!za(e[i],a[i]))return!1}return!0}function bu(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Dr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Mr(e,a){var t=Dr(e);e=0;for(var l;t;){if(t.nodeType===3){if(l=e+t.textContent.length,e<=a&&l>=a)return{node:t,offset:a-e};e=l}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Dr(t)}}function Rr(e,a){return e&&a?e===a?!0:e&&e.nodeType===3?!1:a&&a.nodeType===3?Rr(e,a.parentNode):"contains"in e?e.contains(a):e.compareDocumentPosition?!!(e.compareDocumentPosition(a)&16):!1:!1}function Ur(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var a=bu(e.document);a instanceof e.HTMLIFrameElement;){try{var t=typeof a.contentWindow.location.href=="string"}catch{t=!1}if(t)e=a.contentWindow;else break;a=bu(e.document)}return a}function pu(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a&&(a==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||a==="textarea"||e.contentEditable==="true")}var p1=st&&"documentMode"in document&&11>=document.documentMode,Rl=null,yu=null,Ai=null,xu=!1;function Hr(e,a,t){var l=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;xu||Rl==null||Rl!==bu(l)||(l=Rl,"selectionStart"in l&&pu(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),Ai&&Ti(Ai,l)||(Ai=l,l=Dc(yu,"onSelect"),0<l.length&&(a=new Cn("onSelect","select",null,a,t),e.push({event:a,listeners:l}),a.target=Rl)))}function al(e,a){var t={};return t[e.toLowerCase()]=a.toLowerCase(),t["Webkit"+e]="webkit"+a,t["Moz"+e]="moz"+a,t}var Ul={animationend:al("Animation","AnimationEnd"),animationiteration:al("Animation","AnimationIteration"),animationstart:al("Animation","AnimationStart"),transitionrun:al("Transition","TransitionRun"),transitionstart:al("Transition","TransitionStart"),transitioncancel:al("Transition","TransitionCancel"),transitionend:al("Transition","TransitionEnd")},_u={},wr={};st&&(wr=document.createElement("div").style,"AnimationEvent"in window||(delete Ul.animationend.animation,delete Ul.animationiteration.animation,delete Ul.animationstart.animation),"TransitionEvent"in window||delete Ul.transitionend.transition);function tl(e){if(_u[e])return _u[e];if(!Ul[e])return e;var a=Ul[e],t;for(t in a)if(a.hasOwnProperty(t)&&t in wr)return _u[e]=a[t];return e}var Gr=tl("animationend"),Br=tl("animationiteration"),qr=tl("animationstart"),y1=tl("transitionrun"),x1=tl("transitionstart"),_1=tl("transitioncancel"),Yr=tl("transitionend"),Lr=new Map,Su="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Su.push("scrollEnd");function Ya(e,a){Lr.set(e,a),el(a,[e])}var S1=0;function rt(e,a){if(e.name!=null&&e.name!=="auto")return e.name;if(a.autoName!==null)return a.autoName;e=Va.identifierPrefix;var t=S1++;return e="_"+e+"t_"+t.toString(32)+"_",a.autoName=e}function Xr(e){if(e==null||typeof e=="string")return e;var a=null,t=ei;if(t!==null)for(var l=0;l<t.length;l++){var i=e[t[l]];if(i!=null){if(i==="none")return"none";a=a==null?i:a+(" "+i)}}return a??e.default}function ft(e,a){return e=Xr(e),a=Xr(a),a==null?e==="auto"?null:e:a==="auto"?null:a}var Mn=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var a=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(a))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Da=[],Hl=0,zu=0;function Rn(){for(var e=Hl,a=zu=Hl=0;a<e;){var t=Da[a];Da[a++]=null;var l=Da[a];Da[a++]=null;var i=Da[a];Da[a++]=null;var n=Da[a];if(Da[a++]=null,l!==null&&i!==null){var c=l.pending;c===null?i.next=i:(i.next=c.next,c.next=i),l.pending=i}n!==0&&Qr(t,i,n)}}function Un(e,a,t,l){Da[Hl++]=e,Da[Hl++]=a,Da[Hl++]=t,Da[Hl++]=l,zu|=l,e.lanes|=l,e=e.alternate,e!==null&&(e.lanes|=l)}function Nu(e,a,t,l){return Un(e,a,t,l),Hn(e)}function ll(e,a){return Un(e,null,null,a),Hn(e)}function Qr(e,a,t){e.lanes|=t;var l=e.alternate;l!==null&&(l.lanes|=t);for(var i=!1,n=e.return;n!==null;)n.childLanes|=t,l=n.alternate,l!==null&&(l.childLanes|=t),n.tag===22&&(e=n.stateNode,e===null||e._visibility&1||(i=!0)),e=n,n=n.return;return e.tag===3?(n=e.stateNode,i&&a!==null&&(i=31-_a(t),e=n.hiddenUpdates,l=e[i],l===null?e[i]=[a]:l.push(a),a.lane=t|536870912),n):null}function Hn(e){if(50<Fi)throw Fi=0,Nc=null,Error(f(185));for(var a=e.return;a!==null;)e=a,a=e.return;return e.tag===3?e.stateNode:null}var wl={};function z1(e,a,t,l){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=a,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ma(e,a,t,l){return new z1(e,a,t,l)}function ju(e){return e=e.prototype,!(!e||!e.isReactComponent)}function dt(e,a){var t=e.alternate;return t===null?(t=ma(e.tag,a,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=a,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&1206910976,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,a=e.dependencies,t.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t.refCleanup=e.refCleanup,t}function Vr(e,a){e.flags&=1206910978;var t=e.alternate;return t===null?(e.childLanes=0,e.lanes=a,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=t.childLanes,e.lanes=t.lanes,e.child=t.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=t.memoizedProps,e.memoizedState=t.memoizedState,e.updateQueue=t.updateQueue,e.type=t.type,a=t.dependencies,e.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext}),e}function wn(e,a,t,l,i,n){var c=0;if(l=e,typeof l=="function")ju(l)&&(c=1);else if(typeof l=="string")c=Wg(e,t,Ka.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(l){case qa:return e=ma(31,t,a,i),e.elementType=qa,e.lanes=n,e;case Re:return il(t.children,i,n,a);case Ue:c=8,i|=24;break;case fa:return e=ma(12,t,a,i|2),e.elementType=fa,e.lanes=n,e;case X:return e=ma(13,t,a,i),e.elementType=X,e.lanes=n,e;case Q:return e=ma(19,t,a,i),e.elementType=Q,e.lanes=n,e;case nt:case d:return e=i|32,e=ma(30,t,a,e),e.elementType=d,e.lanes=n,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof l=="object"&&l!==null)switch(l.$$typeof){case xe:c=10;break e;case Qe:c=9;break e;case A:c=11;break e;case _e:c=14;break e;case de:c=16,l=null;break e}c=29,t=Error(f(130,e===null?"null":typeof e,"")),l=null}return a=ma(c,t,a,i),a.elementType=e,a.type=l,a.lanes=n,a}function il(e,a,t,l){return e=ma(7,e,l,a),e.lanes=t,e}function Eu(e,a,t){return e=ma(6,e,null,a),e.lanes=t,e}function Zr(e){var a=ma(18,null,null,0);return a.stateNode=e,a}function Tu(e,a,t){return a=ma(4,e.children!==null?e.children:[],e.key,a),a.lanes=t,a.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},a}var Jr=new WeakMap;function Ma(e,a){if(typeof e=="object"&&e!==null){var t=Jr.get(e);return t!==void 0?t:(a={value:e,source:a,stack:Ys(a)},Jr.set(e,a),a)}return{value:e,source:a,stack:Ys(a)}}var Gl=[],Bl=0,Gn=null,Ci=0,Ra=[],Ua=0,Tt=null,$a=1,Fa="";function mt(e,a){Gl[Bl++]=Ci,Gl[Bl++]=Gn,Gn=e,Ci=a}function Kr(e,a,t){Ra[Ua++]=$a,Ra[Ua++]=Fa,Ra[Ua++]=Tt,Tt=e;var l=$a;e=Fa;var i=32-_a(l)-1;l&=~(1<<i),t+=1;var n=32-_a(a)+i;if(30<n){var c=i-i%5;n=(l&(1<<c)-1).toString(32),l>>=c,i-=c,$a=1<<32-_a(a)+i|t<<i|l,Fa=n+e}else $a=1<<n|t<<i|l,Fa=e}function Bn(e){e.return!==null&&(mt(e,1),Kr(e,1,0))}function Au(e){for(;e===Gn;)Gn=Gl[--Bl],Gl[Bl]=null,Ci=Gl[--Bl],Gl[Bl]=null;for(;e===Tt;)Tt=Ra[--Ua],Ra[Ua]=null,Fa=Ra[--Ua],Ra[Ua]=null,$a=Ra[--Ua],Ra[Ua]=null}function kr(e,a){Ra[Ua++]=$a,Ra[Ua++]=Fa,Ra[Ua++]=Tt,$a=a.id,Fa=a.overflow,Tt=e}var Ze=null,je=null,W=!1,At=null,Ha=!1,Cu=Error(f(519));function Ct(e){var a=Error(f(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Oi(Ma(a,e)),Cu}function $r(e){var a=e.stateNode,t=e.type,l=e.memoizedProps;switch(a[$e]=e,a[da]=l,t){case"dialog":ee("cancel",a),ee("close",a);break;case"iframe":case"object":case"embed":ee("load",a);break;case"video":case"audio":for(t=0;t<Ii.length;t++)ee(Ii[t],a);break;case"source":ee("error",a);break;case"img":case"image":case"link":ee("error",a),ee("load",a);break;case"details":ee("toggle",a);break;case"input":ee("invalid",a),ur(a,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":ee("invalid",a);break;case"textarea":ee("invalid",a),sr(a,l.value,l.defaultValue,l.children)}t=l.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||a.textContent===""+t||l.suppressHydrationWarning===!0||bm(a.textContent,t)?(l.popover!=null&&(ee("beforetoggle",a),ee("toggle",a)),l.onScroll!=null&&ee("scroll",a),l.onScrollEnd!=null&&ee("scrollend",a),l.onClick!=null&&(a.onclick=ka),a=!0):a=!1,a||Ct(e,!0)}function qn(e){for(Ze=e.return;Ze;)switch(Ze.tag){case 5:case 31:case 13:Ha=!1;return;case 27:case 3:Ha=!0;return;default:Ze=Ze.return}}function ql(e){if(e!==Ze)return!1;if(!W)return qn(e),W=!0,!1;var a=e.tag,t;if((t=a!==3&&a!==27)&&((t=a===5)&&(t=e.type,t=!(t!=="form"&&t!=="button")||cs(e.type,e.memoizedProps)),t=!t),t&&je&&Ct(e),qn(e),a===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(f(317));je=wm(e)}else if(a===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(f(317));je=wm(e)}else a===27?(a=je,Zt(e.type)?(e=gs,gs=null,je=e):je=a):je=Ze?Ga(e.stateNode.nextSibling):null;return!0}function nl(){je=Ze=null,W=!1}function Ou(){var e=At;return e!==null&&(va===null?va=e:va.push.apply(va,e),At=null),e}function Oi(e){At===null?At=[e]:At.push(e)}var Du=Ja(null),cl=null,ht=null;function Ot(e,a,t){Ne(Du,a._currentValue),a._currentValue=t}function gt(e){e._currentValue=Du.current,ke(Du)}function Yn(e,a,t){for(;e!==null;){var l=e.alternate;if((e.childLanes&a)!==a?(e.childLanes|=a,l!==null&&(l.childLanes|=a)):l!==null&&(l.childLanes&a)!==a&&(l.childLanes|=a),e===t)break;e=e.return}}function Mu(e,a,t,l){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var n=i.dependencies;if(n!==null){var c=i.child;n=n.firstContext;e:for(;n!==null;){var o=n;n=i;for(var s=0;s<a.length;s++)if(o.context===a[s]){n.lanes|=t,o=n.alternate,o!==null&&(o.lanes|=t),Yn(n.return,t,e),l||(c=null);break e}n=o.next}}else if(i.tag===18){if(c=i.return,c===null)throw Error(f(341));c.lanes|=t,n=c.alternate,n!==null&&(n.lanes|=t),Yn(c,t,e),c=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=t,c=i.alternate,c!==null&&(c.lanes|=t),Yn(i.return,t,e),c=i.child,c=c!==null?c.sibling:null):c=i.child;if(c!==null)c.return=i;else for(c=i;c!==null;){if(c===e){c=null;break}if(i=c.sibling,i!==null){i.return=c.return,c=i;break}c=c.return}i=c}}function ul(e,a,t,l){e=null;for(var i=a,n=!1;i!==null;){if(!n){if((i.flags&524288)!==0)n=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var c=i.alternate;if(c===null)throw Error(f(387));if(c=c.memoizedProps,c!==null){var o=i.type;za(i.pendingProps.value,c.value)||(e!==null?e.push(o):e=[o])}}else if(i===mn.current){if(c=i.alternate,c===null)throw Error(f(387));c.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e!==null?e.push(ri):e=[ri])}i=i.return}return e!==null&&Mu(a,e,t,l),a.flags|=262144,e!==null}function Ln(e){for(e=e.firstContext;e!==null;){if(!za(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ol(e){cl=e,ht=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Fe(e){return Fr(cl,e)}function Xn(e,a){return cl===null&&ol(e),Fr(e,a)}function Fr(e,a){var t=a._currentValue;if(a={context:a,memoizedValue:t,next:null},ht===null){if(e===null)throw Error(f(308));ht=a,e.dependencies={lanes:0,firstContext:a},e.flags|=524288}else ht=ht.next=a;return t}var N1=typeof AbortController<"u"?AbortController:function(){var e=[],a=this.signal={aborted:!1,addEventListener:function(t,l){e.push(l)}};this.abort=function(){a.aborted=!0,e.forEach(function(t){return t()})}},j1=v.unstable_scheduleCallback,E1=v.unstable_NormalPriority,we={$$typeof:xe,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ru(){return{controller:new N1,data:new Map,refCount:0}}function Di(e){e.refCount--,e.refCount===0&&j1(E1,function(){e.controller.abort()})}function Wr(e,a){if((e.pendingLanes&4194048)!==0){var t=e.transitionTypes;for(t===null&&(t=e.transitionTypes=[]),e=0;e<a.length;e++){var l=a[e];t.indexOf(l)===-1&&t.push(l)}}}var Mi=null;function T1(e){var a=e.transitionTypes;return e.transitionTypes=null,a}var Ri=null,Uu=0,sl=0,Yl=null;function A1(e,a){if(Ri===null){var t=Ri=[];Uu=0,sl=Wo(),Yl={status:"pending",value:void 0,then:function(l){t.push(l)}}}return Uu++,a.then(Ir,Ir),a}function Ir(){if(--Uu===0&&(Mi=null,Ri!==null)){Yl!==null&&(Yl.status="fulfilled");var e=Ri;Ri=null,sl=0,Yl=null;for(var a=0;a<e.length;a++)(0,e[a])()}}function C1(e,a){var t=[],l={status:"pending",value:null,reason:null,then:function(i){t.push(i)}};return e.then(function(){l.status="fulfilled",l.value=a;for(var i=0;i<t.length;i++)(0,t[i])(a)},function(i){for(l.status="rejected",l.reason=i,i=0;i<t.length;i++)(0,t[i])(void 0)}),l}var Pr=R.S;R.S=function(e,a){if(Jd=ya(),typeof a=="object"&&a!==null&&typeof a.then=="function"&&A1(e,a),Mi!==null)for(var t=ii;t!==null;)Wr(t,Mi),t=t.next;if(t=e.types,t!==null){for(var l=ii;l!==null;)Wr(l,t),l=l.next;if(sl!==0){l=Mi,l===null&&(l=Mi=[]);for(var i=0;i<t.length;i++){var n=t[i];l.indexOf(n)===-1&&l.push(n)}}}Pr!==null&&Pr(e,a)};var rl=Ja(null);function Hu(){var e=rl.current;return e!==null?e:Se.pooledCache}function Qn(e,a){a===null?Ne(rl,rl.current):Ne(rl,a.pool)}function ef(){var e=Hu();return e===null?null:{parent:we._currentValue,pool:e}}var Ll=Error(f(460)),wu=Error(f(474)),Vn=Error(f(542)),Zn={then:function(){}};function af(e){return e=e.status,e==="fulfilled"||e==="rejected"}function tf(e,a,t){switch(t=e[t],t===void 0?e.push(a):t!==a&&(a.then(ka,ka),a=t),a.status){case"fulfilled":return a.value;case"rejected":throw e=a.reason,nf(e),e===void 0&&!("reason"in a)?Error(f(600)):e;default:if(typeof a.status=="string")a.then(ka,ka);else{if(e=Se,e!==null&&100<e.shellSuspendCounter)throw Error(f(482));e=a,e.status="pending",e.then(function(l){if(a.status==="pending"){var i=a;i.status="fulfilled",i.value=l}},function(l){if(a.status==="pending"){var i=a;i.status="rejected",i.reason=l}})}switch(a.status){case"fulfilled":return a.value;case"rejected":throw e=a.reason,nf(e),e}throw dl=a,Ll}}function fl(e){try{var a=e._init;return a(e._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?(dl=t,Ll):t}}var dl=null;function lf(){if(dl===null)throw Error(f(459));var e=dl;return dl=null,e}function nf(e){if(e===Ll||e===Vn)throw Error(f(483))}var Xl=null,Ui=0;function Jn(e){var a=Ui;return Ui+=1,Xl===null&&(Xl=[]),tf(Xl,e,a)}function Dt(e,a){a=a.props.ref,e.ref=a!==void 0?a:null}function Kn(e,a){throw a.$$typeof===w?Error(f(525)):(e=Object.prototype.toString.call(a),Error(f(31,e==="[object Object]"?"object with keys {"+Object.keys(a).join(", ")+"}":e)))}function cf(e){function a(h,r){if(e){var b=h.deletions;b===null?(h.deletions=[r],h.flags|=16):b.push(r)}}function t(h,r){if(!e)return null;for(;r!==null;)a(h,r),r=r.sibling;return null}function l(h){for(var r=new Map;h!==null;)h.key===null?r.set(h.index,h):r.set(h.key,h),h=h.sibling;return r}function i(h,r){return h=dt(h,r),h.index=0,h.sibling=null,h}function n(h,r,b){return h.index=b,e?(b=h.alternate,b!==null?(b=b.index,b<r?(h.flags|=2,r):b):(h.flags|=134217730,r)):(h.flags|=1048576,r)}function c(h){return e&&h.alternate===null&&(h.flags|=134217730),h}function o(h,r,b,S){return r===null||r.tag!==6?(r=Eu(b,h.mode,S),r.return=h,r):(r=i(r,b),r.return=h,r)}function s(h,r,b,S){var O=b.type;return O===Re?(h=y(h,r,b.props.children,S,b.key),Dt(h,b),h):r!==null&&(r.elementType===O||typeof O=="object"&&O!==null&&O.$$typeof===de&&fl(O)===r.type)?(r=i(r,b.props),Dt(r,b),r.return=h,r):(r=wn(b.type,b.key,b.props,null,h.mode,S),Dt(r,b),r.return=h,r)}function g(h,r,b,S){return r===null||r.tag!==4||r.stateNode.containerInfo!==b.containerInfo||r.stateNode.implementation!==b.implementation?(r=Tu(b,h.mode,S),r.return=h,r):(r=i(r,b.children||[]),r.return=h,r)}function y(h,r,b,S,O){return r===null||r.tag!==7?(r=il(b,h.mode,S,O),r.return=h,r):(r=i(r,b),r.return=h,r)}function z(h,r,b){if(typeof r=="string"&&r!==""||typeof r=="number"||typeof r=="bigint")return r=Eu(""+r,h.mode,b),r.return=h,r;if(typeof r=="object"&&r!==null){switch(r.$$typeof){case Ye:return b=wn(r.type,r.key,r.props,null,h.mode,b),Dt(b,r),b.return=h,b;case pe:return r=Tu(r,h.mode,b),r.return=h,r;case de:return r=fl(r),z(h,r,b)}if(se(r)||q(r))return r=il(r,h.mode,b,null),r.return=h,r;if(typeof r.then=="function")return z(h,Jn(r),b);if(r.$$typeof===xe)return z(h,Xn(h,r),b);Kn(h,r)}return null}function m(h,r,b,S){var O=r!==null?r.key:null;if(typeof b=="string"&&b!==""||typeof b=="number"||typeof b=="bigint")return O!==null?null:o(h,r,""+b,S);if(typeof b=="object"&&b!==null){switch(b.$$typeof){case Ye:return b.key===O?s(h,r,b,S):null;case pe:return b.key===O?g(h,r,b,S):null;case de:return b=fl(b),m(h,r,b,S)}if(se(b)||q(b))return O!==null?null:y(h,r,b,S,null);if(typeof b.then=="function")return m(h,r,Jn(b),S);if(b.$$typeof===xe)return m(h,r,Xn(h,b),S);Kn(h,b)}return null}function p(h,r,b,S,O){if(typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint")return h=h.get(b)||null,o(r,h,""+S,O);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case Ye:return h=h.get(S.key===null?b:S.key)||null,s(r,h,S,O);case pe:return h=h.get(S.key===null?b:S.key)||null,g(r,h,S,O);case de:return S=fl(S),p(h,r,b,S,O)}if(se(S)||q(S))return h=h.get(b)||null,y(r,h,S,O,null);if(typeof S.then=="function")return p(h,r,b,Jn(S),O);if(S.$$typeof===xe)return p(h,r,b,Xn(r,S),O);Kn(r,S)}return null}function E(h,r,b,S){for(var O=null,te=null,G=r,L=r=0,qe=null;G!==null&&L<b.length;L++){G.index>L?(qe=G,G=null):qe=G.sibling;var ie=m(h,G,b[L],S);if(ie===null){G===null&&(G=qe);break}e&&G&&ie.alternate===null&&a(h,G),r=n(ie,r,L),te===null?O=ie:te.sibling=ie,te=ie,G=qe}if(L===b.length)return t(h,G),W&&mt(h,L),O;if(G===null){for(;L<b.length;L++)G=z(h,b[L],S),G!==null&&(r=n(G,r,L),te===null?O=G:te.sibling=G,te=G);return W&&mt(h,L),O}for(G=l(G);L<b.length;L++)qe=p(G,h,L,b[L],S),qe!==null&&(e&&(ie=qe.alternate,ie!==null&&G.delete(ie.key===null?L:ie.key)),r=n(qe,r,L),te===null?O=qe:te.sibling=qe,te=qe);return e&&G.forEach(function(Ft){return a(h,Ft)}),W&&mt(h,L),O}function M(h,r,b,S){if(b==null)throw Error(f(151));for(var O=null,te=null,G=r,L=r=0,qe=null,ie=b.next();G!==null&&!ie.done;L++,ie=b.next()){G.index>L?(qe=G,G=null):qe=G.sibling;var Ft=m(h,G,ie.value,S);if(Ft===null){G===null&&(G=qe);break}e&&G&&Ft.alternate===null&&a(h,G),r=n(Ft,r,L),te===null?O=Ft:te.sibling=Ft,te=Ft,G=qe}if(ie.done)return t(h,G),W&&mt(h,L),O;if(G===null){for(;!ie.done;L++,ie=b.next())ie=z(h,ie.value,S),ie!==null&&(r=n(ie,r,L),te===null?O=ie:te.sibling=ie,te=ie);return W&&mt(h,L),O}for(G=l(G);!ie.done;L++,ie=b.next())ie=p(G,h,L,ie.value,S),ie!==null&&(e&&(qe=ie.alternate,qe!==null&&G.delete(qe.key===null?L:qe.key)),r=n(ie,r,L),te===null?O=ie:te.sibling=ie,te=ie);return e&&G.forEach(function(sv){return a(h,sv)}),W&&mt(h,L),O}function F(h,r,b,S){if(typeof b=="object"&&b!==null&&b.type===Re&&b.key===null&&b.props.ref===void 0&&(b=b.props.children),typeof b=="object"&&b!==null){switch(b.$$typeof){case Ye:e:{for(var O=b.key;r!==null;){if(r.key===O){if(O=b.type,O===Re){if(r.tag===7){t(h,r.sibling),S=i(r,b.props.children),Dt(S,b),S.return=h,h=S;break e}}else if(r.elementType===O||typeof O=="object"&&O!==null&&O.$$typeof===de&&fl(O)===r.type){t(h,r.sibling),S=i(r,b.props),Dt(S,b),S.return=h,h=S;break e}t(h,r);break}else a(h,r);r=r.sibling}b.type===Re?(S=il(b.props.children,h.mode,S,b.key),Dt(S,b),S.return=h,h=S):(S=wn(b.type,b.key,b.props,null,h.mode,S),Dt(S,b),S.return=h,h=S)}return c(h);case pe:e:{for(O=b.key;r!==null;){if(r.key===O)if(r.tag===4&&r.stateNode.containerInfo===b.containerInfo&&r.stateNode.implementation===b.implementation){t(h,r.sibling),S=i(r,b.children||[]),S.return=h,h=S;break e}else{t(h,r);break}else a(h,r);r=r.sibling}S=Tu(b,h.mode,S),S.return=h,h=S}return c(h);case de:return b=fl(b),F(h,r,b,S)}if(se(b))return E(h,r,b,S);if(q(b)){if(O=q(b),typeof O!="function")throw Error(f(150));return b=O.call(b),M(h,r,b,S)}if(typeof b.then=="function")return F(h,r,Jn(b),S);if(b.$$typeof===xe)return F(h,r,Xn(h,b),S);Kn(h,b)}return typeof b=="string"&&b!==""||typeof b=="number"||typeof b=="bigint"?(b=""+b,r!==null&&r.tag===6?(t(h,r.sibling),S=i(r,b),S.return=h,h=S):(t(h,r),S=Eu(b,h.mode,S),S.return=h,h=S),c(h)):t(h,r)}return function(h,r,b,S){try{Ui=0;var O=F(h,r,b,S);return Xl=null,O}catch(G){if(G===Ll||G===Vn)throw G;var te=ma(29,G,null,h.mode);return te.lanes=S,te.return=h,te}finally{}}}var ml=cf(!0),uf=cf(!1),Mt=!1;function Gu(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Bu(e,a){e=e.updateQueue,a.updateQueue===e&&(a.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Rt(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ut(e,a,t){var l=e.updateQueue;if(l===null)return null;if(l=l.shared,(re&2)!==0){var i=l.pending;return i===null?a.next=a:(a.next=i.next,i.next=a),l.pending=a,a=Hn(e),Qr(e,null,t),a}return Un(e,l,a,t),Hn(e)}function Hi(e,a,t){if(a=a.updateQueue,a!==null&&(a=a.shared,(t&4194048)!==0)){var l=a.lanes;l&=e.pendingLanes,t|=l,a.lanes=t,Ks(e,t)}}function qu(e,a){var t=e.updateQueue,l=e.alternate;if(l!==null&&(l=l.updateQueue,t===l)){var i=null,n=null;if(t=t.firstBaseUpdate,t!==null){do{var c={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};n===null?i=n=c:n=n.next=c,t=t.next}while(t!==null);n===null?i=n=a:n=n.next=a}else i=n=a;t={baseState:l.baseState,firstBaseUpdate:i,lastBaseUpdate:n,shared:l.shared,callbacks:l.callbacks},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=a:e.next=a,t.lastBaseUpdate=a}var Yu=!1;function wi(){if(Yu){var e=Yl;if(e!==null)throw e}}function Gi(e,a,t,l){Yu=!1;var i=e.updateQueue;Mt=!1;var n=i.firstBaseUpdate,c=i.lastBaseUpdate,o=i.shared.pending;if(o!==null){i.shared.pending=null;var s=o,g=s.next;s.next=null,c===null?n=g:c.next=g,c=s;var y=e.alternate;y!==null&&(y=y.updateQueue,o=y.lastBaseUpdate,o!==c&&(o===null?y.firstBaseUpdate=g:o.next=g,y.lastBaseUpdate=s))}if(n!==null){var z=i.baseState;c=0,y=g=s=null,o=n;do{var m=o.lane&-536870913,p=m!==o.lane;if(p?(ae&m)===m:(l&m)===m){m!==0&&m===sl&&(Yu=!0),y!==null&&(y=y.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});e:{var E=e,M=o;m=a;var F=t;switch(M.tag){case 1:if(E=M.payload,typeof E=="function"){z=E.call(F,z,m);break e}z=E;break e;case 3:E.flags=E.flags&-65537|128;case 0:if(E=M.payload,m=typeof E=="function"?E.call(F,z,m):E,m==null)break e;z=C({},z,m);break e;case 2:Mt=!0}}m=o.callback,m!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[m]:p.push(m))}else p={lane:m,tag:o.tag,payload:o.payload,callback:o.callback,next:null},y===null?(g=y=p,s=z):y=y.next=p,c|=m;if(o=o.next,o===null){if(o=i.shared.pending,o===null)break;p=o,o=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(!0);y===null&&(s=z),i.baseState=s,i.firstBaseUpdate=g,i.lastBaseUpdate=y,n===null&&(i.shared.lanes=0),Lt|=c,e.lanes=c,e.memoizedState=z}}function of(e,a){if(typeof e!="function")throw Error(f(191,e));e.call(a)}function sf(e,a){var t=e.callbacks;if(t!==null)for(e.callbacks=null,e=0;e<t.length;e++)of(t[e],a)}var Ht=Ja(null),kn=Ja(0);function rf(e,a){e=xt,Ne(kn,e),Ne(Ht,a),xt=e|a.baseLanes}function Lu(){Ne(kn,xt),Ne(Ht,Ht.current)}function Xu(){xt=kn.current,ke(Ht),ke(kn)}var We=Ja(null),la=null;function wt(e){var a=e.alternate;Ne(Ie,Ie.current&1),Ne(We,e),la===null&&(a===null||Ht.current!==null||a.memoizedState!==null)&&(la=e)}function Qu(e){Ne(Ie,Ie.current),Ne(We,e),la===null&&(la=e)}function ff(e){e.tag===22?(Ne(Ie,Ie.current),Ne(We,e),la===null&&(la=e)):Gt()}function Gt(){Ne(Ie,Ie.current),Ne(We,We.current)}function Na(e){ke(We),la===e&&(la=null),ke(Ie)}var Ie=Ja(0);function Bi(e,a){Ne(We,We.current),Ne(Ie,a)}function Vu(e){ke(Ie),ke(We),la===e&&(la=null)}function $n(e){for(var a=e;a!==null;){if(a.tag===13){var t=a.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||ms(t)||hs(t)))return a}else if(a.tag===19&&a.memoizedProps.revealOrder!=="independent"){if((a.flags&128)!==0)return a}else if(a.child!==null){a.child.return=a,a=a.child;continue}if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return null;a=a.return}a.sibling.return=a.return,a=a.sibling}return null}var vt=0,$=null,ye=null,Ge=null,Fn=!1,Ql=!1,hl=!1,Wn=0,qi=0,Vl=null,O1=0;function Oe(){throw Error(f(321))}function Zu(e,a){if(a===null)return!1;for(var t=0;t<a.length&&t<e.length;t++)if(!za(e[t],a[t]))return!1;return!0}function Ju(e,a,t,l,i,n){return vt=n,$=a,a.memoizedState=null,a.updateQueue=null,a.lanes=0,R.H=e===null||e.memoizedState===null?kf:$f,hl=!1,n=t(l,i),hl=!1,Ql&&(n=mf(a,t,l,i)),df(e),n}function df(e){R.H=ic;var a=ye!==null&&ye.next!==null;if(vt=0,Ge=ye=$=null,Fn=!1,qi=0,Vl=null,a)throw Error(f(300));e===null||Be||(e=e.dependencies,e!==null&&Ln(e)&&(Be=!0))}function mf(e,a,t,l){$=e;var i=0;do{if(Ql&&(Vl=null),qi=0,Ql=!1,25<=i)throw Error(f(301));if(i+=1,Ge=ye=null,e.updateQueue!=null){var n=e.updateQueue;n.lastEffect=null,n.events=null,n.stores=null,n.memoCache!=null&&(n.memoCache.index=0)}R.H=B1,n=a(t,l)}while(Ql);return n}function D1(){var e=R.H,a=e.useState()[0];return a=typeof a.then=="function"?Yi(a):a,e=e.useState()[0],(ye!==null?ye.memoizedState:null)!==e&&($.flags|=1024),a}function Ku(){var e=Wn!==0;return Wn=0,e}function ku(e,a,t){a.updateQueue=e.updateQueue,a.flags&=-2053,e.lanes&=~t}function $u(e){if(Fn){for(e=e.memoizedState;e!==null;){var a=e.queue;a!==null&&(a.pending=null),e=e.next}Fn=!1}vt=0,Ge=ye=$=null,Ql=!1,qi=Wn=0,Vl=null}function ca(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ge===null?$.memoizedState=Ge=e:Ge=Ge.next=e,Ge}function He(){if(ye===null){var e=$.alternate;e=e!==null?e.memoizedState:null}else e=ye.next;var a=Ge===null?$.memoizedState:Ge.next;if(a!==null)Ge=a,ye=e;else{if(e===null)throw $.alternate===null?Error(f(467)):Error(f(310));ye=e,e={memoizedState:ye.memoizedState,baseState:ye.baseState,baseQueue:ye.baseQueue,queue:ye.queue,next:null},Ge===null?$.memoizedState=Ge=e:Ge=Ge.next=e}return Ge}function In(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Yi(e){var a=qi;return qi+=1,Vl===null&&(Vl=[]),e=tf(Vl,e,a),a=$,(Ge===null?a.memoizedState:Ge.next)===null&&(a=a.alternate,R.H=a===null||a.memoizedState===null?kf:$f),e}function Pn(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Yi(e);if(e.$$typeof===N)return;if(e.$$typeof===xe)return Fe(e)}throw Error(f(438,String(e)))}function Fu(e){var a=null,t=$.updateQueue;if(t!==null&&(a=t.memoCache),a==null){var l=$.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(a={data:l.data.map(function(i){return i.slice()}),index:0})))}if(a==null&&(a={data:[],index:0}),t===null&&(t=In(),$.updateQueue=t),t.memoCache=a,t=a.data[a.index],t===void 0)for(t=a.data[a.index]=Array(e),l=0;l<e;l++)t[l]=Wt;return a.index++,t}function bt(e,a){return typeof a=="function"?a(e):a}function ec(e){var a=He();return Wu(a,ye,e)}function Wu(e,a,t){var l=e.queue;if(l===null)throw Error(f(311));l.lastRenderedReducer=t;var i=e.baseQueue,n=l.pending;if(n!==null){if(i!==null){var c=i.next;i.next=n.next,n.next=c}a.baseQueue=i=n,l.pending=null}if(n=e.baseState,i===null)e.memoizedState=n;else{a=i.next;var o=c=null,s=null,g=a,y=!1;do{var z=g.lane&-536870913;if(z!==g.lane?(ae&z)===z:(vt&z)===z){var m=g.revertLane;if(m===0)s!==null&&(s=s.next={lane:0,revertLane:0,gesture:null,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null}),z===sl&&(y=!0);else if((vt&m)===m){g=g.next,m===sl&&(y=!0);continue}else z={lane:0,revertLane:g.revertLane,gesture:null,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null},s===null?(o=s=z,c=n):s=s.next=z,$.lanes|=m,Lt|=m;z=g.action,hl&&t(n,z),n=g.hasEagerState?g.eagerState:t(n,z)}else m={lane:z,revertLane:g.revertLane,gesture:g.gesture,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null},s===null?(o=s=m,c=n):s=s.next=m,$.lanes|=z,Lt|=z;g=g.next}while(g!==null&&g!==a);if(s===null?c=n:s.next=o,!za(n,e.memoizedState)&&(Be=!0,y&&(t=Yl,t!==null)))throw t;e.memoizedState=n,e.baseState=c,e.baseQueue=s,l.lastRenderedState=n}return i===null&&(l.lanes=0),[e.memoizedState,l.dispatch]}function Iu(e){var a=He(),t=a.queue;if(t===null)throw Error(f(311));t.lastRenderedReducer=e;var l=t.dispatch,i=t.pending,n=a.memoizedState;if(i!==null){t.pending=null;var c=i=i.next;do n=e(n,c.action),c=c.next;while(c!==i);za(n,a.memoizedState)||(Be=!0),a.memoizedState=n,a.baseQueue===null&&(a.baseState=n),t.lastRenderedState=n}return[n,l]}function hf(e,a,t){var l=$,i=He(),n=W;if(n){if(t===void 0)throw Error(f(407));t=t()}else t=a();var c=!za((ye||i).memoizedState,t);if(c&&(i.memoizedState=t,Be=!0),i=i.queue,ao(bf.bind(null,l,i,e),[e]),e=i.getSnapshot!==a||c||Ge!==null&&(Ge.memoizedState.tag&1)!==0,Zl(e?9:8,{destroy:void 0},vf.bind(null,l,i,t,a),null),e){if(l.flags|=2048,Se===null)throw Error(f(349));n||(vt&127)!==0||gf(l,a,t)}return t}function gf(e,a,t){e.flags|=16384,e={getSnapshot:a,value:t},a=$.updateQueue,a===null?(a=In(),$.updateQueue=a,a.stores=[e]):(t=a.stores,t===null?a.stores=[e]:t.push(e))}function vf(e,a,t,l){a.value=t,a.getSnapshot=l,pf(a)&&yf(e)}function bf(e,a,t){return t(function(){pf(a)&&yf(e)})}function pf(e){var a=e.getSnapshot;e=e.value;try{var t=a();return!za(e,t)}catch{return!0}}function yf(e){var a=ll(e,2);a!==null&&ba(a,e,2)}function Pu(e){var a=ca();if(typeof e=="function"){var t=e;if(e=t(),hl){Nt(!0);try{t()}finally{Nt(!1)}}}return a.memoizedState=a.baseState=e,a.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:bt,lastRenderedState:e},a}function xf(e,a,t,l){return e.baseState=t,Wu(e,ye,typeof l=="function"?l:bt)}function M1(e,a,t,l,i){if(lc(e))throw Error(f(485));if(e=a.action,e!==null){var n={payload:i,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(c){n.listeners.push(c)}};R.T!==null?t(!0):n.isTransition=!1,l(n),t=a.pending,t===null?(n.next=a.pending=n,_f(a,n)):(n.next=t.next,a.pending=t.next=n)}}function _f(e,a){var t=a.action,l=a.payload,i=e.state;if(a.isTransition){var n=R.T,c={};c.types=n!==null?n.types:null,R.T=c;try{var o=t(i,l),s=R.S;s!==null&&s(c,o),Sf(e,a,o)}catch(g){eo(e,a,g)}finally{n!==null&&c.types!==null&&(n.types=c.types),R.T=n}}else try{n=t(i,l),Sf(e,a,n)}catch(g){eo(e,a,g)}}function Sf(e,a,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(l){zf(e,a,l)},function(l){return eo(e,a,l)}):zf(e,a,t)}function zf(e,a,t){a.status="fulfilled",a.value=t,Nf(a),e.state=t,a=e.pending,a!==null&&(t=a.next,t===a?e.pending=null:(t=t.next,a.next=t,_f(e,t)))}function eo(e,a,t){var l=e.pending;if(e.pending=null,l!==null){l=l.next;do a.status="rejected",a.reason=t,Nf(a),a=a.next;while(a!==l)}e.action=null}function Nf(e){e=e.listeners;for(var a=0;a<e.length;a++)(0,e[a])()}function jf(e,a){return a}function Ef(e,a){if(W){var t=Se.formState;if(t!==null){e:{var l=$;if(W){if(je){a:{for(var i=je,n=Ha;i.nodeType!==8;){if(!n){i=null;break a}if(i=Ga(i.nextSibling),i===null){i=null;break a}}n=i.data,i=n==="F!"||n==="F"?i:null}if(i){je=Ga(i.nextSibling),l=i.data==="F!";break e}}Ct(l)}l=!1}l&&(a=t[0])}}return t=ca(),t.memoizedState=t.baseState=a,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:jf,lastRenderedState:a},t.queue=l,t=Zf.bind(null,$,l),l.dispatch=t,l=Pu(!1),n=co.bind(null,$,!1,l.queue),l=ca(),i={state:a,dispatch:null,action:e,pending:null},l.queue=i,t=M1.bind(null,$,i,n,t),i.dispatch=t,l.memoizedState=e,[a,t,!1]}function Tf(e){var a=He();return Af(a,ye,e)}function Af(e,a,t){if(a=Wu(e,a,jf)[0],e=ec(bt)[0],typeof a=="object"&&a!==null&&typeof a.then=="function")try{var l=Yi(a)}catch(c){throw c===Ll?Vn:c}else l=a;a=He();var i=a.queue,n=i.dispatch;return t!==a.memoizedState&&($.flags|=2048,Zl(9,{destroy:void 0},R1.bind(null,i,t),null)),[l,n,e]}function R1(e,a){e.action=a}function Cf(e){var a=He(),t=ye;if(t!==null)return Af(a,t,e);He(),a=a.memoizedState,t=He();var l=t.queue.dispatch;return t.memoizedState=e,[a,l,!1]}function Zl(e,a,t,l){return e={tag:e,create:t,deps:l,inst:a,next:null},a=$.updateQueue,a===null&&(a=In(),$.updateQueue=a),t=a.lastEffect,t===null?a.lastEffect=e.next=e:(l=t.next,t.next=e,e.next=l,a.lastEffect=e),e}function Of(){return He().memoizedState}function ac(e,a,t,l){var i=ca();$.flags|=e,i.memoizedState=Zl(1|a,{destroy:void 0},t,l===void 0?null:l)}function tc(e,a,t,l){var i=He();l=l===void 0?null:l;var n=i.memoizedState.inst;ye!==null&&l!==null&&Zu(l,ye.memoizedState.deps)?i.memoizedState=Zl(a,n,t,l):($.flags|=e,i.memoizedState=Zl(1|a,n,t,l))}function Df(e,a){ac(8390656,8,e,a)}function ao(e,a){tc(2048,8,e,a)}function U1(e){$.flags|=4;var a=$.updateQueue;if(a===null)a=In(),$.updateQueue=a,a.events=[e];else{var t=a.events;t===null?a.events=[e]:t.push(e)}}function Mf(e){var a=He().memoizedState;return U1({ref:a,nextImpl:e}),function(){if((re&2)!==0)throw Error(f(440));return a.impl.apply(void 0,arguments)}}function Rf(e,a){return tc(4,2,e,a)}function Uf(e,a){return tc(4,4,e,a)}function Hf(e,a){if(typeof a=="function"){e=e();var t=a(e);return function(){typeof t=="function"?t():a(null)}}if(a!=null)return e=e(),a.current=e,function(){a.current=null}}function wf(e,a,t){t=t!=null?t.concat([e]):null,tc(4,4,Hf.bind(null,a,e),t)}function to(){}function Gf(e,a){var t=He();a=a===void 0?null:a;var l=t.memoizedState;return a!==null&&Zu(a,l[1])?l[0]:(t.memoizedState=[e,a],e)}function Bf(e,a){var t=He();a=a===void 0?null:a;var l=t.memoizedState;if(a!==null&&Zu(a,l[1]))return l[0];if(l=e(),hl){Nt(!0);try{e()}finally{Nt(!1)}}return t.memoizedState=[l,a],l}function lo(e,a,t){return t===void 0||(vt&1073741824)!==0&&(ae&261930)===0?e.memoizedState=a:(e.memoizedState=t,e=kd(),$.lanes|=e,Lt|=e,t)}function qf(e,a,t,l){return za(t,a)?t:Ht.current!==null?(e=lo(e,t,l),za(e,a)||(Be=!0),e):(vt&106)===0||(vt&1073741824)!==0&&(ae&261930)===0?(Be=!0,e.memoizedState=t):(e=kd(),$.lanes|=e,Lt|=e,a)}function Yf(e,a,t,l,i){var n=Z.p;Z.p=n!==0&&8>n?n:8;var c=R.T,o={};o.types=c!==null?c.types:null,R.T=o,co(e,!1,a,t);try{var s=i(),g=R.S;if(g!==null&&g(o,s),s!==null&&typeof s=="object"&&typeof s.then=="function"){var y=C1(s,l);Li(e,a,y,Aa(e))}else Li(e,a,l,Aa(e))}catch(z){Li(e,a,{then:function(){},status:"rejected",reason:z},Aa())}finally{Z.p=n,c!==null&&o.types!==null&&(c.types=o.types),R.T=c}}function H1(){}function io(e,a,t,l){if(e.tag!==5)throw Error(f(476));var i=Lf(e).queue;Yf(e,i,a,ct,t===null?H1:function(){return Xf(e),t(l)})}function Lf(e){var a=e.memoizedState;if(a!==null)return a;a={memoizedState:ct,baseState:ct,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:bt,lastRenderedState:ct},next:null};var t={};return a.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:bt,lastRenderedState:t},next:null},e.memoizedState=a,e=e.alternate,e!==null&&(e.memoizedState=a),a}function Xf(e){var a=Lf(e);a.next===null&&(a=e.alternate.memoizedState),Li(e,a.next.queue,{},Aa())}function no(){return Fe(ri)}function Qf(){return He().memoizedState}function Vf(){return He().memoizedState}function w1(e){for(var a=e.return;a!==null;){switch(a.tag){case 24:case 3:var t=Aa();e=Rt(t);var l=Ut(a,e,t);l!==null&&(ba(l,a,t),Hi(l,a,t)),a={cache:Ru()},e.payload=a;return}a=a.return}}function G1(e,a,t){var l=Aa();t={lane:l,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},lc(e)?Jf(a,t):(t=Nu(e,a,t,l),t!==null&&(ba(t,e,l),Kf(t,a,l)))}function Zf(e,a,t){var l=Aa();Li(e,a,t,l)}function Li(e,a,t,l){var i={lane:l,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(lc(e))Jf(a,i);else{var n=e.alternate;if(e.lanes===0&&(n===null||n.lanes===0)&&(n=a.lastRenderedReducer,n!==null))try{var c=a.lastRenderedState,o=n(c,t);if(i.hasEagerState=!0,i.eagerState=o,za(o,c))return Un(e,a,i,0),Se===null&&Rn(),!1}catch{}finally{}if(t=Nu(e,a,i,l),t!==null)return ba(t,e,l),Kf(t,a,l),!0}return!1}function co(e,a,t,l){if(l={lane:2,revertLane:Wo(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},lc(e)){if(a)throw Error(f(479))}else a=Nu(e,t,l,2),a!==null&&ba(a,e,2)}function lc(e){var a=e.alternate;return e===$||a!==null&&a===$}function Jf(e,a){Ql=Fn=!0;var t=e.pending;t===null?a.next=a:(a.next=t.next,t.next=a),e.pending=a}function Kf(e,a,t){if((t&4194048)!==0){var l=a.lanes;l&=e.pendingLanes,t|=l,a.lanes=t,Ks(e,t)}}var ic={readContext:Fe,use:Pn,useCallback:Oe,useContext:Oe,useEffect:Oe,useImperativeHandle:Oe,useLayoutEffect:Oe,useInsertionEffect:Oe,useMemo:Oe,useReducer:Oe,useRef:Oe,useState:Oe,useDebugValue:Oe,useDeferredValue:Oe,useTransition:Oe,useSyncExternalStore:Oe,useId:Oe,useHostTransitionStatus:Oe,useFormState:Oe,useActionState:Oe,useOptimistic:Oe,useMemoCache:Oe,useCacheRefresh:Oe,useEffectEvent:Oe},kf={readContext:Fe,use:Pn,useCallback:function(e,a){return ca().memoizedState=[e,a===void 0?null:a],e},useContext:Fe,useEffect:Df,useImperativeHandle:function(e,a,t){t=t!=null?t.concat([e]):null,ac(4194308,4,Hf.bind(null,a,e),t)},useLayoutEffect:function(e,a){return ac(4194308,4,e,a)},useInsertionEffect:function(e,a){ac(4,2,e,a)},useMemo:function(e,a){var t=ca();a=a===void 0?null:a;var l=e();if(hl){Nt(!0);try{e()}finally{Nt(!1)}}return t.memoizedState=[l,a],l},useReducer:function(e,a,t){var l=ca();if(t!==void 0){var i=t(a);if(hl){Nt(!0);try{t(a)}finally{Nt(!1)}}}else i=a;return l.memoizedState=l.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},l.queue=e,e=e.dispatch=G1.bind(null,$,e),[l.memoizedState,e]},useRef:function(e){var a=ca();return e={current:e},a.memoizedState=e},useState:function(e){e=Pu(e);var a=e.queue,t=Zf.bind(null,$,a);return a.dispatch=t,[e.memoizedState,t]},useDebugValue:to,useDeferredValue:function(e,a){var t=ca();return lo(t,e,a)},useTransition:function(){var e=Pu(!1);return e=Yf.bind(null,$,e.queue,!0,!1),ca().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,a,t){var l=$,i=ca();if(W){if(t===void 0)throw Error(f(407));t=t()}else{if(t=a(),Se===null)throw Error(f(349));(ae&127)!==0||gf(l,a,t)}i.memoizedState=t;var n={value:t,getSnapshot:a};return i.queue=n,Df(bf.bind(null,l,n,e),[e]),l.flags|=2048,Zl(9,{destroy:void 0},vf.bind(null,l,n,t,a),null),t},useId:function(){var e=ca(),a=Se.identifierPrefix;if(W){var t=Fa,l=$a;t=(l&~(1<<32-_a(l)-1)).toString(32)+t,a="_"+a+"R_"+t,t=Wn++,0<t&&(a+="H"+t.toString(32)),a+="_"}else t=O1++,a="_"+a+"r_"+t.toString(32)+"_";return e.memoizedState=a},useHostTransitionStatus:no,useFormState:Ef,useActionState:Ef,useOptimistic:function(e){var a=ca();a.memoizedState=a.baseState=e;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return a.queue=t,a=co.bind(null,$,!0,t),t.dispatch=a,[e,a]},useMemoCache:Fu,useCacheRefresh:function(){return ca().memoizedState=w1.bind(null,$)},useEffectEvent:function(e){var a=ca(),t={impl:e};return a.memoizedState=t,function(){if((re&2)!==0)throw Error(f(440));return t.impl.apply(void 0,arguments)}}},$f={readContext:Fe,use:Pn,useCallback:Gf,useContext:Fe,useEffect:ao,useImperativeHandle:wf,useInsertionEffect:Rf,useLayoutEffect:Uf,useMemo:Bf,useReducer:ec,useRef:Of,useState:function(){return ec(bt)},useDebugValue:to,useDeferredValue:function(e,a){var t=He();return qf(t,ye.memoizedState,e,a)},useTransition:function(){var e=ec(bt)[0],a=He().memoizedState;return[typeof e=="boolean"?e:Yi(e),a]},useSyncExternalStore:hf,useId:Qf,useHostTransitionStatus:no,useFormState:Tf,useActionState:Tf,useOptimistic:function(e,a){var t=He();return xf(t,ye,e,a)},useMemoCache:Fu,useCacheRefresh:Vf,useEffectEvent:Mf},B1={readContext:Fe,use:Pn,useCallback:Gf,useContext:Fe,useEffect:ao,useImperativeHandle:wf,useInsertionEffect:Rf,useLayoutEffect:Uf,useMemo:Bf,useReducer:Iu,useRef:Of,useState:function(){return Iu(bt)},useDebugValue:to,useDeferredValue:function(e,a){var t=He();return ye===null?lo(t,e,a):qf(t,ye.memoizedState,e,a)},useTransition:function(){var e=Iu(bt)[0],a=He().memoizedState;return[typeof e=="boolean"?e:Yi(e),a]},useSyncExternalStore:hf,useId:Qf,useHostTransitionStatus:no,useFormState:Cf,useActionState:Cf,useOptimistic:function(e,a){var t=He();return ye!==null?xf(t,ye,e,a):(t.baseState=e,[e,t.queue.dispatch])},useMemoCache:Fu,useCacheRefresh:Vf,useEffectEvent:Mf};function uo(e,a,t,l){a=e.memoizedState,t=t(l,a),t=t==null?a:C({},a,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var oo={enqueueSetState:function(e,a,t){e=e._reactInternals;var l=Aa(),i=Rt(l);i.payload=a,t!=null&&(i.callback=t),a=Ut(e,i,l),a!==null&&(ba(a,e,l),Hi(a,e,l))},enqueueReplaceState:function(e,a,t){e=e._reactInternals;var l=Aa(),i=Rt(l);i.tag=1,i.payload=a,t!=null&&(i.callback=t),a=Ut(e,i,l),a!==null&&(ba(a,e,l),Hi(a,e,l))},enqueueForceUpdate:function(e,a){e=e._reactInternals;var t=Aa(),l=Rt(t);l.tag=2,a!=null&&(l.callback=a),a=Ut(e,l,t),a!==null&&(ba(a,e,t),Hi(a,e,t))}};function Ff(e,a,t,l,i,n,c){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(l,n,c):a.prototype&&a.prototype.isPureReactComponent?!Ti(t,l)||!Ti(i,n):!0}function Wf(e,a,t,l){e=a.state,typeof a.componentWillReceiveProps=="function"&&a.componentWillReceiveProps(t,l),typeof a.UNSAFE_componentWillReceiveProps=="function"&&a.UNSAFE_componentWillReceiveProps(t,l),a.state!==e&&oo.enqueueReplaceState(a,a.state,null)}function gl(e,a){var t=a;if("ref"in a){t={};for(var l in a)l!=="ref"&&(t[l]=a[l])}if(e=e.defaultProps){t===a&&(t=C({},t));for(var i in e)t[i]===void 0&&(t[i]=e[i])}return t}function If(e){Mn(e)}function Pf(e){console.error(e)}function ed(e){Mn(e)}function nc(e,a){try{var t=e.onUncaughtError;t(a.value,{componentStack:a.stack})}catch(l){setTimeout(function(){throw l})}}function ad(e,a,t){try{var l=e.onCaughtError;l(t.value,{componentStack:t.stack,errorBoundary:a.tag===1?a.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function so(e,a,t){return t=Rt(t),t.tag=3,t.payload={element:null},t.callback=function(){nc(e,a)},t}function td(e){return e=Rt(e),e.tag=3,e}function ld(e,a,t,l){var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var n=l.value;e.payload=function(){return i(n)},e.callback=function(){ad(a,t,l)}}var c=t.stateNode;c!==null&&typeof c.componentDidCatch=="function"&&(e.callback=function(){ad(a,t,l),typeof i!="function"&&(Xt===null?Xt=new Set([this]):Xt.add(this));var o=l.stack;this.componentDidCatch(l.value,{componentStack:o!==null?o:""})})}function q1(e,a,t,l,i){if(t.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(a=t.alternate,a!==null&&ul(a,t,i,!0),t=We.current,t!==null){switch(t.tag){case 31:case 13:case 19:return la===null?Ec():t.alternate===null&&De===0&&(De=3),t.flags&=-257,t.flags|=65536,t.lanes=i,l===Zn?t.flags|=16384:(a=t.updateQueue,a===null?t.updateQueue=new Set([l]):a.add(l),ko(e,l,i)),!1;case 22:return t.flags|=65536,l===Zn?t.flags|=16384:(a=t.updateQueue,a===null?(a={transitions:null,markerInstances:null,retryQueue:new Set([l])},t.updateQueue=a):(t=a.retryQueue,t===null?a.retryQueue=new Set([l]):t.add(l)),ko(e,l,i)),!1}throw Error(f(435,t.tag))}return ko(e,l,i),Ec(),!1}if(W)return a=We.current,a!==null?((a.flags&65536)===0&&(a.flags|=256),a.flags|=65536,a.lanes=i,l!==Cu&&(e=Error(f(422),{cause:l}),Oi(Ma(e,t)))):(l!==Cu&&(a=Error(f(423),{cause:l}),Oi(Ma(a,t))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,l=Ma(l,t),i=so(e.stateNode,l,i),qu(e,i),De!==4&&(De=2)),!1;var n=Error(f(520),{cause:l});if(n=Ma(n,t),$i===null?$i=[n]:$i.push(n),De!==4&&(De=2),a===null)return!0;l=Ma(l,t),t=a;do{switch(t.tag){case 3:return t.flags|=65536,e=i&-i,t.lanes|=e,e=so(t.stateNode,l,e),qu(t,e),!1;case 1:if(a=t.type,n=t.stateNode,(t.flags&128)===0&&(typeof a.getDerivedStateFromError=="function"||n!==null&&typeof n.componentDidCatch=="function"&&(Xt===null||!Xt.has(n))))return t.flags|=65536,i&=-i,t.lanes|=i,i=td(i),ld(i,e,t,l),qu(t,i),!1;break;case 22:if(t.memoizedState!==null)return t.flags|=65536,!1}t=t.return}while(t!==null);return!1}var ro=Error(f(461)),Be=!1;function Le(e,a,t,l){a.child=e===null?uf(a,null,t,l):ml(a,e.child,t,l)}function id(e,a,t,l,i){t=t.render;var n=a.ref;if("ref"in l){var c={};for(var o in l)o!=="ref"&&(c[o]=l[o])}else c=l;return ol(a),l=Ju(e,a,t,c,n,i),o=Ku(),e!==null&&!Be?(ku(e,a,i),pt(e,a,i)):(W&&o&&Bn(a),a.flags|=1,Le(e,a,l,i),a.child)}function nd(e,a,t,l,i){if(e===null){var n=t.type;return typeof n=="function"&&!ju(n)&&n.defaultProps===void 0&&t.compare===null?(a.tag=15,a.type=n,cd(e,a,n,l,i)):(e=wn(t.type,null,l,a,a.mode,i),e.ref=a.ref,e.return=a,a.child=e)}if(n=e.child,!yo(e,i)){var c=n.memoizedProps;if(t=t.compare,t=t!==null?t:Ti,t(c,l)&&e.ref===a.ref)return pt(e,a,i)}return a.flags|=1,e=dt(n,l),e.ref=a.ref,e.return=a,a.child=e}function cd(e,a,t,l,i){if(e!==null){var n=e.memoizedProps;if(Ti(n,l)&&e.ref===a.ref)if(Be=!1,a.pendingProps=l=n,yo(e,i))(e.flags&131072)!==0&&(Be=!0);else return a.lanes=e.lanes,pt(e,a,i)}return fo(e,a,t,l,i)}function ud(e,a,t,l){var i=l.children,n=e!==null?e.memoizedState:null;if(e===null&&a.stateNode===null&&(a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((a.flags&128)!==0){if(n=n!==null?n.baseLanes|t:t,e!==null){for(l=a.child=e.child,i=0;l!==null;)i=i|l.lanes|l.childLanes,l=l.sibling;l=i&~n}else l=0,a.child=null;return od(e,a,n,t,l)}if((t&536870912)!==0)a.memoizedState={baseLanes:0,cachePool:null},e!==null&&Qn(a,n!==null?n.cachePool:null),n!==null?rf(a,n):Lu(),ff(a);else return l=a.lanes=536870912,od(e,a,n!==null?n.baseLanes|t:t,t,l)}else n!==null?(Qn(a,n.cachePool),rf(a,n),Gt(),a.memoizedState=null):(e!==null&&Qn(a,null),Lu(),Gt());return Le(e,a,i,t),a.child}function Xi(e,a){return e!==null&&e.tag===22||a.stateNode!==null||(a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.sibling}function od(e,a,t,l,i){var n=Hu();return n=n===null?null:{parent:we._currentValue,pool:n},a.memoizedState={baseLanes:t,cachePool:n},e!==null&&Qn(a,null),Lu(),ff(a),e!==null&&ul(e,a,l,!0),a.childLanes=i,null}function cc(e,a){return a=uc({mode:a.mode,children:a.children},e.mode),a.ref=e.ref,e.child=a,a.return=e,a}function sd(e,a,t){return ml(a,e.child,null,t),e=cc(a,a.pendingProps),e.flags|=2,Na(a),a.memoizedState=null,e}function Y1(e,a,t){var l=a.pendingProps,i=(a.flags&128)!==0;if(a.flags&=-129,e===null){if(W){if(l.mode==="hidden")return e=cc(a,l),a.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Xi(null,e);if(Qu(a),(e=je)?(e=Hm(e,Ha),e=e!==null&&e.data==="&"?e:null,e!==null&&(a.memoizedState={dehydrated:e,treeContext:Tt!==null?{id:$a,overflow:Fa}:null,retryLane:536870912,hydrationErrors:null},t=Zr(e),t.return=a,a.child=t,Ze=a,je=null)):e=null,e===null)throw Ct(a);return a.lanes=536870912,null}return cc(a,l)}var n=e.memoizedState;if(n!==null){var c=n.dehydrated;if(Qu(a),i)if(a.flags&256)a.flags&=-257,a=sd(e,a,t);else if(a.memoizedState!==null)a.child=e.child,a.flags|=128,a=null;else throw Error(f(558));else if(Be||ul(e,a,t,!1),i=(t&e.childLanes)!==0,Be||i){if(Ht.current===null){if(l=Se,l!==null&&(c=ks(l,t),c!==0&&c!==n.retryLane))throw n.retryLane=c,ll(e,c),ba(l,e,c),ro;Ec()}a=sd(e,a,t)}else e=n.treeContext,je=Ga(c.nextSibling),Ze=a,W=!0,At=null,Ha=!1,e!==null&&kr(a,e),a=cc(a,l),a.flags|=134221824;return a}return e=dt(e.child,{mode:l.mode,children:l.children}),e.ref=a.ref,a.child=e,e.return=a,e}function Jl(e,a){var t=a.ref;if(t===null)e!==null&&e.ref!==null&&(a.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(f(284));(e===null||e.ref!==t)&&(a.flags|=4194816)}}function fo(e,a,t,l,i){return ol(a),t=Ju(e,a,t,l,void 0,i),l=Ku(),e!==null&&!Be?(ku(e,a,i),pt(e,a,i)):(W&&l&&Bn(a),a.flags|=1,Le(e,a,t,i),a.child)}function rd(e,a,t,l,i,n){return ol(a),a.updateQueue=null,t=mf(a,l,t,i),df(e),l=Ku(),e!==null&&!Be?(ku(e,a,n),pt(e,a,n)):(W&&l&&Bn(a),a.flags|=1,Le(e,a,t,n),a.child)}function fd(e,a,t,l,i){if(ol(a),a.stateNode===null){var n=wl,c=t.contextType;typeof c=="object"&&c!==null&&(n=Fe(c)),n=new t(l,n),a.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=oo,a.stateNode=n,n._reactInternals=a,n=a.stateNode,n.props=l,n.state=a.memoizedState,n.refs={},Gu(a),c=t.contextType,n.context=typeof c=="object"&&c!==null?Fe(c):wl,n.state=a.memoizedState,c=t.getDerivedStateFromProps,typeof c=="function"&&(uo(a,t,c,l),n.state=a.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof n.getSnapshotBeforeUpdate=="function"||typeof n.UNSAFE_componentWillMount!="function"&&typeof n.componentWillMount!="function"||(c=n.state,typeof n.componentWillMount=="function"&&n.componentWillMount(),typeof n.UNSAFE_componentWillMount=="function"&&n.UNSAFE_componentWillMount(),c!==n.state&&oo.enqueueReplaceState(n,n.state,null),Gi(a,l,n,i),wi(),n.state=a.memoizedState),typeof n.componentDidMount=="function"&&(a.flags|=4194308),l=!0}else if(e===null){n=a.stateNode;var o=a.memoizedProps,s=gl(t,o);n.props=s;var g=n.context,y=t.contextType;c=wl,typeof y=="object"&&y!==null&&(c=Fe(y));var z=t.getDerivedStateFromProps;y=typeof z=="function"||typeof n.getSnapshotBeforeUpdate=="function",o=a.pendingProps!==o,y||typeof n.UNSAFE_componentWillReceiveProps!="function"&&typeof n.componentWillReceiveProps!="function"||(o||g!==c)&&Wf(a,n,l,c),Mt=!1;var m=a.memoizedState;n.state=m,Gi(a,l,n,i),wi(),g=a.memoizedState,o||m!==g||Mt?(typeof z=="function"&&(uo(a,t,z,l),g=a.memoizedState),(s=Mt||Ff(a,t,s,l,m,g,c))?(y||typeof n.UNSAFE_componentWillMount!="function"&&typeof n.componentWillMount!="function"||(typeof n.componentWillMount=="function"&&n.componentWillMount(),typeof n.UNSAFE_componentWillMount=="function"&&n.UNSAFE_componentWillMount()),typeof n.componentDidMount=="function"&&(a.flags|=4194308)):(typeof n.componentDidMount=="function"&&(a.flags|=4194308),a.memoizedProps=l,a.memoizedState=g),n.props=l,n.state=g,n.context=c,l=s):(typeof n.componentDidMount=="function"&&(a.flags|=4194308),l=!1)}else{n=a.stateNode,Bu(e,a),c=a.memoizedProps,y=gl(t,c),n.props=y,z=a.pendingProps,m=n.context,g=t.contextType,s=wl,typeof g=="object"&&g!==null&&(s=Fe(g)),o=t.getDerivedStateFromProps,(g=typeof o=="function"||typeof n.getSnapshotBeforeUpdate=="function")||typeof n.UNSAFE_componentWillReceiveProps!="function"&&typeof n.componentWillReceiveProps!="function"||(c!==z||m!==s)&&Wf(a,n,l,s),Mt=!1,m=a.memoizedState,n.state=m,Gi(a,l,n,i),wi();var p=a.memoizedState;c!==z||m!==p||Mt||e!==null&&e.dependencies!==null&&Ln(e.dependencies)?(typeof o=="function"&&(uo(a,t,o,l),p=a.memoizedState),(y=Mt||Ff(a,t,y,l,m,p,s)||e!==null&&e.dependencies!==null&&Ln(e.dependencies))?(g||typeof n.UNSAFE_componentWillUpdate!="function"&&typeof n.componentWillUpdate!="function"||(typeof n.componentWillUpdate=="function"&&n.componentWillUpdate(l,p,s),typeof n.UNSAFE_componentWillUpdate=="function"&&n.UNSAFE_componentWillUpdate(l,p,s)),typeof n.componentDidUpdate=="function"&&(a.flags|=4),typeof n.getSnapshotBeforeUpdate=="function"&&(a.flags|=1024)):(typeof n.componentDidUpdate!="function"||c===e.memoizedProps&&m===e.memoizedState||(a.flags|=4),typeof n.getSnapshotBeforeUpdate!="function"||c===e.memoizedProps&&m===e.memoizedState||(a.flags|=1024),a.memoizedProps=l,a.memoizedState=p),n.props=l,n.state=p,n.context=s,l=y):(typeof n.componentDidUpdate!="function"||c===e.memoizedProps&&m===e.memoizedState||(a.flags|=4),typeof n.getSnapshotBeforeUpdate!="function"||c===e.memoizedProps&&m===e.memoizedState||(a.flags|=1024),l=!1)}return n=l,Jl(e,a),l=(a.flags&128)!==0,n||l?(n=a.stateNode,t=l&&typeof t.getDerivedStateFromError!="function"?null:n.render(),a.flags|=1,e!==null&&l?(a.child=ml(a,e.child,null,i),a.child=ml(a,null,t,i)):Le(e,a,t,i),a.memoizedState=n.state,e=a.child):e=pt(e,a,i),e}function dd(e,a,t,l){return nl(),a.flags|=256,Le(e,a,t,l),a.child}var mo={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function ho(e){return{baseLanes:e,cachePool:ef()}}function go(e,a,t){return e=e!==null?e.childLanes&~t:0,a&&(e|=Ta),e}function md(e,a,t){var l=a.pendingProps,i=!1,n=(a.flags&128)!==0,c;if((c=n)||(c=e!==null&&e.memoizedState===null?!1:(Ie.current&2)!==0),c&&(i=!0,a.flags&=-129),c=(a.flags&32)!==0,a.flags&=-33,e===null){if(W){if(i?wt(a):Gt(),(e=je)?(e=Hm(e,Ha),e=e!==null&&e.data!=="&"?e:null,e!==null&&(a.memoizedState={dehydrated:e,treeContext:Tt!==null?{id:$a,overflow:Fa}:null,retryLane:536870912,hydrationErrors:null},t=Zr(e),t.return=a,a.child=t,Ze=a,je=null)):e=null,e===null)throw Ct(a);return hs(e)?a.lanes=32:a.lanes=536870912,null}return n=l.children,l=l.fallback,i?(Gt(),i=a.mode,n=uc({mode:"hidden",children:n},i),l=il(l,i,t,null),n.return=a,l.return=a,n.sibling=l,a.child=n,l=a.child,l.memoizedState=ho(t),l.childLanes=go(e,c,t),a.memoizedState=mo,Xi(null,l)):(wt(a),vo(a,n))}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(s!==null)return L1(e,a,n,c,l,s,o,t)}return i?(Gt(),i=l.fallback,n=a.mode,o=e.child,s=o.sibling,l=dt(o,{mode:"hidden",children:l.children}),l.subtreeFlags=o.subtreeFlags&1206910976,s!==null?i=dt(s,i):(i=il(i,n,t,null),i.flags|=2),i.return=a,l.return=a,l.sibling=i,a.child=l,Xi(null,l),l=a.child,i=e.child.memoizedState,i===null?i=ho(t):(n=i.cachePool,n!==null?(o=we._currentValue,n=n.parent!==o?{parent:o,pool:o}:n):n=ef(),i={baseLanes:i.baseLanes|t,cachePool:n}),l.memoizedState=i,l.childLanes=go(e,c,t),a.memoizedState=mo,Xi(e.child,l)):(wt(a),t=e.child,e=t.sibling,t=dt(t,{mode:"visible",children:l.children}),t.return=a,t.sibling=null,e!==null&&(c=a.deletions,c===null?(a.deletions=[e],a.flags|=16):c.push(e)),a.child=t,a.memoizedState=null,t)}function vo(e,a){return a=uc({mode:"visible",children:a},e.mode),a.return=e,e.child=a}function uc(e,a){return e=ma(22,e,null,a),e.lanes=0,e}function oc(e,a,t){return ml(a,e.child,null,t),e=vo(a,a.pendingProps.children),e.flags|=2,a.memoizedState=null,e}function L1(e,a,t,l,i,n,c,o){if(t)return a.flags&256?(wt(a),a.flags&=-257,oc(e,a,o)):a.memoizedState!==null?(Gt(),a.child=e.child,a.flags|=128,null):(Gt(),n=i.fallback,c=a.mode,i=uc({mode:"visible",children:i.children},c),n=il(n,c,o,null),n.flags|=2,i.return=a,n.return=a,i.sibling=n,a.child=i,ml(a,e.child,null,o),i=a.child,i.memoizedState=ho(o),i.childLanes=go(e,l,o),a.memoizedState=mo,Xi(null,i));if(wt(a),hs(n)){if(l=n.nextSibling&&n.nextSibling.dataset,l)var s=l.dgst;return l=s,l!==""&&(i=Error(f(419)),i.stack="",i.digest=l,Oi({value:i,source:null,stack:null})),oc(e,a,o)}if(Be||ul(e,a,o,!1),l=(o&e.childLanes)!==0,Be||l){if(Ht.current!==null)return oc(e,a,o);if(l=Se,l!==null&&(i=ks(l,o),i!==0&&i!==c.retryLane))throw c.retryLane=i,ll(e,i),ba(l,e,i),ro;return ms(n)||Ec(),oc(e,a,o)}return ms(n)?(a.flags|=192,a.child=e.child,null):(e=c.treeContext,je=Ga(n.nextSibling),Ze=a,W=!0,At=null,Ha=!1,e!==null&&kr(a,e),a=vo(a,i.children),a.flags|=134221824,a)}function hd(e,a,t){e.lanes|=a;var l=e.alternate;l!==null&&(l.lanes|=a),Yn(e.return,a,t)}function gd(e){for(var a=null;e!==null;){var t=e.alternate;t!==null&&$n(t)===null&&(a=e),e=e.sibling}return a}function sc(e,a,t,l,i,n){var c=e.memoizedState;c===null?e.memoizedState={isBackwards:a,rendering:null,renderingStartTime:0,last:l,tail:t,tailMode:i,treeForkCount:n}:(c.isBackwards=a,c.rendering=null,c.renderingStartTime=0,c.last=l,c.tail=t,c.tailMode=i,c.treeForkCount=n)}function bo(e){var a=e.child;for(e.child=null;a!==null;){var t=a.sibling;a.sibling=e.child,e.child=a,a=t}}function po(e,a,t){var l=a.pendingProps,i=l.revealOrder,n=l.tail;l=l.children;var c=Ie.current;if(a.flags&128)return Bi(a,c),null;var o=(c&2)!==0;if(o?(c=c&1|2,a.flags|=128):c&=1,Bi(a,c),i==="backwards"&&e!==null?(bo(e),Le(e,a,l,t),bo(e)):Le(e,a,l,t),l=W?Ci:0,!o&&e!==null&&(e.flags&128)!==0)e:for(e=a.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&hd(e,t,a);else if(e.tag===19)hd(e,t,a);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===a)break e;for(;e.sibling===null;){if(e.return===null||e.return===a)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case"backwards":t=gd(a.child),t===null?(i=a.child,a.child=null):(i=t.sibling,t.sibling=null,bo(a)),sc(a,!0,i,null,n,l);break;case"unstable_legacy-backwards":for(t=null,i=a.child,a.child=null;i!==null;){if(e=i.alternate,e!==null&&$n(e)===null){a.child=i;break}e=i.sibling,i.sibling=t,t=i,i=e}sc(a,!0,t,null,n,l);break;case"together":sc(a,!1,null,null,void 0,l);break;case"independent":a.memoizedState=null;break;default:t=gd(a.child),t===null?(i=a.child,a.child=null):(i=t.sibling,t.sibling=null),sc(a,!1,i,t,n,l)}return a.child}function vd(e,a,t){var l=a.pendingProps;return Ot(a,a.type,l.value),Le(e,a,l.children,t),a.child}function pt(e,a,t){if(e!==null&&(a.dependencies=e.dependencies),Lt|=a.lanes,(t&a.childLanes)===0)if(e!==null){if(ul(e,a,t,!1),(t&a.childLanes)===0)return null}else return null;if(e!==null&&a.child!==e.child)throw Error(f(153));if(a.child!==null){for(e=a.child,t=dt(e,e.pendingProps),a.child=t,t.return=a;e.sibling!==null;)e=e.sibling,t=t.sibling=dt(e,e.pendingProps),t.return=a;t.sibling=null}return a.child}function yo(e,a){return(e.lanes&a)!==0?!0:(e=e.dependencies,!!(e!==null&&Ln(e)))}function X1(e,a,t){switch(a.tag){case 3:hn(a,a.stateNode.containerInfo),Ot(a,we,e.memoizedState.cache),nl();break;case 27:case 5:Zc(a);break;case 4:hn(a,a.stateNode.containerInfo);break;case 10:Ot(a,a.type,a.memoizedProps.value);break;case 31:if(a.memoizedState!==null)return a.flags|=128,Qu(a),null;break;case 13:var l=a.memoizedState;if(l!==null){if(l.dehydrated!==null)return wt(a),a.flags|=128,null;l=ul(e,a,t,!1);var i=a.child.childLanes;return l||(t&i)!==0?md(e,a,t):(wt(a),e=pt(e,a,t),e!==null?e.sibling:null)}wt(a);break;case 19:if(a.flags&128)return po(e,a,t);if(i=(e.flags&128)!==0,l=(t&a.childLanes)!==0,l||(ul(e,a,t,!1),l=(t&a.childLanes)!==0),i){if(l)return po(e,a,t);a.flags|=128}if(i=a.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Bi(a,Ie.current),l)break;return null;case 22:return a.lanes=0,ud(e,a,t,a.pendingProps);case 24:Ot(a,we,e.memoizedState.cache)}return pt(e,a,t)}function bd(e,a,t){if(e!==null)if(e.memoizedProps!==a.pendingProps)Be=!0;else{if(!yo(e,t)&&(a.flags&128)===0)return Be=!1,X1(e,a,t);Be=(e.flags&131072)!==0}else Be=!1,W&&(a.flags&1048576)!==0&&Kr(a,Ci,a.index);switch(a.lanes=0,a.tag){case 16:e:{var l=a.pendingProps;if(e=fl(a.elementType),a.type=e,typeof e=="function")ju(e)?(l=gl(e,l),a.tag=1,a=fd(null,a,e,l,t)):(a.tag=0,a=fo(null,a,e,l,t));else{if(e!=null){var i=e.$$typeof;if(i===A){a.tag=11,a=id(null,a,e,l,t);break e}else if(i===_e){a.tag=14,a=nd(null,a,e,l,t);break e}else if(i===xe){a.tag=10,a.type=e,a=vd(null,a,t);break e}}throw a=ue(e)||e,Error(f(306,a,""))}}return a;case 0:return fo(e,a,a.type,a.pendingProps,t);case 1:return l=a.type,i=gl(l,a.pendingProps),fd(e,a,l,i,t);case 3:e:{if(hn(a,a.stateNode.containerInfo),e===null)throw Error(f(387));l=a.pendingProps;var n=a.memoizedState;i=n.element,Bu(e,a),Gi(a,l,null,t);var c=a.memoizedState;if(l=c.cache,Ot(a,we,l),l!==n.cache&&Mu(a,[we],t,!0),wi(),l=c.element,n.isDehydrated)if(n={element:l,isDehydrated:!1,cache:c.cache},a.updateQueue.baseState=n,a.memoizedState=n,a.flags&256){a=dd(e,a,l,t);break e}else if(l!==i){i=Ma(Error(f(424)),a),Oi(i),a=dd(e,a,l,t);break e}else{switch(e=a.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(je=Ga(e.firstChild),Ze=a,W=!0,At=null,Ha=!0,t=uf(a,null,l,t),a.child=t;t;)t.flags=t.flags&-3|134221824,t=t.sibling}else{if(nl(),l===i){a=pt(e,a,t);break e}Le(e,a,l,t)}a=a.child}return a;case 26:return Jl(e,a),e===null?(t=Xm(a.type,null,a.pendingProps,null))?a.memoizedState=t:W||(a.stateNode=_m(a.type,a.pendingProps,St.current,a)):a.memoizedState=Xm(a.type,e.memoizedProps,a.pendingProps,e.memoizedState),null;case 27:return Zc(a),e===null&&W&&(l=a.stateNode=Bm(a.type,a.pendingProps,St.current),Ze=a,Ha=!0,i=je,Zt(a.type)?(gs=i,je=Ga(l.firstChild)):je=i),Le(e,a,a.pendingProps.children,t),Jl(e,a),e===null&&(a.flags|=4194304),a.child;case 5:return e===null&&W&&((i=l=je)&&(l=wg(l,a.type,a.pendingProps,Ha),l!==null?(a.stateNode=l,Ze=a,je=Ga(l.firstChild),Ha=!1,i=!0):i=!1),i||Ct(a)),Zc(a),i=a.type,n=a.pendingProps,c=e!==null?e.memoizedProps:null,l=n.children,cs(i,n)?l=null:c!==null&&cs(i,c)&&(a.flags|=32),a.memoizedState!==null&&(i=Ju(e,a,D1,null,null,t),ri._currentValue=i),Jl(e,a),Le(e,a,l,t),a.child;case 6:return e===null&&W&&((e=t=je)&&(t=Gg(t,a.pendingProps,Ha),t!==null?(a.stateNode=t,Ze=a,je=null,e=!0):e=!1),e||Ct(a)),null;case 13:return md(e,a,t);case 4:return hn(a,a.stateNode.containerInfo),l=a.pendingProps,e===null?a.child=ml(a,null,l,t):Le(e,a,l,t),a.child;case 11:return id(e,a,a.type,a.pendingProps,t);case 7:return l=a.pendingProps,Jl(e,a),Le(e,a,l,t),a.child;case 8:return Le(e,a,a.pendingProps.children,t),a.child;case 12:return Le(e,a,a.pendingProps.children,t),a.child;case 10:return vd(e,a,t);case 9:return i=a.type._context,l=a.pendingProps.children,ol(a),i=Fe(i),l=l(i),a.flags|=1,Le(e,a,l,t),a.child;case 14:return nd(e,a,a.type,a.pendingProps,t);case 15:return cd(e,a,a.type,a.pendingProps,t);case 19:return po(e,a,t);case 31:return Y1(e,a,t);case 22:return ud(e,a,t,a.pendingProps);case 24:return ol(a),l=Fe(we),e===null?(i=Hu(),i===null&&(i=Se,n=Ru(),i.pooledCache=n,n.refCount++,n!==null&&(i.pooledCacheLanes|=t),i=n),a.memoizedState={parent:l,cache:i},Gu(a),Ot(a,we,i)):((e.lanes&t)!==0&&(Bu(e,a),Gi(a,null,null,t),wi()),i=e.memoizedState,n=a.memoizedState,i.parent!==l?(i={parent:l,cache:l},a.memoizedState=i,a.lanes===0&&(a.memoizedState=a.updateQueue.baseState=i),Ot(a,we,l)):(l=n.cache,Ot(a,we,l),l!==i.cache&&Mu(a,[we],t,!0))),Le(e,a,a.pendingProps.children,t),a.child;case 30:return a.stateNode===null&&(a.stateNode={autoName:null,paired:null,clones:null,ref:null}),l=a.pendingProps,l.name!=null&&l.name!=="auto"?a.flags|=e===null?18882560:18874368:W&&Bn(a),e!==null&&e.memoizedProps.name!==l.name?a.flags|=4194816:Jl(e,a),Le(e,a,l.children,t),a.child;case 29:throw a.pendingProps}throw Error(f(156,a.tag))}function yt(e){e.flags|=4}function xo(e,a,t,l,i){var n;if((n=(e.mode&32)!==0)&&(n=t===null?Jm(a,l):Jm(a,l)&&(l.src!==t.src||l.srcSet!==t.srcSet)),n){if(e.flags|=16777216,(i&335544128)===i)if(e.stateNode.complete)e.flags|=8192;else if(Id())e.flags|=8192;else throw dl=Zn,wu}else e.flags&=-16777217}function pd(e,a){if(a.type!=="stylesheet"||(a.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Km(a))if(Id())e.flags|=8192;else throw dl=Zn,wu}function rc(e,a){a!==null&&(e.flags|=4),e.flags&16384&&(a=e.tag!==22?Zs():536870912,e.lanes|=a,Wl|=a)}function Qi(e,a){if(!W)switch(e.tailMode){case"visible":break;case"collapsed":for(var t=e.tail,l=null;t!==null;)t.alternate!==null&&(l=t),t=t.sibling;l===null?a||e.tail===null?e.tail=null:e.tail.sibling=null:l.sibling=null;break;default:for(a=e.tail,t=null;a!==null;)a.alternate!==null&&(t=a),a=a.sibling;t===null?e.tail=null:t.sibling=null}}function Ee(e){var a=e.alternate!==null&&e.alternate.child===e.child,t=0,l=0;if(a)for(var i=e.child;i!==null;)t|=i.lanes|i.childLanes,l|=i.subtreeFlags&1206910976,l|=i.flags&1206910976,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)t|=i.lanes|i.childLanes,l|=i.subtreeFlags,l|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=l,e.childLanes=t,a}function Q1(e,a,t){var l=a.pendingProps;switch(Au(a),a.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ee(a),null;case 1:return Ee(a),null;case 3:return t=a.stateNode,l=null,e!==null&&(l=e.memoizedState.cache),a.memoizedState.cache!==l&&(a.flags|=2048),gt(we),zl(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(e===null||e.child===null)&&(ql(a)?yt(a):e===null||e.memoizedState.isDehydrated&&(a.flags&256)===0||(a.flags|=1024,Ou())),Ee(a),null;case 26:var i=a.type,n=a.memoizedState;return e===null?(yt(a),n!==null?(Ee(a),pd(a,n)):(Ee(a),xo(a,i,null,l,t))):n?n!==e.memoizedState?(yt(a),Ee(a),pd(a,n)):(Ee(a),a.flags&=-16777217):(e=e.memoizedProps,e!==l&&yt(a),Ee(a),xo(a,i,e,l,t)),null;case 27:if(gn(a),t=St.current,i=a.type,e!==null&&a.stateNode!=null)e.memoizedProps!==l&&yt(a);else{if(!l){if(a.stateNode===null)throw Error(f(166));return Ee(a),a.subtreeFlags&=-33554433,null}e=Ka.current,ql(a)?$r(a):(e=Bm(i,l,t),a.stateNode=e,yt(a))}return Ee(a),a.subtreeFlags&=-33554433,null;case 5:if(gn(a),i=a.type,e!==null&&a.stateNode!=null)e.memoizedProps!==l&&yt(a);else{if(!l){if(a.stateNode===null)throw Error(f(166));return Ee(a),a.subtreeFlags&=-33554433,null}if(n=Ka.current,ql(a))$r(a);else{var c=en(St.current);switch(n){case 1:n=c.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:n=c.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":n=c.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":n=c.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":n=c.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild);break;case"select":n=typeof l.is=="string"?c.createElement("select",{is:l.is}):c.createElement("select"),l.multiple?n.multiple=!0:l.size&&(n.size=l.size);break;default:n=typeof l.is=="string"?c.createElement(i,{is:l.is}):c.createElement(i)}}n[$e]=a,n[da]=l;e:for(c=a.child;c!==null;){if(c.tag===5||c.tag===6)n.appendChild(c.stateNode);else if(c.tag!==4&&c.tag!==27&&c.child!==null){c.child.return=c,c=c.child;continue}if(c===a)break e;for(;c.sibling===null;){if(c.return===null||c.return===a)break e;c=c.return}c.sibling.return=c.return,c=c.sibling}a.stateNode=n;e:switch(ea(n,i,l),i){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}l&&yt(a)}}return Ee(a),a.subtreeFlags&=-33554433,xo(a,a.type,e===null?null:e.memoizedProps,a.pendingProps,t),null;case 6:if(e&&a.stateNode!=null)e.memoizedProps!==l&&yt(a);else{if(typeof l!="string"&&a.stateNode===null)throw Error(f(166));if(e=St.current,ql(a)){if(e=a.stateNode,t=a.memoizedProps,l=null,i=Ze,i!==null)switch(i.tag){case 27:case 5:l=i.memoizedProps}e[$e]=a,e=!!(e.nodeValue===t||l!==null&&l.suppressHydrationWarning===!0||bm(e.nodeValue,t)),e||Ct(a,!0)}else e=en(e).createTextNode(l),e[$e]=a,a.stateNode=e}return Ee(a),null;case 31:if(t=a.memoizedState,e===null||e.memoizedState!==null){if(l=ql(a),t!==null){if(e===null){if(!l)throw Error(f(318));if(e=a.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(f(557));e[$e]=a}else nl(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;Ee(a),e=!1}else t=Ou(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=t),e=!0;if(!e)return a.flags&256?(Na(a),a):(Na(a),null);if((a.flags&128)!==0)throw Error(f(558))}return Ee(a),null;case 13:if(l=a.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=ql(a),l!==null&&l.dehydrated!==null){if(e===null){if(!i)throw Error(f(318));if(i=a.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(f(317));i[$e]=a}else nl(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;Ee(a),i=!1}else i=Ou(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return a.flags&256?(Na(a),a):(Na(a),null)}return Na(a),(a.flags&128)!==0?(a.lanes=t,a):(t=l!==null,e=e!==null&&e.memoizedState!==null,t&&(l=a.child,i=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(i=l.alternate.memoizedState.cachePool.pool),n=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(n=l.memoizedState.cachePool.pool),n!==i&&(l.flags|=2048)),t!==e&&t&&(a.child.flags|=8192),rc(a,a.updateQueue),Ee(a),null);case 4:return zl(),e===null&&as(a.stateNode.containerInfo),a.flags|=67108864,Ee(a),null;case 10:return gt(a.type),Ee(a),null;case 19:if(Vu(a),l=a.memoizedState,l===null)return Ee(a),null;if(i=(a.flags&128)!==0,n=l.rendering,n===null)if(i)Qi(l,!1);else{if(De!==0||e!==null&&(e.flags&128)!==0)for(e=a.child;e!==null;){if(n=$n(e),n!==null){for(a.flags|=128,Qi(l,!1),e=n.updateQueue,a.updateQueue=e,rc(a,e),a.subtreeFlags=0,e=t,t=a.child;t!==null;)Vr(t,e),t=t.sibling;return Bi(a,Ie.current&1|2),W&&mt(a,l.treeForkCount),a.child}e=e.sibling}l.tail!==null&&ya()>Sc&&(a.flags|=128,i=!0,Qi(l,!1),a.lanes=4194304)}else{if(!i)if(e=$n(n),e!==null){if(a.flags|=128,i=!0,e=e.updateQueue,a.updateQueue=e,rc(a,e),Qi(l,!0),l.tail===null&&l.tailMode!=="collapsed"&&l.tailMode!=="visible"&&!n.alternate&&!W)return Ee(a),null}else 2*ya()-l.renderingStartTime>Sc&&t!==536870912&&(a.flags|=128,i=!0,Qi(l,!1),a.lanes=4194304);l.isBackwards?(n.sibling=a.child,a.child=n):(e=l.last,e!==null?e.sibling=n:a.child=n,l.last=n)}if(l.tail!==null){e=l.tail;e:{for(t=e;t!==null;){if(t.alternate!==null){t=!1;break e}t=t.sibling}t=!0}return l.rendering=e,l.tail=e.sibling,l.renderingStartTime=ya(),e.sibling=null,n=Ie.current,n=i?n&1|2:n&1,l.tailMode==="visible"||l.tailMode==="collapsed"||!t||W?Bi(a,n):(t=n,Ne(We,a),Ne(Ie,t),la===null&&(la=a)),W&&mt(a,l.treeForkCount),e}return Ee(a),null;case 22:case 23:return Na(a),Xu(),l=a.memoizedState!==null,e!==null?e.memoizedState!==null!==l&&(a.flags|=8192):l&&(a.flags|=8192),l?(t&536870912)!==0&&(a.flags&128)===0&&(Ee(a),a.subtreeFlags&6&&(a.flags|=8192)):Ee(a),t=a.updateQueue,t!==null&&rc(a,t.retryQueue),t=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),l=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(l=a.memoizedState.cachePool.pool),l!==t&&(a.flags|=2048),e!==null&&ke(rl),null;case 24:return t=null,e!==null&&(t=e.memoizedState.cache),a.memoizedState.cache!==t&&(a.flags|=2048),gt(we),Ee(a),null;case 25:return null;case 30:return a.flags|=33554432,Ee(a),null}throw Error(f(156,a.tag))}function V1(e,a){switch(Au(a),a.tag){case 1:return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 3:return gt(we),zl(),e=a.flags,(e&65536)!==0&&(e&128)===0?(a.flags=e&-65537|128,a):null;case 26:case 27:case 5:return gn(a),null;case 31:if(a.memoizedState!==null){if(Na(a),a.alternate===null)throw Error(f(340));nl()}return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 13:if(Na(a),e=a.memoizedState,e!==null&&e.dehydrated!==null){if(a.alternate===null)throw Error(f(340));nl()}return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 19:return Vu(a),e=a.flags,e&65536?(a.flags=e&-65537|128,e=a.memoizedState,e!==null&&(e.rendering=null,e.tail=null),a.flags|=4,a):null;case 4:return zl(),null;case 10:return gt(a.type),null;case 22:case 23:return Na(a),Xu(),e!==null&&ke(rl),e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 24:return gt(we),null;case 25:return null;default:return null}}function yd(e,a){switch(Au(a),a.tag){case 3:gt(we),zl();break;case 26:case 27:case 5:gn(a);break;case 4:zl();break;case 31:a.memoizedState!==null&&Na(a);break;case 13:Na(a);break;case 19:Vu(a);break;case 10:gt(a.type);break;case 22:case 23:Na(a),Xu(),e!==null&&ke(rl);break;case 24:gt(we)}}function Vi(e,a){try{var t=a.updateQueue,l=t!==null?t.lastEffect:null;if(l!==null){var i=l.next;t=i;do{if((t.tag&e)===e){l=void 0;var n=t.create,c=t.inst;l=n(),c.destroy=l}t=t.next}while(t!==i)}}catch(o){ge(a,a.return,o)}}function Bt(e,a,t){try{var l=a.updateQueue,i=l!==null?l.lastEffect:null;if(i!==null){var n=i.next;l=n;do{if((l.tag&e)===e){var c=l.inst,o=c.destroy;if(o!==void 0){c.destroy=void 0,i=a;var s=t,g=o;try{g()}catch(y){ge(i,s,y)}}}l=l.next}while(l!==n)}}catch(y){ge(a,a.return,y)}}function xd(e){var a=e.updateQueue;if(a!==null){var t=e.stateNode;try{sf(a,t)}catch(l){ge(e,e.return,l)}}}function _d(e,a,t){t.props=gl(e.type,e.memoizedProps),t.state=e.memoizedState;try{t.componentWillUnmount()}catch(l){ge(e,a,l)}}function Wa(e,a){try{var t=e.ref;if(t!==null){switch(e.tag){case 26:case 27:case 5:var l=e.stateNode;break;case 30:var i=e.stateNode,n=rt(e.memoizedProps,i);(i.ref===null||i.ref.name!==n)&&(i.ref=Am(n)),l=i.ref;break;case 7:if(e.stateNode===null){var c=new Ca(e);x(e.child,!1,Ug,c,void 0,void 0),e.stateNode=c}l=e.stateNode;break;default:l=e.stateNode}typeof t=="function"?e.refCleanup=t(l):t.current=l}}catch(o){ge(e,a,o)}}function Pe(e,a){var t=e.ref,l=e.refCleanup;if(t!==null)if(typeof l=="function")try{l()}catch(i){ge(e,a,i)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(i){ge(e,a,i)}else t.current=null}function fc(e,a){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&a!==null)for(var t=0;t<a.length;t++)Um(e.stateNode,a[t])}function Sd(e){for(var a=e.return;a!==null&&(So(a)&&Um(e.stateNode,a.stateNode),!_o(a));)a=a.return}function Zi(e){for(var a=e.return;a!==null&&(So(a)&&Hg(e.stateNode,a.stateNode),!_o(a));)a=a.return}function _o(e){return e.tag===5||e.tag===3||e.tag===27}function So(e){return e&&e.tag===7&&e.stateNode!==null}function zo(e){var a=e.type,t=e.memoizedProps,l=e.stateNode;try{e:switch(a){case"button":case"input":case"select":case"textarea":t.autoFocus&&l.focus();break e;case"img":t.src?l.src=t.src:t.srcSet&&(l.srcset=t.srcSet)}}catch(i){ge(e,e.return,i)}}function No(e,a,t){try{var l=e.stateNode;vg(l,e.type,t,a),l[da]=a}catch(i){ge(e,e.return,i)}}function zd(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Zt(e.type)||e.tag===4}function jo(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||zd(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Zt(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Eo(e,a,t,l){var i=e.tag;if(i===5||i===6)i=e.stateNode,a?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(i,a):(a=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.appendChild(i),t=t._reactRootContainer,t!=null||a.onclick!==null||(a.onclick=ka)),fc(e,l),oe=!0;else if(i!==4&&(i===27&&(fc(e,l),l=null,Zt(e.type)&&(t=e.stateNode,a=null)),e=e.child,e!==null))for(Eo(e,a,t,l),e=e.sibling;e!==null;)Eo(e,a,t,l),e=e.sibling}function dc(e,a,t,l){var i=e.tag;if(i===5||i===6)i=e.stateNode,a?t.insertBefore(i,a):t.appendChild(i),fc(e,l),oe=!0;else if(i!==4&&(i===27&&(fc(e,l),l=null,Zt(e.type)&&(t=e.stateNode)),e=e.child,e!==null))for(dc(e,a,t,l),e=e.sibling;e!==null;)dc(e,a,t,l),e=e.sibling}function Nd(e){var a=e.stateNode,t=e.memoizedProps;try{for(var l=e.type,i=a.attributes;i.length;)a.removeAttributeNode(i[0]);ea(a,l,t),a[$e]=e,a[da]=t}catch(n){ge(e,e.return,n)}}var mc=!1,ja=null;function jd(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(mc=!0)}var Ia=null;function Ed(){var e=Ia;return Ia=null,e}var ha=0;function Kl(e,a,t,l,i){return ha=0,Td(e.child,a,t,l,i)}function Td(e,a,t,l,i){for(var n=!1;e!==null;){if(e.tag===5){var c=e.stateNode;if(l!==null){var o=ss(c);l.push(o),o.view&&(n=!0)}else n||ss(c).view&&(n=!0);mc=!0,Em(c,ha===0?a:a+"_"+ha,t),ha++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&i||Td(e.child,a,t,l,i)&&(n=!0));e=e.sibling}return n}function Pa(e,a){for(;e!==null;)e.tag===5?Tm(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&a||Pa(e.child,a)),e=e.sibling}function hc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(hc(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var a=e.memoizedProps;if(a.name==null||a.name==="auto")throw Error(f(544));var t=a.name;a=ft(a.default,a.share),a!=="none"&&(Kl(e,t,a,null,!1)||Pa(e.child,!1))}e=e.sibling}}function To(e,a){if(e.tag===30){var t=e.stateNode,l=e.memoizedProps,i=rt(l,t),n=ft(l.default,t.paired?l.share:l.enter);n!=="none"?Kl(e,i,n,null,!1)?(hc(e),t.paired||a||ai(e,l.onEnter)):Pa(e.child,!1):hc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)To(e,a),e=e.sibling;else hc(e)}function Ao(e){if(ja!==null&&ja.size!==0){var a=ja;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.memoizedProps,l=t.name;if(l!=null&&l!=="auto"){var i=a.get(l);if(i!==void 0){var n=ft(t.default,t.share);if(n!=="none"&&(Kl(e,l,n,null,!1)?(n=e.stateNode,i.paired=n,n.paired=i,ai(e,t.onShare)):Pa(e.child,!1)),a.delete(l),a.size===0)break}}}Ao(e)}e=e.sibling}}}function Co(e){if(e.tag===30){var a=e.memoizedProps,t=rt(a,e.stateNode),l=ja!==null?ja.get(t):void 0,i=ft(a.default,l!==void 0?a.share:a.exit);i!=="none"&&(Kl(e,t,i,null,!1)?l!==void 0?(i=e.stateNode,l.paired=i,i.paired=l,ja.delete(t),ai(e,a.onShare)):ai(e,a.onExit):Pa(e.child,!1)),ja!==null&&Ao(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Co(e),e=e.sibling;else ja!==null&&Ao(e)}function Ad(e){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,t=rt(a,e.stateNode);a=ft(a.default,a.update),e.flags&=-5,a!=="none"&&Kl(e,t,a,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Ad(e);e=e.sibling}}function Oo(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.stateNode;a.paired!==null&&(a.paired=null,Pa(e.child,!1))}Oo(e)}e=e.sibling}}function gc(e){if(e.tag===30)e.stateNode.paired=null,Pa(e.child,!1),Oo(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)gc(e),e=e.sibling;else Oo(e)}function Cd(e){for(e=e.child;e!==null;)e.tag===30?Pa(e.child,!1):(e.subtreeFlags&33554432)!==0&&Cd(e),e=e.sibling}function Do(e,a,t,l,i,n,c){for(var o=!1;a!==null;){if(a.tag===5){var s=a.stateNode;if(n!==null&&ha<n.length){var g=n[ha],y=ss(s);(g.view||y.view)&&(o=!0);var z;if(z=(e.flags&4)===0)if(y.clip)z=!0;else{z=g.rect;var m=y.rect;z=z.y!==m.y||z.x!==m.x||z.height!==m.height||z.width!==m.width}z&&(e.flags|=4),y.abs?y=!g.abs:(g=g.rect,y=y.rect,y=g.height!==y.height||g.width!==y.width),y&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Em(s,ha===0?t:t+"_"+ha,i),o&&(e.flags&4)!==0||(Ia===null&&(Ia=[]),Ia.push(s,ha===0?l:l+"_"+ha,a.memoizedProps)),ha++}else(a.tag!==22||a.memoizedState===null)&&(a.tag===30&&c?e.flags|=a.flags&32:Do(e,a.child,t,l,i,n,c)&&(o=!0));a=a.sibling}return o}function Od(e,a){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,l=e.stateNode,i=rt(t,l),n=ft(t.default,t.update),c;c=e.memoizedState,e.memoizedState=null,l=e;var o=e.child;ha=0,i=Do(l,o,i,i,n,c,!1),(e.flags&4)!==0&&i&&ai(e,t.onUpdate)}else(e.subtreeFlags&33554432)!==0&&Od(e);e=e.sibling}}var Je=!1,me=!1,et=!1,Mo=!1,Dd=typeof WeakSet=="function"?WeakSet:Set,Ke=null,at=!1,Ji=!1,vc=!1,Ro=!1;function Z1(e,a,t){if(e=e.containerInfo,is=fi,e=Ur(e),pu(e)){if("selectionStart"in e)var l={start:e.selectionStart,end:e.selectionEnd};else e:{l=(l=e.ownerDocument)&&l.defaultView||window;var i=l.getSelection&&l.getSelection();if(i&&i.rangeCount!==0){l=i.anchorNode;var n=i.anchorOffset,c=i.focusNode;i=i.focusOffset;try{l.nodeType,c.nodeType}catch{l=null;break e}var o=0,s=-1,g=-1,y=0,z=0,m=e,p=null;a:for(;;){for(var E;m!==l||n!==0&&m.nodeType!==3||(s=o+n),m!==c||i!==0&&m.nodeType!==3||(g=o+i),m.nodeType===3&&(o+=m.nodeValue.length),(E=m.firstChild)!==null;)p=m,m=E;for(;;){if(m===e)break a;if(p===l&&++y===n&&(s=o),p===c&&++z===i&&(g=o),(E=m.nextSibling)!==null)break;m=p,p=m.parentNode}m=E}l=s===-1||g===-1?null:{start:s,end:g}}else l=null}l=l||{start:0,end:0}}else l=null;for(ns={focusedElem:e,selectionRange:l},fi=!1,t=(t&335544064)===t,Ke=a,a=t?9270:1024;Ke!==null;){if(e=Ke,t&&(l=e.deletions,l!==null))for(n=0;n<l.length;n++)t&&Co(l[n]);if(e.alternate===null&&(e.flags&2)!==0)t&&jd(e),bc(t);else{if(e.tag===22){if(l=e.alternate,e.memoizedState!==null){l!==null&&l.memoizedState===null&&t&&Co(l),bc(t);continue}else if(l!==null&&l.memoizedState!==null){t&&jd(e),bc(t);continue}}l=e.child,(e.subtreeFlags&a)!==0&&l!==null?(l.return=e,Ke=l):(t&&Ad(e),bc(t))}}ja=null}function bc(e){for(;Ke!==null;){var a=Ke,t=e,l=a.alternate,i=a.flags;switch(a.tag){case 0:case 11:case 15:break;case 1:if((i&1024)!==0&&l!==null){t=void 0,i=l.memoizedProps,l=l.memoizedState;var n=a.stateNode;try{var c=gl(a.type,i);t=n.getSnapshotBeforeUpdate(c,l),n.__reactInternalSnapshotBeforeUpdate=t}catch(o){ge(a,a.return,o)}}break;case 3:if((i&1024)!==0){if(l=a.stateNode.containerInfo,t=l.nodeType,t===9)ds(l);else if(t===1)switch(l.nodeName){case"HEAD":case"HTML":case"BODY":ds(l);break;default:l.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:t&&l!==null&&(t=rt(l.memoizedProps,l.stateNode),i=a.memoizedProps,i=ft(i.default,i.update),i!=="none"&&Kl(l,t,i,l.memoizedState=[],!0));break;default:if((i&1024)!==0)throw Error(f(163))}if(l=a.sibling,l!==null){l.return=a.return,Ke=l;break}Ke=a.return}}function Md(e,a,t){var l=t.flags;switch(t.tag){case 0:case 11:case 15:tt(e,t),l&4&&Vi(5,t);break;case 1:if(tt(e,t),l&4)if(e=t.stateNode,a===null)try{e.componentDidMount()}catch(c){ge(t,t.return,c)}else{var i=gl(t.type,a.memoizedProps);a=a.memoizedState;try{e.componentDidUpdate(i,a,e.__reactInternalSnapshotBeforeUpdate)}catch(c){ge(t,t.return,c)}}l&64&&xd(t),l&512&&Wa(t,t.return);break;case 3:if(tt(e,t),l&64&&(e=t.updateQueue,e!==null)){if(a=null,t.child!==null)switch(t.child.tag){case 27:case 5:a=t.child.stateNode;break;case 1:a=t.child.stateNode}try{sf(e,a)}catch(c){ge(t,t.return,c)}}break;case 27:a===null&&l&4&&Nd(t);case 26:case 5:tt(e,t),a===null&&l&4&&zo(t),l&512&&Wa(t,t.return);break;case 12:tt(e,t);break;case 31:tt(e,t),l&4&&wd(e,t);break;case 13:tt(e,t),l&4&&Gd(e,t),l&64&&(e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(t=lg.bind(null,t),Bg(e,t))));break;case 22:if(l=t.memoizedState!==null||Je,!l){var n=a!==null&&a.memoizedState!==null||me;a=Je,i=me,Je=l,(me=n)&&!i?(l=2,(t.subtreeFlags&8772)!==0&&(l|=1),Qa(e,t,l)):tt(e,t),Je=a,me=i}break;case 30:tt(e,t),l&512&&Wa(t,t.return);break;case 7:l&512&&Wa(t,t.return);default:tt(e,t)}}function Uo(e,a){for(e=e.child;e!==null;)Rd(e,a),e=e.sibling}function Rd(e,a){switch(e.tag){case 5:case 26:try{var t=e.stateNode;if(a){var l=t.style;typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"}else{var i=e.stateNode,n=e.memoizedProps.style,c=n!=null&&n.hasOwnProperty("display")?n.display:null;i.style.display=c==null||typeof c=="boolean"?"":(""+c).trim()}}catch(s){ge(e,e.return,s)}Ho(e,a);break;case 6:try{e.stateNode.nodeValue=a?"":e.memoizedProps,oe=!0}catch(s){ge(e,e.return,s)}break;case 18:try{var o=e.stateNode;a?jm(o,!0):jm(e.stateNode,!1)}catch(s){ge(e,e.return,s)}break;case 22:case 23:e.memoizedState===null&&Uo(e,a);break;default:Uo(e,a)}}function Ho(e,a){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var t=e,l=a;switch(t.tag){case 4:Rd(t,l);break e;case 22:t.memoizedState===null&&Ho(t,l);break e;default:Ho(t,l)}}e=e.sibling}}function Ud(e){var a=e.alternate;a!==null&&(e.alternate=null,Ud(a)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(a=e.stateNode,a!==null&&Sn(a)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Te=null,ga=!1;function La(e,a,t){for(t=t.child;t!==null;)Hd(e,a,t),t=t.sibling}function Hd(e,a,t){if(xa&&typeof xa.onCommitFiberUnmount=="function")try{xa.onCommitFiberUnmount(gi,t)}catch{}switch(t.tag){case 26:me||Pe(t,a),La(e,a,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&!me&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:me||Pe(t,a),Zi(t);var l=Te,i=ga;Zt(t.type)&&(Te=t.stateNode,ga=!1),La(e,a,t),qm(t.stateNode,t.type,t.memoizedProps),Te=l,ga=i;break;case 5:me||Pe(t,a),Zi(t);case 6:if(t.tag===6&&Zi(t),l=Te,i=ga,Te=null,La(e,a,t),Te=l,ga=i,Te!==null)if(ga)try{(Te.nodeType===9?Te.body:Te.nodeName==="HTML"?Te.ownerDocument.body:Te).removeChild(t.stateNode),oe=!0}catch(n){ge(t,a,n)}else try{Te.removeChild(t.stateNode),oe=!0}catch(n){ge(t,a,n)}break;case 18:Te!==null&&(ga?(e=Te,Nm(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,t.stateNode),di(e)):Nm(Te,t.stateNode));break;case 4:l=Te,i=ga,Te=t.stateNode.containerInfo,ga=!0,La(e,a,t),Te=l,ga=i;break;case 0:case 11:case 14:case 15:Bt(2,t,a),me||Bt(4,t,a),La(e,a,t);break;case 1:me||(Pe(t,a),l=t.stateNode,typeof l.componentWillUnmount=="function"&&_d(t,a,l)),La(e,a,t);break;case 21:La(e,a,t);break;case 22:me=(l=me)||t.memoizedState!==null,La(e,a,t),me=l;break;case 30:Pe(t,a),La(e,a,t);break;case 7:me||Pe(t,a),La(e,a,t);break;default:La(e,a,t)}}function wd(e,a){if(a.memoizedState===null&&(e=a.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{di(e)}catch(t){ge(a,a.return,t)}}}function Gd(e,a){if(a.memoizedState===null&&(e=a.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{di(e)}catch(t){ge(a,a.return,t)}}function J1(e){switch(e.tag){case 31:case 13:case 19:var a=e.stateNode;return a===null&&(a=e.stateNode=new Dd),a;case 22:return e=e.stateNode,a=e._retryCache,a===null&&(a=e._retryCache=new Dd),a;default:throw Error(f(435,e.tag))}}function pc(e,a){var t=J1(e);a.forEach(function(l){if(!t.has(l)){t.add(l);var i=ig.bind(null,e,l);l.then(i,i)}})}function ua(e,a,t){var l=a.deletions;if(l!==null)for(var i=0;i<l.length;i++){var n=l[i],c=e,o=a,s=o;e:for(;s!==null;){switch(s.tag){case 27:if(Zt(s.type)){Te=s.stateNode,ga=!1;break e}break;case 5:Te=s.stateNode,ga=!1;break e;case 3:case 4:Te=s.stateNode.containerInfo,ga=!0;break e}s=s.return}if(Te===null)throw Error(f(160));Hd(c,o,n),Te=null,ga=!1,c=n.alternate,c!==null&&(c.return=null),n.return=null}if(a.subtreeFlags&13886)for(a=a.child;a!==null;)Bd(a,e,t),a=a.sibling}var Xa=null;function Bd(e,a,t){var l=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(i&4&&(l=e.updateQueue,l=l!==null?l.events:null,l!==null))for(var n=0;n<l.length;n++){var c=l[n];c.ref.impl=c.nextImpl}ua(a,e,t),oa(e),i&4&&(Bt(3,e,e.return),Vi(3,e),Bt(5,e,e.return));break;case 1:ua(a,e,t),oa(e),i&512&&(me||l===null||Pe(l,l.return)),i&64&&Je&&(e=e.updateQueue,e!==null&&(a=e.callbacks,a!==null&&(t=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=t===null?a:t.concat(a))));break;case 26:if(n=Xa,ua(a,e,t),oa(e),i&512&&(me||l===null||Pe(l,l.return)),i&4)if(i=l!==null?l.memoizedState:null,t=e.memoizedState,l===null)if(t===null)if(e.stateNode===null)if(Je)e.stateNode=_m(e.type,e.memoizedProps,a.containerInfo,e);else{e:{a=e.type,t=e.memoizedProps,i=n.ownerDocument||n;a:switch(a){case"title":l=i.getElementsByTagName("title")[0],(!l||l[pi]||l[$e]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=i.createElement(a),i.head.insertBefore(l,i.querySelector("head > title"))),ea(l,a,t),l[$e]=e,Ve(l),a=l;break e;case"link":if(n=Zm("link","href",i).get(a+(t.href||""))){for(c=0;c<n.length;c++)if(l=n[c],l.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&l.getAttribute("rel")===(t.rel==null?null:t.rel)&&l.getAttribute("title")===(t.title==null?null:t.title)&&l.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){n.splice(c,1);break a}}l=i.createElement(a),ea(l,a,t),i.head.appendChild(l);break;case"meta":if(n=Zm("meta","content",i).get(a+(t.content||""))){for(c=0;c<n.length;c++)if(l=n[c],l.getAttribute("content")===(t.content==null?null:""+t.content)&&l.getAttribute("name")===(t.name==null?null:t.name)&&l.getAttribute("property")===(t.property==null?null:t.property)&&l.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&l.getAttribute("charset")===(t.charSet==null?null:t.charSet)){n.splice(c,1);break a}}l=i.createElement(a),ea(l,a,t),i.head.appendChild(l);break;default:throw Error(f(468,a))}l[$e]=e,Ve(l),a=l}e.stateNode=a}else Je||ys(n,e.type,e.stateNode);else e.stateNode=Vm(n,t,e.memoizedProps);else i!==t?(i===null?(a=l.stateNode,a===null||me||a.parentNode.removeChild(a)):i.count--,t===null?Je||ys(n,e.type,e.stateNode):Vm(n,t,e.memoizedProps)):t===null&&e.stateNode!==null&&No(e,e.memoizedProps,l.memoizedProps);break;case 27:ua(a,e,t),oa(e),i&512&&(me||l===null||Pe(l,l.return)),l!==null&&i&4&&No(e,e.memoizedProps,l.memoizedProps);break;case 5:if(n=et,et=!1,ua(a,e,t),et=n,oa(e),i&512&&(me||l===null||Pe(l,l.return)),e.flags&32){a=e.stateNode;try{Cl(a,""),oe=!0}catch(y){ge(e,e.return,y)}}i&4&&e.stateNode!=null&&(a=e.memoizedProps,No(e,a,l!==null?l.memoizedProps:a)),i&1024&&(Mo=!0);break;case 6:if(ua(a,e,t),oa(e),i&4){if(e.stateNode===null)throw Error(f(162));a=e.memoizedProps,t=e.stateNode;try{t.nodeValue=a,oe=!0}catch(y){ge(e,e.return,y)}}break;case 3:if(oe=!1,Rc=null,n=Xa,Xa=an(a.containerInfo),ua(a,e,t),Xa=n,oa(e),i&4&&l!==null&&l.memoizedState.isDehydrated)try{di(a.containerInfo)}catch(y){ge(e,e.return,y)}Mo&&(Mo=!1,qd(e)),oe=!1;break;case 4:i=et,et=Je,l=ir(),n=Xa,Xa=an(e.stateNode.containerInfo),ua(a,e,t),oa(e),Xa=n,oe&&Ji&&(vc=!0),oe=l,et=i;break;case 12:ua(a,e,t),oa(e);break;case 31:ua(a,e,t),oa(e),i&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,pc(e,a)));break;case 13:ua(a,e,t),oa(e),e.child.flags&8192&&e.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(_c=ya()),i&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,pc(e,a)));break;case 22:n=e.memoizedState!==null,c=l!==null&&l.memoizedState!==null;var o=Je,s=me,g=et;Je=o||n,et=g||n,me=s||c,ua(a,e,t),me=s,et=g,Je=o,oa(e),i&8192&&(a=e.stateNode,a._visibility=n?a._visibility&-2:a._visibility|1,!n||l===null||c||Je||me||(a=c||me,t=Je,l=me,Je=n||Je,me=a,qt(e,2),Je=t,me=l),!n&&et||Uo(e,n)),i&4&&(a=e.updateQueue,a!==null&&(t=a.retryQueue,t!==null&&(a.retryQueue=null,pc(e,t))));break;case 19:ua(a,e,t),oa(e),i&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,pc(e,a)));break;case 30:i&512&&(me||l===null||Pe(l,l.return)),i=ir(),n=Ji,c=(t&335544064)===t,o=e.memoizedProps,Ji=c&&ft(o.default,o.update)!=="none",ua(a,e,t),oa(e),c&&l!==null&&oe&&(e.flags|=4),Ji=n,oe=i;break;case 21:break;case 7:i&512&&(me||l===null||Pe(l,l.return)),l&&l.stateNode!==null&&(l.stateNode._fragmentFiber=e);default:ua(a,e,t),oa(e)}}function oa(e){var a=e.flags;if(a&2){try{for(var t,l=e.return;l!==null;){if(zd(l)){t=l;break}l=l.return}l=null;for(var i=e.return;i!==null;){if(So(i)){var n=i.stateNode;l===null?l=[n]:l.push(n)}if(_o(i))break;i=i.return}var c=l;if(t==null)throw Error(f(160));switch(t.tag){case 27:var o=t.stateNode,s=jo(e);dc(e,s,o,c);break;case 5:var g=t.stateNode;t.flags&32&&(Cl(g,""),t.flags&=-33);var y=jo(e);dc(e,y,g,c);break;case 3:case 4:var z=t.stateNode.containerInfo,m=jo(e);Eo(e,m,z,c);break;default:throw Error(f(161))}}catch(p){ge(e,e.return,p)}e.flags&=-3}a&4096&&(e.flags&=-4097)}function qd(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var a=e;qd(a),a.tag===5&&a.flags&1024&&(a=a.stateNode,fi=!0,a.reset(),fi=!1),e=e.sibling}}function kl(e,a){if(a.subtreeFlags&9270)for(a=a.child;a!==null;)Yd(a,e),a=a.sibling;else Od(a)}function Yd(e,a){var t=e.alternate;if(t===null)To(e,!1);else switch(e.tag){case 3:if(Ro=at=!1,Ed(),kl(a,e),!at&&!vc){if(e=Ia,e!==null)for(var l=0;l<e.length;l+=3){t=e[l];var i=e[l+1];Tm(t,e[l+2]),t=t.ownerDocument.documentElement,t!==null&&t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+i+")"})}e=a.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Ro=!0}Ia=null;break;case 5:kl(a,e);break;case 4:l=at,at=!1,kl(a,e),at&&(vc=!0),at=l;break;case 22:e.memoizedState===null&&(t.memoizedState!==null?To(e,!1):kl(a,e));break;case 30:l=at,i=Ed(),at=!1,kl(a,e),at&&(e.flags|=4);var n=e.memoizedProps,c=e.stateNode;a=rt(n,c),c=rt(t.memoizedProps,c);var o=ft(n.default,n.update);o==="none"?a=!1:(n=t.memoizedState,t.memoizedState=null,t=e.child,ha=0,a=Do(e,t,a,c,o,n,!0),ha!==(n===null?0:n.length)&&(e.flags|=32)),(e.flags&4)!==0&&a?(ai(e,e.memoizedProps.onUpdate),Ia=i):i!==null&&(i.push.apply(i,Ia),Ia=i),at=(e.flags&32)!==0?!0:l;break;default:kl(a,e)}}function tt(e,a){if(a.subtreeFlags&8772)for(a=a.child;a!==null;)Md(e,a.alternate,a),a=a.sibling}function qt(e,a){for(e=e.child;e!==null;){var t=e,l=a;switch(t.tag){case 0:case 11:case 14:case 15:Bt(4,t,t.return),qt(t,l);break;case 1:Pe(t,t.return);var i=t.stateNode;typeof i.componentWillUnmount=="function"&&_d(t,t.return,i),qt(t,l);break;case 27:(l&2)!==0&&qm(t.stateNode,t.type,t.memoizedProps);case 5:Pe(t,t.return),t.tag!==5&&t.tag!==27||Zi(t),qt(t,l);break;case 6:Zi(t);break;case 26:Pe(t,t.return),i=t.stateNode,t.memoizedState!==null||i===null||me||i.parentNode.removeChild(i),qt(t,l);break;case 22:t.memoizedState===null&&qt(t,l);break;case 30:Pe(t,t.return),qt(t,l);break;case 7:Pe(t,t.return);default:qt(t,l)}e=e.sibling}}function Qa(e,a,t){for(t=(a.subtreeFlags&8772)!==0?t:t&-2,a=a.child;a!==null;){var l=a.alternate,i=e,n=a,c=n.flags,o=(t&1)!==0;switch(n.tag){case 0:case 11:case 15:Qa(i,n,t),Vi(4,n);break;case 1:if(Qa(i,n,t),l=n,i=l.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(y){ge(l,l.return,y)}if(l=n,i=l.updateQueue,i!==null){var s=l.stateNode;try{var g=i.shared.hiddenCallbacks;if(g!==null)for(i.shared.hiddenCallbacks=null,i=0;i<g.length;i++)of(g[i],s)}catch(y){ge(l,l.return,y)}}o&&c&64&&xd(n),Wa(n,n.return);break;case 27:(t&2)!==0&&Nd(n);case 5:n.tag!==5&&n.tag!==27||Sd(n),Qa(i,n,t),o&&l===null&&c&4&&zo(n),Wa(n,n.return);break;case 6:Sd(n);break;case 26:s=n.stateNode,n.memoizedState!==null||s===null||Je||ys(an(s.ownerDocument),n.type,s),Qa(i,n,t),o&&l===null&&c&4&&zo(n),Wa(n,n.return);break;case 12:Qa(i,n,t);break;case 31:Qa(i,n,t),o&&c&4&&wd(i,n);break;case 13:Qa(i,n,t),o&&c&4&&Gd(i,n);break;case 22:n.memoizedState===null&&Qa(i,n,t),Wa(n,n.return);break;case 30:Qa(i,n,t),Wa(n,n.return);break;case 7:Wa(n,n.return);default:Qa(i,n,t)}a=a.sibling}}function wo(e,a){var t=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),e=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(e=a.memoizedState.cachePool.pool),e!==t&&(e!=null&&e.refCount++,t!=null&&Di(t))}function Go(e,a){e=null,a.alternate!==null&&(e=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==e&&(a.refCount++,e!=null&&Di(e))}function wa(e,a,t,l){var i=(t&335544064)===t;if(a.subtreeFlags&(i?10262:10256))for(a=a.child;a!==null;)Ld(e,a,t,l),a=a.sibling;else i&&Cd(a)}function Ld(e,a,t,l){var i=(t&335544064)===t;i&&a.alternate===null&&a.return!==null&&a.return.alternate!==null&&gc(a);var n=a.flags;switch(a.tag){case 0:case 11:case 15:wa(e,a,t,l),n&2048&&Vi(9,a);break;case 1:wa(e,a,t,l);break;case 3:wa(e,a,t,l),i&&Ro&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),n&2048&&(n=null,a.alternate!==null&&(n=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==n&&(a.refCount++,n!=null&&Di(n)));break;case 12:if(n&2048){wa(e,a,t,l),n=a.stateNode;try{var c=a.memoizedProps,o=c.id,s=c.onPostCommit;typeof s=="function"&&s(o,a.alternate===null?"mount":"update",n.passiveEffectDuration,-0)}catch(g){ge(a,a.return,g)}}else wa(e,a,t,l);break;case 31:wa(e,a,t,l);break;case 13:wa(e,a,t,l);break;case 23:break;case 22:c=a.stateNode,o=a.alternate,a.memoizedState!==null?(i&&o!==null&&o.memoizedState===null&&gc(o),c._visibility&2?wa(e,a,t,l):Ki(e,a)):(i&&o!==null&&o.memoizedState!==null&&gc(a),c._visibility&2?wa(e,a,t,l):(c._visibility|=2,$l(e,a,t,l,(a.subtreeFlags&10256)!==0||!1))),n&2048&&wo(o,a);break;case 24:wa(e,a,t,l),n&2048&&Go(a.alternate,a);break;case 30:i&&(n=a.alternate,n!==null&&(Pa(n.child,!0),Pa(a.child,!0))),wa(e,a,t,l);break;default:wa(e,a,t,l)}}function $l(e,a,t,l,i){for(i=i&&((a.subtreeFlags&10256)!==0||!1),a=a.child;a!==null;){var n=e,c=a,o=t,s=l,g=c.flags;switch(c.tag){case 0:case 11:case 15:$l(n,c,o,s,i),Vi(8,c);break;case 23:break;case 22:var y=c.stateNode;c.memoizedState!==null?y._visibility&2?$l(n,c,o,s,i):Ki(n,c):(y._visibility|=2,$l(n,c,o,s,i)),i&&g&2048&&wo(c.alternate,c);break;case 24:$l(n,c,o,s,i),i&&g&2048&&Go(c.alternate,c);break;default:$l(n,c,o,s,i)}a=a.sibling}}function Ki(e,a){if(a.subtreeFlags&10256)for(a=a.child;a!==null;){var t=e,l=a,i=l.flags;switch(l.tag){case 22:Ki(t,l),i&2048&&wo(l.alternate,l);break;case 24:Ki(t,l),i&2048&&Go(l.alternate,l);break;default:Ki(t,l)}a=a.sibling}}var vl=8192;function bl(e,a,t){if(e.subtreeFlags&vl)for(e=e.child;e!==null;)Xd(e,a,t),e=e.sibling}function Xd(e,a,t){switch(e.tag){case 26:bl(e,a,t),e.flags&vl&&(e.memoizedState!==null?Ig(t,Xa,e.memoizedState,e.memoizedProps):(e=e.stateNode,(a&335544128)===a&&$m(t,e)));break;case 5:bl(e,a,t),e.flags&vl&&(e=e.stateNode,(a&335544128)===a&&$m(t,e));break;case 3:case 4:var l=Xa;Xa=an(e.stateNode.containerInfo),bl(e,a,t),Xa=l;break;case 22:e.memoizedState===null&&(l=e.alternate,l!==null&&l.memoizedState!==null?(l=vl,vl=16777216,bl(e,a,t),vl=l):bl(e,a,t));break;case 30:if((e.flags&vl)!==0&&(l=e.memoizedProps.name,l!=null&&l!=="auto")){var i=e.stateNode;i.paired=null,ja===null&&(ja=new Map),ja.set(l,i)}bl(e,a,t);break;default:bl(e,a,t)}}function Qd(e){var a=e.alternate;if(a!==null&&(e=a.child,e!==null)){a.child=null;do a=e.sibling,e.sibling=null,e=a;while(e!==null)}}function ki(e){var a=e.deletions;if((e.flags&16)!==0){if(a!==null)for(var t=0;t<a.length;t++){var l=a[t];Ke=l,Zd(l,e)}Qd(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Vd(e),e=e.sibling}function Vd(e){switch(e.tag){case 0:case 11:case 15:ki(e),e.flags&2048&&Bt(9,e,e.return);break;case 3:ki(e);break;case 12:ki(e);break;case 22:var a=e.stateNode;e.memoizedState!==null&&a._visibility&2&&(e.return===null||e.return.tag!==13)?(a._visibility&=-3,yc(e)):ki(e);break;default:ki(e)}}function yc(e){var a=e.deletions;if((e.flags&16)!==0){if(a!==null)for(var t=0;t<a.length;t++){var l=a[t];Ke=l,Zd(l,e)}Qd(e)}for(e=e.child;e!==null;){switch(a=e,a.tag){case 0:case 11:case 15:Bt(8,a,a.return),yc(a);break;case 22:t=a.stateNode,t._visibility&2&&(t._visibility&=-3,yc(a));break;default:yc(a)}e=e.sibling}}function Zd(e,a){for(;Ke!==null;){var t=Ke;switch(t.tag){case 0:case 11:case 15:Bt(8,t,a);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var l=t.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:Di(t.memoizedState.cache)}if(l=t.child,l!==null)l.return=t,Ke=l;else e:for(t=e;Ke!==null;){l=Ke;var i=l.sibling,n=l.return;if(Ud(l),l===t){Ke=null;break e}if(i!==null){i.return=n,Ke=i;break e}Ke=n}}}var K1={getCacheForType:function(e){var a=Fe(we),t=a.data.get(e);return t===void 0&&(t=e(),a.data.set(e,t)),t},cacheSignal:function(){return Fe(we).controller.signal}},k1=typeof WeakMap=="function"?WeakMap:Map,re=0,Se=null,P=null,ae=0,he=0,Ea=null,Yt=!1,Fl=!1,Bo=!1,xt=0,De=0,Lt=0,pl=0,xc=0,Ta=0,Wl=0,$i=null,va=null,qo=!1,_c=0,Jd=0,Sc=1/0,zc=null,Xt=null,Ae=0,Va=null,yl=null,lt=0,Yo=0,Lo=null,Kd=null,Il=null,Pl=null,ei=null,Fi=0,Nc=null;function Aa(){return(re&2)!==0&&ae!==0?ae&-ae:R.T!==null?Wo():$s()}function kd(){if(Ta===0)if((ae&536870912)===0||W){var e=pn;pn<<=1,(pn&3932160)===0&&(pn=262144),Ta=e}else Ta=536870912;return e=We.current,e!==null&&(e.flags|=32),Ta}function ai(e,a){if(a!=null){var t=e.stateNode,l=t.ref;l===null&&(l=t.ref=Am(rt(e.memoizedProps,t))),Pl===null&&(Pl=[]),Pl.push(a.bind(null,l))}}function ba(e,a,t){(e===Se&&(he===2||he===9)||e.cancelPendingCommit!==null)&&(ti(e,0),Qt(e,ae,Ta,!1)),bi(e,t),((re&2)===0||e!==Se)&&(e===Se&&((re&2)===0&&(pl|=t),De===4&&Qt(e,ae,Ta,!1)),it(e))}function $d(e,a,t){if((re&6)!==0)throw Error(f(327));var l=!t&&(a&127)===0&&(a&e.expiredLanes)===0||vi(e,a),i=l?W1(e,a):Qo(e,a,!0),n=l;do{if(i===0){Fl&&!l&&Qt(e,a,0,!1);break}else{if(t=e.current.alternate,n&&!$1(t)){i=Qo(e,a,!1),n=!1;continue}if(i===2){if(n=a,e.errorRecoveryDisabledLanes&n)var c=0;else c=e.pendingLanes&-536870913,c=c!==0?c:c&536870912?536870912:0;if(c!==0){a=c;e:{var o=e;i=$i;var s=o.current.memoizedState.isDehydrated;if(s&&(ti(o,c).flags|=256),c=Qo(o,c,!1),c!==2&&c!==6){if(Bo&&!s){o.errorRecoveryDisabledLanes|=n,pl|=n,i=4;break e}n=va,va=i,n!==null&&(va===null?va=n:va.push.apply(va,n))}i=c}if(n=!1,i!==2)continue}}if(i===1){ti(e,0),Qt(e,a,0,!0);break}e:{switch(l=e,n=i,n){case 0:case 1:throw Error(f(345));case 4:if((a&4194048)!==a&&(a&62914560)!==a)break;case 6:Qt(l,a,Ta,!Yt);break e;case 2:va=null;break;case 3:case 5:break;default:throw Error(f(329))}if((a&62914560)===a&&(i=_c+300-ya(),10<i)){if(Qt(l,a,Ta,!Yt),xn(l,0,!0)!==0)break e;lt=a,l.timeoutHandle=os(Fd.bind(null,l,t,va,zc,qo,a,Ta,pl,Wl,Yt,n,"Throttled",-0,0),i);break e}Fd(l,t,va,zc,qo,a,Ta,pl,Wl,Yt,n,null,-0,0)}}break}while(!0);it(e)}function Fd(e,a,t,l,i,n,c,o,s,g,y,z,m,p){e.timeoutHandle=-1;var E=a.subtreeFlags,M=(n&335544064)===n;if(z=null,(M||E&8192||(E&16785408)===16785408)&&(z={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ka},ja=null,Xd(a,n,z),M&&(E=z,M=e.containerInfo,M=(M.nodeType===9?M:M.ownerDocument).__reactViewTransition,M!=null&&(E.count++,E.waitingForViewTransition=!0,E=nn.bind(E),M.finished.then(E,E))),E=(n&62914560)===n?_c-ya():(n&4194048)===n?Jd-ya():0,E=Pg(z,E),E!==null)){lt=n,e.cancelPendingCommit=E(im.bind(null,e,a,n,t,l,i,c,o,s,g,y,z,null,m,p)),Qt(e,n,c,!g);return}im(e,a,n,t,l,i,c,o,s,g,y,z)}function $1(e){for(var a=e;;){var t=a.tag;if((t===0||t===11||t===15)&&a.flags&16384&&(t=a.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var l=0;l<t.length;l++){var i=t[l],n=i.getSnapshot;i=i.value;try{if(!za(n(),i))return!1}catch{return!1}}if(t=a.child,a.subtreeFlags&16384&&t!==null)t.return=a,a=t;else{if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return!0;a=a.return}a.sibling.return=a.return,a=a.sibling}}return!0}function Qt(e,a,t,l){a=Vs(e,a),a&=~xc,a&=~pl,e.suspendedLanes|=a,e.pingedLanes&=~a,l&&(e.warmLanes|=a),l=e.expirationTimes;for(var i=a;0<i;){var n=31-_a(i),c=1<<n;l[n]=-1,i&=~c}t!==0&&Js(e,t,a)}function jc(){return(re&6)===0?(Wi(0),!1):!0}function Xo(){if(P!==null){if(he===0)var e=P.return;else e=P,ht=cl=null,$u(e),Xl=null,Ui=0,e=P;for(;e!==null;)yd(e.alternate,e),e=e.return;P=null}}function ti(e,a){var t=e.timeoutHandle;return t!==-1&&(e.timeoutHandle=-1,yg(t)),t=e.cancelPendingCommit,t!==null&&(e.cancelPendingCommit=null,t()),lt=0,Xo(),Se=e,P=t=dt(e.current,null),ae=a,he=0,Ea=null,Yt=!1,Fl=vi(e,a),Bo=!1,Wl=Ta=xc=pl=Lt=De=0,va=$i=null,qo=!1,xt=Vs(e,a),Rn(),t}function Wd(e,a){$=null,R.H=ic,a===Ll||a===Vn?(a=lf(),he=3):a===wu?(a=lf(),he=4):he=a===ro?8:a!==null&&typeof a=="object"&&typeof a.then=="function"?6:1,Ea=a,P===null&&(De=1,nc(e,Ma(a,e.current)))}function Id(){var e=We.current;return e===null?!0:(ae&4194048)===ae?la===null:(ae&62914560)===ae||(ae&536870912)!==0?e===la:!1}function Pd(){var e=R.H;return R.H=ic,e===null?ic:e}function em(){var e=R.A;return R.A=K1,e}function Ec(){De=4,Yt||(ae&4194048)!==ae&&We.current!==null||(Fl=!0),(Lt&134217727)===0&&(pl&134217727)===0||Se===null||Qt(Se,ae,Ta,!1)}function Qo(e,a,t){var l=re;re|=2;var i=Pd(),n=em();(Se!==e||ae!==a)&&(zc=null,ti(e,a)),a=!1;var c=De;e:do try{if(he!==0&&P!==null){var o=P,s=Ea;switch(he){case 8:Xo(),c=6;break e;case 3:case 2:case 9:case 6:We.current===null&&(a=!0);var g=he;if(he=0,Ea=null,li(e,o,s,g),t&&Fl){c=0;break e}break;default:g=he,he=0,Ea=null,li(e,o,s,g)}}F1(),c=De;break}catch(y){Wd(e,y)}while(!0);return a&&e.shellSuspendCounter++,ht=cl=null,re=l,R.H=i,R.A=n,P===null&&(Se=null,ae=0,Rn()),c}function F1(){for(;P!==null;)am(P)}function W1(e,a){var t=re;re|=2;var l=Pd(),i=em();Se!==e||ae!==a?(zc=null,Sc=ya()+500,ti(e,a)):Fl=vi(e,a);e:do try{if(he!==0&&P!==null){a=P;var n=Ea;a:switch(he){case 1:he=0,Ea=null,li(e,a,n,1);break;case 2:case 9:if(af(n)){he=0,Ea=null,tm(a);break}a=function(){he!==2&&he!==9||Se!==e||(he=7),it(e)},n.then(a,a);break e;case 3:he=7;break e;case 4:he=5;break e;case 7:af(n)?(he=0,Ea=null,tm(a)):(he=0,Ea=null,li(e,a,n,7));break;case 5:var c=null;switch(P.tag){case 26:c=P.memoizedState;case 5:case 27:var o=P;if(c?Km(c):o.stateNode.complete){he=0,Ea=null;var s=o.sibling;if(s!==null)P=s;else{var g=o.return;g!==null?(P=g,Tc(g)):P=null}break a}}he=0,Ea=null,li(e,a,n,5);break;case 6:he=0,Ea=null,li(e,a,n,6);break;case 8:Xo(),De=6;break e;default:throw Error(f(462))}}I1();break}catch(y){Wd(e,y)}while(!0);return ht=cl=null,R.H=l,R.A=i,re=t,P!==null?0:(Se=null,ae=0,Rn(),De)}function I1(){for(;P!==null&&!gh();)am(P)}function am(e){var a=bd(e.alternate,e,xt);e.memoizedProps=e.pendingProps,a===null?Tc(e):P=a}function tm(e){var a=e,t=a.alternate;switch(a.tag){case 15:case 0:a=rd(t,a,a.pendingProps,a.type,void 0,ae);break;case 11:a=rd(t,a,a.pendingProps,a.type.render,a.ref,ae);break;case 5:$u(a);var l=a;l===Ze&&(W?(qn(l),l.tag===5&&l.stateNode!=null&&(je=l.stateNode)):(qn(l),W=!0));default:yd(t,a),a=P=Vr(a,xt),a=bd(t,a,xt)}e.memoizedProps=e.pendingProps,a===null?Tc(e):P=a}function li(e,a,t,l){ht=cl=null,$u(a),Xl=null,Ui=0;var i=a.return;try{if(q1(e,i,a,t,ae)){De=1,nc(e,Ma(t,e.current)),P=null;return}}catch(n){if(i!==null)throw P=i,n;De=1,nc(e,Ma(t,e.current)),P=null;return}a.flags&32768?(W||l===1?e=!0:Fl||(ae&536870912)!==0?e=!1:(Yt=e=!0,(l===2||l===9||l===3||l===6)&&(l=We.current,l!==null&&l.tag===13&&(l.flags|=16384))),lm(a,e)):Tc(a)}function Tc(e){var a=e;do{if((a.flags&32768)!==0){lm(a,Yt);return}e=a.return;var t=Q1(a.alternate,a,xt);if(t!==null){P=t;return}if(a=a.sibling,a!==null){P=a;return}P=a=e}while(a!==null);De===0&&(De=5)}function lm(e,a){do{var t=V1(e.alternate,e);if(t!==null){t.flags&=32767,P=t;return}if(t=e.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!a&&(e=e.sibling,e!==null)){P=e;return}P=e=t}while(e!==null);De=6,P=null}function im(e,a,t,l,i,n,c,o,s,g,y,z){e.cancelPendingCommit=null;do Ac();while(Ae!==0);if((re&6)!==0)throw Error(f(327));if(a!==null){if(a===e.current)throw Error(f(177));e===Se&&(P=Se=null,ae=0),yl=a,Va=e,lt=t,Lo=i,Kd=l,P1(e,a,t,c,o,s,z)}}function P1(e,a,t,l,i,n,c){var o=a.lanes|a.childLanes;if(Yo=o,o|=zu,jh(e,t,o,l,i,n),Pl=null,(t&335544064)===t?(ei=T1(e),l=10262):(ei=null,l=10256),(a.subtreeFlags&l)!==0||(a.flags&l)!==0?(e.callbackNode=null,e.callbackPriority=0,ng(vn,function(){return Ko(),null})):(e.callbackNode=null,e.callbackPriority=0),mc=!1,l=(a.flags&13878)!==0,(a.subtreeFlags&13878)!==0||l){l=R.T,R.T=null,i=Z.p,Z.p=2,n=re,re|=4;try{Z1(e,a,t)}finally{re=n,Z.p=i,R.T=l}}Ae=1,mc?Il=jg(c,e.containerInfo,ei,Vo,Zo,ag,Jo,Ko,eg):(Vo(),Zo(),Jo())}function eg(e){if(Ae!==0){var a=Va.onRecoverableError;a(e,{componentStack:null})}}function ag(){Ae===3&&(Ae=0,Yd(yl,Va),Ae=4)}function Vo(){if(Ae===1){Ae=0;var e=Va,a=yl,t=lt,l=(a.flags&13878)!==0;if((a.subtreeFlags&13878)!==0||l){l=R.T,R.T=null;var i=Z.p;Z.p=2;var n=re;re|=4;try{Ji=vc=!1,Bd(a,e,t),t=ns;var c=Ur(e.containerInfo),o=t.focusedElem,s=t.selectionRange;if(c!==o&&o&&o.ownerDocument&&Rr(o.ownerDocument.documentElement,o)){if(s!==null&&pu(o)){var g=s.start,y=s.end;if(y===void 0&&(y=g),"selectionStart"in o)o.selectionStart=g,o.selectionEnd=Math.min(y,o.value.length);else{var z=o.ownerDocument||document,m=z&&z.defaultView||window;if(m.getSelection){var p=m.getSelection(),E=o.textContent.length,M=Math.min(s.start,E),F=s.end===void 0?M:Math.min(s.end,E);!p.extend&&M>F&&(c=F,F=M,M=c);var h=Mr(o,M),r=Mr(o,F);if(h&&r&&(p.rangeCount!==1||p.anchorNode!==h.node||p.anchorOffset!==h.offset||p.focusNode!==r.node||p.focusOffset!==r.offset)){var b=z.createRange();b.setStart(h.node,h.offset),p.removeAllRanges(),M>F?(p.addRange(b),p.extend(r.node,r.offset)):(b.setEnd(r.node,r.offset),p.addRange(b))}}}}for(z=[],p=o;p=p.parentNode;)p.nodeType===1&&z.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<z.length;o++){var S=z[o];S.element.scrollLeft=S.left,S.element.scrollTop=S.top}}fi=!!is,ns=is=null}finally{re=n,Z.p=i,R.T=l}}e.current=a,Ae=2}}function Zo(){if(Ae===2){Ae=0;var e=Va,a=yl,t=(a.flags&8772)!==0;if((a.subtreeFlags&8772)!==0||t){t=R.T,R.T=null;var l=Z.p;Z.p=2;var i=re;re|=4;try{Md(e,a.alternate,a)}finally{re=i,Z.p=l,R.T=t}}Ae=3}}function Jo(){if(Ae===4||Ae===3){Ae=0;var e=Il;Il=null,vh();var a=Va,t=yl,l=lt,i=Kd,n=(l&335544064)===l?10262:10256;if((t.subtreeFlags&n)!==0||(t.flags&n)!==0?Ae=5:(Ae=0,yl=Va=null,nm(a,a.pendingLanes)),n=a.pendingLanes,n===0&&(Xt=null),eu(l),t=t.stateNode,xa&&typeof xa.onCommitFiberRoot=="function")try{xa.onCommitFiberRoot(gi,t,void 0,(t.current.flags&128)===128)}catch{}if(i!==null){t=R.T,n=Z.p,Z.p=2,R.T=null;try{for(var c=a.onRecoverableError,o=0;o<i.length;o++){var s=i[o];c(s.value,{componentStack:s.stack})}}finally{R.T=t,Z.p=n}}if(i=Pl,c=ei,ei=null,i!==null&&(Pl=null,c===null&&(c=[]),e!==null))for(s=0;s<i.length;s++)t=(0,i[s])(c),t!==void 0&&e.finished.finally(t);(lt&3)!==0&&Ac(),it(a),n=a.pendingLanes,(l&261930)!==0&&(n&42)!==0?a===Nc?Fi++:(Fi=0,Nc=a):(Fi=0,Nc=null),Wi(0)}}function nm(e,a){(e.pooledCacheLanes&=a)===0&&(a=e.pooledCache,a!=null&&(e.pooledCache=null,Di(a)))}function Ac(){return Il!==null&&(Il.skipTransition(),Il=null),Vo(),Zo(),Jo(),Ko()}function Ko(){if(Ae!==5)return!1;var e=Va,a=Yo;Yo=0;var t=eu(lt),l=R.T,i=Z.p;try{Z.p=32>t?32:t,R.T=null,t=Lo,Lo=null;var n=Va,c=lt;if(Ae=0,yl=Va=null,lt=0,(re&6)!==0)throw Error(f(331));var o=re;if(re|=4,Vd(n.current),Ld(n,n.current,c,t),re=o,Wi(0,!1),xa&&typeof xa.onPostCommitFiberRoot=="function")try{xa.onPostCommitFiberRoot(gi,n)}catch{}return!0}finally{Z.p=i,R.T=l,nm(e,a)}}function cm(e,a,t){a=Ma(t,a),a=so(e.stateNode,a,2),e=Ut(e,a,2),e!==null&&(bi(e,2),it(e))}function ge(e,a,t){if(e.tag===3)cm(e,e,t);else for(;a!==null;){if(a.tag===3){cm(a,e,t);break}else if(a.tag===1){var l=a.stateNode;if(typeof a.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(Xt===null||!Xt.has(l))){e=Ma(t,e),t=td(2),l=Ut(a,t,2),l!==null&&(ld(t,l,a,e),bi(l,2),it(l));break}}a=a.return}}function ko(e,a,t){var l=e.pingCache;if(l===null){l=e.pingCache=new k1;var i=new Set;l.set(a,i)}else i=l.get(a),i===void 0&&(i=new Set,l.set(a,i));i.has(t)||(Bo=!0,i.add(t),e=tg.bind(null,e,a,t),a.then(e,e))}function tg(e,a,t){var l=e.pingCache;l!==null&&l.delete(a),e.pingedLanes|=e.suspendedLanes&t,e.warmLanes&=~t,Se===e&&(ae&t)===t&&((De===4||De===3&&(ae&62914560)===ae&&300>ya()-_c)&&(re&2)===0?ti(e,0):xc|=t,Wl===ae&&(Wl=0)),it(e)}function um(e,a){a===0&&(a=Zs()),e=ll(e,a),e!==null&&(bi(e,a),it(e))}function lg(e){var a=e.memoizedState,t=0;a!==null&&(t=a.retryLane),um(e,t)}function ig(e,a){var t=0;switch(e.tag){case 31:case 13:var l=e.stateNode,i=e.memoizedState;i!==null&&(t=i.retryLane);break;case 19:l=e.stateNode;break;case 22:l=e.stateNode._retryCache;break;default:throw Error(f(314))}l!==null&&l.delete(a),um(e,t)}function ng(e,a){return Fc(e,a)}var ii=null,ni=null,$o=!1,Cc=!1,Fo=!1,Vt=0;function it(e){e!==ni&&e.next===null&&(ni===null?ii=ni=e:ni=ni.next=e),Cc=!0,$o||($o=!0,ug())}function Wi(e,a){if(!Fo&&Cc){Fo=!0;do for(var t=!1,l=ii;l!==null;){if(e!==0){var i=l.pendingLanes;if(i===0)var n=0;else{var c=l.suspendedLanes,o=l.pingedLanes;n=(1<<31-_a(42|e)+1)-1,n&=i&~(c&~o),n=n&201326741?n&201326741|1:n?n|2:0}n!==0&&(t=!0,fm(l,n))}else n=ae,n=xn(l,l===Se?n:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(n&3)===0||vi(l,n)||(t=!0,fm(l,n));l=l.next}while(t);Fo=!1}}function cg(){om()}function om(){Cc=$o=!1;var e=0;Vt!==0&&pg()&&(e=Vt);for(var a=ya(),t=null,l=ii;l!==null;){var i=l.next,n=sm(l,a);n===0?(l.next=null,t===null?ii=i:t.next=i,i===null&&(ni=t)):(t=l,(e!==0||(n&3)!==0)&&(Cc=!0)),l=i}Ae!==0&&Ae!==5||Wi(e),Vt!==0&&(Vt=0)}function sm(e,a){for(var t=e.suspendedLanes,l=e.pingedLanes,i=e.expirationTimes,n=e.pendingLanes&-62914561;0<n;){var c=31-_a(n),o=1<<c,s=i[c];s===-1?((o&t)===0||(o&l)!==0)&&(i[c]=Nh(o,a)):s<=a&&(e.expiredLanes|=o),n&=~o}if(a=Se,t=ae,t=xn(e,e===a?t:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l=e.callbackNode,t===0||e===a&&(he===2||he===9)||e.cancelPendingCommit!==null)return l!==null&&l!==null&&Wc(l),e.callbackNode=null,e.callbackPriority=0;if((t&3)===0||vi(e,t)){if(a=t&-t,a===e.callbackPriority)return a;switch(l!==null&&Wc(l),eu(t)){case 2:case 8:t=Xs;break;case 32:t=vn;break;case 268435456:t=Qs;break;default:t=vn}return l=rm.bind(null,e),t=Fc(t,l),e.callbackPriority=a,e.callbackNode=t,a}return l!==null&&l!==null&&Wc(l),e.callbackPriority=2,e.callbackNode=null,2}function rm(e,a){if(Ae!==0&&Ae!==5)return e.callbackNode=null,e.callbackPriority=0,null;var t=e.callbackNode;if(Ac()&&e.callbackNode!==t)return null;var l=ae;return l=xn(e,e===Se?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l===0?null:($d(e,l,a),sm(e,ya()),e.callbackNode!=null&&e.callbackNode===t?rm.bind(null,e):null)}function fm(e,a){if(Ac())return null;$d(e,a,!0)}function ug(){xg(function(){(re&6)!==0?Fc(Ls,cg):om()})}function Wo(){if(Vt===0){var e=sl;e===0&&(e=bn,bn<<=1,(bn&261888)===0&&(bn=256)),Vt=e}return Vt}function dm(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:jn(e)}function og(e,a,t,l,i){if(a==="submit"&&t&&t.stateNode===i){var n=dm((i[da]||null).action),c=l.submitter;c&&(a=(a=c[da]||null)?dm(a.formAction):c.getAttribute("formAction"),a!==null&&(n=a,c=null));var o=new Cn("action","action",null,l,i);e.push({event:o,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(Vt!==0){var s=new FormData(i,c);io(t,{pending:!0,data:s,method:i.method,action:n},null,s)}}else typeof n=="function"&&(o.preventDefault(),s=new FormData(i,c),io(t,{pending:!0,data:s,method:i.method,action:n},n,s))},currentTarget:i}]})}}for(var Io=0;Io<Su.length;Io++){var Po=Su[Io],sg=Po.toLowerCase(),rg=Po[0].toUpperCase()+Po.slice(1);Ya(sg,"on"+rg)}Ya(Gr,"onAnimationEnd"),Ya(Br,"onAnimationIteration"),Ya(qr,"onAnimationStart"),Ya("dblclick","onDoubleClick"),Ya("focusin","onFocus"),Ya("focusout","onBlur"),Ya(y1,"onTransitionRun"),Ya(x1,"onTransitionStart"),Ya(_1,"onTransitionCancel"),Ya(Yr,"onTransitionEnd"),Tl("onMouseEnter",["mouseout","mouseover"]),Tl("onMouseLeave",["mouseout","mouseover"]),Tl("onPointerEnter",["pointerout","pointerover"]),Tl("onPointerLeave",["pointerout","pointerover"]),el("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),el("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),el("onBeforeInput",["compositionend","keypress","textInput","paste"]),el("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),el("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),el("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ii="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),fg=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ii));function mm(e,a){a=(a&4)!==0;for(var t=0;t<e.length;t++){var l=e[t],i=l.event;l=l.listeners;e:{var n=void 0;if(a)for(var c=l.length-1;0<=c;c--){var o=l[c],s=o.instance,g=o.currentTarget;if(o=o.listener,s!==n&&i.isPropagationStopped())break e;n=o,i.currentTarget=g;try{n(i)}catch(y){Mn(y)}i.currentTarget=null,n=s}else for(c=0;c<l.length;c++){if(o=l[c],s=o.instance,g=o.currentTarget,o=o.listener,s!==n&&i.isPropagationStopped())break e;n=o,i.currentTarget=g;try{n(i)}catch(y){Mn(y)}i.currentTarget=null,n=s}}}}function ee(e,a){var t=a[Ws];t===void 0&&(t=a[Ws]=new Set);var l=e+"__bubble";t.has(l)||(hm(a,e,2,!1),t.add(l))}function es(e,a,t){var l=0;a&&(l|=4),hm(t,e,l,a)}var Oc="_reactListening"+Math.random().toString(36).slice(2);function as(e){if(!e[Oc]){e[Oc]=!0,er.forEach(function(t){t!=="selectionchange"&&(fg.has(t)||es(t,!1,e),es(t,!0,e))});var a=e.nodeType===9?e:e.ownerDocument;a===null||a[Oc]||(a[Oc]=!0,es("selectionchange",!1,a))}}function hm(e,a,t,l){switch(l0(a)){case 2:var i=lv;break;case 8:i=iv;break;default:i=_s}t=i.bind(null,a,t,e),i=void 0,!ou||a!=="touchstart"&&a!=="touchmove"&&a!=="wheel"||(i=!0),l?i!==void 0?e.addEventListener(a,t,{capture:!0,passive:i}):e.addEventListener(a,t,!0):i!==void 0?e.addEventListener(a,t,{passive:i}):e.addEventListener(a,t,!1)}function ts(e,a,t,l,i){var n=l;if((a&1)===0&&(a&2)===0&&l!==null)e:for(;;){if(l===null)return;var c=l.tag;if(c===3||c===4){var o=l.stateNode.containerInfo;if(o===i)break;if(c===4)for(c=l.return;c!==null;){var s=c.tag;if((s===3||s===4)&&c.stateNode.containerInfo===i)return;c=c.return}for(;o!==null;){if(c=Pt(o),c===null)return;if(s=c.tag,s===5||s===6||s===26||s===27){l=n=c;continue e}o=o.parentNode}}l=l.return}mr(function(){var g=n,y=cu(t),z=[];e:{var m=Lr.get(e);if(m!==void 0){var p=Cn,E=e;switch(e){case"keypress":if(Tn(t)===0)break e;case"keydown":case"keyup":p=$h;break;case"focusin":E="focus",p=du;break;case"focusout":E="blur",p=du;break;case"beforeblur":case"afterblur":p=du;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=vr;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=Gh;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=e1;break;case Gr:case Br:case qr:p=Yh;break;case Yr:p=t1;break;case"scroll":case"scrollend":p=Hh;break;case"wheel":p=i1;break;case"copy":case"cut":case"paste":p=Xh;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=pr;break;case"submit":p=Ih;break;case"toggle":case"beforetoggle":p=c1}var M=(a&4)!==0,F=!M&&(e==="scroll"||e==="scrollend"),h=M?m!==null?m+"Capture":null:m;M=[];for(var r=g,b;r!==null;){var S=r;if(b=S.stateNode,S=S.tag,S!==5&&S!==26&&S!==27||b===null||h===null||(S=xi(r,h),S!=null&&M.push(Pi(r,S,b))),F)break;r=r.return}0<M.length&&(m=new p(m,E,null,t,y),z.push({event:m,listeners:M}))}}if((a&7)===0){e:{if(p=e==="mouseover"||e==="pointerover",m=e==="mouseout"||e==="pointerout",p&&t!==nu&&(E=t.relatedTarget||t.fromElement)&&(Pt(E)||E[Nl]))break e;(m||p)&&(E=y.window===y?y:(p=y.ownerDocument)?p.defaultView||p.parentWindow:window,m?(p=t.relatedTarget||t.toElement,m=g,p=p?Pt(p):null,p!==null&&(F=j(p),M=p.tag,p!==F||M!==5&&M!==27&&M!==6)&&(p=null)):(m=null,p=g),m!==p&&(M=vr,S="onMouseLeave",h="onMouseEnter",r="mouse",(e==="pointerout"||e==="pointerover")&&(M=pr,S="onPointerLeave",h="onPointerEnter",r="pointer"),F=m==null?E:yi(m),b=p==null?E:yi(p),E=new M(S,r+"leave",m,t,y),E.target=F,E.relatedTarget=b,S=null,Pt(y)===g&&(M=new M(h,r+"enter",p,t,y),M.target=b,M.relatedTarget=F,S=M),F=S,M=m&&p?Xe(m,p,dg):null,m!==null&&gm(z,E,m,M,!1),p!==null&&F!==null&&gm(z,F,p,M,!0)))}e:{if(m=g?yi(g):window,p=m.nodeName&&m.nodeName.toLowerCase(),p==="select"||p==="input"&&m.type==="file")var O=Er;else if(Nr(m))if(Tr)O=v1;else{O=h1;var te=m1}else p=m.nodeName,!p||p.toLowerCase()!=="input"||m.type!=="checkbox"&&m.type!=="radio"?g&&iu(g.elementType)&&(O=Er):O=g1;if(O&&(O=O(e,g))){jr(z,O,t,y);break e}te&&te(e,m,g)}switch(te=g?yi(g):window,e){case"focusin":(Nr(te)||te.contentEditable==="true")&&(Rl=te,yu=g,Ai=null);break;case"focusout":Ai=yu=Rl=null;break;case"mousedown":xu=!0;break;case"contextmenu":case"mouseup":case"dragend":xu=!1,Hr(z,t,y);break;case"selectionchange":if(p1)break;case"keydown":case"keyup":Hr(z,t,y)}var G;if(hu)e:{switch(e){case"compositionstart":var L="onCompositionStart";break e;case"compositionend":L="onCompositionEnd";break e;case"compositionupdate":L="onCompositionUpdate";break e}L=void 0}else Ml?Sr(e,t)&&(L="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(L="onCompositionStart");L&&(yr&&t.locale!=="ko"&&(Ml||L!=="onCompositionStart"?L==="onCompositionEnd"&&Ml&&(G=hr()):(jt=y,su="value"in jt?jt.value:jt.textContent,Ml=!0)),te=Dc(g,L),0<te.length&&(L=new br(L,e,null,t,y),z.push({event:L,listeners:te}),G?L.data=G:(G=zr(t),G!==null&&(L.data=G)))),(G=o1?s1(e,t):r1(e,t))&&(L=Dc(g,"onBeforeInput"),0<L.length&&(te=new br("onBeforeInput","beforeinput",null,t,y),z.push({event:te,listeners:L}),te.data=G)),og(z,e,g,t,y)}mm(z,a)})}function Pi(e,a,t){return{instance:e,listener:a,currentTarget:t}}function Dc(e,a){for(var t=a+"Capture",l=[];e!==null;){var i=e,n=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||n===null||(i=xi(e,t),i!=null&&l.unshift(Pi(e,i,n)),i=xi(e,a),i!=null&&l.push(Pi(e,i,n))),e.tag===3)return l;e=e.return}return[]}function dg(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function gm(e,a,t,l,i){for(var n=a._reactName,c=[];t!==null&&t!==l;){var o=t,s=o.alternate,g=o.stateNode;if(o=o.tag,s!==null&&s===l)break;o!==5&&o!==26&&o!==27||g===null||(s=g,i?(g=xi(t,n),g!=null&&c.unshift(Pi(t,g,s))):i||(g=xi(t,n),g!=null&&c.push(Pi(t,g,s)))),t=t.return}c.length!==0&&e.push({event:a,listeners:c})}var mg=/\r\n?/g,hg=/\u0000|\uFFFD/g;function vm(e){return(typeof e=="string"?e:""+e).replace(mg,`
`).replace(hg,"")}function bm(e,a){return a=vm(a),vm(e)===a}function ve(e,a,t,l,i,n){switch(t){case"children":if(typeof l=="string")a==="body"||a==="textarea"&&l===""||Cl(e,l);else if(typeof l=="number"||typeof l=="bigint")a!=="body"&&Cl(e,""+l);else return;break;case"className":Nn(e,"class",l);break;case"tabIndex":Nn(e,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":Nn(e,t,l);break;case"style":fr(e,l,n);return;case"data":if(a!=="object"){Nn(e,"data",l);break}case"src":case"href":if(l===""&&(a!=="a"||t!=="href")){e.removeAttribute(t);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(t);break}l=jn(l),e.setAttribute(t,l);break;case"action":case"formAction":if(typeof l=="function"){e.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof n=="function"&&(t==="formAction"?(a!=="input"&&ve(e,a,"name",i.name,i,null),ve(e,a,"formEncType",i.formEncType,i,null),ve(e,a,"formMethod",i.formMethod,i,null),ve(e,a,"formTarget",i.formTarget,i,null)):(ve(e,a,"encType",i.encType,i,null),ve(e,a,"method",i.method,i,null),ve(e,a,"target",i.target,i,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(t);break}l=jn(l),e.setAttribute(t,l);break;case"onClick":l!=null&&(e.onclick=ka);return;case"onScroll":l!=null&&ee("scroll",e);return;case"onScrollEnd":l!=null&&ee("scrollend",e);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(f(61));if(t=l.__html,t!=null){if(i.children!=null)throw Error(f(60));(n!=null?n.__html:void 0)!==t&&(e.innerHTML=t)}}break;case"multiple":e.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":e.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){e.removeAttribute("xlink:href");break}t=jn(l),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(t,l):e.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(t,""):e.removeAttribute(t);break;case"capture":case"download":l===!0?e.setAttribute(t,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(t,l):e.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?e.setAttribute(t,l):e.removeAttribute(t);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?e.removeAttribute(t):e.setAttribute(t,l);break;case"popover":ee("beforetoggle",e),ee("toggle",e),zn(e,"popover",l);break;case"xlinkActuate":ot(e,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":ot(e,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":ot(e,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":ot(e,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":ot(e,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":ot(e,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":ot(e,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":ot(e,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":ot(e,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":zn(e,"is",l);break;case"innerText":case"textContent":return;default:if(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")t=Rh.get(t)||t,zn(e,t,l);else return}oe=!0}function ls(e,a,t,l,i,n){switch(t){case"style":fr(e,l,n);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(f(61));if(t=l.__html,t!=null){if(i.children!=null)throw Error(f(60));(n!=null?n.__html:void 0)!==t&&(e.innerHTML=t)}}break;case"children":if(typeof l=="string")Cl(e,l);else if(typeof l=="number"||typeof l=="bigint")Cl(e,""+l);else return;break;case"onScroll":l!=null&&ee("scroll",e);return;case"onScrollEnd":l!=null&&ee("scrollend",e);return;case"onClick":l!=null&&(e.onclick=ka);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!ar.hasOwnProperty(t))e:{if(t[0]==="o"&&t[1]==="n"&&(i=t.endsWith("Capture"),n=t.slice(2,i?t.length-7:void 0),a=e[da]||null,a=a!=null?a[t]:null,typeof a=="function"&&e.removeEventListener(n,a,i),typeof l=="function")){typeof a!="function"&&a!==null&&(t in e?e[t]=null:e.hasAttribute(t)&&e.removeAttribute(t)),e.addEventListener(n,l,i);break e}oe=!0,t in e?e[t]=l:l===!0?e.setAttribute(t,""):zn(e,t,l)}return}oe=!0}function ea(e,a,t){switch(a){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ee("error",e),ee("load",e);var l=!1,i=!1,n;for(n in t)if(t.hasOwnProperty(n)){var c=t[n];if(c!=null)switch(n){case"src":l=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(f(137,a));default:ve(e,a,n,c,t,null)}}i&&ve(e,a,"srcSet",t.srcSet,t,null),l&&ve(e,a,"src",t.src,t,null);return;case"input":ee("invalid",e);var o=n=c=i=null,s=null,g=null;for(l in t)if(t.hasOwnProperty(l)){var y=t[l];if(y!=null)switch(l){case"name":i=y;break;case"type":c=y;break;case"checked":s=y;break;case"defaultChecked":g=y;break;case"value":n=y;break;case"defaultValue":o=y;break;case"children":case"dangerouslySetInnerHTML":if(y!=null)throw Error(f(137,a));break;default:ve(e,a,l,y,t,null)}}ur(e,n,o,s,g,c,i,!1);return;case"select":ee("invalid",e),l=c=n=null;for(i in t)if(t.hasOwnProperty(i)&&(o=t[i],o!=null))switch(i){case"value":n=o;break;case"defaultValue":c=o;break;case"multiple":l=o;default:ve(e,a,i,o,t,null)}a=n,t=c,e.multiple=!!l,a!=null?Al(e,!!l,a,!1):t!=null&&Al(e,!!l,t,!0);return;case"textarea":ee("invalid",e),n=i=l=null;for(c in t)if(t.hasOwnProperty(c)&&(o=t[c],o!=null))switch(c){case"value":l=o;break;case"defaultValue":i=o;break;case"children":n=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(f(91));break;default:ve(e,a,c,o,t,null)}sr(e,l,i,n);return;case"option":for(s in t)if(t.hasOwnProperty(s)&&(l=t[s],l!=null))switch(s){case"selected":e.selected=l&&typeof l!="function"&&typeof l!="symbol";break;default:ve(e,a,s,l,t,null)}return;case"dialog":ee("beforetoggle",e),ee("toggle",e),ee("cancel",e),ee("close",e);break;case"iframe":case"object":ee("load",e);break;case"video":case"audio":for(l=0;l<Ii.length;l++)ee(Ii[l],e);break;case"image":ee("error",e),ee("load",e);break;case"details":ee("toggle",e);break;case"embed":case"source":case"link":ee("error",e),ee("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(g in t)if(t.hasOwnProperty(g)&&(l=t[g],l!=null))switch(g){case"children":case"dangerouslySetInnerHTML":throw Error(f(137,a));default:ve(e,a,g,l,t,null)}return;default:if(iu(a)){for(y in t)t.hasOwnProperty(y)&&(l=t[y],l!==void 0&&ls(e,a,y,l,t,void 0));return}}for(o in t)t.hasOwnProperty(o)&&(l=t[o],l!=null&&ve(e,a,o,l,t,null))}var gg={};function vg(e,a,t,l){switch(a){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,n=null,c=null,o=null,s=null,g=null,y=null;for(p in t){var z=t[p];if(t.hasOwnProperty(p)&&z!=null)switch(p){case"checked":break;case"value":break;case"defaultValue":s=z;default:l.hasOwnProperty(p)||ve(e,a,p,null,l,z)}}for(var m in l){var p=l[m];if(z=t[m],l.hasOwnProperty(m)&&(p!=null||z!=null))switch(m){case"type":p!==z&&(oe=!0),n=p;break;case"name":p!==z&&(oe=!0),i=p;break;case"checked":p!==z&&(oe=!0),g=p;break;case"defaultChecked":p!==z&&(oe=!0),y=p;break;case"value":p!==z&&(oe=!0),c=p;break;case"defaultValue":p!==z&&(oe=!0),o=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(f(137,a));break;default:p!==z&&ve(e,a,m,p,l,z)}}tu(e,c,o,s,g,y,n,i);return;case"select":p=c=o=m=null;for(n in t)if(s=t[n],t.hasOwnProperty(n)&&s!=null)switch(n){case"value":break;case"multiple":p=s;default:l.hasOwnProperty(n)||ve(e,a,n,null,l,s)}for(i in l)if(n=l[i],s=t[i],l.hasOwnProperty(i)&&(n!=null||s!=null))switch(i){case"value":n!==s&&(oe=!0),m=n;break;case"defaultValue":n!==s&&(oe=!0),o=n;break;case"multiple":n!==s&&(oe=!0),c=n;default:n!==s&&ve(e,a,i,n,l,s)}a=o,t=c,l=p,m!=null?Al(e,!!t,m,!1):!!l!=!!t&&(a!=null?Al(e,!!t,a,!0):Al(e,!!t,t?[]:"",!1));return;case"textarea":p=m=null;for(o in t)if(i=t[o],t.hasOwnProperty(o)&&i!=null&&!l.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:ve(e,a,o,null,l,i)}for(c in l)if(i=l[c],n=t[c],l.hasOwnProperty(c)&&(i!=null||n!=null))switch(c){case"value":i!==n&&(oe=!0),m=i;break;case"defaultValue":i!==n&&(oe=!0),p=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(f(91));break;default:i!==n&&ve(e,a,c,i,l,n)}or(e,m,p);return;case"option":for(var E in t)if(m=t[E],t.hasOwnProperty(E)&&m!=null&&!l.hasOwnProperty(E))switch(E){case"selected":e.selected=!1;break;default:ve(e,a,E,null,l,m)}for(s in l)if(m=l[s],p=t[s],l.hasOwnProperty(s)&&m!==p&&(m!=null||p!=null))switch(s){case"selected":m!==p&&(oe=!0),e.selected=m&&typeof m!="function"&&typeof m!="symbol";break;default:ve(e,a,s,m,l,p)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var M in t)m=t[M],t.hasOwnProperty(M)&&m!=null&&!l.hasOwnProperty(M)&&ve(e,a,M,null,l,m);for(g in l)if(m=l[g],p=t[g],l.hasOwnProperty(g)&&m!==p&&(m!=null||p!=null))switch(g){case"children":case"dangerouslySetInnerHTML":if(m!=null)throw Error(f(137,a));break;default:ve(e,a,g,m,l,p)}return;default:if(iu(a)){for(var F in t)m=t[F],t.hasOwnProperty(F)&&m!==void 0&&!l.hasOwnProperty(F)&&ls(e,a,F,void 0,l,m);for(y in l)m=l[y],p=t[y],!l.hasOwnProperty(y)||m===p||m===void 0&&p===void 0||ls(e,a,y,m,l,p);return}}for(var h in t)m=t[h],t.hasOwnProperty(h)&&m!=null&&!l.hasOwnProperty(h)&&ve(e,a,h,null,l,m);for(z in l)m=l[z],p=t[z],!l.hasOwnProperty(z)||m===p||m==null&&p==null||ve(e,a,z,m,l,p)}function pm(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function bg(){if(typeof performance.getEntriesByType=="function"){for(var e=0,a=0,t=performance.getEntriesByType("resource"),l=0;l<t.length;l++){var i=t[l],n=i.transferSize,c=i.initiatorType,o=i.duration;if(n&&o&&pm(c)){for(c=0,o=i.responseEnd,l+=1;l<t.length;l++){var s=t[l],g=s.startTime;if(g>o)break;var y=s.transferSize,z=s.initiatorType;y&&pm(z)&&(s=s.responseEnd,c+=y*(s<o?1:(o-g)/(s-g)))}if(--l,a+=8*(n+c)/(i.duration/1e3),e++,10<e)break}}if(0<e)return a/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var is=null,ns=null;function en(e){return e.nodeType===9?e:e.ownerDocument}function ym(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function xm(e,a){if(e===0)switch(a){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&a==="foreignObject"?0:e}function _m(e,a,t,l){return t=en(t).createElement(e),t[$e]=l,t[da]=a,ea(t,e,a),Ve(t),t}function cs(e,a){return e==="textarea"||e==="noscript"||typeof a.children=="string"||typeof a.children=="number"||typeof a.children=="bigint"||typeof a.dangerouslySetInnerHTML=="object"&&a.dangerouslySetInnerHTML!==null&&a.dangerouslySetInnerHTML.__html!=null}var us=null;function pg(){var e=window.event;return e&&e.type==="popstate"?e===us?!1:(us=e,!0):(us=null,!1)}var os=typeof setTimeout=="function"?setTimeout:void 0,yg=typeof clearTimeout=="function"?clearTimeout:void 0,Sm=typeof Promise=="function"?Promise:void 0,zm=typeof requestAnimationFrame=="function"?requestAnimationFrame:os,xg=typeof queueMicrotask=="function"?queueMicrotask:typeof Sm<"u"?function(e){return Sm.resolve(null).then(e).catch(_g)}:os;function _g(e){setTimeout(function(){throw e})}function Zt(e){return e==="head"}function Nm(e,a){var t=a,l=0;do{var i=t.nextSibling;if(e.removeChild(t),i&&i.nodeType===8)if(t=i.data,t==="/$"||t==="/&"){if(l===0){e.removeChild(i),di(a);return}l--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")l++;else if(t==="html")vs(e.ownerDocument.documentElement);else if(t==="head"){t=e.ownerDocument.head,vs(t);for(var n=t.firstChild;n;){var c=n.nextSibling,o=n.nodeName;n[pi]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&n.rel.toLowerCase()==="stylesheet"||t.removeChild(n),n=c}}else t==="body"&&vs(e.ownerDocument.body);t=i}while(t);di(a)}function jm(e,a){var t=e;e=0;do{var l=t.nextSibling;if(t.nodeType===1?a?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(a?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),l&&l.nodeType===8)if(t=l.data,t==="/$"){if(e===0)break;e--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||e++;t=l}while(t)}function Em(e,a,t){if(a=CSS.escape(a)!==a?"r-"+btoa(a).replace(/=/g,""):a,e.style.viewTransitionName=a,t!=null&&(e.style.viewTransitionClass=t),t=getComputedStyle(e),t.display==="inline"){if(a=e.getClientRects(),a.length===1)var l=1;else for(var i=l=0;i<a.length;i++){var n=a[i];0<n.width&&0<n.height&&l++}l===1&&(e=e.style,e.display=a.length===1?"inline-block":"block",e.marginTop="-"+t.paddingTop,e.marginBottom="-"+t.paddingBottom)}}function Tm(e,a){e=e.style,a=a.style;var t=a!=null?a.hasOwnProperty("viewTransitionName")?a.viewTransitionName:a.hasOwnProperty("view-transition-name")?a["view-transition-name"]:null:null;e.viewTransitionName=t==null||typeof t=="boolean"?"":(""+t).trim(),t=a!=null?a.hasOwnProperty("viewTransitionClass")?a.viewTransitionClass:a.hasOwnProperty("view-transition-class")?a["view-transition-class"]:null:null,e.viewTransitionClass=t==null||typeof t=="boolean"?"":(""+t).trim(),e.display==="inline-block"&&(a==null?e.display=e.margin="":(t=a.display,e.display=t==null||typeof t=="boolean"?"":t,t=a.margin,t!=null?e.margin=t:(t=a.hasOwnProperty("marginTop")?a.marginTop:a["margin-top"],e.marginTop=t==null||typeof t=="boolean"?"":t,a=a.hasOwnProperty("marginBottom")?a.marginBottom:a["margin-bottom"],e.marginBottom=a==null||typeof a=="boolean"?"":a)))}function Sg(e,a,t){return t=t.ownerDocument.defaultView,{rect:e,abs:a.position==="absolute"||a.position==="fixed",clip:a.clipPath!=="none"||a.overflow!=="visible"||a.filter!=="none"||a.mask!=="none"||a.mask!=="none"||a.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=t.innerHeight&&e.left<=t.innerWidth}}function ss(e){var a=e.getBoundingClientRect(),t=getComputedStyle(e);return Sg(a,t,e)}function zg(e){return e.documentElement.clientHeight}function Ng(e){this.addEventListener("load",e),this.addEventListener("error",e)}function jg(e,a,t,l,i,n,c,o,s){var g=a.nodeType===9?a:a.ownerDocument;try{var y=g.startViewTransition({update:function(){var m=g.defaultView,p=m.navigation&&m.navigation.transition,E=g.fonts.status;l();var M=[];if(E==="loaded"&&(zg(g),g.fonts.status==="loading"&&M.push(g.fonts.ready)),E=M.length,e!==null)for(var F=e.suspenseyImages,h=0,r=0;r<F.length;r++){var b=F[r];if(!b.complete){var S=b.getBoundingClientRect();if(0<S.bottom&&0<S.right&&S.top<m.innerHeight&&S.left<m.innerWidth){if(h+=km(b),h>Uc){M.length=E;break}b=new Promise(Ng.bind(b)),M.push(b)}}}if(0<M.length)return m=Promise.race([Promise.all(M),new Promise(function(O){return setTimeout(O,500)})]).then(i,i),(p?Promise.allSettled([p.finished,m]):m).then(n,n);if(i(),p)return p.finished.then(n,n);n()},types:t});g.__reactViewTransition=y;var z=[];return y.ready.then(function(){for(var m=g.documentElement.getAnimations({subtree:!0}),p=0;p<m.length;p++){var E=m[p],M=E.effect,F=M.pseudoElement;if(F!=null&&F.startsWith("::view-transition")){z.push(E),E=M.getKeyframes();for(var h=F=void 0,r=!0,b=0;b<E.length;b++){var S=E[b],O=S.width;if(F===void 0)F=O;else if(F!==O){r=!1;break}if(O=S.height,h===void 0)h=O;else if(h!==O){r=!1;break}delete S.width,delete S.height,S.transform==="none"&&delete S.transform}r&&F!==void 0&&h!==void 0&&(M.setKeyframes(E),r=getComputedStyle(M.target,M.pseudoElement),r.width!==F||r.height!==h)&&(r=E[0],r.width=F,r.height=h,r=E[E.length-1],r.width=F,r.height=h,M.setKeyframes(E))}}c()},function(m){g.__reactViewTransition===y&&(g.__reactViewTransition=null);try{if(typeof m=="object"&&m!==null)switch(m.name){case"InvalidStateError":(m.message==="View transition was skipped because document visibility state is hidden."||m.message==="Skipping view transition because document visibility state has become hidden."||m.message==="Skipping view transition because viewport size changed."||m.message==="Transition was aborted because of invalid state")&&(m=null)}m!==null&&s(m)}finally{l(),i(),c()}}),y.finished.finally(function(){for(var m=0;m<z.length;m++)z[m].cancel();g.__reactViewTransition===y&&(g.__reactViewTransition=null),o()}),y}catch{return l(),i(),c(),null}}function xl(e,a){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+a+")"}xl.prototype.animate=function(e,a){return a=typeof a=="number"?{duration:a}:C({},a),a.pseudoElement=this._selector,this._scope.animate(e,a)},xl.prototype.getAnimations=function(){for(var e=this._scope,a=this._selector,t=e.getAnimations({subtree:!0}),l=[],i=0;i<t.length;i++){var n=t[i].effect;n!==null&&n.target===e&&n.pseudoElement===a&&l.push(t[i])}return l},xl.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Am(e){return{name:e,group:new xl("group",e),imagePair:new xl("image-pair",e),old:new xl("old",e),new:new xl("new",e)}}function Ca(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Ca.prototype.addEventListener=function(e,a,t){var l=null,i=null;if(!(t!=null&&typeof t!="boolean"&&(l=t.signal||null,l!==null&&l.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var n=this._eventListeners;if(Om(n,e,a,t)===-1){var c=this,o=a;t!=null&&typeof t!="boolean"&&t.once===!0&&(o=function(s){c.removeEventListener(e,a,t),typeof a=="function"?a.call(this,s):a.handleEvent(s)}),l!==null&&(i=c.removeEventListener.bind(c,e,a,t),l.addEventListener("abort",i,{once:!0}),i=l.removeEventListener.bind(l,"abort",i)),l=ci(t),n.push({type:e,listener:a,optionsOrUseCapture:t,attachedListener:o,cleanup:i}),x(this._fragmentFiber.child,!1,Eg,e,o,l)}this._eventListeners=n}};function Eg(e,a,t,l){return K(e).addEventListener(a,t,l),!1}Ca.prototype.removeEventListener=function(e,a,t){var l=this._eventListeners;if(l!==null&&(a=Om(l,e,a,t),a!==-1)){var i=l[a];t=i.attachedListener;var n=i.cleanup;i=ci(i.optionsOrUseCapture),x(this._fragmentFiber.child,!1,Tg,e,t,i),l.splice(a,1),n!==null&&n()}};function Tg(e,a,t,l){return K(e).removeEventListener(a,t,l),!1}function ci(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Cm(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Om(e,a,t,l){if(e.length===0)return-1;l=Cm(l);for(var i=0;i<e.length;i++){var n=e[i];if(n.type===a&&n.listener===t&&Cm(n.optionsOrUseCapture)===l)return i}return-1}Ca.prototype.dispatchEvent=function(e){var a=H(this._fragmentFiber);if(a===null)return!0;a=K(a);var t=this._eventListeners;if(t!==null&&0<t.length||!e.bubbles){var l=a.nodeType===9?a.createComment(""):document.createTextNode("");if(t)for(var i=0;i<t.length;i++){var n=t[i];l.addEventListener(n.type,n.attachedListener,ci(n.optionsOrUseCapture))}if(a.appendChild(l),e=l.dispatchEvent(e),t)for(i=0;i<t.length;i++)n=t[i],l.removeEventListener(n.type,n.attachedListener,ci(n.optionsOrUseCapture));return a.removeChild(l),e}return a.dispatchEvent(e)},Ca.prototype.focus=function(e){x(this._fragmentFiber.child,!0,Dm,e,void 0,void 0)};function Dm(e,a){return e.tag===6?!1:(e=K(e),qg(e,a))}Ca.prototype.focusLast=function(e){var a=[];x(this._fragmentFiber.child,!0,rs,a,void 0,void 0);for(var t=a.length-1;0<=t&&!Dm(a[t],e);t--);};function rs(e,a){return a.push(e),!1}Ca.prototype.blur=function(){var e=H(this._fragmentFiber);e!==null&&(e=K(e),e=en(e).activeElement,e!==null&&x(this._fragmentFiber.child,!1,Ag,e,void 0,void 0))};function Ag(e,a){return e.tag===6?!1:(e=K(e),e===a||e.contains(a)?(a.blur(),!0):!1)}Ca.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),x(this._fragmentFiber.child,!1,Cg,e,void 0,void 0)};function Cg(e,a){return e.tag===6||(e=K(e),a.observe(e)),!1}Ca.prototype.unobserveUsing=function(e){var a=this._observers;if(a!==null&&a.has(e)){a.delete(e),x(this._fragmentFiber.child,!1,Og,e,void 0,void 0);for(var t=a=0;t<Za.length;t++){var l=Za[t];l.fragmentInstance===this&&l.observer===e?e.unobserve(l.instance):Za[a++]=l}Za.length=a}};function Og(e,a){return e.tag===6||(e=K(e),a.unobserve(e)),!1}var Za=[],fs=!1;function Dg(e,a,t){Za.push({fragmentInstance:e,observer:a,instance:t}),fs||(fs=!0,Yg(function(){fs=!1;var l=Za;Za=[];for(var i=0;i<l.length;i++){var n=l[i];n.observer.unobserve(n.instance)}}))}Ca.prototype.getClientRects=function(){var e=[];return x(this._fragmentFiber.child,!1,Mg,e,void 0,void 0),e};function Mg(e,a){if(e.tag===6){e=e.stateNode;var t=e.ownerDocument.createRange();t.selectNodeContents(e),a.push.apply(a,t.getClientRects())}else e=K(e),a.push.apply(a,e.getClientRects());return!1}Ca.prototype.getRootNode=function(e){var a=H(this._fragmentFiber);return a===null?this:K(a).getRootNode(e)},Ca.prototype.compareDocumentPosition=function(e){var a=H(this._fragmentFiber);if(a===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var t=[];x(this._fragmentFiber.child,!1,rs,t,void 0,void 0);var l=K(a);if(t.length===0){if(t=l,be(this._fragmentFiber)){e:{for(a=this._fragmentFiber.return;a!==null;){if(a.tag===4){a=a.stateNode.containerInfo;break e}if(a.tag===3||a.tag===5||a.tag===27)break;a=a.return}a=null}a!=null&&(t=a)}a=this._fragmentFiber;var i=l=t.compareDocumentPosition(e);return t===e?i=Node.DOCUMENT_POSITION_CONTAINS:l&Node.DOCUMENT_POSITION_CONTAINED_BY&&(t=ce(a)[1],t===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=K(t).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}a=K(t[0]),i=K(t[t.length-1]);var n=be(this._fragmentFiber)?a.parentElement:l;if(n==null)return Node.DOCUMENT_POSITION_DISCONNECTED;l=n.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_CONTAINED_BY,n=n.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var c=a.compareDocumentPosition(e),o=i.compareDocumentPosition(e),s=c&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=l&&n&&c&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,a=l&&a===e||n&&i===e||s||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!l&&a===e||!n&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:c,a&Node.DOCUMENT_POSITION_DISCONNECTED||a&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Rg(a,this._fragmentFiber,t[0],t[t.length-1],e)?a:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Rg(e,a,t,l,i){var n=Pt(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(t=!!n)e:{for(;n!==null;){if(n.tag===7&&(n===a||n.alternate===a)){t=!0;break e}n=n.return}t=!1}return t}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(n===null)return n=i.ownerDocument,i===n||i===n.documentElement||i===n.body;e:{for(n=a,a=H(a);n!==null;){if(!(n.tag!==5&&n.tag!==3&&n.tag!==27||n!==a&&n.alternate!==a)){n=!0;break e}n=n.return}n=!1}return n}return e&Node.DOCUMENT_POSITION_PRECEDING?((a=!!n)&&!(a=n===t)&&(a=Xe(t,n,ra),a===null?a=!1:(x(a,!0,ia,n,t),n=Me,Me=null,a=n!==null)),a):e&Node.DOCUMENT_POSITION_FOLLOWING?((a=!!n)&&!(a=n===l)&&(a=Xe(l,n,ra),a===null?a=!1:(x(a,!0,ta,n,l),n=Me,Ce=Me=null,a=n!==null)),a):!1}function Mm(e,a){var t=e.ownerDocument.createRange();t.selectNodeContents(e),e=t.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,a?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Ca.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(f(566));var a=[];x(this._fragmentFiber.child,!1,rs,a,void 0,void 0);var t=e!==!1;if(a.length===0){var l=ce(this._fragmentFiber);if(l=t?l[1]||l[0]||H(this._fragmentFiber):l[0]||l[1],l===null)return;if(l.tag===6){e=K(l),Mm(e,t);return}if(l=K(l),l.nodeType!==9){if(l.nodeType===11){t="host"in l?l.host:null,t!==null&&t.scrollIntoView(e);return}l.scrollIntoView(e)}}for(l=t?a.length-1:0;l!==(t?-1:a.length);){var i=a[l];i.tag===6?(i=K(i),Mm(i,t)):K(i).scrollIntoView(e),l+=t?-1:1}};function Ug(e,a){return e=K(e),Rm(e,a),!1}function Rm(e,a){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(a)}function Um(e,a){var t=a._eventListeners;if(t!==null)for(var l=0;l<t.length;l++){var i=t[l];e.addEventListener(i.type,i.attachedListener,ci(i.optionsOrUseCapture))}e.nodeType!==3&&(t=a._observers,t!==null&&t.forEach(function(n){for(var c=0,o=0;o<Za.length;o++){var s=Za[o];(s.fragmentInstance!==a||s.observer!==n||s.instance!==e)&&(Za[c++]=s)}Za.length=c,n.observe(e)}),Rm(e,a))}function Hg(e,a){var t=a._eventListeners;if(t!==null)for(var l=0;l<t.length;l++){var i=t[l];e.removeEventListener(i.type,i.attachedListener,ci(i.optionsOrUseCapture))}e.nodeType!==3&&(t=a._observers,t!==null&&t.forEach(function(n){typeof n.rootMargin=="string"?Dg(a,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(a))}function ds(e){var a=e.firstChild;for(a&&a.nodeType===10&&(a=a.nextSibling);a;){var t=a;switch(a=a.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":ds(t),Sn(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}e.removeChild(t)}}function wg(e,a,t,l){for(;e.nodeType===1;){var i=t;if(e.nodeName.toLowerCase()!==a.toLowerCase()){if(!l&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(l){if(!e[pi])switch(a){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(n=e.getAttribute("rel"),n==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(n!==i.rel||e.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute("title")!==(i.title==null?null:i.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(n=e.getAttribute("src"),(n!==(i.src==null?null:i.src)||e.getAttribute("type")!==(i.type==null?null:i.type)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&n&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(a==="input"&&e.type==="hidden"){var n=i.name==null?null:""+i.name;if(i.type==="hidden"&&e.getAttribute("name")===n)return e}else return e;if(e=Ga(e.nextSibling),e===null)break}return null}function Gg(e,a,t){if(a==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Ga(e.nextSibling),e===null))return null;return e}function Hm(e,a){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Ga(e.nextSibling),e===null))return null;return e}function ms(e){return e.data==="$?"||e.data==="$~"}function hs(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Bg(e,a){var t=e.ownerDocument;if(e.data==="$~")e._reactRetry=a;else if(e.data!=="$?"||t.readyState!=="loading")a();else{var l=function(){a(),t.removeEventListener("DOMContentLoaded",l)};t.addEventListener("DOMContentLoaded",l),e._reactRetry=l}}function Ga(e){for(;e!=null;e=e.nextSibling){var a=e.nodeType;if(a===1||a===3)break;if(a===8){if(a=e.data,a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"||a==="F!"||a==="F")break;if(a==="/$"||a==="/&")return null}}return e}var gs=null;function wm(e){e=e.nextSibling;for(var a=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"||t==="/&"){if(a===0)return Ga(e.nextSibling);a--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||a++}e=e.nextSibling}return null}function Gm(e){e=e.previousSibling;for(var a=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(a===0)return e;a--}else t!=="/$"&&t!=="/&"||a++}e=e.previousSibling}return null}function qg(e,a){function t(){l=!0}if(e.ownerDocument.activeElement===e)return!0;var l=!1;try{e.ownerDocument.addEventListener("focus",t,!0),(e.focus||HTMLElement.prototype.focus).call(e,a)}finally{e.ownerDocument.removeEventListener("focus",t,!0)}return l}function Yg(e){zm(function(){zm(function(a){return e(a)})})}function Bm(e,a,t){switch(a=en(t),e){case"html":if(e=a.documentElement,!e)throw Error(f(452));return e;case"head":if(e=a.head,!e)throw Error(f(453));return e;case"body":if(e=a.body,!e)throw Error(f(454));return e;default:throw Error(f(451))}}function qm(e,a,t){for(var l in t){var i=t[l];t.hasOwnProperty(l)&&i!=null&&ve(e,a,l,null,gg,i)}t.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===ka&&(e.onclick=null),Sn(e)}function vs(e){for(var a=e.attributes;a.length;)e.removeAttributeNode(a[0]);Sn(e)}var Ba=new Map,Ym=new Set;function an(e){if(typeof e.getRootNode=="function"){var a=e.getRootNode();if(a.nodeType===9||a.nodeType===11)return a}return e.nodeType===9?e:e.ownerDocument}var _t=Z.d;Z.d={f:Lg,r:Xg,D:Qg,C:Vg,L:Zg,m:Jg,X:kg,S:Kg,M:$g};function Lg(){var e=_t.f(),a=jc();return e||a}function Xg(e){var a=jl(e);a!==null&&a.tag===5&&a.type==="form"?Xf(a):_t.r(e)}var ui=typeof document>"u"?null:document;function Lm(e,a,t){var l=ui;if(l&&typeof a=="string"&&a){var i=Oa(a);i='link[rel="'+e+'"][href="'+i+'"]',typeof t=="string"&&(i+='[crossorigin="'+t+'"]'),Ym.has(i)||(Ym.add(i),e={rel:e,crossOrigin:t,href:a},l.querySelector(i)===null&&(a=l.createElement("link"),ea(a,"link",e),Ve(a),l.head.appendChild(a)))}}function Qg(e){_t.D(e),Lm("dns-prefetch",e,null)}function Vg(e,a){_t.C(e,a),Lm("preconnect",e,a)}function Zg(e,a,t){_t.L(e,a,t);var l=ui;if(l&&e&&a){var i='link[rel="preload"][as="'+Oa(a)+'"]';a==="image"&&t&&t.imageSrcSet?(i+='[imagesrcset="'+Oa(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(i+='[imagesizes="'+Oa(t.imageSizes)+'"]')):i+='[href="'+Oa(e)+'"]';var n=i;switch(a){case"style":n=oi(e);break;case"script":n=si(e)}if(!(Ba.has(n)||(e=C({rel:"preload",href:a==="image"&&t&&t.imageSrcSet?void 0:e,as:a},t),Ba.set(n,e),l.querySelector(i)!==null||a==="style"&&l.querySelector(tn(n))||a==="script"&&l.querySelector(ln(n))))){var c=l.createElement("link");ea(c,"link",e),a==="style"&&(c[_n]=!0,c.onload=c.onerror=function(){Ps(c)}),Ve(c),l.head.appendChild(c)}}}function Jg(e,a){_t.m(e,a);var t=ui;if(t&&e){var l=a&&typeof a.as=="string"?a.as:"script",i='link[rel="modulepreload"][as="'+Oa(l)+'"][href="'+Oa(e)+'"]',n=i;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":n=si(e)}if(!Ba.has(n)&&(e=C({rel:"modulepreload",href:e},a),Ba.set(n,e),t.querySelector(i)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(ln(n)))return}l=t.createElement("link"),ea(l,"link",e),Ve(l),t.head.appendChild(l)}}}function Kg(e,a,t){_t.S(e,a,t);var l=ui;if(l&&e){var i=El(l).hoistableStyles,n=oi(e);a=a||"default";var c=i.get(n);if(!c){var o={loading:0,preload:null};if(c=l.querySelector(tn(n)))o.loading=5;else{e=C({rel:"stylesheet",href:e,"data-precedence":a},t),(t=Ba.get(n))&&bs(e,t);var s=c=l.createElement("link");Ve(s),ea(s,"link",e),s._p=new Promise(function(g,y){s.onload=g,s.onerror=y}),s.addEventListener("load",function(){o.loading|=1}),s.addEventListener("error",function(){o.loading|=2}),o.loading|=4,Mc(c,a,l)}c={type:"stylesheet",instance:c,count:1,state:o},i.set(n,c)}}}function kg(e,a){_t.X(e,a);var t=ui;if(t&&e){var l=El(t).hoistableScripts,i=si(e),n=l.get(i);n||(n=t.querySelector(ln(i)),n||(e=C({src:e,async:!0},a),(a=Ba.get(i))&&ps(e,a),n=t.createElement("script"),Ve(n),ea(n,"link",e),t.head.appendChild(n)),n={type:"script",instance:n,count:1,state:null},l.set(i,n))}}function $g(e,a){_t.M(e,a);var t=ui;if(t&&e){var l=El(t).hoistableScripts,i=si(e),n=l.get(i);n||(n=t.querySelector(ln(i)),n||(e=C({src:e,async:!0,type:"module"},a),(a=Ba.get(i))&&ps(e,a),n=t.createElement("script"),Ve(n),ea(n,"link",e),t.head.appendChild(n)),n={type:"script",instance:n,count:1,state:null},l.set(i,n))}}function Xm(e,a,t,l){var i=(i=St.current)?an(i):null;if(!i)throw Error(f(446));switch(e){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(t=oi(t.href),a=El(i).hoistableStyles,l=a.get(t),l||(l={type:"style",instance:null,count:0,state:null},a.set(t,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){e=oi(t.href);var n=El(i).hoistableStyles,c=n.get(e);if(c||(i=i.ownerDocument||i,c={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},n.set(e,c),(n=i.querySelector(tn(e)))?n._p||(c.instance=n,c.state.loading=5):(n=Ba.get(e),n||(n={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},Ba.set(e,n)),Fg(i,e,n,c.state))),a&&l===null)throw Error(f(528,""));return c}if(a&&l!==null)throw Error(f(529,""));return null;case"script":return a=t.async,t=t.src,typeof t=="string"&&a&&typeof a!="function"&&typeof a!="symbol"?(t=si(t),a=El(i).hoistableScripts,l=a.get(t),l||(l={type:"script",instance:null,count:0,state:null},a.set(t,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(f(444,e))}}function oi(e){return'href="'+Oa(e)+'"'}function tn(e){return'link[rel="stylesheet"]['+e+"]"}function Qm(e){return C({},e,{"data-precedence":e.precedence,precedence:null})}function Fg(e,a,t,l){if(a=e.querySelector('link[rel="preload"][as="style"]['+a+"]")){if(a[_n]!==!0){l.loading=1;return}}else a=e.createElement("link"),a[_n]=!0,a.onload=a.onerror=Ps.bind(null,a),ea(a,"link",t),Ve(a),e.head.appendChild(a);l.preload=a,a.addEventListener("load",function(){return l.loading|=1}),a.addEventListener("error",function(){return l.loading|=2})}function si(e){return'[src="'+Oa(e)+'"]'}function ln(e){return"script[async]"+e}function Vm(e,a,t){if(a.count++,a.instance===null)switch(a.type){case"style":var l=e.querySelector('style[data-href~="'+Oa(t.href)+'"]');if(l)return a.instance=l,Ve(l),l;var i=C({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return l=(e.ownerDocument||e).createElement("style"),Ve(l),ea(l,"style",i),Mc(l,t.precedence,e),a.instance=l;case"stylesheet":i=oi(t.href);var n=e.querySelector(tn(i));if(n)return a.state.loading|=4,a.instance=n,Ve(n),n;l=Qm(t),(i=Ba.get(i))&&bs(l,i),n=(e.ownerDocument||e).createElement("link"),Ve(n);var c=n;return c._p=new Promise(function(o,s){c.onload=o,c.onerror=s}),ea(n,"link",l),a.state.loading|=4,Mc(n,t.precedence,e),a.instance=n;case"script":return n=si(t.src),(i=e.querySelector(ln(n)))?(a.instance=i,Ve(i),i):(l=t,(i=Ba.get(n))&&(l=C({},t),ps(l,i)),e=e.ownerDocument||e,i=e.createElement("script"),Ve(i),ea(i,"link",l),e.head.appendChild(i),a.instance=i);case"void":return null;default:throw Error(f(443,a.type))}else a.type==="stylesheet"&&(a.state.loading&4)===0&&(l=a.instance,a.state.loading|=4,Mc(l,t.precedence,e));return a.instance}function Mc(e,a,t){for(var l=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=l.length?l[l.length-1]:null,n=i,c=0;c<l.length;c++){var o=l[c];if(o.dataset.precedence===a)n=o;else if(n!==i)break}n?n.parentNode.insertBefore(e,n.nextSibling):(a=t.nodeType===9?t.head:t,a.insertBefore(e,a.firstChild))}function bs(e,a){e.crossOrigin==null&&(e.crossOrigin=a.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=a.referrerPolicy),e.title==null&&(e.title=a.title)}function ps(e,a){e.crossOrigin==null&&(e.crossOrigin=a.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=a.referrerPolicy),e.integrity==null&&(e.integrity=a.integrity)}var Rc=null;function Zm(e,a,t){if(Rc===null){var l=new Map,i=Rc=new Map;i.set(t,l)}else i=Rc,l=i.get(t),l||(l=new Map,i.set(t,l));if(l.has(e))return l;for(l.set(e,null),t=t.getElementsByTagName(e),i=0;i<t.length;i++){var n=t[i];if(!(n[pi]||n[$e]||e==="link"&&n.getAttribute("rel")==="stylesheet")&&n.namespaceURI!=="http://www.w3.org/2000/svg"){var c=n.getAttribute(a)||"";c=e+c;var o=l.get(c);o?o.push(n):l.set(c,[n])}}return l}function ys(e,a,t){e=e.ownerDocument||e,e.head.insertBefore(t,a==="title"?e.querySelector("head > title"):null)}function Wg(e,a,t){if(t===1||a.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof a.precedence!="string"||typeof a.href!="string"||a.href==="")break;return!0;case"link":if(typeof a.rel!="string"||typeof a.href!="string"||a.href===""||a.onLoad||a.onError)break;switch(a.rel){case"stylesheet":return e=a.disabled,typeof a.precedence=="string"&&e==null;default:return!0}case"script":if(a.async&&typeof a.async!="function"&&typeof a.async!="symbol"&&!a.onLoad&&!a.onError&&a.src&&typeof a.src=="string")return!0}return!1}function Jm(e,a){return e==="img"&&a.src!=null&&a.src!==""&&a.onLoad==null&&a.loading!=="lazy"}function Km(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function km(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function $m(e,a){typeof a.decode=="function"&&(e.imgCount++,a.complete||(e.imgBytes+=km(a),e.suspenseyImages.push(a)),e=ev.bind(e),a.decode().then(e,e))}function Ig(e,a,t,l){if(t.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var i=oi(l.href),n=a.querySelector(tn(i));if(n){a=n._p,a!==null&&typeof a=="object"&&typeof a.then=="function"&&(e.count++,e=nn.bind(e),a.then(e,e)),t.state.loading|=4,t.instance=n,Ve(n);return}n=a.ownerDocument||a,l=Qm(l),(i=Ba.get(i))&&bs(l,i),n=n.createElement("link"),Ve(n);var c=n;c._p=new Promise(function(o,s){c.onload=o,c.onerror=s}),ea(n,"link",l),t.instance=n}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(t,a),(a=t.state.preload)&&(t.state.loading&3)===0&&(e.count++,t=nn.bind(e),a.addEventListener("load",t),a.addEventListener("error",t))}}var Uc=0;function Pg(e,a){return e.stylesheets&&e.count===0&&wc(e,e.stylesheets),0<e.count||0<e.imgCount?function(t){var l=setTimeout(function(){if(e.stylesheets&&wc(e,e.stylesheets),e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}},6e4+a);0<e.imgBytes&&Uc===0&&(Uc=62500*bg());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&wc(e,e.stylesheets),e.unsuspend)){var n=e.unsuspend;e.unsuspend=null,n()}},(e.imgBytes>Uc?50:800)+a);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(l),clearTimeout(i)}}:null}function Fm(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)wc(e,e.stylesheets);else if(e.unsuspend){var a=e.unsuspend;e.unsuspend=null,a()}}}function nn(){this.count--,Fm(this)}function ev(){this.imgCount--,Fm(this)}var Hc=null;function wc(e,a){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Hc=new Map,a.forEach(av,e),Hc=null,nn.call(e))}function av(e,a){if(!(a.state.loading&4)){var t=Hc.get(e);if(t)var l=t.get(null);else{t=new Map,Hc.set(e,t);for(var i=e.querySelectorAll("link[data-precedence],style[data-precedence]"),n=0;n<i.length;n++){var c=i[n];(c.nodeName==="LINK"||c.getAttribute("media")!=="not all")&&(t.set(c.dataset.precedence,c),l=c)}l&&t.set(null,l)}i=a.instance,c=i.getAttribute("data-precedence"),n=t.get(c)||l,n===l&&t.set(null,i),t.set(c,i),this.count++,l=nn.bind(this),i.addEventListener("load",l),i.addEventListener("error",l),n?n.parentNode.insertBefore(i,n.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),a.state.loading|=4}}var ri={$$typeof:xe,Provider:null,Consumer:null,_currentValue:ct,_currentValue2:ct,_threadCount:0};function tv(e,a,t,l,i,n,c,o,s){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ic(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ic(0),this.hiddenUpdates=Ic(null),this.identifierPrefix=l,this.onUncaughtError=i,this.onCaughtError=n,this.onRecoverableError=c,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.transitionTypes=null,this.incompleteTransitions=new Map}function Wm(e,a,t,l,i,n,c,o,s,g,y,z){return e=new tv(e,a,t,c,s,g,y,z,o),a=1,n===!0&&(a|=24),n=ma(3,null,null,a),e.current=n,n.stateNode=e,a=Ru(),a.refCount++,e.pooledCache=a,a.refCount++,n.memoizedState={element:l,isDehydrated:t,cache:a},Gu(n),e}function Im(e){return e?(e=wl,e):wl}function Pm(e,a,t,l,i,n){i=Im(i),l.context===null?l.context=i:l.pendingContext=i,l=Rt(a),l.payload={element:t},n=n===void 0?null:n,n!==null&&(l.callback=n),t=Ut(e,l,a),t!==null&&(ba(t,e,a),Hi(t,e,a))}function e0(e,a){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<a?t:a}}function xs(e,a){e0(e,a),(e=e.alternate)&&e0(e,a)}function a0(e){if(e.tag===13||e.tag===31){var a=ll(e,67108864);a!==null&&ba(a,e,67108864),xs(e,67108864)}}function t0(e){if(e.tag===13||e.tag===31){var a=Aa();a=Pc(a);var t=ll(e,a);t!==null&&ba(t,e,a),xs(e,a)}}var fi=!0;function lv(e,a,t,l){var i=R.T;R.T=null;var n=Z.p;try{Z.p=2,_s(e,a,t,l)}finally{Z.p=n,R.T=i}}function iv(e,a,t,l){var i=R.T;R.T=null;var n=Z.p;try{Z.p=8,_s(e,a,t,l)}finally{Z.p=n,R.T=i}}function _s(e,a,t,l){if(fi){var i=Ss(l);if(i===null)ts(e,a,l,Gc,t),i0(e,l);else if(cv(i,e,a,t,l))l.stopPropagation();else if(i0(e,l),a&4&&-1<nv.indexOf(e)){for(;i!==null;){var n=jl(i);if(n!==null)switch(n.tag){case 3:if(n=n.stateNode,n.current.memoizedState.isDehydrated){var c=It(n.pendingLanes);if(c!==0){var o=n;for(o.pendingLanes|=2,o.entangledLanes|=2;c;){var s=1<<31-_a(c);o.entanglements[1]|=s,c&=~s}it(n),(re&6)===0&&(Sc=ya()+500,Wi(0))}}break;case 31:case 13:o=ll(n,2),o!==null&&ba(o,n,2),jc(),xs(n,2)}if(n=Ss(l),n===null&&ts(e,a,l,Gc,t),n===i)break;i=n}i!==null&&l.stopPropagation()}else ts(e,a,l,null,t)}}function Ss(e){return e=cu(e),zs(e)}var Gc=null;function zs(e){if(Gc=null,e=Pt(e),e!==null){var a=j(e);if(a===null)e=null;else{var t=a.tag;if(t===13){if(e=k(a),e!==null)return e;e=null}else if(t===31){if(e=Y(a),e!==null)return e;e=null}else if(t===3){if(a.stateNode.current.memoizedState.isDehydrated)return a.tag===3?a.stateNode.containerInfo:null;e=null}else a!==e&&(e=null)}}return Gc=e,null}function l0(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(bh()){case Ls:return 2;case Xs:return 8;case vn:case ph:return 32;case Qs:return 268435456;default:return 32}default:return 32}}var Ns=!1,Jt=null,Kt=null,kt=null,cn=new Map,un=new Map,$t=[],nv="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function i0(e,a){switch(e){case"focusin":case"focusout":Jt=null;break;case"dragenter":case"dragleave":Kt=null;break;case"mouseover":case"mouseout":kt=null;break;case"pointerover":case"pointerout":cn.delete(a.pointerId);break;case"gotpointercapture":case"lostpointercapture":un.delete(a.pointerId)}}function on(e,a,t,l,i,n){return e===null||e.nativeEvent!==n?(e={blockedOn:a,domEventName:t,eventSystemFlags:l,nativeEvent:n,targetContainers:[i]},a!==null&&(a=jl(a),a!==null&&a0(a)),e):(e.eventSystemFlags|=l,a=e.targetContainers,i!==null&&a.indexOf(i)===-1&&a.push(i),e)}function cv(e,a,t,l,i){switch(a){case"focusin":return Jt=on(Jt,e,a,t,l,i),!0;case"dragenter":return Kt=on(Kt,e,a,t,l,i),!0;case"mouseover":return kt=on(kt,e,a,t,l,i),!0;case"pointerover":var n=i.pointerId;return cn.set(n,on(cn.get(n)||null,e,a,t,l,i)),!0;case"gotpointercapture":return n=i.pointerId,un.set(n,on(un.get(n)||null,e,a,t,l,i)),!0}return!1}function n0(e){var a=Pt(e.target);if(a!==null){var t=j(a);if(t!==null){if(a=t.tag,a===13){if(a=k(t),a!==null){e.blockedOn=a,Fs(e.priority,function(){t0(t)});return}}else if(a===31){if(a=Y(t),a!==null){e.blockedOn=a,Fs(e.priority,function(){t0(t)});return}}else if(a===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Bc(e){if(e.blockedOn!==null)return!1;for(var a=e.targetContainers;0<a.length;){var t=Ss(e.nativeEvent);if(t===null){t=e.nativeEvent;var l=new t.constructor(t.type,t);nu=l,t.target.dispatchEvent(l),nu=null}else return a=jl(t),a!==null&&a0(a),e.blockedOn=t,!1;a.shift()}return!0}function c0(e,a,t){Bc(e)&&t.delete(a)}function uv(){Ns=!1,Jt!==null&&Bc(Jt)&&(Jt=null),Kt!==null&&Bc(Kt)&&(Kt=null),kt!==null&&Bc(kt)&&(kt=null),cn.forEach(c0),un.forEach(c0)}function qc(e,a){e.blockedOn===a&&(e.blockedOn=null,Ns||(Ns=!0,v.unstable_scheduleCallback(v.unstable_NormalPriority,uv)))}var Yc=null;function u0(e){Yc!==e&&(Yc=e,v.unstable_scheduleCallback(v.unstable_NormalPriority,function(){Yc===e&&(Yc=null);for(var a=0;a<e.length;a+=3){var t=e[a],l=e[a+1],i=e[a+2];if(typeof l!="function"){if(zs(l||t)===null)continue;break}var n=jl(t);n!==null&&(e.splice(a,3),a-=3,io(n,{pending:!0,data:i,method:t.method,action:l},l,i))}}))}function di(e){function a(s){return qc(s,e)}Jt!==null&&qc(Jt,e),Kt!==null&&qc(Kt,e),kt!==null&&qc(kt,e),cn.forEach(a),un.forEach(a);for(var t=0;t<$t.length;t++){var l=$t[t];l.blockedOn===e&&(l.blockedOn=null)}for(;0<$t.length&&(t=$t[0],t.blockedOn===null);)n0(t),t.blockedOn===null&&$t.shift();if(t=(e.ownerDocument||e).$$reactFormReplay,t!=null)for(l=0;l<t.length;l+=3){var i=t[l],n=t[l+1],c=i[da]||null;if(typeof n=="function")c||u0(t);else if(c){var o=null;if(n&&n.hasAttribute("formAction")){if(i=n,c=n[da]||null)o=c.formAction;else if(zs(i)!==null)continue}else o=c.action;typeof o=="function"?t[l+1]=o:(t.splice(l,3),l-=3),u0(t)}}}function o0(){function e(n){n.canIntercept&&n.info==="react-transition"&&n.intercept({handler:function(){return new Promise(function(c){return i=c})},focusReset:"manual",scroll:"manual"})}function a(){i!==null&&(i(),i=null),l||setTimeout(t,20)}function t(){if(!l&&!navigation.transition){var n=navigation.currentEntry;n&&n.url!=null&&navigation.navigate(n.url,{state:n.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,i=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",a),navigation.addEventListener("navigateerror",a),setTimeout(t,100),function(){l=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",a),navigation.removeEventListener("navigateerror",a),i!==null&&(i(),i=null)}}}function js(e){this._internalRoot=e}Lc.prototype.render=js.prototype.render=function(e){var a=this._internalRoot;if(a===null)throw Error(f(409));var t=a.current,l=Aa();Pm(t,l,e,a,null,null)},Lc.prototype.unmount=js.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var a=e.containerInfo;Pm(e.current,2,null,e,null,null),jc(),a[Nl]=null}};function Lc(e){this._internalRoot=e}Lc.prototype.unstable_scheduleHydration=function(e){if(e){var a=$s();e={blockedOn:null,target:e,priority:a};for(var t=0;t<$t.length&&a!==0&&a<$t[t].priority;t++);$t.splice(t,0,e),t===0&&n0(e)}};var s0=_.version;if(s0!=="19.3.1")throw Error(f(527,s0,"19.3.1"));Z.findDOMNode=function(e){var a=e._reactInternals;if(a===void 0)throw typeof e.render=="function"?Error(f(188)):(e=Object.keys(e).join(","),Error(f(268,e)));return e=ze(a),e=e!==null?U(e):null,e=e===null?null:e.stateNode,e};var ov={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:R,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Xc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Xc.isDisabled&&Xc.supportsFiber)try{gi=Xc.inject(ov),xa=Xc}catch{}}return rn.createRoot=function(e,a){if(!D(e))throw Error(f(299));var t=!1,l="",i=If,n=Pf,c=ed;return a!=null&&(a.unstable_strictMode===!0&&(t=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(i=a.onUncaughtError),a.onCaughtError!==void 0&&(n=a.onCaughtError),a.onRecoverableError!==void 0&&(c=a.onRecoverableError)),a=Wm(e,1,!1,null,null,t,l,null,i,n,c,o0),e[Nl]=a.current,as(e),new js(a)},rn.hydrateRoot=function(e,a,t){if(!D(e))throw Error(f(299));var l=!1,i="",n=If,c=Pf,o=ed,s=null;return t!=null&&(t.unstable_strictMode===!0&&(l=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(n=t.onUncaughtError),t.onCaughtError!==void 0&&(c=t.onCaughtError),t.onRecoverableError!==void 0&&(o=t.onRecoverableError),t.formState!==void 0&&(s=t.formState)),a=Wm(e,1,!0,a,t??null,l,i,s,n,c,o,o0),a.context=Im(null),t=a.current,l=Aa(),l=Pc(l),i=Rt(l),i.callback=null,Ut(t,i,l),t=l,a.current.lanes=t,bi(a,t),it(a),e[Nl]=a.current,as(e),new Lc(a)},rn.version="19.3.1",rn}var y0;function xv(){if(y0)return As.exports;y0=1;function v(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(v)}catch(_){console.error(_)}}return v(),As.exports=yv(),As.exports}var _v=xv();/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sv=v=>v==null?void 0:v.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function zv(v,_,T=[]){if(_==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:Sv(v),size:24,node:_,...T.length>0?{aliases:T}:{}}}/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nv=v=>{let _="",T=!1;for(const f of v){if(f==="-"||f==="_"||f<=" "){T=_.length>0;continue}_.length===0?_+=f.toLowerCase():_+=T?f.toUpperCase():f,T=!1}return _};/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jv=v=>{const _=Nv(v);return _.charAt(0).toUpperCase()+_.slice(1)};/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Us=(...v)=>v.filter((_,T,f)=>!!_&&_.trim()!==""&&f.indexOf(_)===T).join(" ").trim();/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _l={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function Ms(v){return v!=null}function Ev(v,_={}){var H,be;const T=_.attributeNames??{},f=ce=>T[ce]??ce,D=v.size??v.width??_l.width,j=v.size??v.height??_l.height,k=((H=v.aliases)==null?void 0:H.filter(ce=>typeof ce=="string"&&ce.trim()!=="").map(ce=>`lucide-${ce}`))??[],Y=[...v.name?[`lucide-${v.name}`]:[],...k],V=((be=_.className)==null?void 0:be.split(" ").filter(Boolean))??[],ze=_.includeDefaultClasses===!1?Us(...V):Us("lucide",...Y,...V),U=_.absoluteStrokeWidth?Number(_.strokeWidth??_l["stroke-width"])*Number(v.size??v.width??_l.width)/Number(_.size??_.width??_l.width):_.strokeWidth??_l["stroke-width"];return["svg",{...Object.entries(_l).reduce((ce,[fe,K])=>(ce[f(fe)]=K,ce),{}),..."color"in _&&_.color&&{[f("stroke")]:_.color},..."size"in _&&Ms(_.size)&&{[f("width")]:_.size,[f("height")]:_.size},..."width"in _&&Ms(_.width)&&{[f("width")]:_.width},..."height"in _&&Ms(_.height)&&{[f("height")]:_.height},[f("stroke-width")]:U,...ze&&{[f("class")]:ze},[f("viewBox")]:`0 0 ${D} ${j}`,..._.hasA11yProp===!1?{[f("aria-hidden")]:"true"}:{},..."attributes"in _&&_.attributes},v.node.map(ce=>{const[fe,K,Me]=ce,Ce=_.nonScalingStroke?{[f("vector-effect")]:"non-scaling-stroke",...K}:K;return Me?[fe,Ce,Me]:[fe,Ce]})]}/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function Tv(v,_={}){return Ev(v,{..._,attributeNames:{..._.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Av=v=>{for(const _ in v)if(_.startsWith("aria-")||_==="role"||_==="title")return!0;return!1},Cv=I.createContext({}),Ov=()=>I.useContext(Cv),Dv=I.forwardRef(({color:v,size:_,width:T,height:f,strokeWidth:D,absoluteStrokeWidth:j,nonScalingStroke:k,className:Y="",children:V,iconNode:ze=[],icon:U={node:ze,aliases:[],size:24},...x},H)=>{const{size:be=24,strokeWidth:ce=2,absoluteStrokeWidth:fe=!1,nonScalingStroke:K=!1,color:Me="currentColor",className:Ce=""}=Ov()??{},ia=!!V||Av(x),[ta,ra,Xe=[]]=Tv(U,{color:v??Me,width:T??_??be,height:f??_??be,strokeWidth:D??ce,absoluteStrokeWidth:j??fe,nonScalingStroke:k??K,className:Us(Ce,Y),hasA11yProp:ia,attributes:x});return I.createElement(ta,{ref:H,...ra},[...Xe.map(([C,w])=>I.createElement(C,w)),...Array.isArray(V)?V:[V]])});/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function le(v,_=[],T=[]){const f=typeof v=="string"?zv(v,_,T):v,D=I.forwardRef(({className:j,...k},Y)=>I.createElement(Dv,{ref:Y,icon:f,className:j,...k}));return f.name&&(D.displayName=jv(f.name)),D}/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j0={name:"arrow-down",size:24,node:[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]]};j0.node;const Mv=le(j0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E0={name:"arrow-left",size:24,node:[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]};E0.node;const x0=le(E0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T0={name:"arrow-right",size:24,node:[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]};T0.node;const Rv=le(T0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A0={name:"arrow-up",size:24,node:[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]]};A0.node;const Uv=le(A0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C0={name:"book-bookmark",size:24,node:[["path",{d:"M10 2v7.751a.25.25 0 00.407.195l2.28-1.834a.5.5 0 01.627 0l2.28 1.834A.25.25 0 0016 9.751V2",key:"x9x4jl"}],["path",{d:"M4 19.5v-15A2.5 2.5 0 016.5 2H19a1 1 0 011 1v18a1 1 0 01-1 1H6.5a1 1 0 010-5H20",key:"1889un"}]],aliases:["book-marked"]};C0.node;const Hv=le(C0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const O0={name:"book-open",size:24,node:[["path",{d:"M12 5v16",key:"1f6ucr"}],["path",{d:"M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z",key:"1fyvmf"}]]};O0.node;const D0=le(O0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M0={name:"bookmark",size:24,node:[["path",{d:"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z",key:"oz39mx"}]]};M0.node;const wv=le(M0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R0={name:"calendar-heart",size:24,node:[["path",{d:"M12.127 21H5a2 2 0 01-2-2V5a2 2 0 012-2h14a2 2 0 012 2v5.125",key:"1fsxpc"}],["path",{d:"M14.62 17.8A2.25 2.25 0 1118 14.836a2.25 2.25 0 113.38 2.966l-2.626 2.856a.998.998 0 01-1.507 0z",key:"1gk3ue"}],["path",{d:"M16 2v3",key:"otl347"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M8 2v3",key:"1ioesn"}]]};R0.node;const Gv=le(R0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U0={name:"check",size:24,node:[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]};U0.node;const Bv=le(U0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H0={name:"chevron-left",size:24,node:[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]};H0.node;const w0=le(H0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G0={name:"chevron-right",size:24,node:[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]};G0.node;const Bs=le(G0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B0={name:"circle-check-big",size:24,node:[["path",{d:"M21.801 10A10 10 0 1 1 17 3.335",key:"yps3ct"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]],aliases:["check-circle"]};B0.node;const qv=le(B0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q0={name:"circle-check",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m16 9-5.5 5.5L8 12",key:"xofnsj"}]],aliases:["check-circle-2"]};q0.node;const Y0=le(q0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L0={name:"circle-exclamation-point",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]],aliases:["alert-circle","circle-alert"]};L0.node;const Yv=le(L0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const X0={name:"clock",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 6v6l4 2",key:"mmk7yg"}]]};X0.node;const Lv=le(X0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q0={name:"compass",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}]]};Q0.node;const Xv=le(Q0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V0={name:"external-link",size:24,node:[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]};V0.node;const dn=le(V0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z0={name:"eye",size:24,node:[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]};Z0.node;const Qv=le(Z0);/**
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
 */const $0={name:"graduation-cap",size:24,node:[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",key:"j76jl0"}],["path",{d:"M22 10v6",key:"1lu8f3"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5",key:"1r8lef"}]]};$0.node;const Zv=le($0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F0={name:"heart-handshake",size:24,node:[["path",{d:"M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676.6.6 0 0 1-.818.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.535 5.362a2 2 0 0 0 2.879.052 2.12 2.12 0 0 0-.004-3 2.124 2.124 0 1 0 3-3 2.124 2.124 0 0 0 3.004 0 2 2 0 0 0 0-2.828l-1.881-1.882a2.41 2.41 0 0 0-3.409 0l-1.71 1.71a2 2 0 0 1-2.828 0 2 2 0 0 1 0-2.828l2.823-2.762",key:"17lmqv"}]]};F0.node;const Hs=le(F0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W0={name:"heart",size:24,node:[["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",key:"mvr1a0"}]]};W0.node;const Rs=le(W0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I0={name:"house",size:24,node:[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"r6nss1"}]],aliases:["home"]};I0.node;const Jv=le(I0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P0={name:"landmark",size:24,node:[["path",{d:"M10 18v-7",key:"wt116b"}],["path",{d:"M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z",key:"yxxwt6"}],["path",{d:"M14 18v-7",key:"vav6t3"}],["path",{d:"M18 18v-7",key:"aexdmj"}],["path",{d:"M3 22h18",key:"8prr45"}],["path",{d:"M6 18v-7",key:"1ivflk"}]]};P0.node;const Kv=le(P0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eh={name:"map-pin",size:24,node:[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]]};eh.node;const ws=le(eh);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ah={name:"maximize-2",size:24,node:[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"m21 3-7 7",key:"1l2asr"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M9 21H3v-6",key:"wtvkvv"}]]};ah.node;const kv=le(ah);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const th={name:"menu",size:24,node:[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]]};th.node;const $v=le(th);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lh={name:"message-square",size:24,node:[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",key:"18887p"}]]};lh.node;const Fv=le(lh);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ih={name:"newspaper",size:24,node:[["path",{d:"M15 18h-5",key:"95g1m2"}],["path",{d:"M18 14h-8",key:"sponae"}],["path",{d:"M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2",key:"39pd36"}],["rect",{width:"8",height:"4",x:"10",y:"6",rx:"1",key:"aywv1n"}]]};ih.node;const _0=le(ih);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nh={name:"send",size:24,node:[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]]};nh.node;const Wv=le(nh);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ch={name:"shopping-bag",size:24,node:[["path",{d:"M16 10a4 4 0 0 1-8 0",key:"1ltviw"}],["path",{d:"M3.103 6.034h17.794",key:"awc11p"}],["path",{d:"M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z",key:"o988cm"}]]};ch.node;const uh=le(ch);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oh={name:"sparkles",size:24,node:[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],aliases:["stars"]};oh.node;const Qc=le(oh);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sh={name:"target",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]]};sh.node;const Iv=le(sh);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rh={name:"users-round",size:24,node:[["path",{d:"M18 21a8 8 0 0 0-16 0",key:"3ypg7q"}],["circle",{cx:"10",cy:"8",r:"5",key:"o932ke"}],["path",{d:"M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3",key:"10s06x"}]],aliases:["users-2"]};rh.node;const Pv=le(rh);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fh={name:"x",size:24,node:[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]};fh.node;const dh=le(fh),mh="/biblioteca-inca/assets/logo-Bhvt6sKE.svg";function eb({currentPage:v="home"}){const[_,T]=I.useState(!1),[f,D]=I.useState(!1);I.useEffect(()=>{const Y=()=>{D(window.scrollY>80)};return Y(),window.addEventListener("scroll",Y,{passive:!0}),()=>window.removeEventListener("scroll",Y)},[v]);const j=f||_,k=[{name:"Inicio",href:"#inicio"},{name:"Quienes Somos",href:"#nosotros"},{name:"Proyectos",href:"#cultura"},{name:"Impacto Social",href:"#impacto"},{name:"Librería",href:"#libreria"},{name:"Contacto",href:"#contacto"}];return u.jsxs("header",{className:`navbar-wrapper ${j?"is-solid":"is-overlay"}`,children:[j&&u.jsx("div",{className:"inca-pattern-border"}),u.jsxs("div",{className:"container nav-content",children:[u.jsxs("a",{href:"#inicio",className:"brand-logo",children:[u.jsx("div",{className:"brand-icon",children:u.jsx("img",{src:mh})}),u.jsxs("div",{className:"brand-texts",children:[u.jsx("span",{className:"brand-title font-display",children:"BIBLIOTECA INCA"}),u.jsx("span",{className:"brand-sub",children:"Libros de herencia cultural"})]})]}),u.jsxs("nav",{className:"desktop-menu",children:[k.map(Y=>u.jsx("a",{href:Y.href,className:`nav-link ${Y.page&&Y.page===v?"is-current":""}`,children:Y.name},Y.name)),u.jsxs("a",{href:"#colabora",className:"btn btn-primary nav-cta",children:[u.jsx(Hs,{size:16}),u.jsx("span",{children:"Apoyar Legado"})]})]}),u.jsx("button",{className:"mobile-toggle",onClick:()=>T(!_),"aria-label":"Abrir menú",children:_?u.jsx(dh,{size:26}):u.jsx($v,{size:26})})]}),_&&u.jsx("div",{className:"mobile-menu",children:u.jsxs("div",{className:"mobile-links",children:[k.map(Y=>u.jsx("a",{href:Y.href,className:"mobile-link",onClick:()=>T(!1),children:Y.name},Y.name)),u.jsxs("a",{href:"#colabora",className:"btn btn-primary",style:{marginTop:"1rem",width:"100%"},onClick:()=>T(!1),children:[u.jsx(Hs,{size:18}),u.jsx("span",{children:"Colaborar con la Biblioteca"})]})]})}),u.jsx("style",{children:`
        .navbar-wrapper {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 100;
          transition: background 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease;
        }
        .navbar-wrapper.is-overlay {
          background: linear-gradient(180deg, rgba(227, 196, 141, 0.57) 0%, rgba(14, 11, 9, 0) 60%);
          
        }
        .navbar-wrapper.is-solid {
          background: rgba(252, 250, 247, 0.96);
          backdrop-filter: blur(8px);
          border-bottom: 1px solid var(--border-subtle);
          box-shadow: 0 4px 20px rgba(255, 252, 252, 0.06);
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
          width: 150px;
        }
        .brand-texts {
          display: flex;
          flex-direction: column;
        }
        .brand-title {
          font-family: 'Oswald', var(--font-display), sans-serif;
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
      `})]})}const ab="/biblioteca-inca/assets/DSC08156-rgvrRQk3.JPG",tb="/biblioteca-inca/assets/DSC08175-CTgcGQAt.JPG",lb="/biblioteca-inca/assets/DSC08178-5uG6Gkmx.JPG",ib="/biblioteca-inca/assets/DSC08180-DOEaEn8h.JPG",nb="/biblioteca-inca/assets/DSC08181-D7FxKfnz.JPG",cb="/biblioteca-inca/assets/DSC08187-DFl1m90h.JPG",ub="/biblioteca-inca/assets/DSC08189-vAbdz-y9.JPG",ob="/biblioteca-inca/assets/DSC08191-BzN7bf0k.JPG",sb="/biblioteca-inca/assets/DSC08195-BByi3mz3.JPG",rb="/biblioteca-inca/assets/DSC08198-D35WqEoU.JPG",fb="/biblioteca-inca/assets/DSC08204-CF0WknOp.JPG",db="/biblioteca-inca/assets/DSC08220-D2xuRVNp.JPG",mb="/biblioteca-inca/assets/DSC08224-LO-4_jrK.JPG",hb="/biblioteca-inca/assets/DSC08228-CoSzuvDx.JPG",gb="/biblioteca-inca/assets/DSC08231-DKhdTCpA.JPG",vb="/biblioteca-inca/assets/DSC08233-DE5vxtx4.JPG",bb="/biblioteca-inca/assets/DSC08241-DZScHpvN.JPG",pb="/biblioteca-inca/assets/DSC08248-VC5K-WQr.JPG",yb="/biblioteca-inca/assets/DSC08251-DBHsuZKO.JPG",xb="/biblioteca-inca/assets/DSC08254-D7pDjHhb.JPG",_b="/biblioteca-inca/assets/DSC08257-UWQDSZOv.JPG",Sb="/biblioteca-inca/assets/DSC08260-oERbF4fD.JPG",zb="/biblioteca-inca/assets/DSC08298-CGC5HU-0.JPG",Nb="/biblioteca-inca/assets/DSC08306-BK02OGtp.JPG",jb="/biblioteca-inca/assets/actividades1-ZT159Vmp.jpg",Eb="/biblioteca-inca/assets/actividades2-Cga1v3PH.jpg",Tb="/biblioteca-inca/assets/actividades3-CVWoRycb.jpg",Ab="/biblioteca-inca/assets/actividades4-B9b_Aouk.jpg",Cb="/biblioteca-inca/assets/actividades5-yAfBzKbN.jpg",Ob="/biblioteca-inca/assets/biblio1-DAe9FpWD.JPG",Db="/biblioteca-inca/assets/biblio2-Dxhg2gdN.JPG",Mb="/biblioteca-inca/assets/biblio3-Cra_1axy.JPG",Rb="/biblioteca-inca/assets/biblio4-Bad18nWk.JPG",Ub="/biblioteca-inca/assets/biblio5-L9ZZ4oNl.JPG",Hb="/biblioteca-inca/assets/cine1-c3HMPvJT.jpg",wb="/biblioteca-inca/assets/cine2-DSss7Kf2.jpg",Gb="/biblioteca-inca/assets/coleccion0-DyOZ_QYx.JPG",Bb="/biblioteca-inca/assets/coleccion1-DyX2HPl_.JPG",qb="/biblioteca-inca/assets/fondo0-BHlRqC12.JPG",Yb="/biblioteca-inca/assets/fondo1-DZTsGS5X.JPG",Lb="/biblioteca-inca/assets/fondo2-CetO5Dh7.JPG",Xb="/biblioteca-inca/assets/fondo3-DKgRxEI2.JPG",Qb="/biblioteca-inca/assets/historiaAmbientes-Cc4MuB3A.JPG",Vb="/biblioteca-inca/assets/jardin0-CC0ayg5v.JPG",Zb="/biblioteca-inca/assets/jardin1-CPi1Ug3T.JPG",Jb="/biblioteca-inca/assets/jardin2-DcI9ts_4.JPG",Kb="/biblioteca-inca/assets/jardin3-BEqWjYuO.JPG",kb="/biblioteca-inca/assets/jatata0-CTWbuyR9.JPG",$b="/biblioteca-inca/assets/jatata1-zthp21ES.JPG",Fb="/biblioteca-inca/assets/jatata2-ayNbzI9v.JPG",Wb="/biblioteca-inca/assets/jatata3-Bc-k5wH3.JPG",Ib="/biblioteca-inca/assets/libreria0-Cq3U9f7W.JPG",Pb="/biblioteca-inca/assets/libreria1-rd8c6iiV.JPG",ep="/biblioteca-inca/assets/libreria2-BTgvYEAJ.JPG",ap="/biblioteca-inca/assets/libreria3-CrEPKhS5.JPG",tp="/biblioteca-inca/assets/libreria4-Tee4ufbr.JPG",lp="/biblioteca-inca/assets/portadaAmbientes-BGN2Va10.JPG",ip="/biblioteca-inca/assets/portadaBiblio-D9oROJRO.JPG",np="/biblioteca-inca/assets/presentacion3-ZxCi_KqN.jpg",cp="/biblioteca-inca/assets/presentacionL1-5bo42SYs.jpg",up="/biblioteca-inca/assets/presentacionL2-CqfhbEoU.jpg",op="/biblioteca-inca/assets/salon0-BgAZIuOZ.JPG",sp="/biblioteca-inca/assets/salon1-BcEqe85t.JPG",rp=Object.assign({"./fotos/DSC08156.JPG":ab,"./fotos/DSC08175.JPG":tb,"./fotos/DSC08178.JPG":lb,"./fotos/DSC08180.JPG":ib,"./fotos/DSC08181.JPG":nb,"./fotos/DSC08187.JPG":cb,"./fotos/DSC08189.JPG":ub,"./fotos/DSC08191.JPG":ob,"./fotos/DSC08195.JPG":sb,"./fotos/DSC08198.JPG":rb,"./fotos/DSC08204.JPG":fb,"./fotos/DSC08220.JPG":db,"./fotos/DSC08224.JPG":mb,"./fotos/DSC08228.JPG":hb,"./fotos/DSC08231.JPG":gb,"./fotos/DSC08233.JPG":vb,"./fotos/DSC08241.JPG":bb,"./fotos/DSC08248.JPG":pb,"./fotos/DSC08251.JPG":yb,"./fotos/DSC08254.JPG":xb,"./fotos/DSC08257.JPG":_b,"./fotos/DSC08260.JPG":Sb,"./fotos/DSC08298.JPG":zb,"./fotos/DSC08306.JPG":Nb,"./fotos/actividades1.jpg":jb,"./fotos/actividades2.jpg":Eb,"./fotos/actividades3.jpg":Tb,"./fotos/actividades4.jpg":Ab,"./fotos/actividades5.jpg":Cb,"./fotos/biblio1.JPG":Ob,"./fotos/biblio2.JPG":Db,"./fotos/biblio3.JPG":Mb,"./fotos/biblio4.JPG":Rb,"./fotos/biblio5.JPG":Ub,"./fotos/cine1.jpg":Hb,"./fotos/cine2.jpg":wb,"./fotos/coleccion0.JPG":Gb,"./fotos/coleccion1.JPG":Bb,"./fotos/fondo0.JPG":qb,"./fotos/fondo1.JPG":Yb,"./fotos/fondo2.JPG":Lb,"./fotos/fondo3.JPG":Xb,"./fotos/historiaAmbientes.JPG":Qb,"./fotos/jardin0.JPG":Vb,"./fotos/jardin1.JPG":Zb,"./fotos/jardin2.JPG":Jb,"./fotos/jardin3.JPG":Kb,"./fotos/jatata0.JPG":kb,"./fotos/jatata1.JPG":$b,"./fotos/jatata2.JPG":Fb,"./fotos/jatata3.JPG":Wb,"./fotos/libreria0.JPG":Ib,"./fotos/libreria1.JPG":Pb,"./fotos/libreria2.JPG":ep,"./fotos/libreria3.JPG":ap,"./fotos/libreria4.JPG":tp,"./fotos/portadaAmbientes.JPG":lp,"./fotos/portadaBiblio.JPG":ip,"./fotos/presentacion3.jpg":np,"./fotos/presentacionL1.jpg":cp,"./fotos/presentacionL2.jpg":up,"./fotos/salon0.JPG":op,"./fotos/salon1.JPG":sp}),sa=Object.fromEntries(Object.entries(rp).map(([v,_])=>[v.split("/").pop().split(".")[0],_])),mi=[{id:1,location:"Cochabamba · Bolivia",titleLine1:"BIBLIOTECA",titleLine2:"INCA",cardTitle:`NUESTRO
ESPACIO`,description:"Más de cuatro décadas custodiando el pensamiento, la literatura y la memoria viva de las culturas andinas desde el corazón de Bolivia.",ctaText:"EXPLORAR ESPACIOS",ctaHref:"#/espacios",image:sa.portadaAmbientes},{id:2,location:"Archivo Histórico · +300.000 Ejemplares",titleLine1:"ACTIVIDADES",titleLine2:"CULTURALES",cardTitle:`Actividades
Culturales`,description:"Colecciones únicas de historia, filosofía, arte y letras reunidas para investigadores, estudiantes y amantes del libro latinoamericano.",ctaText:"NUESTRA HISTORIA",ctaHref:"#nosotros",image:sa.actividades5},{id:3,location:"6 Naciones · Bolivia, Perú, Ecuador, Colombia, Venezuela y Chile",titleLine1:"PRESENTACION",titleLine2:"DE LIBROS",cardTitle:`Presentación
de Libros`,description:"Un puente bibliográfico entre seis repúblicas hermanas, reconocido internacionalmente por el proyecto LARRP y universidades del mundo.",ctaText:"VER COLECCIÓN",ctaHref:"#patrimonio",image:sa.presentacionL1},{id:4,location:"Cine, Libros y Diálogo · El Frutillar",titleLine1:"PROYECCIONES",titleLine2:"CINEMATOGRAFICAS",cardTitle:`Proyecciones
Cinematográficas`,description:"Proyecciones cinematográficas, presentaciones de autores, encuentros de periodistas y actividades inmersivas abiertas a la comunidad.",ctaText:"ACTIVIDADES CULTURALES",ctaHref:"#cultura",image:sa.cine2},{id:5,location:"Fundación 1985 · Don Alfredo Montalvo",titleLine1:"ACTIVISMO",titleLine2:"SOCIAL",cardTitle:`ACTIVISMO
SOCIAL`,description:"Súmate mediante alianzas institucionales, voluntariado o donaciones para preservar y digitalizar este tesoro cultural para nuevas generaciones.",ctaText:"APOYAR EL LEGADO",ctaHref:"#colabora",image:sa.actividades1}],S0=6e3,z0=780;function fp(){const[v,_]=I.useState(0),[T,f]=I.useState(0),[D,j]=I.useState(null),[k,Y]=I.useState(!1),V=I.useRef(null),ze=I.useRef(null),U=I.useRef(new Map),x=I.useRef(new Map),H=I.useRef("next"),be=I.useRef(!1),ce=I.useRef(null),fe=mi.length,K=mi[v],Me=mi[T],Ce=I.useMemo(()=>{const C=[];for(let w=1;w<fe;w+=1)C.push(mi[(v+w)%fe]);return C},[v,fe]),ia=I.useCallback((C,w="next")=>{if(C===v||be.current)return;H.current=w;const Ye=V.current,pe=mi[C],Re=U.current.get(pe.id),Ue=new Map;U.current.forEach((Qe,xe)=>{Qe&&Ue.set(xe,Qe.getBoundingClientRect())}),x.current=Ue;let fa=null;if(Ye&&Re){const Qe=Ye.getBoundingClientRect(),xe=Re.getBoundingClientRect();xe.width>0&&xe.height>0&&(fa={top:xe.top-Qe.top,left:xe.left-Qe.left,width:xe.width,height:xe.height,heroWidth:Qe.width,heroHeight:Qe.height})}be.current=!0,j({id:pe.id,targetIndex:C,image:pe.image,title:pe.titleLine1,startRect:fa,key:`${pe.id}-${Date.now()}`}),_(C)},[v]),ta=I.useCallback(()=>{ia((v+1)%fe,"next")},[v,fe,ia]),ra=I.useCallback(()=>{ia((v-1+fe)%fe,"prev")},[v,fe,ia]);I.useEffect(()=>{if(k)return;const C=setInterval(()=>{ta()},S0);return()=>clearInterval(C)},[ta,k]),I.useLayoutEffect(()=>{if(!D||!ze.current)return;const C=ze.current,{startRect:w,targetIndex:Ye}=D;let pe;w?pe=C.animate([{top:`${w.top}px`,left:`${w.left}px`,width:`${w.width}px`,height:`${w.height}px`,borderRadius:"14px",boxShadow:"0 24px 45px rgba(0,0,0,0.55)"},{top:"0px",left:"0px",width:`${w.heroWidth}px`,height:`${w.heroHeight}px`,borderRadius:"0px",boxShadow:"0 0 0 rgba(0,0,0,0)"}],{duration:z0,easing:"cubic-bezier(0.65, 0, 0.35, 1)",fill:"forwards"}):pe=C.animate([{opacity:0,transform:"scale(1.06)"},{opacity:1,transform:"scale(1)"}],{duration:620,easing:"cubic-bezier(0.22, 1, 0.36, 1)",fill:"forwards"});const Re=()=>{f(Ye),ce.current=requestAnimationFrame(()=>{j(null),be.current=!1})};return pe.onfinish=Re,()=>{ce.current&&cancelAnimationFrame(ce.current),pe.cancel()}},[D]),I.useLayoutEffect(()=>{const C=x.current;!C||C.size===0||(Ce.forEach((w,Ye)=>{const pe=U.current.get(w.id);if(!pe)return;const Re=C.get(w.id);if(Re){const Ue=pe.getBoundingClientRect(),fa=Re.left-Ue.left,Qe=Re.top-Ue.top;(Math.abs(fa)>1||Math.abs(Qe)>1)&&pe.animate([{transform:`translate3d(${fa}px, ${Qe}px, 0)`},{transform:"translate3d(0, 0, 0)"}],{duration:z0-40,easing:"cubic-bezier(0.65, 0, 0.35, 1)"})}else{const Ue=H.current==="prev"?"-36px":"56px";pe.animate([{opacity:0,transform:`translate3d(${Ue}, 0, 0) scale(0.92)`},{opacity:1,transform:"translate3d(0, 0, 0) scale(1)"}],{duration:650,delay:140,easing:"cubic-bezier(0.22, 1, 0.36, 1)",fill:"both"})}}),x.current=new Map)},[Ce]);const Xe=String(v+1).padStart(2,"0");return u.jsxs("section",{id:"inicio",ref:V,className:"cover-hero","aria-label":"Portada Biblioteca Inca",children:[u.jsx("div",{className:"cover-progress-track","aria-hidden":"true",children:u.jsx("div",{className:`cover-progress-bar ${k?"is-paused":""}`,style:{animationDuration:`${S0}ms`}},`progress-${K.id}`)}),u.jsxs("div",{className:"cover-bg-layer",children:[u.jsx("img",{src:Me.image,alt:`${Me.titleLine1} ${Me.titleLine2}`,className:"cover-bg-img",loading:"eager",decoding:"async"}),u.jsx("div",{className:"cover-bg-scrim"})]}),D&&u.jsxs("div",{ref:ze,className:"cover-expanding-layer","aria-hidden":"true",children:[u.jsx("img",{src:D.image,alt:"",className:"cover-bg-img",loading:"eager"}),u.jsx("div",{className:"cover-bg-scrim"})]},D.key),u.jsxs("div",{className:"container cover-stage",children:[u.jsxs("div",{className:"cover-left",children:[u.jsxs("div",{className:"cover-eyebrow-wrap",children:[u.jsx("span",{className:"cover-accent-line"}),u.jsx("p",{className:"cover-location",children:K.location})]}),u.jsxs("h1",{className:"cover-title",children:[u.jsx("span",{className:"cover-title-line",children:K.titleLine1}),u.jsx("span",{className:"cover-title-line",children:K.titleLine2})]}),u.jsx("p",{className:"cover-desc",children:K.description}),u.jsxs("div",{className:"cover-cta-row",children:[u.jsx("a",{href:K.ctaHref,className:"cover-icon-btn","aria-label":"Guardar o explorar",children:u.jsx(wv,{size:16,fill:"currentColor"})}),u.jsx("a",{href:K.ctaHref,className:"cover-pill-btn",children:K.ctaText})]})]},`content-${K.id}`),u.jsxs("div",{className:"cover-right",onMouseEnter:()=>Y(!0),onMouseLeave:()=>Y(!1),children:[u.jsx("div",{className:"cover-cards-track",children:Ce.map(C=>u.jsxs("button",{type:"button",ref:w=>{w?U.current.set(C.id,w):U.current.delete(C.id)},className:"cover-card",onClick:()=>ia(mi.findIndex(w=>w.id===C.id),"next"),"aria-label":`Ver ${C.titleLine1} ${C.titleLine2}`,children:[u.jsx("img",{src:C.image,alt:`${C.titleLine1} ${C.titleLine2}`,className:"cover-card-img",loading:"eager",decoding:"async"}),u.jsx("div",{className:"cover-card-scrim"}),u.jsxs("div",{className:"cover-card-content",children:[u.jsx("span",{className:"cover-card-bar"}),u.jsx("span",{className:"cover-card-loc",children:C.location}),u.jsx("span",{className:"cover-card-title",children:C.cardTitle.split(`
`).map((w,Ye)=>u.jsxs(hv.Fragment,{children:[w,Ye===0&&u.jsx("br",{})]},Ye))})]})]},C.id))}),u.jsxs("div",{className:"cover-controls-row",children:[u.jsxs("div",{className:"cover-arrows",children:[u.jsx("button",{type:"button",className:"cover-arrow-btn",onClick:ra,"aria-label":"Diapositiva anterior",children:u.jsx(w0,{size:18})}),u.jsx("button",{type:"button",className:"cover-arrow-btn",onClick:ta,"aria-label":"Siguiente diapositiva",children:u.jsx(Bs,{size:18})})]}),u.jsx("div",{className:"cover-divider-line"}),u.jsx("div",{className:"cover-counter","aria-live":"polite",children:u.jsx("span",{className:"cover-counter-num",children:Xe},Xe)})]})]})]}),u.jsxs("a",{href:"#presentacion",className:"cover-scroll-cue","aria-label":"Desplazar hacia abajo para explorar la biblioteca",children:[u.jsx(Mv,{size:15}),u.jsx("span",{children:"Explorar sitio"})]}),u.jsx("style",{children:`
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
      `})]})}const pa={tagline:"Preservamos el conocimiento. Compartimos nuestra cultura. Construimos futuro.",heroDesc:"Un espacio cultural fundado en 1985 por Alfredo Montalvo en Cochabamba, Bolivia. Custodio de más de 300.000 ejemplares y del pensamiento de 6 naciones andinas.",location:"Cochabamba, Bolivia",address:"Avenida Segunda Circunvalación, casi calle Roma, zona El Frutillar",linktree:"https://linktr.ee/bibliotecainca",stats:[{value:"+300.000",label:"Ejemplares de colección",desc:"Literatura, filosofía, arte e historia"},{value:"6",label:"Países Andinos",desc:"Bolivia, Perú, Ecuador, Colombia, Venezuela y Chile"},{value:"1985",label:"Año de Fundación",desc:"Más de 4 décadas conservando la memoria"},{value:"ARL / LARRP",label:"Reconocimiento Internacional",desc:"Miembro del Latin Americanist Research Resources Project"}],countries:[{name:"Bolivia",flag:"🇧🇴",desc:"Historia republicana, culturas originarias, sociología y minería andina."},{name:"Perú",flag:"🇵🇪",desc:"Legado incaico, virreinato, literatura y estudios andinos."},{name:"Ecuador",flag:"🇪🇨",desc:"Pensamiento crítico, historia indígena y letras contemporáneas."},{name:"Colombia",flag:"🇨🇴",desc:"Letras universales, periodismo, archivo histórico y poesía."},{name:"Venezuela",flag:"🇻🇪",desc:"Ensayo sociopolítico, historia libertadora y literatura clásica."},{name:"Chile",flag:"🇨🇱",desc:"Poesía cumbre, crónica histórica e investigación latinoamericana."}],activities:[{id:"proyecciones",title:"Proyecciones Cinematográficas",desc:"Ciclos de exhibición audiovisual y cine-debate para acercar la historia, el cine de autor y las expresiones vivas de la región.",icon:"Film",image:"https://images.openai.com/static-rsc-4/ufjeG4CF4nXw5LsnwYHMkz49eE26sP92O_ulb-LTtc-zxtLqX1uxpJntYhGuCuTOe8rOr3W4J3xZUzj0SKxd_EI30EO91U5PcR8jGTtxaAiLzjfrXPe4lrGhoXbAqXlD8ZRLPfMrYUrWJ59IaoxQzbg3zCDnX4zeyjFUoDhDhzE?purpose=inline"},{id:"presentaciones",title:"Presentaciones de Libros",desc:"Encuentros con autores, investigadores y pensadores para dialogar y fomentar el debate constructivo en torno a las nuevas publicaciones.",icon:"BookOpen",image:"https://images.openai.com/static-rsc-4/QSyv5ZT344-lCQmUSbZ_K8hwoaA-2AomO8YM5_St9ELtxTKiCWrgOY2fkLWkbr4MeUOmbpypzOnZs-TfqfFFpJvnTh6uMwzX4OJwi0ucStL_YA1L4aywVA2kYfWVdS3lZP83tC47ij9mG8cmuI7aXANrLgZgi8lSQtWi3KO4LgQ?purpose=inline"},{id:"inmersivas",title:"Actividades Culturales e Inmersivas",desc:"Experiencias participativas que visibilizan el colorido, las tradiciones indígenas y las expresiones vivas de la cosmovisión andina.",icon:"Sparkles",image:"https://images.openai.com/static-rsc-4/izbWWoX_7c4YGmhHVaXCV1o6B9s-OGgEIsvNDJqaE3OfsDxq3Y0hdHzayIp536yLmSKMkIT3B8ZNglqXXkkwQ68LrQ84LzucsIn3R8S66rAachEbP10vr-iVZrj9QaGKYSY3aYeHeP_ww1Ygx4Ha8UMp9BFpbgplju0j8h2YcQ0?purpose=inline"},{id:"periodismo",title:"Encuentros de Periodistas de los Andes",desc:"Mesas de diálogo e intercambio para reflexionar sobre los desafíos de la comunicación y el relato periodístico de América Latina.",icon:"MessageSquare",image:"https://images.openai.com/static-rsc-4/niOBARc5Ory9ApE1qSojYl3Sxz4DcpS6i6HUJKlzcDXyACWRxjaI2qWHsNBFne8yTor6J74_bO2K4rrsWaJVbfZr3vUiFFVbOZvcS-LJ043_M7XC0koQCT7Jnll5pXzbn5JnE4v8mvl3wKVhToS-b0Nq73HXyCXWHeTV6bVGFaI?purpose=inline"},{id:"libreria",title:"Librería y Circulación de Obras",desc:"Un rincón para adquirir volúmenes especiales, libros de ocasión e investigaciones académicas, impulsando la lectura en casa.",icon:"ShoppingBag",image:"https://images.openai.com/static-rsc-4/xG7hZm_uIfPeHmojshuvhgTR5zYNLWbGeGjM3JfoB0KT7nQeLrHvR9vLE1BuOAcoMihmh9OomRNW3DsTK-Vmm8lxsmLIMuBMmg2Acu13nUuC65jKnnXHLiANb2HMvbGlaBF-S5f9XCAuYLf8us2zvzPfIQNamhM5I4ScrDurNgU?purpose=inline"}],socialImpact:[{title:"Acceso Democrático al Conocimiento",desc:"Consulta abierta para estudiantes escolares, universitarios e investigadores nacionales e internacionales.",icon:"GraduationCap"},{title:"Apoyo a la Investigación Global",desc:"Provisión de fuentes primarias y bibliografía andina especializada a universidades e institutos de América y Europa.",icon:"Globe"},{title:"Internado para Investigadores",desc:"Históricamente habilitó residencias donde académicos podían hospedarse in situ para dedicarse a sus tesis y publicaciones.",icon:"Home"},{title:"Atención Médica Solidaria",desc:"A través de la Fundación Biblioteca Inca se impulsó un consultorio de salud solidario subvencionado para familias del entorno.",icon:"Heart"}],audiences:["Estudiantes Universitarios y Escolares","Investigadores Nacionales e Internacionales","Docentes, Historiadores y Académicos","Escritores, Ensayistas y Poetas","Periodistas y Profesionales de la Comunicación","Comunidades y Organizaciones Culturales"],milestones:[{year:"1985",text:"Fundación de la Biblioteca Inca por Don Alfredo Montalvo en Cochabamba."},{year:"2000",text:"Incorporación oficial a la Association of Research Libraries (ARL) - Proyecto LARRP."},{year:"2001",text:"Alfredo Montalvo es distinguido como 'Ciudadano Meritorio de Cochabamba' por su aporte cívico y cultural."},{year:"Presente",text:"Proceso de apertura institucional, preservación digital y articulación de alianzas para la autosustentabilidad."}]};function dp(){return u.jsxs("section",{id:"presentacion",className:"hero-section",children:[u.jsxs("div",{className:"container hero-container",children:[u.jsxs("div",{className:"hero-content",children:[u.jsxs("div",{className:"section-tag",children:[u.jsx(Qc,{size:14}),u.jsx("span",{children:"Fundada en 1985 · Cochabamba, Bolivia"})]}),u.jsxs("h1",{className:"hero-title",children:["Una puerta viva al ",u.jsx("span",{className:"text-highlight",children:"conocimiento"})," y la cultura latinoamericana"]}),u.jsx("p",{className:"hero-subtitle",children:pa.tagline}),u.jsx("p",{className:"hero-description",children:pa.heroDesc}),u.jsxs("div",{className:"hero-actions",children:[u.jsxs("a",{href:"#patrimonio",className:"btn btn-primary",children:[u.jsx(D0,{size:18}),u.jsx("span",{children:"Explorar Patrimonio"})]}),u.jsxs("a",{href:"#colabora",className:"btn btn-outline",children:[u.jsx("span",{children:"Alianzas y Donaciones"}),u.jsx(Bs,{size:18})]})]}),u.jsx("div",{className:"hero-stats",children:pa.stats.map((v,_)=>u.jsxs("div",{className:"stat-card",children:[u.jsx("span",{className:"stat-number font-serif",children:v.value}),u.jsx("span",{className:"stat-label",children:v.label}),u.jsx("span",{className:"stat-desc",children:v.desc})]},_))})]}),u.jsx("div",{className:"hero-visual",children:u.jsxs("div",{className:"image-frame",children:[u.jsx("img",{src:"https://images.openai.com/static-rsc-4/zN-AqngVZl3YS1MUl-x-t-UaVNNmavMd4Bhm0TK8OXMDYQMH5-s2rtshEZQvm-YDGgYqppQMRlS1j-l8IkdGCMR0pqrAJAVX2RFYSl4c1PAbdfDa1AdI0R9TH9ZLespxXtrXRbI9izx745UNgK177BdMXSQ4xPmpR4_Ccuz6Bt8?purpose=inline",alt:"Instalaciones y colecciones de la Biblioteca Inca",className:"main-hero-img"}),u.jsxs("div",{className:"image-badge",children:[u.jsx("div",{className:"badge-bullet"}),u.jsx("span",{children:"Custodia de la Memoria Andina"})]})]})})]}),u.jsx("style",{children:`
        .hero-section {
          padding: 4rem 0 5rem 0;
          background: linear-gradient(180deg, #fcfaf7ff 0%, #f7f2ea 100%);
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
      `})]})}function mp(){return u.jsxs("section",{id:"nosotros",className:"section about-section",children:[u.jsxs("div",{className:"container",children:[u.jsxs("div",{className:"about-header text-center",children:[u.jsxs("div",{className:"section-tag",children:[u.jsx(Kv,{size:14}),u.jsx("span",{children:"Nuestra Identidad y Legado"})]}),u.jsx("h2",{className:"section-title",children:"Una historia construida a través del conocimiento"}),u.jsxs("p",{className:"section-desc mx-auto",children:["Fundada en 1985 por ",u.jsx("strong",{children:"Don Alfredo Montalvo"}),", la Biblioteca Inca nació de una pasión inquebrantable por recopilar la memoria viva del continente y proyectar iniciativas de impacto educativo y social."]})]}),u.jsxs("div",{className:"history-grid",children:[u.jsxs("div",{className:"history-text",children:[u.jsx("h3",{className:"history-subtitle",children:"El legado de Don Alfredo Montalvo"}),u.jsx("p",{children:"Su trabajo no se limitó a reunir publicaciones: también estuvo íntimamente vinculado con iniciativas sociales y culturales que buscaban aportar al desarrollo de la sociedad cochabambina y boliviana."}),u.jsx("p",{children:"Esta dedicación tenaz durante décadas permitió construir un patrimonio bibliográfico de incalculable valor para quienes buscan conocer, estudiar y descubrir la historia profunda, el pensamiento crítico y la identidad latinoamericana."}),u.jsxs("div",{className:"meaning-box",children:[u.jsx("span",{className:"meaning-title font-display",children:'¿QUÉ SIGNIFICA "INCA"?'}),u.jsxs("p",{children:["Las siglas ",u.jsx("strong",{children:"INCA"})," corresponden a ",u.jsx("strong",{children:"Instituto de Cultura Andina"}),", en homenaje y referencia directa al patrimonio histórico y sabiduría milenaria del Tahuantinsuyo."]})]})]}),u.jsxs("div",{className:"history-image-card",children:[u.jsx("img",{src:"https://images.openai.com/static-rsc-4/NZ8Clz5Oi4m9ka7I8VSWYUFFnzkRHi_gkxItHUzgIHFcycUcE2XPWrpxy49E_QTKYiRgVHY0DFnBn74K7g03lCWHgCQw4V0FsAV5v_UN5NvbMGWNozlmqqQLuzHaTQOCp_E0DM_t9DGV2o3BTKtyhZW7Hqr2YCENnJ3VsJ6UhmM?purpose=inline",alt:"Herencia y arquitectura colonial e histórica",className:"about-img"}),u.jsxs("div",{className:"about-quote",children:[u.jsx("p",{children:'"El conocimiento y la memoria andina pertenecen a las futuras generaciones."'}),u.jsx("cite",{children:"— Don Alfredo Montalvo, Ciudadano Meritorio de Cochabamba (2001)"})]})]})]}),u.jsxs("div",{className:"mv-cards-grid",children:[u.jsxs("div",{className:"mv-card",children:[u.jsx("div",{className:"mv-icon-wrapper mission",children:u.jsx(Iv,{size:28})}),u.jsx("h3",{className:"mv-title",children:"Nuestra Misión"}),u.jsxs("p",{className:"mv-text",children:["Aportar a la cultura mediante la ",u.jsx("strong",{children:"preservación, promoción y difusión"})," del conocimiento, los libros y las expresiones culturales latinoamericanas, asegurando el acceso libre a la investigación y el debate plural."]})]}),u.jsxs("div",{className:"mv-card",children:[u.jsx("div",{className:"mv-icon-wrapper vision",children:u.jsx(Qv,{size:28})}),u.jsx("h3",{className:"mv-title",children:"Nuestra Visión"}),u.jsxs("p",{className:"mv-text",children:["Ser una ",u.jsx("strong",{children:"institución autosustentable"}),", capaz de proyectar y difundir la riqueza intelectual latinoamericana a todo el mundo, generando oportunidades de encuentro fraterno, aprendizaje continuo y participación cultural activa."]})]})]}),u.jsxs("div",{className:"milestones-section",children:[u.jsx("h3",{className:"text-center font-serif",style:{fontSize:"1.6rem",marginBottom:"2rem"},children:"Hitos y Reconocimientos"}),u.jsx("div",{className:"timeline-grid",children:pa.milestones.map((v,_)=>u.jsxs("div",{className:"timeline-item",children:[u.jsx("div",{className:"timeline-badge font-serif",children:v.year}),u.jsx("p",{className:"timeline-content",children:v.text})]},_))})]})]}),u.jsx("style",{children:`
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
      `})]})}function hp(){return u.jsxs("section",{id:"patrimonio",className:"section heritage-section",children:[u.jsxs("div",{className:"container",children:[u.jsxs("div",{className:"text-center heritage-header",children:[u.jsxs("div",{className:"section-tag",children:[u.jsx(Hv,{size:14}),u.jsx("span",{children:"Patrimonio Bibliográfico"})]}),u.jsx("h2",{className:"section-title",children:"Un legado de más de 300.000 ejemplares"}),u.jsx("p",{className:"section-desc mx-auto",children:"Una de las colecciones privadas y culturales más voluminosas e importantes de Sudamérica, dedicada a preservar el pensamiento crítico, la memoria histórica y la producción intelectual de los países andinos."})]}),u.jsxs("div",{className:"heritage-hero-card",children:[u.jsxs("div",{className:"heritage-card-content",children:[u.jsx("span",{className:"heritage-badge font-display",children:"COBERTURA REGIONAL ESPECIALIZADA"}),u.jsx("h3",{className:"font-serif",style:{fontSize:"2rem",color:"#fff",marginBottom:"1rem"},children:"6 Países Andinos Conectados por la Memoria"}),u.jsx("p",{style:{color:"#e7e5e4",fontSize:"1.05rem",lineHeight:1.7,maxWidth:"680px"},children:"La colección reúne libros, tesis, documentos inéditos, investigaciones académicas, publicaciones gubernamentales y folletos de valor histórico incalculable provenientes de las naciones que integraron o limitaron con el mundo andino."})]}),u.jsxs("div",{className:"heritage-card-numbers",children:[u.jsxs("div",{className:"big-stat",children:[u.jsx("span",{className:"big-num font-serif",children:"+300.000"}),u.jsx("span",{className:"big-label",children:"Ejemplares Registrados"})]}),u.jsxs("div",{className:"big-stat",children:[u.jsx("span",{className:"big-num font-serif",children:"6"}),u.jsx("span",{className:"big-label",children:"Naciones Hermenadas"})]})]})]}),u.jsx("div",{className:"countries-grid",children:pa.countries.map((v,_)=>u.jsxs("div",{className:"country-card",children:[u.jsxs("div",{className:"country-header",children:[u.jsx("span",{className:"country-flag",children:v.flag}),u.jsx("h4",{className:"country-name font-serif",children:v.name})]}),u.jsx("p",{className:"country-desc",children:v.desc})]},_))}),u.jsxs("div",{className:"disciplines-box",children:[u.jsx("h3",{className:"font-serif text-center",style:{fontSize:"1.5rem",marginBottom:"1.5rem"},children:"Principales Áreas y Disciplinas de Consulta"}),u.jsx("div",{className:"disciplines-chips",children:["Historia Colonial y Republicana","Arqueología y Culturas Originarias","Filosofía y Ensayística Latinoamericana","Literatura, Narrativa y Poesía Andina","Sociología, Indigenismo y Movimientos Sociales","Minería, Economía y Recursos Naturales","Derecho, Geopolítica y Periodismo Histórico"].map((v,_)=>u.jsxs("div",{className:"discipline-chip",children:[u.jsx(Bv,{size:16,className:"chip-icon"}),u.jsx("span",{children:v})]},_))})]})]}),u.jsx("style",{children:`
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
      `})]})}function gp(){const v=_=>{switch(_){case"Film":return u.jsx(Vv,{size:24});case"BookOpen":return u.jsx(D0,{size:24});case"MessageSquare":return u.jsx(Fv,{size:24});case"ShoppingBag":return u.jsx(uh,{size:24});default:return u.jsx(Qc,{size:24})}};return u.jsxs("section",{id:"cultura",className:"section culture-section",children:[u.jsxs("div",{className:"container",children:[u.jsxs("div",{className:"text-center culture-header",children:[u.jsxs("div",{className:"section-tag",children:[u.jsx(Qc,{size:14}),u.jsx("span",{children:"Actividades y Encuentros"})]}),u.jsx("h2",{className:"section-title",children:"Un espacio vivo para compartir conocimiento"}),u.jsx("p",{className:"section-desc mx-auto",children:"La Biblioteca Inca trasciende la consulta pasiva de libros: es una plataforma activa para la tertulia, la apreciación artística y el intercambio multidisciplinario."})]}),u.jsx("div",{className:"activities-grid",children:pa.activities.map(_=>u.jsxs("div",{className:"activity-card",children:[u.jsxs("div",{className:"activity-img-wrapper",children:[u.jsx("img",{src:_.image,alt:_.title,className:"activity-img"}),u.jsx("div",{className:"activity-icon-badge",children:v(_.icon)})]}),u.jsxs("div",{className:"activity-body",children:[u.jsx("h3",{className:"activity-title font-serif",children:_.title}),u.jsx("p",{className:"activity-text",children:_.desc})]})]},_.id))})]}),u.jsx("style",{children:`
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
      `})]})}function vp(){const v=_=>{switch(_){case"GraduationCap":return u.jsx(Zv,{size:24});case"Globe":return u.jsx(k0,{size:24});case"Home":return u.jsx(Jv,{size:24});case"Heart":return u.jsx(Rs,{size:24});default:return u.jsx(Rs,{size:24})}};return u.jsxs("section",{id:"impacto",className:"section impact-section",children:[u.jsxs("div",{className:"container",children:[u.jsxs("div",{className:"text-center impact-header",children:[u.jsxs("div",{className:"section-tag",children:[u.jsx(Rs,{size:14}),u.jsx("span",{children:"Compromiso Comunitario"})]}),u.jsx("h2",{className:"section-title",children:"El conocimiento también transforma vidas"}),u.jsx("p",{className:"section-desc mx-auto",children:"La trayectoria de la Biblioteca Inca ha demostrado que la cultura es una herramienta potente de desarrollo humano. Sus acciones han trascendido los anaqueles para tocar directamente a la comunidad y a la investigación global."})]}),u.jsx("div",{className:"impact-grid",children:pa.socialImpact.map((_,T)=>u.jsxs("div",{className:"impact-card",children:[u.jsx("div",{className:"impact-icon-box",children:v(_.icon)}),u.jsx("h3",{className:"impact-card-title",children:_.title}),u.jsx("p",{className:"impact-card-desc",children:_.desc})]},T))}),u.jsx("div",{className:"audiences-banner",children:u.jsxs("div",{className:"audiences-content",children:[u.jsxs("div",{className:"audiences-left",children:[u.jsxs("span",{className:"section-tag",style:{background:"rgba(255,255,255,0.12)",color:"#fed7aa"},children:[u.jsx(Pv,{size:14}),u.jsx("span",{children:"Comunidad Diversa"})]}),u.jsx("h3",{className:"font-serif",style:{fontSize:"1.85rem",color:"#fff",margin:"0.75rem 0"},children:"Un espacio de puertas abiertas"}),u.jsx("p",{style:{color:"#e7e5e4",fontSize:"1rem",lineHeight:1.6},children:"Diseñada para acoger y nutrir las inquietudes intelectuales de múltiples disciplinas, generando sinergia entre el saber académico riguroso y el amor ciudadano por los libros."})]}),u.jsx("div",{className:"audiences-list",children:pa.audiences.map((_,T)=>u.jsxs("div",{className:"audience-item",children:[u.jsx(Y0,{size:18,color:"#f59e0b"}),u.jsx("span",{children:_})]},T))})]})})]}),u.jsx("style",{children:`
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
      `})]})}function bp(){return u.jsxs("section",{id:"libreria",className:"section bookstore-section",children:[u.jsx("div",{className:"container",children:u.jsxs("div",{className:"bookstore-grid",children:[u.jsxs("div",{className:"bookstore-content",children:[u.jsxs("div",{className:"section-tag",children:[u.jsx(uh,{size:14}),u.jsx("span",{children:"Espacio de Circulación"})]}),u.jsx("h2",{className:"section-title",children:"Descubre, encuentra y conserva conocimiento"}),u.jsxs("p",{className:"bookstore-desc",children:["Además de ser un repositorio patrimonial para consulta e investigación, la Biblioteca Inca cuenta con un ",u.jsx("strong",{children:"espacio de librería"})," donde lectores, coleccionistas y estudiantes pueden adquirir obras selectas y títulos especializados."]}),u.jsxs("div",{className:"bookstore-features",children:[u.jsxs("div",{className:"b-feature",children:[u.jsx("span",{className:"b-dot"}),u.jsxs("div",{children:[u.jsx("strong",{children:"Obras Especializadas:"})," Títulos de historia, antropología, sociología y letras latinoamericanas."]})]}),u.jsxs("div",{className:"b-feature",children:[u.jsx("span",{className:"b-dot"}),u.jsxs("div",{children:[u.jsx("strong",{children:"Conservación y Fomento:"})," Cada adquisición contribuye directamente a mantener activa la circulación de libros y el cuidado del acervo."]})]}),u.jsxs("div",{className:"b-feature",children:[u.jsx("span",{className:"b-dot"}),u.jsxs("div",{children:[u.jsx("strong",{children:"Visitas y Catálogo:"})," Consulta las modalidades de visita y disponibilidad de títulos para coleccionistas."]})]})]}),u.jsx("div",{className:"bookstore-action",children:u.jsxs("a",{href:pa.linktree,target:"_blank",rel:"noopener noreferrer",className:"btn btn-primary",children:[u.jsx("span",{children:"Consultar Obras y Novedades"}),u.jsx(dn,{size:17})]})})]}),u.jsx("div",{className:"bookstore-visual",children:u.jsxs("div",{className:"bookstore-img-box",children:[u.jsx("img",{src:"https://images.openai.com/static-rsc-4/xG7hZm_uIfPeHmojshuvhgTR5zYNLWbGeGjM3JfoB0KT7nQeLrHvR9vLE1BuOAcoMihmh9OomRNW3DsTK-Vmm8lxsmLIMuBMmg2Acu13nUuC65jKnnXHLiANb2HMvbGlaBF-S5f9XCAuYLf8us2zvzPfIQNamhM5I4ScrDurNgU?purpose=inline",alt:"Ambiente de librería y café literario",className:"bookstore-img"}),u.jsxs("div",{className:"bookstore-badge",children:[u.jsx(Qc,{size:16,color:"#c9822b"}),u.jsx("span",{children:"Libros de Ocasión y Joyas Editoriales"})]})]})})]})}),u.jsx("style",{children:`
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
      `})]})}function pp(){const v=[{title:"Patrimonio que merece preservarse",desc:"Protección física, catalogación moderna y conservación preventiva de una colección única de +300.000 ejemplares.",icon:"ShieldCheck"},{title:"Cultura que merece difundirse",desc:"Digitalización de archivos raros y fomento del conocimiento andino hacia colegios, universidades y la sociedad civil.",icon:"Sparkles"},{title:"Alianzas Internacionales",desc:"Convenios con fundaciones, universidades e institutos de investigación interesados en la memoria andina.",icon:"Building2"},{title:"Hacia la Autosustentabilidad",desc:"Construcción de un modelo institucional sólido que garantice el futuro del legado a largo plazo.",icon:"HeartHandshake"}];return u.jsxs("section",{id:"colabora",className:"section collaborate-section",children:[u.jsx("div",{className:"container",children:u.jsxs("div",{className:"collaborate-box",children:[u.jsxs("div",{className:"text-center",children:[u.jsxs("div",{className:"section-tag",style:{background:"rgba(201, 130, 43, 0.15)",color:"var(--gold-inca)"},children:[u.jsx(Hs,{size:14}),u.jsx("span",{children:"Colaboración y Futuro"})]}),u.jsx("h2",{className:"section-title",style:{color:"#ffffff"},children:"Sé parte de nuestro legado"}),u.jsx("p",{className:"collaborate-intro mx-auto",children:"La conservación del patrimonio cultural es una responsabilidad compartida. Buscamos establecer alianzas estratégicas y vínculos institucionales con entidades, fundaciones y personas que valoren la riqueza intelectual de América Latina."})]}),u.jsx("div",{className:"pillars-grid",children:v.map((_,T)=>u.jsxs("div",{className:"pillar-item",children:[u.jsxs("div",{className:"pillar-badge",children:["0",T+1]}),u.jsx("h3",{className:"pillar-title font-serif",children:_.title}),u.jsx("p",{className:"pillar-desc",children:_.desc})]},T))}),u.jsxs("div",{className:"collaborate-action-card",children:[u.jsxs("div",{className:"action-text",children:[u.jsx("h3",{className:"font-serif",style:{fontSize:"1.6rem",color:"#1c1917",marginBottom:"0.6rem"},children:"¿Representas a una universidad, fundación o deseas colaborar?"}),u.jsx("p",{style:{color:"var(--text-muted)",fontSize:"0.98rem",lineHeight:1.6},children:"Estamos abiertos a iniciativas de conservación, investigación conjunta, pasantías académicas y apoyo institucional."})]}),u.jsx("div",{className:"action-button-wrap",children:u.jsxs("a",{href:"#contacto",className:"btn btn-primary",style:{padding:"0.95rem 2rem"},children:[u.jsx("span",{children:"Iniciar Diálogo Institucional"}),u.jsx(Rv,{size:18})]})})]})]})}),u.jsx("style",{children:`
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
      `})]})}function yp(){const[v,_]=I.useState({nombre:"",email:"",interes:"visita",mensaje:""}),[T,f]=I.useState(!1),D=j=>{j.preventDefault(),f(!0)};return u.jsxs("section",{id:"contacto",className:"section contact-section",children:[u.jsx("div",{className:"container",children:u.jsxs("div",{className:"contact-grid",children:[u.jsxs("div",{className:"contact-info",children:[u.jsxs("div",{className:"section-tag",children:[u.jsx(ws,{size:14}),u.jsx("span",{children:"Visítanos y Conecta"})]}),u.jsx("h2",{className:"section-title",children:"Encuéntranos en Cochabamba"}),u.jsx("p",{className:"contact-desc",children:"Un rincón histórico de encuentro con las letras andinas en el corazón de Bolivia."}),u.jsxs("div",{className:"info-cards",children:[u.jsxs("div",{className:"info-card",children:[u.jsx("div",{className:"info-icon",children:u.jsx(ws,{size:22})}),u.jsxs("div",{className:"info-details",children:[u.jsx("span",{className:"info-label",children:"Dirección"}),u.jsx("p",{className:"info-val",children:pa.address}),u.jsx("span",{className:"info-sub",children:pa.location})]})]}),u.jsxs("div",{className:"info-card",children:[u.jsx("div",{className:"info-icon",children:u.jsx(k0,{size:22})}),u.jsxs("div",{className:"info-details",children:[u.jsx("span",{className:"info-label",children:"Canales Oficiales y Redes"}),u.jsxs("a",{href:pa.linktree,target:"_blank",rel:"noopener noreferrer",className:"info-link",children:[u.jsx("span",{children:"linktr.ee/bibliotecainca"}),u.jsx(dn,{size:14})]})]})]}),u.jsxs("div",{className:"schedule-alert",children:[u.jsx(Yv,{size:20,className:"alert-icon"}),u.jsxs("div",{children:[u.jsx("strong",{children:"Modalidad de Visita y Horarios:"}),u.jsx("p",{children:"Las visitas a las salas y colecciones se gestionan con modalidades especiales y eventos programados. Recomendamos consultar previamente a través de sus canales oficiales para coordinar su visita."})]})]}),u.jsxs("div",{className:"press-links-box",children:[u.jsx("span",{className:"press-title font-display",children:"COBERTURA PERIODÍSTICA:"}),u.jsxs("div",{className:"press-links",children:[u.jsxs("a",{href:"https://www.lostiempos.com/oh/actualidad/20251117/biblioteca-inca-mas-300-mil-libros-seis-paises-y-un-legado-historico",target:"_blank",rel:"noopener noreferrer",className:"press-tag",children:[u.jsx(_0,{size:14}),u.jsx("span",{children:"Reportaje Los Tiempos"})]}),u.jsxs("a",{href:"https://www.opinion.com.bo/cultura/biblioteca-inca-abre-puertas-visitas-ventas/20251006140116981218.amp.html",target:"_blank",rel:"noopener noreferrer",className:"press-tag",children:[u.jsx(_0,{size:14}),u.jsx("span",{children:"Artículo Diario Opinión"})]})]})]})]})]}),u.jsxs("div",{className:"contact-form-card",children:[u.jsx("h3",{className:"font-serif",style:{fontSize:"1.75rem",marginBottom:"0.5rem"},children:"Envíanos un mensaje"}),u.jsx("p",{style:{color:"var(--text-muted)",fontSize:"0.95rem",marginBottom:"2rem"},children:"Para coordinar visitas académicas, consultas bibliográficas, propuestas de donación o alianzas culturales."}),T?u.jsxs("div",{className:"form-success",children:[u.jsx(qv,{size:48,color:"#16a34a"}),u.jsx("h4",{className:"font-serif",style:{fontSize:"1.35rem",marginTop:"1rem",marginBottom:"0.5rem"},children:"¡Mensaje Enviado!"}),u.jsx("p",{style:{color:"var(--text-muted)",fontSize:"0.95rem"},children:"Gracias por tu interés en la Biblioteca Inca. También puedes contactar directamente a través del enlace de Linktree."}),u.jsx("button",{type:"button",onClick:()=>f(!1),className:"btn btn-outline",style:{marginTop:"1.5rem"},children:"Enviar otra consulta"})]}):u.jsxs("form",{onSubmit:D,className:"actual-form",children:[u.jsxs("div",{className:"form-group",children:[u.jsx("label",{htmlFor:"nombre",children:"Nombre Completo *"}),u.jsx("input",{type:"text",id:"nombre",required:!0,placeholder:"Ej. Dra. Carmen Mendoza",value:v.nombre,onChange:j=>_({...v,nombre:j.target.value})})]}),u.jsxs("div",{className:"form-group",children:[u.jsx("label",{htmlFor:"email",children:"Correo Electrónico *"}),u.jsx("input",{type:"email",id:"email",required:!0,placeholder:"ejemplo@universidad.edu",value:v.email,onChange:j=>_({...v,email:j.target.value})})]}),u.jsxs("div",{className:"form-group",children:[u.jsx("label",{htmlFor:"interes",children:"Motivo de Contacto"}),u.jsxs("select",{id:"interes",value:v.interes,onChange:j=>_({...v,interes:j.target.value}),children:[u.jsx("option",{value:"visita",children:"Coordinar Visita / Lectura"}),u.jsx("option",{value:"investigacion",children:"Investigación Académica / Tesis"}),u.jsx("option",{value:"alianza",children:"Alianza Institucional o Donación"}),u.jsx("option",{value:"libreria",children:"Consulta sobre Librería y Ejemplares"}),u.jsx("option",{value:"otro",children:"Otro Motivo"})]})]}),u.jsxs("div",{className:"form-group",children:[u.jsx("label",{htmlFor:"mensaje",children:"Mensaje o Detalle"}),u.jsx("textarea",{id:"mensaje",rows:"4",required:!0,placeholder:"Escribe brevemente tu consulta o interés institucional...",value:v.mensaje,onChange:j=>_({...v,mensaje:j.target.value})})]}),u.jsxs("button",{type:"submit",className:"btn btn-primary",style:{width:"100%",marginTop:"0.5rem"},children:[u.jsx(Wv,{size:18}),u.jsx("span",{children:"Enviar Mensaje"})]})]})]})]})}),u.jsx("style",{children:`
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
      `})]})}function xp(){const v=()=>{window.scrollTo({top:0,behavior:"smooth"})};return u.jsxs("footer",{className:"site-footer",children:[u.jsx("div",{className:"inca-pattern-border"}),u.jsxs("div",{className:"container footer-content",children:[u.jsxs("div",{className:"footer-top",children:[u.jsxs("div",{className:"footer-brand",children:[u.jsxs("div",{className:"brand-header",children:[u.jsx("div",{className:"footer-icon",children:u.jsx("img",{src:mh})}),u.jsxs("div",{children:[u.jsx("h3",{className:"font-display",style:{fontSize:"1.25rem",color:"#fff",letterSpacing:"0.08em"},children:"BIBLIOTECA INCA"}),u.jsx("span",{style:{fontSize:"0.75rem",color:"#a8a29e",textTransform:"uppercase"},children:"Libros de herencia cultural"})]})]}),u.jsx("p",{className:"footer-motto",children:pa.tagline}),u.jsx("p",{className:"footer-loc",children:"Cochabamba, Bolivia · Desde 1985"})]}),u.jsxs("div",{className:"footer-links-group",children:[u.jsx("span",{className:"footer-col-title font-display",children:"SECCIONES"}),u.jsxs("div",{className:"footer-nav",children:[u.jsx("a",{href:"#inicio",children:"Inicio"}),u.jsx("a",{href:"#/espacios",children:"Nuestros Espacios"}),u.jsx("a",{href:"#nosotros",children:"Nosotros e Historia"}),u.jsx("a",{href:"#patrimonio",children:"Patrimonio (+300.000 libros)"}),u.jsx("a",{href:"#cultura",children:"Actividades Culturales"}),u.jsx("a",{href:"#impacto",children:"Impacto Social"}),u.jsx("a",{href:"#libreria",children:"Librería"}),u.jsx("a",{href:"#colabora",children:"Alianzas y Donaciones"})]})]}),u.jsxs("div",{className:"footer-links-group",children:[u.jsx("span",{className:"footer-col-title font-display",children:"PAÍSES DE COLECCIÓN"}),u.jsxs("div",{className:"footer-nav",children:[u.jsx("span",{children:"🇧🇴 Bolivia"}),u.jsx("span",{children:"🇵🇪 Perú"}),u.jsx("span",{children:"🇪🇨 Ecuador"}),u.jsx("span",{children:"🇨🇴 Colombia"}),u.jsx("span",{children:"🇻🇪 Venezuela"}),u.jsx("span",{children:"🇨🇱 Chile"})]})]}),u.jsxs("div",{className:"footer-links-group",children:[u.jsx("span",{className:"footer-col-title font-display",children:"OFICIAL"}),u.jsxs("div",{className:"footer-nav",children:[u.jsxs("a",{href:pa.linktree,target:"_blank",rel:"noopener noreferrer",className:"external-item",children:[u.jsx("span",{children:"Linktree Institucional"}),u.jsx(dn,{size:14})]}),u.jsxs("a",{href:"https://www.lostiempos.com/oh/actualidad/20251117/biblioteca-inca-mas-300-mil-libros-seis-paises-y-un-legado-historico",target:"_blank",rel:"noopener noreferrer",className:"external-item",children:[u.jsx("span",{children:"Reportaje Los Tiempos"}),u.jsx(dn,{size:14})]}),u.jsxs("a",{href:"https://www.opinion.com.bo/cultura/biblioteca-inca-abre-puertas-visitas-ventas/20251006140116981218.amp.html",target:"_blank",rel:"noopener noreferrer",className:"external-item",children:[u.jsx("span",{children:"Nota Diario Opinión"}),u.jsx(dn,{size:14})]})]})]})]}),u.jsxs("div",{className:"footer-bottom",children:[u.jsxs("p",{className:"copy-text",children:["© ",new Date().getFullYear()," Biblioteca Inca — Instituto de Cultura Andina. Preservando el legado de Don Alfredo Montalvo."]}),u.jsxs("button",{onClick:v,className:"scroll-top-btn","aria-label":"Volver arriba",children:[u.jsx("span",{children:"Volver arriba"}),u.jsx(Uv,{size:16})]})]})]}),u.jsx("style",{children:`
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
          width: 150px;
          height: 80px;
          border-radius: 10px;
          background: #faf1e4ff;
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
      `})]})}const fn=[{id:"salon-montalvo",number:"01",name:"Salón Montalvo",tag:"Auditorio y Diálogo Cultural",subtitle:"Escenario principal para presentaciones, conferencias y cine-debate",description:"Nombrado en homenaje a Don Alfredo Montalvo, fundador de la institución en 1985. Es un recinto cálido y versátil diseñado para acoger presentaciones de libros, coloquios académicos, mesas de periodismo andino y ciclos de proyecciones cinematográficas.",highlights:["Presentaciones de obras e investigaciones recientes","Ciclos de cine de autor y cine-debate comunitario","Encuentros de periodistas, escritores e historiadores","Acústica e iluminación preparadas para eventos culturales"],schedule:"Eventos programados y reservas institucionales",coverImage:sa.historiaAmbientes||sa.portadaAmbientes,gallery:[sa.historiaAmbientes||sa.portadaAmbientes,"https://images.unsplash.com/photo-1513705215874-6888a1801116?auto=format&fit=crop&w=1400&q=85","https://images.unsplash.com/photo-1762791111002-6e5f5544df0f?auto=format&fit=crop&w=1400&q=85"]},{id:"jatata-frutillar",number:"02",name:"Jatata Frutillar",tag:"Encuentro Comunitario y Tradición",subtitle:"Ambiente techado en armonía con la arquitectura tradicional boliviana",description:"Un espacio distintivo dentro del predio de El Frutillar que evoca la hospitalidad andino-amazónica bajo su cubierta característica de jatata. Ideal para talleres participativos, tertulias literarias, actividades inmersivas y convivencia cultural.",highlights:["Arquitectura tradicional con cubierta artesanal de jatata","Talleres culturales, círculos de lectura y actividades inmersivas","Espacio abierto y ventilado en contacto directo con los jardines","Punto de reunión para delegaciones estudiantiles y visitantes"],schedule:"Actividades culturales, talleres y visitas guiadas",coverImage:sa.portadaAmbientes,gallery:[sa.portadaAmbientes,"https://images.unsplash.com/photo-1572376819224-abcd703bf2bc?auto=format&fit=crop&w=1400&q=85","https://images.unsplash.com/photo-1769092992534-f2d0210162b9?auto=format&fit=crop&w=1400&q=85"]},{id:"jardines",number:"03",name:"Jardines",tag:"Naturaleza y Lectura al Aire Libre",subtitle:"Pulmón verde de calma, contemplación y encuentro en El Frutillar",description:"Rodeando los pabellones de la biblioteca, los jardines ofrecen un remanso silencioso entre árboles y vegetación cochabambina. Invitan a la lectura pausada al aire libre, ferias del libro en el patio y jornadas culturales bajo el sol del valle.",highlights:["Áreas verdes para lectura tranquila e intercambio entre lectores","Escenario natural para ferias de libros, recitales y música","Recorridos paisajísticos que conectan todos los ambientes del predio","Entorno sereno alejado del ruido urbano en la zona El Frutillar"],schedule:"Acceso durante el horario de atención y jornadas especiales",coverImage:"https://images.unsplash.com/photo-1572376819224-abcd703bf2bc?auto=format&fit=crop&w=1600&q=85",gallery:["https://images.unsplash.com/photo-1572376819224-abcd703bf2bc?auto=format&fit=crop&w=1400&q=85",sa.portadaAmbientes,"https://images.unsplash.com/photo-1770131748972-b1a08d57efbc?auto=format&fit=crop&w=1400&q=85"]},{id:"biblioteca",number:"04",name:"Biblioteca",tag:"Archivo y Consulta Especializada",subtitle:"Corazón patrimonial con más de 300.000 ejemplares de seis países andinos",description:"Las salas de lectura y estanterías resguardan una de las colecciones latinoamericanas más importantes de la región: historia, sociología, literatura, minería, antropología y publicaciones periódicas de Bolivia, Perú, Ecuador, Colombia, Venezuela y Chile.",highlights:["Más de 300.000 volúmenes y colecciones de 6 repúblicas andinas","Mesas de estudio para investigadores, tesistas y universitarios","Fondos reconocidos por ARL y el proyecto internacional LARRP","Orientación bibliográfica y consulta de fuentes primarias"],schedule:"Consulta en sala previa coordinación y horarios de atención",coverImage:"https://images.unsplash.com/photo-1513705215874-6888a1801116?auto=format&fit=crop&w=1600&q=85",gallery:["https://images.unsplash.com/photo-1513705215874-6888a1801116?auto=format&fit=crop&w=1400&q=85","https://images.unsplash.com/photo-1770131748972-b1a08d57efbc?auto=format&fit=crop&w=1400&q=85",sa.historiaAmbientes||sa.portadaAmbientes]},{id:"libreria",number:"05",name:"Librería",tag:"Publicaciones y Libros de Ocasión",subtitle:"Obras andinas, ejemplares especiales y ediciones para llevar a casa",description:"Un rincón dedicado a la circulación viva del libro. Quienes nos visitan pueden descubrir volúmenes históricos duplicados, libros de ocasión, ensayos latinoamericanos y publicaciones culturales cuyo aporte sostiene la preservación del archivo.",highlights:["Selección curada de literatura boliviana y pensamiento andino","Libros de ocasión, primeras ediciones y títulos difíciles de hallar","Adquisición solidaria que apoya el mantenimiento de la institución","Asesoramiento personalizado para lectores y coleccionistas"],schedule:"Abierta durante visitas, eventos y atención al público",coverImage:"https://images.unsplash.com/photo-1769092992534-f2d0210162b9?auto=format&fit=crop&w=1600&q=85",gallery:["https://images.unsplash.com/photo-1769092992534-f2d0210162b9?auto=format&fit=crop&w=1400&q=85","https://images.unsplash.com/photo-1762791111002-6e5f5544df0f?auto=format&fit=crop&w=1400&q=85","https://images.unsplash.com/photo-1513705215874-6888a1801116?auto=format&fit=crop&w=1400&q=85"]}];function _p({space:v,reversed:_,onOpenLightbox:T}){const f=v.gallery&&v.gallery.length>0?v.gallery:[v.coverImage],[D,j]=I.useState(0),k=f[D]||v.coverImage;return u.jsxs("article",{id:v.id,className:`space-showcase ${_?"is-reversed":""}`,children:[u.jsxs("div",{className:"space-media",children:[u.jsxs("div",{className:"space-main-frame",children:[u.jsx("img",{src:k,alt:`${v.name} - Biblioteca Inca`,className:"space-main-img",onClick:()=>T(v,D)}),u.jsxs("div",{className:"space-frame-overlay",children:[u.jsx("span",{className:"space-num-pill font-display",children:v.number}),u.jsxs("button",{type:"button",className:"space-zoom-btn",onClick:()=>T(v,D),"aria-label":`Ampliar fotografía de ${v.name}`,children:[u.jsx(kv,{size:16}),u.jsx("span",{children:"Ampliar"})]})]})]}),f.length>1&&u.jsx("div",{className:"space-thumbs","aria-label":`Galería de ${v.name}`,children:f.map((Y,V)=>u.jsx("button",{type:"button",className:`space-thumb-btn ${V===D?"is-active":""}`,onClick:()=>j(V),"aria-label":`Ver imagen ${V+1} de ${v.name}`,children:u.jsx("img",{src:Y,alt:`${v.name} vista ${V+1}`})},V))})]}),u.jsxs("div",{className:"space-info",children:[u.jsx("div",{className:"space-meta-row",children:u.jsx("span",{className:"space-tag",children:v.tag})}),u.jsx("h2",{className:"space-title",children:v.name}),u.jsx("p",{className:"space-subtitle",children:v.subtitle}),u.jsx("p",{className:"space-desc",children:v.description}),u.jsx("ul",{className:"space-highlights",children:v.highlights.map((Y,V)=>u.jsxs("li",{className:"space-highlight-item",children:[u.jsx(Y0,{size:17,className:"highlight-icon"}),u.jsx("span",{children:Y})]},V))}),u.jsxs("div",{className:"space-footer-row",children:[u.jsxs("div",{className:"space-schedule",children:[u.jsx(Lv,{size:15}),u.jsx("span",{children:v.schedule})]}),u.jsxs("a",{href:"#contacto",className:"btn btn-outline space-action-btn",children:[u.jsx(Gv,{size:16}),u.jsx("span",{children:"Coordinar visita"})]})]})]})]})}function Sp(){const[v,_]=I.useState("todos"),[T,f]=I.useState(null),D=v==="todos"?fn:fn.filter(j=>j.id===v);return I.useEffect(()=>{if(!T)return;const j=k=>{k.key==="Escape"&&f(null),k.key==="ArrowRight"&&f(Y=>{if(!Y)return null;const V=Y.space.gallery.length;return{...Y,index:(Y.index+1)%V}}),k.key==="ArrowLeft"&&f(Y=>{if(!Y)return null;const V=Y.space.gallery.length;return{...Y,index:(Y.index-1+V)%V}})};return window.addEventListener("keydown",j),()=>window.removeEventListener("keydown",j)},[T]),u.jsxs("div",{className:"spaces-page",children:[u.jsxs("section",{className:"spaces-hero",children:[u.jsxs("div",{className:"spaces-hero-bg",children:[u.jsx("img",{src:sa.portadaAmbientes||fn[0].coverImage,alt:"Espacios de la Biblioteca Inca en Cochabamba"}),u.jsx("div",{className:"spaces-hero-scrim"})]}),u.jsxs("div",{className:"container spaces-hero-content",children:[u.jsx("a",{href:"#inicio",className:"spaces-back-link",children:u.jsx(x0,{size:16})}),u.jsx("div",{className:"spaces-eyebrow",children:u.jsx(Xv,{size:14})}),u.jsx("h1",{className:"spaces-hero-title",children:"Nuestros Espacios Culturales"}),u.jsx("p",{className:"spaces-hero-desc",children:"Descubre los cinco ambientes que dan vida a la Biblioteca Inca: salones para el diálogo, arquitectura tradicional, jardines serenos, archivo patrimonial y librería abierta al público."})]})]}),u.jsx("section",{className:"spaces-filter-bar",children:u.jsxs("div",{className:"container spaces-filter-inner",children:[u.jsxs("button",{type:"button",className:`filter-pill ${v==="todos"?"is-active":""}`,onClick:()=>_("todos"),children:["Todos los espacios (",fn.length,")"]}),fn.map(j=>u.jsxs("button",{type:"button",className:`filter-pill ${v===j.id?"is-active":""}`,onClick:()=>_(j.id),children:[u.jsx("span",{className:"pill-num",children:j.number}),u.jsx("span",{children:j.name})]},j.id))]})}),u.jsx("section",{className:"spaces-list-section",children:u.jsx("div",{className:"container spaces-list-container",children:D.map((j,k)=>u.jsx(_p,{space:j,reversed:k%2===1,onOpenLightbox:(Y,V)=>f({space:Y,index:V})},j.id))})}),u.jsx("section",{className:"spaces-cta-section",children:u.jsx("div",{className:"container",children:u.jsxs("div",{className:"spaces-cta-box",children:[u.jsxs("div",{className:"spaces-cta-text",children:[u.jsxs("div",{className:"spaces-location-tag",children:[u.jsx(ws,{size:15}),u.jsx("span",{children:"Av. Segunda Circunvalación, casi calle Roma · El Frutillar"})]}),u.jsx("h2",{children:"¿Deseas visitar nuestros espacios o coordinar un evento cultural?"}),u.jsx("p",{children:"Recibimos a estudiantes, investigadores, colegios, colectivos culturales y lectores interesados en recorrer la biblioteca y su patrimonio."})]}),u.jsxs("div",{className:"spaces-cta-actions",children:[u.jsx("a",{href:"#contacto",className:"btn btn-primary",children:u.jsx("span",{children:"Contacto y Ubicación"})}),u.jsxs("a",{href:"#inicio",className:"btn btn-outline",children:[u.jsx(x0,{size:16}),u.jsx("span",{children:"Volver al inicio"})]})]})]})})}),T&&u.jsx("div",{className:"spaces-lightbox",role:"dialog","aria-modal":"true","aria-label":`Galería de ${T.space.name}`,onClick:()=>f(null),children:u.jsxs("div",{className:"lightbox-inner",onClick:j=>j.stopPropagation(),children:[u.jsx("button",{type:"button",className:"lightbox-close",onClick:()=>f(null),"aria-label":"Cerrar vista ampliada",children:u.jsx(dh,{size:22})}),u.jsx("img",{src:T.space.gallery[T.index],alt:`${T.space.name} foto ${T.index+1}`,className:"lightbox-img"}),u.jsxs("div",{className:"lightbox-caption",children:[u.jsxs("div",{children:[u.jsx("strong",{children:T.space.name}),u.jsxs("span",{children:[" · ",T.space.tag]})]}),u.jsxs("span",{className:"lightbox-count",children:[T.index+1," / ",T.space.gallery.length]})]}),T.space.gallery.length>1&&u.jsxs(u.Fragment,{children:[u.jsx("button",{type:"button",className:"lightbox-nav is-prev",onClick:()=>f(j=>({...j,index:(j.index-1+j.space.gallery.length)%j.space.gallery.length})),"aria-label":"Foto anterior",children:u.jsx(w0,{size:24})}),u.jsx("button",{type:"button",className:"lightbox-nav is-next",onClick:()=>f(j=>({...j,index:(j.index+1)%j.space.gallery.length})),"aria-label":"Foto siguiente",children:u.jsx(Bs,{size:24})})]})]})}),u.jsx("style",{children:`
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
          margin-bottom: 2px;
          margin-left: 5px;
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
          padding: 1.5rem 0;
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
      `})]})}function N0(){const v=window.location.hash||"";return v==="#/espacios"||v.startsWith("#/espacios/")?"espacios":"home"}function zp(){const[v,_]=I.useState(()=>N0());return I.useEffect(()=>{const T=()=>{const f=N0();if(_(f),f==="espacios"){window.scrollTo({top:0,behavior:"auto"});return}const D=window.location.hash;if(!D||D==="#"||D==="#inicio"){window.scrollTo({top:0,behavior:"smooth"});return}const j=D.replace("#","");requestAnimationFrame(()=>{const k=document.getElementById(j);k&&k.scrollIntoView({behavior:"smooth"})})};return window.addEventListener("hashchange",T),()=>window.removeEventListener("hashchange",T)},[]),u.jsxs("div",{className:"app-container",children:[u.jsx(eb,{currentPage:v}),v==="espacios"?u.jsx("main",{children:u.jsx(Sp,{})}):u.jsxs("main",{children:[u.jsx(fp,{}),u.jsx(dp,{}),u.jsx(mp,{}),u.jsx(hp,{}),u.jsx(gp,{}),u.jsx(vp,{}),u.jsx(bp,{}),u.jsx(pp,{}),u.jsx(yp,{})]}),u.jsx(xp,{})]})}_v.createRoot(document.getElementById("root")).render(u.jsx(I.StrictMode,{children:u.jsx(zp,{})}));
