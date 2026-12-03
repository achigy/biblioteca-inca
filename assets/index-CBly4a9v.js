(function(){const N=document.createElement("link").relList;if(N&&N.supports&&N.supports("modulepreload"))return;for(const B of document.querySelectorAll('link[rel="modulepreload"]'))v(B);new MutationObserver(B=>{for(const w of B)if(w.type==="childList")for(const k of w.addedNodes)k.tagName==="LINK"&&k.rel==="modulepreload"&&v(k)}).observe(document,{childList:!0,subtree:!0});function H(B){const w={};return B.integrity&&(w.integrity=B.integrity),B.referrerPolicy&&(w.referrerPolicy=B.referrerPolicy),B.crossOrigin==="use-credentials"?w.credentials="include":B.crossOrigin==="anonymous"?w.credentials="omit":w.credentials="same-origin",w}function v(B){if(B.ep)return;B.ep=!0;const w=H(B);fetch(B.href,w)}})();function W1(p){return p&&p.__esModule&&Object.prototype.hasOwnProperty.call(p,"default")?p.default:p}var Er={exports:{}},oi={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var c0;function I1(){if(c0)return oi;c0=1;var p=Symbol.for("react.transitional.element"),N=Symbol.for("react.fragment");function H(v,B,w){var k=null;if(w!==void 0&&(k=""+w),B.key!==void 0&&(k=""+B.key),"key"in B){w={};for(var Me in B)Me!=="key"&&(w[Me]=B[Me])}else w=B;return B=w.ref,{$$typeof:p,type:v,key:k,ref:B!==void 0?B:null,props:w}}return oi.Fragment=N,oi.jsx=H,oi.jsxs=H,oi}var o0;function P1(){return o0||(o0=1,Er.exports=I1()),Er.exports}var c=P1(),jr={exports:{}},V={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var r0;function eg(){if(r0)return V;r0=1;var p=Symbol.for("react.transitional.element"),N=Symbol.for("react.portal"),H=Symbol.for("react.fragment"),v=Symbol.for("react.strict_mode"),B=Symbol.for("react.profiler"),w=Symbol.for("react.consumer"),k=Symbol.for("react.context"),Me=Symbol.for("react.forward_ref"),ue=Symbol.for("react.suspense"),ze=Symbol.for("react.memo"),M=Symbol.for("react.lazy"),x=Symbol.for("react.activity"),D=Symbol.for("react.view_transition"),ge=Symbol.iterator;function ae(f){return f===null||typeof f!="object"?null:(f=ge&&f[ge]||f["@@iterator"],typeof f=="function"?f:null)}var se={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Z=Object.assign,De={};function _e(f,T,q){this.props=f,this.context=T,this.refs=De,this.updater=q||se}_e.prototype.isReactComponent={},_e.prototype.setState=function(f,T){if(typeof f!="object"&&typeof f!="function"&&f!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,f,T,"setState")},_e.prototype.forceUpdate=function(f){this.updater.enqueueForceUpdate(this,f,"forceUpdate")};function nt(){}nt.prototype=_e.prototype;function at(f,T,q){this.props=f,this.context=T,this.refs=De,this.updater=q||se}var rt=at.prototype=new nt;rt.constructor=at,Z(rt,_e.prototype),rt.isPureReactComponent=!0;var Xe=Array.isArray;function A(){}var R={H:null,A:null,T:null,S:null},Le=Object.prototype.hasOwnProperty;function ye(f,T,q){var Y=q.ref;return{$$typeof:p,type:f,key:T,ref:Y!==void 0?Y:null,props:q}}function Re(f,T){return ye(f.type,T,f.props)}function Ue(f){return typeof f=="object"&&f!==null&&f.$$typeof===p}function st(f){var T={"=":"=0",":":"=2"};return"$"+f.replace(/[=:]/g,function(q){return T[q]})}var Qe=/\/+/g;function pe(f,T){return typeof f=="object"&&f!==null&&f.key!=null?st(""+f.key):T.toString(36)}function j(f){switch(f.status){case"fulfilled":return f.value;case"rejected":throw f.reason;default:switch(typeof f.status=="string"?f.then(A,A):(f.status="pending",f.then(function(T){f.status==="pending"&&(f.status="fulfilled",f.value=T)},function(T){f.status==="pending"&&(f.status="rejected",f.reason=T)})),f.status){case"fulfilled":return f.value;case"rejected":throw f.reason}}throw f}function G(f,T,q,Y,te){var le=typeof f;(le==="undefined"||le==="boolean")&&(f=null);var ce=!1;if(f===null)ce=!0;else switch(le){case"bigint":case"string":case"number":ce=!0;break;case"object":switch(f.$$typeof){case p:case N:ce=!0;break;case M:return ce=f._init,G(ce(f._payload),T,q,Y,te)}}if(ce)return te=te(f),ce=Y===""?"."+pe(f,0):Y,Xe(te)?(q="",ce!=null&&(q=ce.replace(Qe,"$&/")+"/"),G(te,T,q,"",function(ia){return ia})):te!=null&&(Ue(te)&&(te=Re(te,q+(te.key==null||f&&f.key===te.key?"":(""+te.key).replace(Qe,"$&/")+"/")+ce)),T.push(te)),1;ce=0;var C=Y===""?".":Y+":";if(Xe(f))for(var Q=0;Q<f.length;Q++)Y=f[Q],le=C+pe(Y,Q),ce+=G(Y,T,q,le,te);else if(Q=ae(f),typeof Q=="function")for(f=Q.call(f),Q=0;!(Y=f.next()).done;)Y=Y.value,le=C+pe(Y,Q++),ce+=G(Y,T,q,le,te);else if(le==="object"){if(typeof f.then=="function")return G(j(f),T,q,Y,te);throw T=String(f),Error("Objects are not valid as a React child (found: "+(T==="[object Object]"?"object with keys {"+Object.keys(f).join(", ")+"}":T)+"). If you meant to render a collection of children, use an array instead.")}return ce}function X(f,T,q){if(f==null)return f;var Y=[],te=0;return G(f,Y,"","",function(le){return T.call(q,le,te++)}),Y}function xe(f){if(f._status===-1){var T=f._result,q=T();q.then(function(Y){(f._status===0||f._status===-1)&&(f._status=1,f._result=Y,q.status===void 0&&(q.status="fulfilled",q.value=Y))},function(Y){(f._status===0||f._status===-1)&&(f._status=2,f._result=Y,q.status===void 0&&(q.status="rejected",q.reason=Y))}),f._status===-1&&(f._status=0,f._result=q)}if(f._status===1)return f._result.default;throw f._result}var fe=typeof reportError=="function"?reportError:function(f){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var T=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof f=="object"&&f!==null&&typeof f.message=="string"?String(f.message):String(f),error:f});if(!window.dispatchEvent(T))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",f);return}console.error(f)};function Yt(f){var T=R.T,q={};q.types=T!==null?T.types:null,R.T=q;try{var Y=f(),te=R.S;te!==null&&te(q,Y),typeof Y=="object"&&Y!==null&&typeof Y.then=="function"&&Y.then(A,fe)}catch(le){fe(le)}finally{T!==null&&q.types!==null&&(T.types=q.types),R.T=T}}function na(f){var T=R.T;if(T!==null){var q=T.types;q===null?T.types=[f]:q.indexOf(f)===-1&&q.push(f)}else Yt(na.bind(null,f))}var Fa={map:X,forEach:function(f,T,q){X(f,function(){T.apply(this,arguments)},q)},count:function(f){var T=0;return X(f,function(){T++}),T},toArray:function(f){return X(f,function(T){return T})||[]},only:function(f){if(!Ue(f))throw Error("React.Children.only expected to receive a single React element child.");return f}};return V.Activity=x,V.Children=Fa,V.Component=_e,V.Fragment=H,V.Profiler=B,V.PureComponent=at,V.StrictMode=v,V.Suspense=ue,V.ViewTransition=D,V.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=R,V.__COMPILER_RUNTIME={__proto__:null,c:function(f){return R.H.useMemoCache(f)}},V.addTransitionType=na,V.cache=function(f){return function(){return f.apply(null,arguments)}},V.cacheSignal=function(){return null},V.cloneElement=function(f,T,q){if(f==null)throw Error("The argument must be a React element, but you passed "+f+".");var Y=Z({},f.props),te=f.key;if(T!=null)for(le in T.key!==void 0&&(te=""+T.key),T)!Le.call(T,le)||le==="key"||le==="__self"||le==="__source"||le==="ref"&&T.ref===void 0||(Y[le]=T[le]);var le=arguments.length-2;if(le===1)Y.children=q;else if(1<le){for(var ce=Array(le),C=0;C<le;C++)ce[C]=arguments[C+2];Y.children=ce}return ye(f.type,te,Y)},V.createContext=function(f){return f={$$typeof:k,_currentValue:f,_currentValue2:f,_threadCount:0,Provider:null,Consumer:null},f.Provider=f,f.Consumer={$$typeof:w,_context:f},f},V.createElement=function(f,T,q){var Y,te={},le=null;if(T!=null)for(Y in T.key!==void 0&&(le=""+T.key),T)Le.call(T,Y)&&Y!=="key"&&Y!=="__self"&&Y!=="__source"&&(te[Y]=T[Y]);var ce=arguments.length-2;if(ce===1)te.children=q;else if(1<ce){for(var C=Array(ce),Q=0;Q<ce;Q++)C[Q]=arguments[Q+2];te.children=C}if(f&&f.defaultProps)for(Y in ce=f.defaultProps,ce)te[Y]===void 0&&(te[Y]=ce[Y]);return ye(f,le,te)},V.createRef=function(){return{current:null}},V.forwardRef=function(f){return{$$typeof:Me,render:f}},V.isValidElement=Ue,V.lazy=function(f){return{$$typeof:M,_payload:{_status:-1,_result:f},_init:xe}},V.memo=function(f,T){return{$$typeof:ze,type:f,compare:T===void 0?null:T}},V.startTransition=Yt,V.unstable_useCacheRefresh=function(){return R.H.useCacheRefresh()},V.use=function(f){return R.H.use(f)},V.useActionState=function(f,T,q){return R.H.useActionState(f,T,q)},V.useCallback=function(f,T){return R.H.useCallback(f,T)},V.useContext=function(f){return R.H.useContext(f)},V.useDebugValue=function(){},V.useDeferredValue=function(f,T){return R.H.useDeferredValue(f,T)},V.useEffect=function(f,T){return R.H.useEffect(f,T)},V.useEffectEvent=function(f){return R.H.useEffectEvent(f)},V.useId=function(){return R.H.useId()},V.useImperativeHandle=function(f,T,q){return R.H.useImperativeHandle(f,T,q)},V.useInsertionEffect=function(f,T){return R.H.useInsertionEffect(f,T)},V.useLayoutEffect=function(f,T){return R.H.useLayoutEffect(f,T)},V.useMemo=function(f,T){return R.H.useMemo(f,T)},V.useOptimistic=function(f,T){return R.H.useOptimistic(f,T)},V.useReducer=function(f,T,q){return R.H.useReducer(f,T,q)},V.useRef=function(f){return R.H.useRef(f)},V.useState=function(f){return R.H.useState(f)},V.useSyncExternalStore=function(f,T,q){return R.H.useSyncExternalStore(f,T,q)},V.useTransition=function(){return R.H.useTransition()},V.version="19.3.1",V}var s0;function Hr(){return s0||(s0=1,jr.exports=eg()),jr.exports}var ie=Hr();const tg=W1(ie);var Ar={exports:{}},ri={},_r={exports:{}},Or={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var f0;function ag(){return f0||(f0=1,(function(p){function N(j,G){var X=j.length;j.push(G);e:for(;0<X;){var xe=X-1>>>1,fe=j[xe];if(0<B(fe,G))j[xe]=G,j[X]=fe,X=xe;else break e}}function H(j){return j.length===0?null:j[0]}function v(j){if(j.length===0)return null;var G=j[0],X=j.pop();if(X!==G){j[0]=X;e:for(var xe=0,fe=j.length,Yt=fe>>>1;xe<Yt;){var na=2*(xe+1)-1,Fa=j[na],f=na+1,T=j[f];if(0>B(Fa,X))f<fe&&0>B(T,Fa)?(j[xe]=T,j[f]=X,xe=f):(j[xe]=Fa,j[na]=X,xe=na);else if(f<fe&&0>B(T,X))j[xe]=T,j[f]=X,xe=f;else break e}}return G}function B(j,G){var X=j.sortIndex-G.sortIndex;return X!==0?X:j.id-G.id}if(p.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var w=performance;p.unstable_now=function(){return w.now()}}else{var k=Date,Me=k.now();p.unstable_now=function(){return k.now()-Me}}var ue=[],ze=[],M=1,x=null,D=3,ge=!1,ae=!1,se=!1,Z=!1,De=typeof setTimeout=="function"?setTimeout:null,_e=typeof clearTimeout=="function"?clearTimeout:null,nt=typeof setImmediate<"u"?setImmediate:null;function at(j){for(var G=H(ze);G!==null;){if(G.callback===null)v(ze);else if(G.startTime<=j)v(ze),G.sortIndex=G.expirationTime,N(ue,G);else break;G=H(ze)}}function rt(j){if(se=!1,at(j),!ae)if(H(ue)!==null)ae=!0,Xe||(Xe=!0,Ue());else{var G=H(ze);G!==null&&pe(rt,G.startTime-j)}}var Xe=!1,A=-1,R=5,Le=-1;function ye(){return Z?!0:!(p.unstable_now()-Le<R)}function Re(){if(Z=!1,Xe){var j=p.unstable_now();Le=j;var G=!0;try{e:{ae=!1,se&&(se=!1,_e(A),A=-1),ge=!0;var X=D;try{t:{for(at(j),x=H(ue);x!==null&&!(x.expirationTime>j&&ye());){var xe=x.callback;if(typeof xe=="function"){x.callback=null,D=x.priorityLevel;var fe=xe(x.expirationTime<=j);if(j=p.unstable_now(),typeof fe=="function"){x.callback=fe,at(j),G=!0;break t}x===H(ue)&&v(ue),at(j)}else v(ue);x=H(ue)}if(x!==null)G=!0;else{var Yt=H(ze);Yt!==null&&pe(rt,Yt.startTime-j),G=!1}}break e}finally{x=null,D=X,ge=!1}G=void 0}}finally{G?Ue():Xe=!1}}}var Ue;if(typeof nt=="function")Ue=function(){nt(Re)};else if(typeof MessageChannel<"u"){var st=new MessageChannel,Qe=st.port2;st.port1.onmessage=Re,Ue=function(){Qe.postMessage(null)}}else Ue=function(){De(Re,0)};function pe(j,G){A=De(function(){j(p.unstable_now())},G)}p.unstable_IdlePriority=5,p.unstable_ImmediatePriority=1,p.unstable_LowPriority=4,p.unstable_NormalPriority=3,p.unstable_Profiling=null,p.unstable_UserBlockingPriority=2,p.unstable_cancelCallback=function(j){j.callback=null},p.unstable_forceFrameRate=function(j){0>j||125<j?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):R=0<j?Math.floor(1e3/j):5},p.unstable_getCurrentPriorityLevel=function(){return D},p.unstable_next=function(j){switch(D){case 1:case 2:case 3:var G=3;break;default:G=D}var X=D;D=G;try{return j()}finally{D=X}},p.unstable_requestPaint=function(){Z=!0},p.unstable_runWithPriority=function(j,G){switch(j){case 1:case 2:case 3:case 4:case 5:break;default:j=3}var X=D;D=j;try{return G()}finally{D=X}},p.unstable_scheduleCallback=function(j,G,X){var xe=p.unstable_now();switch(typeof X=="object"&&X!==null?(X=X.delay,X=typeof X=="number"&&0<X?xe+X:xe):X=xe,j){case 1:var fe=-1;break;case 2:fe=250;break;case 5:fe=1073741823;break;case 4:fe=1e4;break;default:fe=5e3}return fe=X+fe,j={id:M++,callback:G,priorityLevel:j,startTime:X,expirationTime:fe,sortIndex:-1},X>xe?(j.sortIndex=X,N(ze,j),H(ue)===null&&j===H(ze)&&(se?(_e(A),A=-1):se=!0,pe(rt,X-xe))):(j.sortIndex=fe,N(ue,j),ae||ge||(ae=!0,Xe||(Xe=!0,Ue()))),j},p.unstable_shouldYield=ye,p.unstable_wrapCallback=function(j){var G=D;return function(){var X=D;D=G;try{return j.apply(this,arguments)}finally{D=X}}}})(Or)),Or}var d0;function lg(){return d0||(d0=1,_r.exports=ag()),_r.exports}var Cr={exports:{}},tt={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var m0;function ng(){if(m0)return tt;m0=1;var p=Hr();function N(M){var x="https://react.dev/errors/"+M;if(1<arguments.length){x+="?args[]="+encodeURIComponent(arguments[1]);for(var D=2;D<arguments.length;D++)x+="&args[]="+encodeURIComponent(arguments[D])}return"Minified React error #"+M+"; visit "+x+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function H(){}var v={d:{f:H,r:function(){throw Error(N(522))},D:H,C:H,L:H,m:H,X:H,S:H,M:H},p:0,findDOMNode:null},B=Symbol.for("react.portal"),w=Symbol.for("react.recoverable"),k=Symbol.for("react.optimistic_key");function Me(M,x,D){var ge=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:B,key:ge==null?null:ge===k?k:""+ge,children:M,containerInfo:x,implementation:D}}var ue=p.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function ze(M,x){if(M==="font")return"";if(typeof x=="string")return x==="use-credentials"?x:""}return tt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=v,tt.browser=function(M){return{$$typeof:w,_reason:M}},tt.createPortal=function(M,x){var D=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!x||x.nodeType!==1&&x.nodeType!==9&&x.nodeType!==11)throw Error(N(299));return Me(M,x,null,D)},tt.flushSync=function(M){var x=ue.T,D=v.p;try{if(ue.T=null,v.p=2,M)return M()}finally{ue.T=x,v.p=D,v.d.f()}},tt.preconnect=function(M,x){typeof M=="string"&&(x?(x=x.crossOrigin,x=typeof x=="string"?x==="use-credentials"?x:"":void 0):x=null,v.d.C(M,x))},tt.prefetchDNS=function(M){typeof M=="string"&&v.d.D(M)},tt.preinit=function(M,x){if(typeof M=="string"&&x&&typeof x.as=="string"){var D=x.as,ge=ze(D,x.crossOrigin),ae=typeof x.integrity=="string"?x.integrity:void 0,se=typeof x.fetchPriority=="string"?x.fetchPriority:void 0;D==="style"?v.d.S(M,typeof x.precedence=="string"?x.precedence:void 0,{crossOrigin:ge,integrity:ae,fetchPriority:se}):D==="script"&&v.d.X(M,{crossOrigin:ge,integrity:ae,fetchPriority:se,nonce:typeof x.nonce=="string"?x.nonce:void 0})}},tt.preinitModule=function(M,x){if(typeof M=="string")if(typeof x=="object"&&x!==null){if(x.as==null||x.as==="script"){var D=ze(x.as,x.crossOrigin);v.d.M(M,{crossOrigin:D,integrity:typeof x.integrity=="string"?x.integrity:void 0,nonce:typeof x.nonce=="string"?x.nonce:void 0,fetchPriority:typeof x.fetchPriority=="string"?x.fetchPriority:void 0})}}else x==null&&v.d.M(M)},tt.preload=function(M,x){if(typeof M=="string"&&typeof x=="object"&&x!==null&&typeof x.as=="string"){var D=x.as,ge=ze(D,x.crossOrigin);v.d.L(M,D,{crossOrigin:ge,integrity:typeof x.integrity=="string"?x.integrity:void 0,nonce:typeof x.nonce=="string"?x.nonce:void 0,type:typeof x.type=="string"?x.type:void 0,fetchPriority:typeof x.fetchPriority=="string"?x.fetchPriority:void 0,referrerPolicy:typeof x.referrerPolicy=="string"?x.referrerPolicy:void 0,imageSrcSet:typeof x.imageSrcSet=="string"?x.imageSrcSet:void 0,imageSizes:typeof x.imageSizes=="string"?x.imageSizes:void 0,media:typeof x.media=="string"?x.media:void 0})}},tt.preloadModule=function(M,x){if(typeof M=="string")if(x){var D=ze(x.as,x.crossOrigin);v.d.m(M,{as:typeof x.as=="string"&&x.as!=="script"?x.as:void 0,crossOrigin:D,integrity:typeof x.integrity=="string"?x.integrity:void 0,nonce:typeof x.nonce=="string"?x.nonce:void 0,fetchPriority:typeof x.fetchPriority=="string"?x.fetchPriority:void 0})}else v.d.m(M)},tt.requestFormReset=function(M){v.d.r(M)},tt.unstable_batchedUpdates=function(M,x){return M(x)},tt.useFormState=function(M,x,D){return ue.H.useFormState(M,x,D)},tt.useFormStatus=function(){return ue.H.useHostTransitionStatus()},tt.version="19.3.1",tt}var h0;function ig(){if(h0)return Cr.exports;h0=1;function p(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(p)}catch(N){console.error(N)}}return p(),Cr.exports=ng(),Cr.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var v0;function ug(){if(v0)return ri;v0=1;var p=lg(),N=Hr(),H=ig();function v(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function B(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function w(e){for(var t=e,a=t;a&&!a.alternate;)t=a,(t.flags&4098)!==0&&(e=t.return),a=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function k(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Me(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function ue(e){if(w(e)!==e)throw Error(v(188))}function ze(e){var t=e.alternate;if(!t){if(t=w(e),t===null)throw Error(v(188));return t!==e?null:e}for(var a=e,l=t;;){var n=a.return;if(n===null)break;var i=n.alternate;if(i===null){if(l=n.return,l!==null){a=l;continue}break}if(n.child===i.child){for(i=n.child;i;){if(i===a)return ue(n),e;if(i===l)return ue(n),t;i=i.sibling}throw Error(v(188))}if(a.return!==l.return)a=n,l=i;else{for(var u=!1,o=n.child;o;){if(o===a){u=!0,a=n,l=i;break}if(o===l){u=!0,l=n,a=i;break}o=o.sibling}if(!u){for(o=i.child;o;){if(o===a){u=!0,a=i,l=n;break}if(o===l){u=!0,l=i,a=n;break}o=o.sibling}if(!u)throw Error(v(189))}}if(a.alternate!==l)throw Error(v(190))}if(a.tag!==3)throw Error(v(188));return a.stateNode.current===a?e:t}function M(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=M(e),t!==null)return t;e=e.sibling}return null}function x(e,t,a,l,n,i){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&a(e,l,n,i)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&x(e.child,t,a,l,n,i))return!0;e=e.sibling}return!1}function D(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function ge(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function ae(e){var t=[null,null],a=D(e);return a===null||se(t,e,a.child,{foundSelf:!1}),t}function se(e,t,a,l){for(;a!==null;){if(a===t)l.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(l.foundSelf)return e[1]=a,!0;e[0]=a}else if((a.tag!==22||a.memoizedState===null)&&se(e,t,a.child,l))return!0;a=a.sibling}return!1}function Z(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(v(559))}}var De=null,_e=null;function nt(e,t,a){return e===a?!0:e===t?(De=e,!0):!1}function at(e,t,a){return e===a?(_e=e,!1):e===t?(_e!==null&&(De=e),!0):!1}function rt(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Xe(e,t,a){for(var l=0,n=e;n;n=a(n))l++;n=0;for(var i=t;i;i=a(i))n++;for(;0<l-n;)e=a(e),l--;for(;0<n-l;)t=a(t),n--;for(;l--;){if(e===t||t!==null&&e===t.alternate)return e;e=a(e),t=a(t)}return null}var A=Object.assign,R=Symbol.for("react.element"),Le=Symbol.for("react.transitional.element"),ye=Symbol.for("react.portal"),Re=Symbol.for("react.fragment"),Ue=Symbol.for("react.strict_mode"),st=Symbol.for("react.profiler"),Qe=Symbol.for("react.consumer"),pe=Symbol.for("react.context"),j=Symbol.for("react.forward_ref"),G=Symbol.for("react.suspense"),X=Symbol.for("react.suspense_list"),xe=Symbol.for("react.memo"),fe=Symbol.for("react.lazy"),Yt=Symbol.for("react.activity"),na=Symbol.for("react.legacy_hidden"),Fa=Symbol.for("react.memo_cache_sentinel"),f=Symbol.for("react.view_transition"),T=Symbol.for("react.recoverable"),q=Symbol.iterator;function Y(e){return e===null||typeof e!="object"?null:(e=q&&e[q]||e["@@iterator"],typeof e=="function"?e:null)}var te=Symbol.for("react.client.reference");function le(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===te?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Re:return"Fragment";case st:return"Profiler";case Ue:return"StrictMode";case G:return"Suspense";case X:return"SuspenseList";case Yt:return"Activity";case f:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case ye:return"Portal";case pe:return e.displayName||"Context";case Qe:return(e._context.displayName||"Context")+".Consumer";case j:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case xe:return t=e.displayName||null,t!==null?t:le(e.type)||"Memo";case fe:t=e._payload,e=e._init;try{return le(e(t))}catch{}}return null}var ce=Array.isArray,C=N.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Q=H.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ia={pending:!1,data:null,method:null,action:null},Qu=[],Sl=-1;function Zt(e){return{current:e}}function ke(e){0>Sl||(e.current=Qu[Sl],Qu[Sl]=null,Sl--)}function Ne(e,t){Sl++,Qu[Sl]=e.current,e.current=t}var Kt=Zt(null),hn=Zt(null),Sa=Zt(null),fi=Zt(null);function di(e,t){switch(Ne(Sa,t),Ne(hn,e),Ne(Kt,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?gm(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=gm(t),e=ym(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}ke(Kt),Ne(Kt,e)}function zl(){ke(Kt),ke(hn),ke(Sa)}function Vu(e){var t=e.memoizedState;t!==null&&(sn._currentValue=t.memoizedState,Ne(fi,e)),t=Kt.current;var a=ym(t,e.type);t!==a&&(Ne(hn,e),Ne(Kt,a))}function mi(e){hn.current===e&&(ke(Kt),ke(hn)),fi.current===e&&(ke(fi),sn._currentValue=ia)}var Zu,Br;function za(e){if(Zu===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);Zu=t&&t[1]||"",Br=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Zu+e+Br}var Ku=!1;function Ju(e,t){if(!e||Ku)return"";Ku=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(t){var z=function(){throw Error()};if(Object.defineProperty(z.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(z,[])}catch(E){var d=E}Reflect.construct(e,[],z)}else{try{z.call()}catch(E){d=E}z=!1;try{var y=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),z=!0,new e}finally{z&&(y!==void 0?Object.defineProperty(e.prototype,"props",y):delete e.prototype.props)}}}else{try{throw Error()}catch(E){d=E}(z=e())&&typeof z.catch=="function"&&z.catch(function(){})}}catch(E){if(E&&d&&typeof E.stack=="string")return[E.stack,d.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var n=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");n&&n.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=l.DetermineComponentFrameRoot(),u=i[0],o=i[1];if(u&&o){var r=u.split(`
`),h=o.split(`
`);for(n=l=0;l<r.length&&!r[l].includes("DetermineComponentFrameRoot");)l++;for(;n<h.length&&!h[n].includes("DetermineComponentFrameRoot");)n++;if(l===r.length||n===h.length)for(l=r.length-1,n=h.length-1;1<=l&&0<=n&&r[l]!==h[n];)n--;for(;1<=l&&0<=n;l--,n--)if(r[l]!==h[n]){if(l!==1||n!==1)do if(l--,n--,0>n||r[l]!==h[n]){var b=`
`+r[l].replace(" at new "," at ");return e.displayName&&b.includes("<anonymous>")&&(b=b.replace("<anonymous>",e.displayName)),b}while(1<=l&&0<=n);break}}}finally{Ku=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?za(a):""}function th(e,t){switch(e.tag){case 26:case 27:case 5:return za(e.type);case 16:return za("Lazy");case 13:return e.child!==t&&t!==null?za("Suspense Fallback"):za("Suspense");case 19:return za("SuspenseList");case 0:case 15:return Ju(e.type,!1);case 11:return Ju(e.type.render,!1);case 1:return Ju(e.type,!0);case 31:return za("Activity");case 30:return za("ViewTransition");default:return""}}function qr(e){try{var t="",a=null;do t+=th(e,a),a=e,e=e.return;while(e);return t}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var ku=Object.prototype.hasOwnProperty,$u=p.unstable_scheduleCallback,Fu=p.unstable_cancelCallback,ah=p.unstable_shouldYield,lh=p.unstable_requestPaint,bt=p.unstable_now,nh=p.unstable_getCurrentPriorityLevel,Yr=p.unstable_ImmediatePriority,wr=p.unstable_UserBlockingPriority,hi=p.unstable_NormalPriority,ih=p.unstable_LowPriority,Lr=p.unstable_IdlePriority,uh=p.log,ch=p.unstable_setDisableYieldValue,vn=null,pt=null;function Na(e){if(typeof uh=="function"&&ch(e),pt&&typeof pt.setStrictMode=="function")try{pt.setStrictMode(vn,e)}catch{}}var xt=Math.clz32?Math.clz32:sh,oh=Math.log,rh=Math.LN2;function sh(e){return e>>>=0,e===0?32:31-(oh(e)/rh|0)|0}var vi=256,gi=262144,yi=4194304;function Wa(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function bi(e,t,a){var l=e.pendingLanes;if(l===0)return 0;var n=0,i=e.suspendedLanes,u=e.pingedLanes;e=e.warmLanes;var o=l&134217727;return o!==0?(l=o&~i,l!==0?n=Wa(l):(u&=o,u!==0?n=Wa(u):a||(a=o&~e,a!==0&&(n=Wa(a))))):(o=l&~i,o!==0?n=Wa(o):u!==0?n=Wa(u):a||(a=l&~e,a!==0&&(n=Wa(a)))),n===0?0:t!==0&&t!==n&&(t&i)===0&&(i=n&-n,a=t&-t,i>=a||i===32&&(a&4194048)!==0)?t:n}function gn(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Gr(e,t){(t&8)!==0&&(t|=t&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=t;0<a;){var l=31-xt(a),n=1<<l;t|=e[l],a&=~n}return t}function fh(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Xr(){var e=yi;return yi<<=1,(yi&62914560)===0&&(yi=4194304),e}function Wu(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function yn(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function dh(e,t,a,l,n,i){var u=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var o=e.entanglements,r=e.expirationTimes,h=e.hiddenUpdates;for(a=u&~a;0<a;){var b=31-xt(a),z=1<<b;o[b]=0,r[b]=-1;var d=h[b];if(d!==null)for(h[b]=null,b=0;b<d.length;b++){var y=d[b];y!==null&&(y.lane&=-536870913)}a&=~z}l!==0&&Qr(e,l,0),i!==0&&n===0&&e.tag!==0&&(e.suspendedLanes|=i&~(u&~t))}function Qr(e,t,a){e.pendingLanes|=t,e.suspendedLanes&=~t;var l=31-xt(t);e.entangledLanes|=t,e.entanglements[l]=e.entanglements[l]|1073741824|a&261930}function Vr(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var l=31-xt(a),n=1<<l;n&t|e[l]&t&&(e[l]|=t),a&=~n}}function Zr(e,t){var a=t&-t;return a=(a&42)!==0?1:Iu(a),(a&(e.suspendedLanes|t))!==0?0:a}function Iu(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Pu(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Kr(){var e=Q.p;return e!==0?e:(e=window.event,e===void 0?32:e0(e.type))}function Jr(e,t){var a=Q.p;try{return Q.p=e,t()}finally{Q.p=a}}var ua=Math.random().toString(36).slice(2),$e="__reactFiber$"+ua,ft="__reactProps$"+ua,Nl="__reactContainer$"+ua,kr="__reactEvents$"+ua,mh="__reactListeners$"+ua,hh="__reactHandles$"+ua,$r="__reactResources$"+ua,bn="__reactMarker$"+ua,pi="__reactLoad$"+ua;function xi(e){delete e[$e],delete e[ft],delete e[mh],delete e[hh]}function Ia(e){var t;if(t=e[$e])return t;for(var a=e.parentNode;a;){if(t=a[Nl]||a[$e]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=Um(e);e!==null;){if(a=e[$e])return a;e=Um(e)}return t}e=a,a=e.parentNode}return null}function Tl(e){if(e=e[$e]||e[Nl]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function pn(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(v(33))}function El(e){var t=e[$r];return t||(t=e[$r]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Ve(e){e[bn]=!0}function Fr(e){e[pi]=void 0}var Wr=new Set,Ir={};function Pa(e,t){jl(e,t),jl(e+"Capture",t)}function jl(e,t){for(Ir[e]=t,e=0;e<t.length;e++)Wr.add(t[e])}var vh=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Pr={},es={};function gh(e){return ku.call(es,e)?!0:ku.call(Pr,e)?!1:vh.test(e)?es[e]=!0:(Pr[e]=!0,!1)}var ne=!1;function ts(){var e=ne;return ne=!1,e}function Si(e,t,a){if(gh(t))if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var l=t.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,a)}}function zi(e,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,a)}}function ca(e,t,a,l){if(l===null)e.removeAttribute(a);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(t,a,l)}}function St(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function as(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function yh(e,t,a){var l=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var n=l.get,i=l.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return n.call(this)},set:function(u){a=""+u,i.call(this,u)}}),Object.defineProperty(e,t,{enumerable:l.enumerable}),{getValue:function(){return a},setValue:function(u){a=""+u},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function ec(e){if(!e._valueTracker){var t=as(e)?"checked":"value";e._valueTracker=yh(e,t,""+e[t])}}function ls(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),l="";return e&&(l=as(e)?e.checked?"true":"false":e.value),e=l,e!==a?(t.setValue(e),!0):!1}var bh=/[\n"\\]/g;function Ot(e){return e.replace(bh,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function tc(e,t,a,l,n,i,u,o){e.name="",u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?e.type=u:e.removeAttribute("type"),t!=null?u==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+St(t)):e.value!==""+St(t)&&(e.value=""+St(t)):u!=="submit"&&u!=="reset"||e.removeAttribute("value"),t!=null?u==="number"&&e.value==t?ac(e,St(e.value)):ac(e,St(t)):a!=null?ac(e,St(a)):l!=null&&e.removeAttribute("value"),n==null&&i!=null&&(e.defaultChecked=!!i),n!=null&&(e.checked=n&&typeof n!="function"&&typeof n!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+St(o):e.removeAttribute("name")}function ns(e,t,a,l,n,i,u,o){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),t!=null||a!=null){if(!(i!=="submit"&&i!=="reset"||t!=null)){ec(e);return}a=a!=null?""+St(a):"",t=t!=null?""+St(t):a,o||t===e.value||(e.value=t),e.defaultValue=t}l=l??n,l=typeof l!="function"&&typeof l!="symbol"&&!!l,e.checked=o?e.checked:!!l,e.defaultChecked=!!l,u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(e.name=u),ec(e)}function ac(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function Al(e,t,a,l){if(e=e.options,t){t={};for(var n=0;n<a.length;n++)t["$"+a[n]]=!0;for(a=0;a<e.length;a++)n=t.hasOwnProperty("$"+e[a].value),e[a].selected!==n&&(e[a].selected=n),n&&l&&(e[a].defaultSelected=!0)}else{for(a=""+St(a),t=null,n=0;n<e.length;n++){if(e[n].value===a){e[n].selected=!0,l&&(e[n].defaultSelected=!0);return}t!==null||e[n].disabled||(t=e[n])}t!==null&&(t.selected=!0)}}function is(e,t,a){if(t!=null&&(t=""+St(t),t!==e.value&&(e.value=t),a==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=a!=null?""+St(a):""}function us(e,t,a,l){if(t==null){if(l!=null){if(a!=null)throw Error(v(92));if(ce(l)){if(1<l.length)throw Error(v(93));l=l[0]}a=l}a==null&&(a=""),t=a}a=St(t),e.defaultValue=a,l=e.textContent,l===a&&l!==""&&l!==null&&(e.value=l),ec(e)}function _l(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var ph=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function cs(e,t,a){var l=t.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?l?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":l?e.setProperty(t,a):typeof a!="number"||a===0||ph.has(t)?t==="float"?e.cssFloat=a:e[t]=(""+a).trim():e[t]=a+"px"}function os(e,t,a){if(t!=null&&typeof t!="object")throw Error(v(62));if(e=e.style,a!=null){for(var l in a)!a.hasOwnProperty(l)||t!=null&&t.hasOwnProperty(l)||(l.indexOf("--")===0?e.setProperty(l,""):l==="float"?e.cssFloat="":e[l]="",ne=!0);for(var n in t)l=t[n],t.hasOwnProperty(n)&&a[n]!==l&&(cs(e,n,l),ne=!0)}else for(var i in t)t.hasOwnProperty(i)&&cs(e,i,t[i])}function lc(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var xh=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Sh=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ni(e){return Sh.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Jt(){}var nc=null;function ic(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ol=null,Cl=null;function rs(e){var t=Tl(e);if(t&&(e=t.stateNode)){var a=e[ft]||null;e:switch(e=t.stateNode,t.type){case"input":if(tc(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Ot(""+t)+'"][type="radio"]'),t=0;t<a.length;t++){var l=a[t];if(l!==e&&l.form===e.form){var n=l[ft]||null;if(!n)throw Error(v(90));tc(l,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name)}}for(t=0;t<a.length;t++)l=a[t],l.form===e.form&&ls(l)}break e;case"textarea":is(e,a.value,a.defaultValue);break e;case"select":t=a.value,t!=null&&Al(e,!!a.multiple,t,!1)}}}var uc=!1;function ss(e,t,a){if(uc)return e(t,a);uc=!0;try{var l=e(t);return l}finally{if(uc=!1,(Ol!==null||Cl!==null)&&(Nu(),Ol&&(t=Ol,e=Cl,Cl=Ol=null,rs(t),e)))for(t=0;t<e.length;t++)rs(e[t])}}function xn(e,t){var a=e.stateNode;if(a===null)return null;var l=a[ft]||null;if(l===null)return null;a=l[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(e=e.type,l=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!l;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(v(231,t,typeof a));return a}var oa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),cc=!1;if(oa)try{var Sn={};Object.defineProperty(Sn,"passive",{get:function(){cc=!0}}),window.addEventListener("test",Sn,Sn),window.removeEventListener("test",Sn,Sn)}catch{cc=!1}var Ta=null,oc=null,Ti=null;function fs(){if(Ti)return Ti;var e,t=oc,a=t.length,l,n="value"in Ta?Ta.value:Ta.textContent,i=n.length;for(e=0;e<a&&t[e]===n[e];e++);var u=a-e;for(l=1;l<=u&&t[a-l]===n[i-l];l++);return Ti=n.slice(e,1<l?1-l:void 0)}function Ei(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function ji(){return!0}function ds(){return!1}function it(e){function t(a,l,n,i,u){this._reactName=a,this._targetInst=n,this.type=l,this.nativeEvent=i,this.target=u,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(a=e[o],this[o]=a?a(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?ji:ds,this.isPropagationStopped=ds,this}return A(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=ji)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=ji)},persist:function(){},isPersistent:ji}),t}var Ea={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ai=it(Ea),zn=A({},Ea,{view:0,detail:0}),zh=it(zn),rc,sc,Nn,_i=A({},zn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:dc,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Nn&&(Nn&&e.type==="mousemove"?(rc=e.screenX-Nn.screenX,sc=e.screenY-Nn.screenY):sc=rc=0,Nn=e),rc)},movementY:function(e){return"movementY"in e?e.movementY:sc}}),ms=it(_i),Nh=A({},_i,{dataTransfer:0}),Th=it(Nh),Eh=A({},zn,{relatedTarget:0}),fc=it(Eh),jh=A({},Ea,{animationName:0,elapsedTime:0,pseudoElement:0}),Ah=it(jh),_h=A({},Ea,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Oh=it(_h),Ch=A({},Ea,{data:0}),hs=it(Ch),Mh={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Dh={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Rh={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Uh(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Rh[e])?!!t[e]:!1}function dc(){return Uh}var Hh=A({},zn,{key:function(e){if(e.key){var t=Mh[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Ei(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Dh[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:dc,charCode:function(e){return e.type==="keypress"?Ei(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Ei(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Bh=it(Hh),qh=A({},_i,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),vs=it(qh),Yh=A({},Ea,{submitter:0}),wh=it(Yh),Lh=A({},zn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:dc}),Gh=it(Lh),Xh=A({},Ea,{propertyName:0,elapsedTime:0,pseudoElement:0}),Qh=it(Xh),Vh=A({},_i,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Zh=it(Vh),Kh=A({},Ea,{newState:0,oldState:0,source:0}),Jh=it(Kh),kh=[9,13,27,32],mc=oa&&"CompositionEvent"in window,Tn=null;oa&&"documentMode"in document&&(Tn=document.documentMode);var $h=oa&&"TextEvent"in window&&!Tn,gs=oa&&(!mc||Tn&&8<Tn&&11>=Tn),ys=" ",bs=!1;function ps(e,t){switch(e){case"keyup":return kh.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function xs(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Ml=!1;function Fh(e,t){switch(e){case"compositionend":return xs(t);case"keypress":return t.which!==32?null:(bs=!0,ys);case"textInput":return e=t.data,e===ys&&bs?null:e;default:return null}}function Wh(e,t){if(Ml)return e==="compositionend"||!mc&&ps(e,t)?(e=fs(),Ti=oc=Ta=null,Ml=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return gs&&t.locale!=="ko"?null:t.data;default:return null}}var Ih={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ss(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Ih[e.type]:t==="textarea"}function zs(e,t,a,l){Ol?Cl?Cl.push(l):Cl=[l]:Ol=l,t=Ou(t,"onChange"),0<t.length&&(a=new Ai("onChange","change",null,a,l),e.push({event:a,listeners:t}))}var En=null,jn=null;function Ph(e){sm(e,0)}function Oi(e){var t=pn(e);if(ls(t))return e}function Ns(e,t){if(e==="change")return t}var Ts=!1;if(oa){var hc;if(oa){var vc="oninput"in document;if(!vc){var Es=document.createElement("div");Es.setAttribute("oninput","return;"),vc=typeof Es.oninput=="function"}hc=vc}else hc=!1;Ts=hc&&(!document.documentMode||9<document.documentMode)}function js(){En&&(En.detachEvent("onpropertychange",As),jn=En=null)}function As(e){if(e.propertyName==="value"&&Oi(jn)){var t=[];zs(t,jn,e,ic(e)),ss(Ph,t)}}function ev(e,t,a){e==="focusin"?(js(),En=t,jn=a,En.attachEvent("onpropertychange",As)):e==="focusout"&&js()}function tv(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Oi(jn)}function av(e,t){if(e==="click")return Oi(t)}function lv(e,t){if(e==="input"||e==="change")return Oi(t)}function nv(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var zt=typeof Object.is=="function"?Object.is:nv;function An(e,t){if(zt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),l=Object.keys(t);if(a.length!==l.length)return!1;for(l=0;l<a.length;l++){var n=a[l];if(!ku.call(t,n)||!zt(e[n],t[n]))return!1}return!0}function gc(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function _s(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Os(e,t){var a=_s(e);e=0;for(var l;a;){if(a.nodeType===3){if(l=e+a.textContent.length,e<=t&&l>=t)return{node:a,offset:t-e};e=l}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=_s(a)}}function Cs(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Cs(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Ms(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=gc(e.document);t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)e=t.contentWindow;else break;t=gc(e.document)}return t}function yc(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var iv=oa&&"documentMode"in document&&11>=document.documentMode,Dl=null,bc=null,_n=null,pc=!1;function Ds(e,t,a){var l=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;pc||Dl==null||Dl!==gc(l)||(l=Dl,"selectionStart"in l&&yc(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),_n&&An(_n,l)||(_n=l,l=Ou(bc,"onSelect"),0<l.length&&(t=new Ai("onSelect","select",null,t,a),e.push({event:t,listeners:l}),t.target=Dl)))}function el(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var Rl={animationend:el("Animation","AnimationEnd"),animationiteration:el("Animation","AnimationIteration"),animationstart:el("Animation","AnimationStart"),transitionrun:el("Transition","TransitionRun"),transitionstart:el("Transition","TransitionStart"),transitioncancel:el("Transition","TransitionCancel"),transitionend:el("Transition","TransitionEnd")},xc={},Rs={};oa&&(Rs=document.createElement("div").style,"AnimationEvent"in window||(delete Rl.animationend.animation,delete Rl.animationiteration.animation,delete Rl.animationstart.animation),"TransitionEvent"in window||delete Rl.transitionend.transition);function tl(e){if(xc[e])return xc[e];if(!Rl[e])return e;var t=Rl[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in Rs)return xc[e]=t[a];return e}var Us=tl("animationend"),Hs=tl("animationiteration"),Bs=tl("animationstart"),uv=tl("transitionrun"),cv=tl("transitionstart"),ov=tl("transitioncancel"),qs=tl("transitionend"),Ys=new Map,Sc="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Sc.push("scrollEnd");function wt(e,t){Ys.set(e,t),Pa(t,[e])}var rv=0;function ra(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=Qt.identifierPrefix;var a=rv++;return e="_"+e+"t_"+a.toString(32)+"_",t.autoName=e}function ws(e){if(e==null||typeof e=="string")return e;var t=null,a=Pl;if(a!==null)for(var l=0;l<a.length;l++){var n=e[a[l]];if(n!=null){if(n==="none")return"none";t=t==null?n:t+(" "+n)}}return t??e.default}function sa(e,t){return e=ws(e),t=ws(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var Ci=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Ct=[],Ul=0,zc=0;function Mi(){for(var e=Ul,t=zc=Ul=0;t<e;){var a=Ct[t];Ct[t++]=null;var l=Ct[t];Ct[t++]=null;var n=Ct[t];Ct[t++]=null;var i=Ct[t];if(Ct[t++]=null,l!==null&&n!==null){var u=l.pending;u===null?n.next=n:(n.next=u.next,u.next=n),l.pending=n}i!==0&&Ls(a,n,i)}}function Di(e,t,a,l){Ct[Ul++]=e,Ct[Ul++]=t,Ct[Ul++]=a,Ct[Ul++]=l,zc|=l,e.lanes|=l,e=e.alternate,e!==null&&(e.lanes|=l)}function Nc(e,t,a,l){return Di(e,t,a,l),Ri(e)}function al(e,t){return Di(e,null,null,t),Ri(e)}function Ls(e,t,a){e.lanes|=a;var l=e.alternate;l!==null&&(l.lanes|=a);for(var n=!1,i=e.return;i!==null;)i.childLanes|=a,l=i.alternate,l!==null&&(l.childLanes|=a),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(n=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,n&&t!==null&&(n=31-xt(a),e=i.hiddenUpdates,l=e[n],l===null?e[n]=[t]:l.push(t),t.lane=a|536870912),i):null}function Ri(e){if(50<Fn)throw Fn=0,zu=null,Error(v(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Hl={};function sv(e,t,a,l){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function dt(e,t,a,l){return new sv(e,t,a,l)}function Tc(e){return e=e.prototype,!(!e||!e.isReactComponent)}function fa(e,t){var a=e.alternate;return a===null?(a=dt(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&1206910976,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function Gs(e,t){e.flags&=1206910978;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,t=a.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Ui(e,t,a,l,n,i){var u=0;if(l=e,typeof l=="function")Tc(l)&&(u=1);else if(typeof l=="string")u=Y1(e,a,Kt.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(l){case Yt:return e=dt(31,a,t,n),e.elementType=Yt,e.lanes=i,e;case Re:return ll(a.children,n,i,t);case Ue:u=8,n|=24;break;case st:return e=dt(12,a,t,n|2),e.elementType=st,e.lanes=i,e;case G:return e=dt(13,a,t,n),e.elementType=G,e.lanes=i,e;case X:return e=dt(19,a,t,n),e.elementType=X,e.lanes=i,e;case na:case f:return e=n|32,e=dt(30,a,t,e),e.elementType=f,e.lanes=i,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof l=="object"&&l!==null)switch(l.$$typeof){case pe:u=10;break e;case Qe:u=9;break e;case j:u=11;break e;case xe:u=14;break e;case fe:u=16,l=null;break e}u=29,a=Error(v(130,e===null?"null":typeof e,"")),l=null}return t=dt(u,a,t,n),t.elementType=e,t.type=l,t.lanes=i,t}function ll(e,t,a,l){return e=dt(7,e,l,t),e.lanes=a,e}function Ec(e,t,a){return e=dt(6,e,null,t),e.lanes=a,e}function Xs(e){var t=dt(18,null,null,0);return t.stateNode=e,t}function jc(e,t,a){return t=dt(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Qs=new WeakMap;function Mt(e,t){if(typeof e=="object"&&e!==null){var a=Qs.get(e);return a!==void 0?a:(t={value:e,source:t,stack:qr(t)},Qs.set(e,t),t)}return{value:e,source:t,stack:qr(t)}}var Bl=[],ql=0,Hi=null,On=0,Dt=[],Rt=0,ja=null,kt=1,$t="";function da(e,t){Bl[ql++]=On,Bl[ql++]=Hi,Hi=e,On=t}function Vs(e,t,a){Dt[Rt++]=kt,Dt[Rt++]=$t,Dt[Rt++]=ja,ja=e;var l=kt;e=$t;var n=32-xt(l)-1;l&=~(1<<n),a+=1;var i=32-xt(t)+n;if(30<i){var u=n-n%5;i=(l&(1<<u)-1).toString(32),l>>=u,n-=u,kt=1<<32-xt(t)+n|a<<n|l,$t=i+e}else kt=1<<i|a<<n|l,$t=e}function Bi(e){e.return!==null&&(da(e,1),Vs(e,1,0))}function Ac(e){for(;e===Hi;)Hi=Bl[--ql],Bl[ql]=null,On=Bl[--ql],Bl[ql]=null;for(;e===ja;)ja=Dt[--Rt],Dt[Rt]=null,$t=Dt[--Rt],Dt[Rt]=null,kt=Dt[--Rt],Dt[Rt]=null}function Zs(e,t){Dt[Rt++]=kt,Dt[Rt++]=$t,Dt[Rt++]=ja,kt=t.id,$t=t.overflow,ja=e}var Ze=null,Te=null,$=!1,Aa=null,Ut=!1,_c=Error(v(519));function _a(e){var t=Error(v(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Cn(Mt(t,e)),_c}function Ks(e){var t=e.stateNode,a=e.type,l=e.memoizedProps;switch(t[$e]=e,t[ft]=l,a){case"dialog":W("cancel",t),W("close",t);break;case"iframe":case"object":case"embed":W("load",t);break;case"video":case"audio":for(a=0;a<In.length;a++)W(In[a],t);break;case"source":W("error",t);break;case"img":case"image":case"link":W("error",t),W("load",t);break;case"details":W("toggle",t);break;case"input":W("invalid",t),ns(t,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":W("invalid",t);break;case"textarea":W("invalid",t),us(t,l.value,l.defaultValue,l.children)}a=l.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||t.textContent===""+a||l.suppressHydrationWarning===!0||hm(t.textContent,a)?(l.popover!=null&&(W("beforetoggle",t),W("toggle",t)),l.onScroll!=null&&W("scroll",t),l.onScrollEnd!=null&&W("scrollend",t),l.onClick!=null&&(t.onclick=Jt),t=!0):t=!1,t||_a(e,!0)}function qi(e){for(Ze=e.return;Ze;)switch(Ze.tag){case 5:case 31:case 13:Ut=!1;return;case 27:case 3:Ut=!0;return;default:Ze=Ze.return}}function Yl(e){if(e!==Ze)return!1;if(!$)return qi(e),$=!0,!1;var t=e.tag,a;if((a=t!==3&&t!==27)&&((a=t===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||ir(e.type,e.memoizedProps)),a=!a),a&&Te&&_a(e),qi(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(v(317));Te=Rm(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(v(317));Te=Rm(e)}else t===27?(t=Te,Va(e.type)?(e=hr,hr=null,Te=e):Te=t):Te=Ze?Bt(e.stateNode.nextSibling):null;return!0}function nl(){Te=Ze=null,$=!1}function Oc(){var e=Aa;return e!==null&&(vt===null?vt=e:vt.push.apply(vt,e),Aa=null),e}function Cn(e){Aa===null?Aa=[e]:Aa.push(e)}var Cc=Zt(null),il=null,ma=null;function Oa(e,t,a){Ne(Cc,t._currentValue),t._currentValue=a}function ha(e){e._currentValue=Cc.current,ke(Cc)}function Yi(e,t,a){for(;e!==null;){var l=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,l!==null&&(l.childLanes|=t)):l!==null&&(l.childLanes&t)!==t&&(l.childLanes|=t),e===a)break;e=e.return}}function Mc(e,t,a,l){var n=e.child;for(n!==null&&(n.return=e);n!==null;){var i=n.dependencies;if(i!==null){var u=n.child;i=i.firstContext;e:for(;i!==null;){var o=i;i=n;for(var r=0;r<t.length;r++)if(o.context===t[r]){i.lanes|=a,o=i.alternate,o!==null&&(o.lanes|=a),Yi(i.return,a,e),l||(u=null);break e}i=o.next}}else if(n.tag===18){if(u=n.return,u===null)throw Error(v(341));u.lanes|=a,i=u.alternate,i!==null&&(i.lanes|=a),Yi(u,a,e),u=null}else n.tag===13&&n.memoizedState!==null&&n.memoizedState.dehydrated===null?(n.lanes|=a,u=n.alternate,u!==null&&(u.lanes|=a),Yi(n.return,a,e),u=n.child,u=u!==null?u.sibling:null):u=n.child;if(u!==null)u.return=n;else for(u=n;u!==null;){if(u===e){u=null;break}if(n=u.sibling,n!==null){n.return=u.return,u=n;break}u=u.return}n=u}}function ul(e,t,a,l){e=null;for(var n=t,i=!1;n!==null;){if(!i){if((n.flags&524288)!==0)i=!0;else if((n.flags&262144)!==0)break}if(n.tag===10){var u=n.alternate;if(u===null)throw Error(v(387));if(u=u.memoizedProps,u!==null){var o=n.type;zt(n.pendingProps.value,u.value)||(e!==null?e.push(o):e=[o])}}else if(n===fi.current){if(u=n.alternate,u===null)throw Error(v(387));u.memoizedState.memoizedState!==n.memoizedState.memoizedState&&(e!==null?e.push(sn):e=[sn])}n=n.return}return e!==null&&Mc(t,e,a,l),t.flags|=262144,e!==null}function wi(e){for(e=e.firstContext;e!==null;){if(!zt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function cl(e){il=e,ma=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Fe(e){return Js(il,e)}function Li(e,t){return il===null&&cl(e),Js(e,t)}function Js(e,t){var a=t._currentValue;if(t={context:t,memoizedValue:a,next:null},ma===null){if(e===null)throw Error(v(308));ma=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else ma=ma.next=t;return a}var fv=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(a,l){e.push(l)}};this.abort=function(){t.aborted=!0,e.forEach(function(a){return a()})}},dv=p.unstable_scheduleCallback,mv=p.unstable_NormalPriority,Be={$$typeof:pe,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Dc(){return{controller:new fv,data:new Map,refCount:0}}function Mn(e){e.refCount--,e.refCount===0&&dv(mv,function(){e.controller.abort()})}function ks(e,t){if((e.pendingLanes&4194048)!==0){var a=e.transitionTypes;for(a===null&&(a=e.transitionTypes=[]),e=0;e<t.length;e++){var l=t[e];a.indexOf(l)===-1&&a.push(l)}}}var Dn=null;function hv(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Rn=null,Rc=0,ol=0,wl=null;function vv(e,t){if(Rn===null){var a=Rn=[];Rc=0,ol=Fo(),wl={status:"pending",value:void 0,then:function(l){a.push(l)}}}return Rc++,t.then($s,$s),t}function $s(){if(--Rc===0&&(Dn=null,Rn!==null)){wl!==null&&(wl.status="fulfilled");var e=Rn;Rn=null,ol=0,wl=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function gv(e,t){var a=[],l={status:"pending",value:null,reason:null,then:function(n){a.push(n)}};return e.then(function(){l.status="fulfilled",l.value=t;for(var n=0;n<a.length;n++)(0,a[n])(t)},function(n){for(l.status="rejected",l.reason=n,n=0;n<a.length;n++)(0,a[n])(void 0)}),l}var Fs=C.S;C.S=function(e,t){if(Qd=bt(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&vv(e,t),Dn!==null)for(var a=ln;a!==null;)ks(a,Dn),a=a.next;if(a=e.types,a!==null){for(var l=ln;l!==null;)ks(l,a),l=l.next;if(ol!==0){l=Dn,l===null&&(l=Dn=[]);for(var n=0;n<a.length;n++){var i=a[n];l.indexOf(i)===-1&&l.push(i)}}}Fs!==null&&Fs(e,t)};var rl=Zt(null);function Uc(){var e=rl.current;return e!==null?e:Se.pooledCache}function Gi(e,t){t===null?Ne(rl,rl.current):Ne(rl,t.pool)}function Ws(){var e=Uc();return e===null?null:{parent:Be._currentValue,pool:e}}var Ll=Error(v(460)),Hc=Error(v(474)),Xi=Error(v(542)),Qi={then:function(){}};function Is(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Ps(e,t,a){switch(a=e[a],a===void 0?e.push(t):a!==t&&(t.then(Jt,Jt),t=a),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,tf(e),e===void 0&&!("reason"in t)?Error(v(600)):e;default:if(typeof t.status=="string")t.then(Jt,Jt);else{if(e=Se,e!==null&&100<e.shellSuspendCounter)throw Error(v(482));e=t,e.status="pending",e.then(function(l){if(t.status==="pending"){var n=t;n.status="fulfilled",n.value=l}},function(l){if(t.status==="pending"){var n=t;n.status="rejected",n.reason=l}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,tf(e),e}throw fl=t,Ll}}function sl(e){try{var t=e._init;return t(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(fl=a,Ll):a}}var fl=null;function ef(){if(fl===null)throw Error(v(459));var e=fl;return fl=null,e}function tf(e){if(e===Ll||e===Xi)throw Error(v(483))}var Gl=null,Un=0;function Vi(e){var t=Un;return Un+=1,Gl===null&&(Gl=[]),Ps(Gl,e,t)}function Ca(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Zi(e,t){throw t.$$typeof===R?Error(v(525)):(e=Object.prototype.toString.call(t),Error(v(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function af(e){function t(m,s){if(e){var g=m.deletions;g===null?(m.deletions=[s],m.flags|=16):g.push(s)}}function a(m,s){if(!e)return null;for(;s!==null;)t(m,s),s=s.sibling;return null}function l(m){for(var s=new Map;m!==null;)m.key===null?s.set(m.index,m):s.set(m.key,m),m=m.sibling;return s}function n(m,s){return m=fa(m,s),m.index=0,m.sibling=null,m}function i(m,s,g){return m.index=g,e?(g=m.alternate,g!==null?(g=g.index,g<s?(m.flags|=2,s):g):(m.flags|=134217730,s)):(m.flags|=1048576,s)}function u(m){return e&&m.alternate===null&&(m.flags|=134217730),m}function o(m,s,g,S){return s===null||s.tag!==6?(s=Ec(g,m.mode,S),s.return=m,s):(s=n(s,g),s.return=m,s)}function r(m,s,g,S){var _=g.type;return _===Re?(m=b(m,s,g.props.children,S,g.key),Ca(m,g),m):s!==null&&(s.elementType===_||typeof _=="object"&&_!==null&&_.$$typeof===fe&&sl(_)===s.type)?(s=n(s,g.props),Ca(s,g),s.return=m,s):(s=Ui(g.type,g.key,g.props,null,m.mode,S),Ca(s,g),s.return=m,s)}function h(m,s,g,S){return s===null||s.tag!==4||s.stateNode.containerInfo!==g.containerInfo||s.stateNode.implementation!==g.implementation?(s=jc(g,m.mode,S),s.return=m,s):(s=n(s,g.children||[]),s.return=m,s)}function b(m,s,g,S,_){return s===null||s.tag!==7?(s=ll(g,m.mode,S,_),s.return=m,s):(s=n(s,g),s.return=m,s)}function z(m,s,g){if(typeof s=="string"&&s!==""||typeof s=="number"||typeof s=="bigint")return s=Ec(""+s,m.mode,g),s.return=m,s;if(typeof s=="object"&&s!==null){switch(s.$$typeof){case Le:return g=Ui(s.type,s.key,s.props,null,m.mode,g),Ca(g,s),g.return=m,g;case ye:return s=jc(s,m.mode,g),s.return=m,s;case fe:return s=sl(s),z(m,s,g)}if(ce(s)||Y(s))return s=ll(s,m.mode,g,null),s.return=m,s;if(typeof s.then=="function")return z(m,Vi(s),g);if(s.$$typeof===pe)return z(m,Li(m,s),g);Zi(m,s)}return null}function d(m,s,g,S){var _=s!==null?s.key:null;if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return _!==null?null:o(m,s,""+g,S);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Le:return g.key===_?r(m,s,g,S):null;case ye:return g.key===_?h(m,s,g,S):null;case fe:return g=sl(g),d(m,s,g,S)}if(ce(g)||Y(g))return _!==null?null:b(m,s,g,S,null);if(typeof g.then=="function")return d(m,s,Vi(g),S);if(g.$$typeof===pe)return d(m,s,Li(m,g),S);Zi(m,g)}return null}function y(m,s,g,S,_){if(typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint")return m=m.get(g)||null,o(s,m,""+S,_);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case Le:return m=m.get(S.key===null?g:S.key)||null,r(s,m,S,_);case ye:return m=m.get(S.key===null?g:S.key)||null,h(s,m,S,_);case fe:return S=sl(S),y(m,s,g,S,_)}if(ce(S)||Y(S))return m=m.get(g)||null,b(s,m,S,_,null);if(typeof S.then=="function")return y(m,s,g,Vi(S),_);if(S.$$typeof===pe)return y(m,s,g,Li(s,S),_);Zi(s,S)}return null}function E(m,s,g,S){for(var _=null,P=null,U=s,L=s=0,we=null;U!==null&&L<g.length;L++){U.index>L?(we=U,U=null):we=U.sibling;var ee=d(m,U,g[L],S);if(ee===null){U===null&&(U=we);break}e&&U&&ee.alternate===null&&t(m,U),s=i(ee,s,L),P===null?_=ee:P.sibling=ee,P=ee,U=we}if(L===g.length)return a(m,U),$&&da(m,L),_;if(U===null){for(;L<g.length;L++)U=z(m,g[L],S),U!==null&&(s=i(U,s,L),P===null?_=U:P.sibling=U,P=U);return $&&da(m,L),_}for(U=l(U);L<g.length;L++)we=y(U,m,L,g[L],S),we!==null&&(e&&(ee=we.alternate,ee!==null&&U.delete(ee.key===null?L:ee.key)),s=i(we,s,L),P===null?_=we:P.sibling=we,P=we);return e&&U.forEach(function($a){return t(m,$a)}),$&&da(m,L),_}function O(m,s,g,S){if(g==null)throw Error(v(151));for(var _=null,P=null,U=s,L=s=0,we=null,ee=g.next();U!==null&&!ee.done;L++,ee=g.next()){U.index>L?(we=U,U=null):we=U.sibling;var $a=d(m,U,ee.value,S);if($a===null){U===null&&(U=we);break}e&&U&&$a.alternate===null&&t(m,U),s=i($a,s,L),P===null?_=$a:P.sibling=$a,P=$a,U=we}if(ee.done)return a(m,U),$&&da(m,L),_;if(U===null){for(;!ee.done;L++,ee=g.next())ee=z(m,ee.value,S),ee!==null&&(s=i(ee,s,L),P===null?_=ee:P.sibling=ee,P=ee);return $&&da(m,L),_}for(U=l(U);!ee.done;L++,ee=g.next())ee=y(U,m,L,ee.value,S),ee!==null&&(e&&(we=ee.alternate,we!==null&&U.delete(we.key===null?L:we.key)),s=i(ee,s,L),P===null?_=ee:P.sibling=ee,P=ee);return e&&U.forEach(function(F1){return t(m,F1)}),$&&da(m,L),_}function J(m,s,g,S){if(typeof g=="object"&&g!==null&&g.type===Re&&g.key===null&&g.props.ref===void 0&&(g=g.props.children),typeof g=="object"&&g!==null){switch(g.$$typeof){case Le:e:{for(var _=g.key;s!==null;){if(s.key===_){if(_=g.type,_===Re){if(s.tag===7){a(m,s.sibling),S=n(s,g.props.children),Ca(S,g),S.return=m,m=S;break e}}else if(s.elementType===_||typeof _=="object"&&_!==null&&_.$$typeof===fe&&sl(_)===s.type){a(m,s.sibling),S=n(s,g.props),Ca(S,g),S.return=m,m=S;break e}a(m,s);break}else t(m,s);s=s.sibling}g.type===Re?(S=ll(g.props.children,m.mode,S,g.key),Ca(S,g),S.return=m,m=S):(S=Ui(g.type,g.key,g.props,null,m.mode,S),Ca(S,g),S.return=m,m=S)}return u(m);case ye:e:{for(_=g.key;s!==null;){if(s.key===_)if(s.tag===4&&s.stateNode.containerInfo===g.containerInfo&&s.stateNode.implementation===g.implementation){a(m,s.sibling),S=n(s,g.children||[]),S.return=m,m=S;break e}else{a(m,s);break}else t(m,s);s=s.sibling}S=jc(g,m.mode,S),S.return=m,m=S}return u(m);case fe:return g=sl(g),J(m,s,g,S)}if(ce(g))return E(m,s,g,S);if(Y(g)){if(_=Y(g),typeof _!="function")throw Error(v(150));return g=_.call(g),O(m,s,g,S)}if(typeof g.then=="function")return J(m,s,Vi(g),S);if(g.$$typeof===pe)return J(m,s,Li(m,g),S);Zi(m,g)}return typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint"?(g=""+g,s!==null&&s.tag===6?(a(m,s.sibling),S=n(s,g),S.return=m,m=S):(a(m,s),S=Ec(g,m.mode,S),S.return=m,m=S),u(m)):a(m,s)}return function(m,s,g,S){try{Un=0;var _=J(m,s,g,S);return Gl=null,_}catch(U){if(U===Ll||U===Xi)throw U;var P=dt(29,U,null,m.mode);return P.lanes=S,P.return=m,P}finally{}}}var dl=af(!0),lf=af(!1),Ma=!1;function Bc(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function qc(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Da(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ra(e,t,a){var l=e.updateQueue;if(l===null)return null;if(l=l.shared,(oe&2)!==0){var n=l.pending;return n===null?t.next=t:(t.next=n.next,n.next=t),l.pending=t,t=Ri(e),Ls(e,null,a),t}return Di(e,l,t,a),Ri(e)}function Hn(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194048)!==0)){var l=t.lanes;l&=e.pendingLanes,a|=l,t.lanes=a,Vr(e,a)}}function Yc(e,t){var a=e.updateQueue,l=e.alternate;if(l!==null&&(l=l.updateQueue,a===l)){var n=null,i=null;if(a=a.firstBaseUpdate,a!==null){do{var u={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};i===null?n=i=u:i=i.next=u,a=a.next}while(a!==null);i===null?n=i=t:i=i.next=t}else n=i=t;a={baseState:l.baseState,firstBaseUpdate:n,lastBaseUpdate:i,shared:l.shared,callbacks:l.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}var wc=!1;function Bn(){if(wc){var e=wl;if(e!==null)throw e}}function qn(e,t,a,l){wc=!1;var n=e.updateQueue;Ma=!1;var i=n.firstBaseUpdate,u=n.lastBaseUpdate,o=n.shared.pending;if(o!==null){n.shared.pending=null;var r=o,h=r.next;r.next=null,u===null?i=h:u.next=h,u=r;var b=e.alternate;b!==null&&(b=b.updateQueue,o=b.lastBaseUpdate,o!==u&&(o===null?b.firstBaseUpdate=h:o.next=h,b.lastBaseUpdate=r))}if(i!==null){var z=n.baseState;u=0,b=h=r=null,o=i;do{var d=o.lane&-536870913,y=d!==o.lane;if(y?(I&d)===d:(l&d)===d){d!==0&&d===ol&&(wc=!0),b!==null&&(b=b.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});e:{var E=e,O=o;d=t;var J=a;switch(O.tag){case 1:if(E=O.payload,typeof E=="function"){z=E.call(J,z,d);break e}z=E;break e;case 3:E.flags=E.flags&-65537|128;case 0:if(E=O.payload,d=typeof E=="function"?E.call(J,z,d):E,d==null)break e;z=A({},z,d);break e;case 2:Ma=!0}}d=o.callback,d!==null&&(e.flags|=64,y&&(e.flags|=8192),y=n.callbacks,y===null?n.callbacks=[d]:y.push(d))}else y={lane:d,tag:o.tag,payload:o.payload,callback:o.callback,next:null},b===null?(h=b=y,r=z):b=b.next=y,u|=d;if(o=o.next,o===null){if(o=n.shared.pending,o===null)break;y=o,o=y.next,y.next=null,n.lastBaseUpdate=y,n.shared.pending=null}}while(!0);b===null&&(r=z),n.baseState=r,n.firstBaseUpdate=h,n.lastBaseUpdate=b,i===null&&(n.shared.lanes=0),La|=u,e.lanes=u,e.memoizedState=z}}function nf(e,t){if(typeof e!="function")throw Error(v(191,e));e.call(t)}function uf(e,t){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)nf(a[e],t)}var Ua=Zt(null),Ki=Zt(0);function cf(e,t){e=pa,Ne(Ki,e),Ne(Ua,t),pa=e|t.baseLanes}function Lc(){Ne(Ki,pa),Ne(Ua,Ua.current)}function Gc(){pa=Ki.current,ke(Ua),ke(Ki)}var We=Zt(null),lt=null;function Ha(e){var t=e.alternate;Ne(Ie,Ie.current&1),Ne(We,e),lt===null&&(t===null||Ua.current!==null||t.memoizedState!==null)&&(lt=e)}function Xc(e){Ne(Ie,Ie.current),Ne(We,e),lt===null&&(lt=e)}function of(e){e.tag===22?(Ne(Ie,Ie.current),Ne(We,e),lt===null&&(lt=e)):Ba()}function Ba(){Ne(Ie,Ie.current),Ne(We,We.current)}function Nt(e){ke(We),lt===e&&(lt=null),ke(Ie)}var Ie=Zt(0);function Yn(e,t){Ne(We,We.current),Ne(Ie,t)}function Qc(e){ke(Ie),ke(We),lt===e&&(lt=null)}function Ji(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||dr(a)||mr(a)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var va=0,K=null,be=null,qe=null,ki=!1,Xl=!1,ml=!1,$i=0,wn=0,Ql=null,yv=0;function Oe(){throw Error(v(321))}function Vc(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!zt(e[a],t[a]))return!1;return!0}function Zc(e,t,a,l,n,i){return va=i,K=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,C.H=e===null||e.memoizedState===null?Zf:Kf,ml=!1,i=a(l,n),ml=!1,Xl&&(i=sf(t,a,l,n)),rf(e),i}function rf(e){C.H=au;var t=be!==null&&be.next!==null;if(va=0,qe=be=K=null,ki=!1,wn=0,Ql=null,t)throw Error(v(300));e===null||Ye||(e=e.dependencies,e!==null&&wi(e)&&(Ye=!0))}function sf(e,t,a,l){K=e;var n=0;do{if(Xl&&(Ql=null),wn=0,Xl=!1,25<=n)throw Error(v(301));if(n+=1,qe=be=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}C.H=Ev,i=t(a,l)}while(Xl);return i}function bv(){var e=C.H,t=e.useState()[0];return t=typeof t.then=="function"?Ln(t):t,e=e.useState()[0],(be!==null?be.memoizedState:null)!==e&&(K.flags|=1024),t}function Kc(){var e=$i!==0;return $i=0,e}function Jc(e,t,a){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a}function kc(e){if(ki){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}ki=!1}va=0,qe=be=K=null,Xl=!1,wn=$i=0,Ql=null}function ut(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return qe===null?K.memoizedState=qe=e:qe=qe.next=e,qe}function He(){if(be===null){var e=K.alternate;e=e!==null?e.memoizedState:null}else e=be.next;var t=qe===null?K.memoizedState:qe.next;if(t!==null)qe=t,be=e;else{if(e===null)throw K.alternate===null?Error(v(467)):Error(v(310));be=e,e={memoizedState:be.memoizedState,baseState:be.baseState,baseQueue:be.baseQueue,queue:be.queue,next:null},qe===null?K.memoizedState=qe=e:qe=qe.next=e}return qe}function Fi(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Ln(e){var t=wn;return wn+=1,Ql===null&&(Ql=[]),e=Ps(Ql,e,t),t=K,(qe===null?t.memoizedState:qe.next)===null&&(t=t.alternate,C.H=t===null||t.memoizedState===null?Zf:Kf),e}function Wi(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Ln(e);if(e.$$typeof===T)return;if(e.$$typeof===pe)return Fe(e)}throw Error(v(438,String(e)))}function $c(e){var t=null,a=K.updateQueue;if(a!==null&&(t=a.memoCache),t==null){var l=K.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(t={data:l.data.map(function(n){return n.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),a===null&&(a=Fi(),K.updateQueue=a),a.memoCache=t,a=t.data[t.index],a===void 0)for(a=t.data[t.index]=Array(e),l=0;l<e;l++)a[l]=Fa;return t.index++,a}function ga(e,t){return typeof t=="function"?t(e):t}function Ii(e){var t=He();return Fc(t,be,e)}function Fc(e,t,a){var l=e.queue;if(l===null)throw Error(v(311));l.lastRenderedReducer=a;var n=e.baseQueue,i=l.pending;if(i!==null){if(n!==null){var u=n.next;n.next=i.next,i.next=u}t.baseQueue=n=i,l.pending=null}if(i=e.baseState,n===null)e.memoizedState=i;else{t=n.next;var o=u=null,r=null,h=t,b=!1;do{var z=h.lane&-536870913;if(z!==h.lane?(I&z)===z:(va&z)===z){var d=h.revertLane;if(d===0)r!==null&&(r=r.next={lane:0,revertLane:0,gesture:null,action:h.action,hasEagerState:h.hasEagerState,eagerState:h.eagerState,next:null}),z===ol&&(b=!0);else if((va&d)===d){h=h.next,d===ol&&(b=!0);continue}else z={lane:0,revertLane:h.revertLane,gesture:null,action:h.action,hasEagerState:h.hasEagerState,eagerState:h.eagerState,next:null},r===null?(o=r=z,u=i):r=r.next=z,K.lanes|=d,La|=d;z=h.action,ml&&a(i,z),i=h.hasEagerState?h.eagerState:a(i,z)}else d={lane:z,revertLane:h.revertLane,gesture:h.gesture,action:h.action,hasEagerState:h.hasEagerState,eagerState:h.eagerState,next:null},r===null?(o=r=d,u=i):r=r.next=d,K.lanes|=z,La|=z;h=h.next}while(h!==null&&h!==t);if(r===null?u=i:r.next=o,!zt(i,e.memoizedState)&&(Ye=!0,b&&(a=wl,a!==null)))throw a;e.memoizedState=i,e.baseState=u,e.baseQueue=r,l.lastRenderedState=i}return n===null&&(l.lanes=0),[e.memoizedState,l.dispatch]}function Wc(e){var t=He(),a=t.queue;if(a===null)throw Error(v(311));a.lastRenderedReducer=e;var l=a.dispatch,n=a.pending,i=t.memoizedState;if(n!==null){a.pending=null;var u=n=n.next;do i=e(i,u.action),u=u.next;while(u!==n);zt(i,t.memoizedState)||(Ye=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),a.lastRenderedState=i}return[i,l]}function ff(e,t,a){var l=K,n=He(),i=$;if(i){if(a===void 0)throw Error(v(407));a=a()}else a=t();var u=!zt((be||n).memoizedState,a);if(u&&(n.memoizedState=a,Ye=!0),n=n.queue,eo(hf.bind(null,l,n,e),[e]),e=n.getSnapshot!==t||u||qe!==null&&(qe.memoizedState.tag&1)!==0,Vl(e?9:8,{destroy:void 0},mf.bind(null,l,n,a,t),null),e){if(l.flags|=2048,Se===null)throw Error(v(349));i||(va&127)!==0||df(l,t,a)}return a}function df(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=K.updateQueue,t===null?(t=Fi(),K.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function mf(e,t,a,l){t.value=a,t.getSnapshot=l,vf(t)&&gf(e)}function hf(e,t,a){return a(function(){vf(t)&&gf(e)})}function vf(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!zt(e,a)}catch{return!0}}function gf(e){var t=al(e,2);t!==null&&gt(t,e,2)}function Ic(e){var t=ut();if(typeof e=="function"){var a=e;if(e=a(),ml){Na(!0);try{a()}finally{Na(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ga,lastRenderedState:e},t}function yf(e,t,a,l){return e.baseState=a,Fc(e,be,typeof l=="function"?l:ga)}function pv(e,t,a,l,n){if(tu(e))throw Error(v(485));if(e=t.action,e!==null){var i={payload:n,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(u){i.listeners.push(u)}};C.T!==null?a(!0):i.isTransition=!1,l(i),a=t.pending,a===null?(i.next=t.pending=i,bf(t,i)):(i.next=a.next,t.pending=a.next=i)}}function bf(e,t){var a=t.action,l=t.payload,n=e.state;if(t.isTransition){var i=C.T,u={};u.types=i!==null?i.types:null,C.T=u;try{var o=a(n,l),r=C.S;r!==null&&r(u,o),pf(e,t,o)}catch(h){Pc(e,t,h)}finally{i!==null&&u.types!==null&&(i.types=u.types),C.T=i}}else try{i=a(n,l),pf(e,t,i)}catch(h){Pc(e,t,h)}}function pf(e,t,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(l){xf(e,t,l)},function(l){return Pc(e,t,l)}):xf(e,t,a)}function xf(e,t,a){t.status="fulfilled",t.value=a,Sf(t),e.state=a,t=e.pending,t!==null&&(a=t.next,a===t?e.pending=null:(a=a.next,t.next=a,bf(e,a)))}function Pc(e,t,a){var l=e.pending;if(e.pending=null,l!==null){l=l.next;do t.status="rejected",t.reason=a,Sf(t),t=t.next;while(t!==l)}e.action=null}function Sf(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function zf(e,t){return t}function Nf(e,t){if($){var a=Se.formState;if(a!==null){e:{var l=K;if($){if(Te){t:{for(var n=Te,i=Ut;n.nodeType!==8;){if(!i){n=null;break t}if(n=Bt(n.nextSibling),n===null){n=null;break t}}i=n.data,n=i==="F!"||i==="F"?n:null}if(n){Te=Bt(n.nextSibling),l=n.data==="F!";break e}}_a(l)}l=!1}l&&(t=a[0])}}return a=ut(),a.memoizedState=a.baseState=t,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:zf,lastRenderedState:t},a.queue=l,a=Xf.bind(null,K,l),l.dispatch=a,l=Ic(!1),i=io.bind(null,K,!1,l.queue),l=ut(),n={state:t,dispatch:null,action:e,pending:null},l.queue=n,a=pv.bind(null,K,n,i,a),n.dispatch=a,l.memoizedState=e,[t,a,!1]}function Tf(e){var t=He();return Ef(t,be,e)}function Ef(e,t,a){if(t=Fc(e,t,zf)[0],e=Ii(ga)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var l=Ln(t)}catch(u){throw u===Ll?Xi:u}else l=t;t=He();var n=t.queue,i=n.dispatch;return a!==t.memoizedState&&(K.flags|=2048,Vl(9,{destroy:void 0},xv.bind(null,n,a),null)),[l,i,e]}function xv(e,t){e.action=t}function jf(e){var t=He(),a=be;if(a!==null)return Ef(t,a,e);He(),t=t.memoizedState,a=He();var l=a.queue.dispatch;return a.memoizedState=e,[t,l,!1]}function Vl(e,t,a,l){return e={tag:e,create:a,deps:l,inst:t,next:null},t=K.updateQueue,t===null&&(t=Fi(),K.updateQueue=t),a=t.lastEffect,a===null?t.lastEffect=e.next=e:(l=a.next,a.next=e,e.next=l,t.lastEffect=e),e}function Af(){return He().memoizedState}function Pi(e,t,a,l){var n=ut();K.flags|=e,n.memoizedState=Vl(1|t,{destroy:void 0},a,l===void 0?null:l)}function eu(e,t,a,l){var n=He();l=l===void 0?null:l;var i=n.memoizedState.inst;be!==null&&l!==null&&Vc(l,be.memoizedState.deps)?n.memoizedState=Vl(t,i,a,l):(K.flags|=e,n.memoizedState=Vl(1|t,i,a,l))}function _f(e,t){Pi(8390656,8,e,t)}function eo(e,t){eu(2048,8,e,t)}function Sv(e){K.flags|=4;var t=K.updateQueue;if(t===null)t=Fi(),K.updateQueue=t,t.events=[e];else{var a=t.events;a===null?t.events=[e]:a.push(e)}}function Of(e){var t=He().memoizedState;return Sv({ref:t,nextImpl:e}),function(){if((oe&2)!==0)throw Error(v(440));return t.impl.apply(void 0,arguments)}}function Cf(e,t){return eu(4,2,e,t)}function Mf(e,t){return eu(4,4,e,t)}function Df(e,t){if(typeof t=="function"){e=e();var a=t(e);return function(){typeof a=="function"?a():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Rf(e,t,a){a=a!=null?a.concat([e]):null,eu(4,4,Df.bind(null,t,e),a)}function to(){}function Uf(e,t){var a=He();t=t===void 0?null:t;var l=a.memoizedState;return t!==null&&Vc(t,l[1])?l[0]:(a.memoizedState=[e,t],e)}function Hf(e,t){var a=He();t=t===void 0?null:t;var l=a.memoizedState;if(t!==null&&Vc(t,l[1]))return l[0];if(l=e(),ml){Na(!0);try{e()}finally{Na(!1)}}return a.memoizedState=[l,t],l}function ao(e,t,a){return a===void 0||(va&1073741824)!==0&&(I&261930)===0?e.memoizedState=t:(e.memoizedState=a,e=Zd(),K.lanes|=e,La|=e,a)}function Bf(e,t,a,l){return zt(a,t)?a:Ua.current!==null?(e=ao(e,a,l),zt(e,t)||(Ye=!0),e):(va&106)===0||(va&1073741824)!==0&&(I&261930)===0?(Ye=!0,e.memoizedState=a):(e=Zd(),K.lanes|=e,La|=e,t)}function qf(e,t,a,l,n){var i=Q.p;Q.p=i!==0&&8>i?i:8;var u=C.T,o={};o.types=u!==null?u.types:null,C.T=o,io(e,!1,t,a);try{var r=n(),h=C.S;if(h!==null&&h(o,r),r!==null&&typeof r=="object"&&typeof r.then=="function"){var b=gv(r,l);Gn(e,t,b,At(e))}else Gn(e,t,l,At(e))}catch(z){Gn(e,t,{then:function(){},status:"rejected",reason:z},At())}finally{Q.p=i,u!==null&&o.types!==null&&(u.types=o.types),C.T=u}}function zv(){}function lo(e,t,a,l){if(e.tag!==5)throw Error(v(476));var n=Yf(e).queue;qf(e,n,t,ia,a===null?zv:function(){return wf(e),a(l)})}function Yf(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:ia,baseState:ia,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ga,lastRenderedState:ia},next:null};var a={};return t.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ga,lastRenderedState:a},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function wf(e){var t=Yf(e);t.next===null&&(t=e.alternate.memoizedState),Gn(e,t.next.queue,{},At())}function no(){return Fe(sn)}function Lf(){return He().memoizedState}function Gf(){return He().memoizedState}function Nv(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var a=At();e=Da(a);var l=Ra(t,e,a);l!==null&&(gt(l,t,a),Hn(l,t,a)),t={cache:Dc()},e.payload=t;return}t=t.return}}function Tv(e,t,a){var l=At();a={lane:l,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},tu(e)?Qf(t,a):(a=Nc(e,t,a,l),a!==null&&(gt(a,e,l),Vf(a,t,l)))}function Xf(e,t,a){var l=At();Gn(e,t,a,l)}function Gn(e,t,a,l){var n={lane:l,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(tu(e))Qf(t,n);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var u=t.lastRenderedState,o=i(u,a);if(n.hasEagerState=!0,n.eagerState=o,zt(o,u))return Di(e,t,n,0),Se===null&&Mi(),!1}catch{}finally{}if(a=Nc(e,t,n,l),a!==null)return gt(a,e,l),Vf(a,t,l),!0}return!1}function io(e,t,a,l){if(l={lane:2,revertLane:Fo(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},tu(e)){if(t)throw Error(v(479))}else t=Nc(e,a,l,2),t!==null&&gt(t,e,2)}function tu(e){var t=e.alternate;return e===K||t!==null&&t===K}function Qf(e,t){Xl=ki=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function Vf(e,t,a){if((a&4194048)!==0){var l=t.lanes;l&=e.pendingLanes,a|=l,t.lanes=a,Vr(e,a)}}var au={readContext:Fe,use:Wi,useCallback:Oe,useContext:Oe,useEffect:Oe,useImperativeHandle:Oe,useLayoutEffect:Oe,useInsertionEffect:Oe,useMemo:Oe,useReducer:Oe,useRef:Oe,useState:Oe,useDebugValue:Oe,useDeferredValue:Oe,useTransition:Oe,useSyncExternalStore:Oe,useId:Oe,useHostTransitionStatus:Oe,useFormState:Oe,useActionState:Oe,useOptimistic:Oe,useMemoCache:Oe,useCacheRefresh:Oe,useEffectEvent:Oe},Zf={readContext:Fe,use:Wi,useCallback:function(e,t){return ut().memoizedState=[e,t===void 0?null:t],e},useContext:Fe,useEffect:_f,useImperativeHandle:function(e,t,a){a=a!=null?a.concat([e]):null,Pi(4194308,4,Df.bind(null,t,e),a)},useLayoutEffect:function(e,t){return Pi(4194308,4,e,t)},useInsertionEffect:function(e,t){Pi(4,2,e,t)},useMemo:function(e,t){var a=ut();t=t===void 0?null:t;var l=e();if(ml){Na(!0);try{e()}finally{Na(!1)}}return a.memoizedState=[l,t],l},useReducer:function(e,t,a){var l=ut();if(a!==void 0){var n=a(t);if(ml){Na(!0);try{a(t)}finally{Na(!1)}}}else n=t;return l.memoizedState=l.baseState=n,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},l.queue=e,e=e.dispatch=Tv.bind(null,K,e),[l.memoizedState,e]},useRef:function(e){var t=ut();return e={current:e},t.memoizedState=e},useState:function(e){e=Ic(e);var t=e.queue,a=Xf.bind(null,K,t);return t.dispatch=a,[e.memoizedState,a]},useDebugValue:to,useDeferredValue:function(e,t){var a=ut();return ao(a,e,t)},useTransition:function(){var e=Ic(!1);return e=qf.bind(null,K,e.queue,!0,!1),ut().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,a){var l=K,n=ut();if($){if(a===void 0)throw Error(v(407));a=a()}else{if(a=t(),Se===null)throw Error(v(349));(I&127)!==0||df(l,t,a)}n.memoizedState=a;var i={value:a,getSnapshot:t};return n.queue=i,_f(hf.bind(null,l,i,e),[e]),l.flags|=2048,Vl(9,{destroy:void 0},mf.bind(null,l,i,a,t),null),a},useId:function(){var e=ut(),t=Se.identifierPrefix;if($){var a=$t,l=kt;a=(l&~(1<<32-xt(l)-1)).toString(32)+a,t="_"+t+"R_"+a,a=$i++,0<a&&(t+="H"+a.toString(32)),t+="_"}else a=yv++,t="_"+t+"r_"+a.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:no,useFormState:Nf,useActionState:Nf,useOptimistic:function(e){var t=ut();t.memoizedState=t.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=a,t=io.bind(null,K,!0,a),a.dispatch=t,[e,t]},useMemoCache:$c,useCacheRefresh:function(){return ut().memoizedState=Nv.bind(null,K)},useEffectEvent:function(e){var t=ut(),a={impl:e};return t.memoizedState=a,function(){if((oe&2)!==0)throw Error(v(440));return a.impl.apply(void 0,arguments)}}},Kf={readContext:Fe,use:Wi,useCallback:Uf,useContext:Fe,useEffect:eo,useImperativeHandle:Rf,useInsertionEffect:Cf,useLayoutEffect:Mf,useMemo:Hf,useReducer:Ii,useRef:Af,useState:function(){return Ii(ga)},useDebugValue:to,useDeferredValue:function(e,t){var a=He();return Bf(a,be.memoizedState,e,t)},useTransition:function(){var e=Ii(ga)[0],t=He().memoizedState;return[typeof e=="boolean"?e:Ln(e),t]},useSyncExternalStore:ff,useId:Lf,useHostTransitionStatus:no,useFormState:Tf,useActionState:Tf,useOptimistic:function(e,t){var a=He();return yf(a,be,e,t)},useMemoCache:$c,useCacheRefresh:Gf,useEffectEvent:Of},Ev={readContext:Fe,use:Wi,useCallback:Uf,useContext:Fe,useEffect:eo,useImperativeHandle:Rf,useInsertionEffect:Cf,useLayoutEffect:Mf,useMemo:Hf,useReducer:Wc,useRef:Af,useState:function(){return Wc(ga)},useDebugValue:to,useDeferredValue:function(e,t){var a=He();return be===null?ao(a,e,t):Bf(a,be.memoizedState,e,t)},useTransition:function(){var e=Wc(ga)[0],t=He().memoizedState;return[typeof e=="boolean"?e:Ln(e),t]},useSyncExternalStore:ff,useId:Lf,useHostTransitionStatus:no,useFormState:jf,useActionState:jf,useOptimistic:function(e,t){var a=He();return be!==null?yf(a,be,e,t):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:$c,useCacheRefresh:Gf,useEffectEvent:Of};function uo(e,t,a,l){t=e.memoizedState,a=a(l,t),a=a==null?t:A({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var co={enqueueSetState:function(e,t,a){e=e._reactInternals;var l=At(),n=Da(l);n.payload=t,a!=null&&(n.callback=a),t=Ra(e,n,l),t!==null&&(gt(t,e,l),Hn(t,e,l))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var l=At(),n=Da(l);n.tag=1,n.payload=t,a!=null&&(n.callback=a),t=Ra(e,n,l),t!==null&&(gt(t,e,l),Hn(t,e,l))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=At(),l=Da(a);l.tag=2,t!=null&&(l.callback=t),t=Ra(e,l,a),t!==null&&(gt(t,e,a),Hn(t,e,a))}};function Jf(e,t,a,l,n,i,u){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(l,i,u):t.prototype&&t.prototype.isPureReactComponent?!An(a,l)||!An(n,i):!0}function kf(e,t,a,l){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,l),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,l),t.state!==e&&co.enqueueReplaceState(t,t.state,null)}function hl(e,t){var a=t;if("ref"in t){a={};for(var l in t)l!=="ref"&&(a[l]=t[l])}if(e=e.defaultProps){a===t&&(a=A({},a));for(var n in e)a[n]===void 0&&(a[n]=e[n])}return a}function $f(e){Ci(e)}function Ff(e){console.error(e)}function Wf(e){Ci(e)}function lu(e,t){try{var a=e.onUncaughtError;a(t.value,{componentStack:t.stack})}catch(l){setTimeout(function(){throw l})}}function If(e,t,a){try{var l=e.onCaughtError;l(a.value,{componentStack:a.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(n){setTimeout(function(){throw n})}}function oo(e,t,a){return a=Da(a),a.tag=3,a.payload={element:null},a.callback=function(){lu(e,t)},a}function Pf(e){return e=Da(e),e.tag=3,e}function ed(e,t,a,l){var n=a.type.getDerivedStateFromError;if(typeof n=="function"){var i=l.value;e.payload=function(){return n(i)},e.callback=function(){If(t,a,l)}}var u=a.stateNode;u!==null&&typeof u.componentDidCatch=="function"&&(e.callback=function(){If(t,a,l),typeof n!="function"&&(Ga===null?Ga=new Set([this]):Ga.add(this));var o=l.stack;this.componentDidCatch(l.value,{componentStack:o!==null?o:""})})}function jv(e,t,a,l,n){if(a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(t=a.alternate,t!==null&&ul(t,a,n,!0),a=We.current,a!==null){switch(a.tag){case 31:case 13:case 19:return lt===null?Tu():a.alternate===null&&Ce===0&&(Ce=3),a.flags&=-257,a.flags|=65536,a.lanes=n,l===Qi?a.flags|=16384:(t=a.updateQueue,t===null?a.updateQueue=new Set([l]):t.add(l),Jo(e,l,n)),!1;case 22:return a.flags|=65536,l===Qi?a.flags|=16384:(t=a.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([l])},a.updateQueue=t):(a=t.retryQueue,a===null?t.retryQueue=new Set([l]):a.add(l)),Jo(e,l,n)),!1}throw Error(v(435,a.tag))}return Jo(e,l,n),Tu(),!1}if($)return t=We.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=n,l!==_c&&(e=Error(v(422),{cause:l}),Cn(Mt(e,a)))):(l!==_c&&(t=Error(v(423),{cause:l}),Cn(Mt(t,a))),e=e.current.alternate,e.flags|=65536,n&=-n,e.lanes|=n,l=Mt(l,a),n=oo(e.stateNode,l,n),Yc(e,n),Ce!==4&&(Ce=2)),!1;var i=Error(v(520),{cause:l});if(i=Mt(i,a),$n===null?$n=[i]:$n.push(i),Ce!==4&&(Ce=2),t===null)return!0;l=Mt(l,a),a=t;do{switch(a.tag){case 3:return a.flags|=65536,e=n&-n,a.lanes|=e,e=oo(a.stateNode,l,e),Yc(a,e),!1;case 1:if(t=a.type,i=a.stateNode,(a.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(Ga===null||!Ga.has(i))))return a.flags|=65536,n&=-n,a.lanes|=n,n=Pf(n),ed(n,e,a,l),Yc(a,n),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var ro=Error(v(461)),Ye=!1;function Ge(e,t,a,l){t.child=e===null?lf(t,null,a,l):dl(t,e.child,a,l)}function td(e,t,a,l,n){a=a.render;var i=t.ref;if("ref"in l){var u={};for(var o in l)o!=="ref"&&(u[o]=l[o])}else u=l;return cl(t),l=Zc(e,t,a,u,i,n),o=Kc(),e!==null&&!Ye?(Jc(e,t,n),ya(e,t,n)):($&&o&&Bi(t),t.flags|=1,Ge(e,t,l,n),t.child)}function ad(e,t,a,l,n){if(e===null){var i=a.type;return typeof i=="function"&&!Tc(i)&&i.defaultProps===void 0&&a.compare===null?(t.tag=15,t.type=i,ld(e,t,i,l,n)):(e=Ui(a.type,null,l,t,t.mode,n),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!bo(e,n)){var u=i.memoizedProps;if(a=a.compare,a=a!==null?a:An,a(u,l)&&e.ref===t.ref)return ya(e,t,n)}return t.flags|=1,e=fa(i,l),e.ref=t.ref,e.return=t,t.child=e}function ld(e,t,a,l,n){if(e!==null){var i=e.memoizedProps;if(An(i,l)&&e.ref===t.ref)if(Ye=!1,t.pendingProps=l=i,bo(e,n))(e.flags&131072)!==0&&(Ye=!0);else return t.lanes=e.lanes,ya(e,t,n)}return so(e,t,a,l,n)}function nd(e,t,a,l){var n=l.children,i=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((t.flags&128)!==0){if(i=i!==null?i.baseLanes|a:a,e!==null){for(l=t.child=e.child,n=0;l!==null;)n=n|l.lanes|l.childLanes,l=l.sibling;l=n&~i}else l=0,t.child=null;return id(e,t,i,a,l)}if((a&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Gi(t,i!==null?i.cachePool:null),i!==null?cf(t,i):Lc(),of(t);else return l=t.lanes=536870912,id(e,t,i!==null?i.baseLanes|a:a,a,l)}else i!==null?(Gi(t,i.cachePool),cf(t,i),Ba(),t.memoizedState=null):(e!==null&&Gi(t,null),Lc(),Ba());return Ge(e,t,n,a),t.child}function Xn(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function id(e,t,a,l,n){var i=Uc();return i=i===null?null:{parent:Be._currentValue,pool:i},t.memoizedState={baseLanes:a,cachePool:i},e!==null&&Gi(t,null),Lc(),of(t),e!==null&&ul(e,t,l,!0),t.childLanes=n,null}function nu(e,t){return t=iu({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function ud(e,t,a){return dl(t,e.child,null,a),e=nu(t,t.pendingProps),e.flags|=2,Nt(t),t.memoizedState=null,e}function Av(e,t,a){var l=t.pendingProps,n=(t.flags&128)!==0;if(t.flags&=-129,e===null){if($){if(l.mode==="hidden")return e=nu(t,l),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Xn(null,e);if(Xc(t),(e=Te)?(e=Dm(e,Ut),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ja!==null?{id:kt,overflow:$t}:null,retryLane:536870912,hydrationErrors:null},a=Xs(e),a.return=t,t.child=a,Ze=t,Te=null)):e=null,e===null)throw _a(t);return t.lanes=536870912,null}return nu(t,l)}var i=e.memoizedState;if(i!==null){var u=i.dehydrated;if(Xc(t),n)if(t.flags&256)t.flags&=-257,t=ud(e,t,a);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(v(558));else if(Ye||ul(e,t,a,!1),n=(a&e.childLanes)!==0,Ye||n){if(Ua.current===null){if(l=Se,l!==null&&(u=Zr(l,a),u!==0&&u!==i.retryLane))throw i.retryLane=u,al(e,u),gt(l,e,u),ro;Tu()}t=ud(e,t,a)}else e=i.treeContext,Te=Bt(u.nextSibling),Ze=t,$=!0,Aa=null,Ut=!1,e!==null&&Zs(t,e),t=nu(t,l),t.flags|=134221824;return t}return e=fa(e.child,{mode:l.mode,children:l.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Zl(e,t){var a=t.ref;if(a===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(v(284));(e===null||e.ref!==a)&&(t.flags|=4194816)}}function so(e,t,a,l,n){return cl(t),a=Zc(e,t,a,l,void 0,n),l=Kc(),e!==null&&!Ye?(Jc(e,t,n),ya(e,t,n)):($&&l&&Bi(t),t.flags|=1,Ge(e,t,a,n),t.child)}function cd(e,t,a,l,n,i){return cl(t),t.updateQueue=null,a=sf(t,l,a,n),rf(e),l=Kc(),e!==null&&!Ye?(Jc(e,t,i),ya(e,t,i)):($&&l&&Bi(t),t.flags|=1,Ge(e,t,a,i),t.child)}function od(e,t,a,l,n){if(cl(t),t.stateNode===null){var i=Hl,u=a.contextType;typeof u=="object"&&u!==null&&(i=Fe(u)),i=new a(l,i),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=co,t.stateNode=i,i._reactInternals=t,i=t.stateNode,i.props=l,i.state=t.memoizedState,i.refs={},Bc(t),u=a.contextType,i.context=typeof u=="object"&&u!==null?Fe(u):Hl,i.state=t.memoizedState,u=a.getDerivedStateFromProps,typeof u=="function"&&(uo(t,a,u,l),i.state=t.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(u=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),u!==i.state&&co.enqueueReplaceState(i,i.state,null),qn(t,l,i,n),Bn(),i.state=t.memoizedState),typeof i.componentDidMount=="function"&&(t.flags|=4194308),l=!0}else if(e===null){i=t.stateNode;var o=t.memoizedProps,r=hl(a,o);i.props=r;var h=i.context,b=a.contextType;u=Hl,typeof b=="object"&&b!==null&&(u=Fe(b));var z=a.getDerivedStateFromProps;b=typeof z=="function"||typeof i.getSnapshotBeforeUpdate=="function",o=t.pendingProps!==o,b||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(o||h!==u)&&kf(t,i,l,u),Ma=!1;var d=t.memoizedState;i.state=d,qn(t,l,i,n),Bn(),h=t.memoizedState,o||d!==h||Ma?(typeof z=="function"&&(uo(t,a,z,l),h=t.memoizedState),(r=Ma||Jf(t,a,r,l,d,h,u))?(b||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=l,t.memoizedState=h),i.props=l,i.state=h,i.context=u,l=r):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),l=!1)}else{i=t.stateNode,qc(e,t),u=t.memoizedProps,b=hl(a,u),i.props=b,z=t.pendingProps,d=i.context,h=a.contextType,r=Hl,typeof h=="object"&&h!==null&&(r=Fe(h)),o=a.getDerivedStateFromProps,(h=typeof o=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(u!==z||d!==r)&&kf(t,i,l,r),Ma=!1,d=t.memoizedState,i.state=d,qn(t,l,i,n),Bn();var y=t.memoizedState;u!==z||d!==y||Ma||e!==null&&e.dependencies!==null&&wi(e.dependencies)?(typeof o=="function"&&(uo(t,a,o,l),y=t.memoizedState),(b=Ma||Jf(t,a,b,l,d,y,r)||e!==null&&e.dependencies!==null&&wi(e.dependencies))?(h||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(l,y,r),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(l,y,r)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||u===e.memoizedProps&&d===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&d===e.memoizedState||(t.flags|=1024),t.memoizedProps=l,t.memoizedState=y),i.props=l,i.state=y,i.context=r,l=b):(typeof i.componentDidUpdate!="function"||u===e.memoizedProps&&d===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&d===e.memoizedState||(t.flags|=1024),l=!1)}return i=l,Zl(e,t),l=(t.flags&128)!==0,i||l?(i=t.stateNode,a=l&&typeof a.getDerivedStateFromError!="function"?null:i.render(),t.flags|=1,e!==null&&l?(t.child=dl(t,e.child,null,n),t.child=dl(t,null,a,n)):Ge(e,t,a,n),t.memoizedState=i.state,e=t.child):e=ya(e,t,n),e}function rd(e,t,a,l){return nl(),t.flags|=256,Ge(e,t,a,l),t.child}var fo={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function mo(e){return{baseLanes:e,cachePool:Ws()}}function ho(e,t,a){return e=e!==null?e.childLanes&~a:0,t&&(e|=jt),e}function sd(e,t,a){var l=t.pendingProps,n=!1,i=(t.flags&128)!==0,u;if((u=i)||(u=e!==null&&e.memoizedState===null?!1:(Ie.current&2)!==0),u&&(n=!0,t.flags&=-129),u=(t.flags&32)!==0,t.flags&=-33,e===null){if($){if(n?Ha(t):Ba(),(e=Te)?(e=Dm(e,Ut),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ja!==null?{id:kt,overflow:$t}:null,retryLane:536870912,hydrationErrors:null},a=Xs(e),a.return=t,t.child=a,Ze=t,Te=null)):e=null,e===null)throw _a(t);return mr(e)?t.lanes=32:t.lanes=536870912,null}return i=l.children,l=l.fallback,n?(Ba(),n=t.mode,i=iu({mode:"hidden",children:i},n),l=ll(l,n,a,null),i.return=t,l.return=t,i.sibling=l,t.child=i,l=t.child,l.memoizedState=mo(a),l.childLanes=ho(e,u,a),t.memoizedState=fo,Xn(null,l)):(Ha(t),vo(t,i))}var o=e.memoizedState;if(o!==null){var r=o.dehydrated;if(r!==null)return _v(e,t,i,u,l,r,o,a)}return n?(Ba(),n=l.fallback,i=t.mode,o=e.child,r=o.sibling,l=fa(o,{mode:"hidden",children:l.children}),l.subtreeFlags=o.subtreeFlags&1206910976,r!==null?n=fa(r,n):(n=ll(n,i,a,null),n.flags|=2),n.return=t,l.return=t,l.sibling=n,t.child=l,Xn(null,l),l=t.child,n=e.child.memoizedState,n===null?n=mo(a):(i=n.cachePool,i!==null?(o=Be._currentValue,i=i.parent!==o?{parent:o,pool:o}:i):i=Ws(),n={baseLanes:n.baseLanes|a,cachePool:i}),l.memoizedState=n,l.childLanes=ho(e,u,a),t.memoizedState=fo,Xn(e.child,l)):(Ha(t),a=e.child,e=a.sibling,a=fa(a,{mode:"visible",children:l.children}),a.return=t,a.sibling=null,e!==null&&(u=t.deletions,u===null?(t.deletions=[e],t.flags|=16):u.push(e)),t.child=a,t.memoizedState=null,a)}function vo(e,t){return t=iu({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function iu(e,t){return e=dt(22,e,null,t),e.lanes=0,e}function uu(e,t,a){return dl(t,e.child,null,a),e=vo(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function _v(e,t,a,l,n,i,u,o){if(a)return t.flags&256?(Ha(t),t.flags&=-257,uu(e,t,o)):t.memoizedState!==null?(Ba(),t.child=e.child,t.flags|=128,null):(Ba(),i=n.fallback,u=t.mode,n=iu({mode:"visible",children:n.children},u),i=ll(i,u,o,null),i.flags|=2,n.return=t,i.return=t,n.sibling=i,t.child=n,dl(t,e.child,null,o),n=t.child,n.memoizedState=mo(o),n.childLanes=ho(e,l,o),t.memoizedState=fo,Xn(null,n));if(Ha(t),mr(i)){if(l=i.nextSibling&&i.nextSibling.dataset,l)var r=l.dgst;return l=r,l!==""&&(n=Error(v(419)),n.stack="",n.digest=l,Cn({value:n,source:null,stack:null})),uu(e,t,o)}if(Ye||ul(e,t,o,!1),l=(o&e.childLanes)!==0,Ye||l){if(Ua.current!==null)return uu(e,t,o);if(l=Se,l!==null&&(n=Zr(l,o),n!==0&&n!==u.retryLane))throw u.retryLane=n,al(e,n),gt(l,e,n),ro;return dr(i)||Tu(),uu(e,t,o)}return dr(i)?(t.flags|=192,t.child=e.child,null):(e=u.treeContext,Te=Bt(i.nextSibling),Ze=t,$=!0,Aa=null,Ut=!1,e!==null&&Zs(t,e),t=vo(t,n.children),t.flags|=134221824,t)}function fd(e,t,a){e.lanes|=t;var l=e.alternate;l!==null&&(l.lanes|=t),Yi(e.return,t,a)}function dd(e){for(var t=null;e!==null;){var a=e.alternate;a!==null&&Ji(a)===null&&(t=e),e=e.sibling}return t}function cu(e,t,a,l,n,i){var u=e.memoizedState;u===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:l,tail:a,tailMode:n,treeForkCount:i}:(u.isBackwards=t,u.rendering=null,u.renderingStartTime=0,u.last=l,u.tail=a,u.tailMode=n,u.treeForkCount=i)}function go(e){var t=e.child;for(e.child=null;t!==null;){var a=t.sibling;t.sibling=e.child,e.child=t,t=a}}function yo(e,t,a){var l=t.pendingProps,n=l.revealOrder,i=l.tail;l=l.children;var u=Ie.current;if(t.flags&128)return Yn(t,u),null;var o=(u&2)!==0;if(o?(u=u&1|2,t.flags|=128):u&=1,Yn(t,u),n==="backwards"&&e!==null?(go(e),Ge(e,t,l,a),go(e)):Ge(e,t,l,a),l=$?On:0,!o&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&fd(e,a,t);else if(e.tag===19)fd(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(n){case"backwards":a=dd(t.child),a===null?(n=t.child,t.child=null):(n=a.sibling,a.sibling=null,go(t)),cu(t,!0,n,null,i,l);break;case"unstable_legacy-backwards":for(a=null,n=t.child,t.child=null;n!==null;){if(e=n.alternate,e!==null&&Ji(e)===null){t.child=n;break}e=n.sibling,n.sibling=a,a=n,n=e}cu(t,!0,a,null,i,l);break;case"together":cu(t,!1,null,null,void 0,l);break;case"independent":t.memoizedState=null;break;default:a=dd(t.child),a===null?(n=t.child,t.child=null):(n=a.sibling,a.sibling=null),cu(t,!1,n,a,i,l)}return t.child}function md(e,t,a){var l=t.pendingProps;return Oa(t,t.type,l.value),Ge(e,t,l.children,a),t.child}function ya(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),La|=t.lanes,(a&t.childLanes)===0)if(e!==null){if(ul(e,t,a,!1),(a&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(v(153));if(t.child!==null){for(e=t.child,a=fa(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=fa(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function bo(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&wi(e)))}function Ov(e,t,a){switch(t.tag){case 3:di(t,t.stateNode.containerInfo),Oa(t,Be,e.memoizedState.cache),nl();break;case 27:case 5:Vu(t);break;case 4:di(t,t.stateNode.containerInfo);break;case 10:Oa(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Xc(t),null;break;case 13:var l=t.memoizedState;if(l!==null){if(l.dehydrated!==null)return Ha(t),t.flags|=128,null;l=ul(e,t,a,!1);var n=t.child.childLanes;return l||(a&n)!==0?sd(e,t,a):(Ha(t),e=ya(e,t,a),e!==null?e.sibling:null)}Ha(t);break;case 19:if(t.flags&128)return yo(e,t,a);if(n=(e.flags&128)!==0,l=(a&t.childLanes)!==0,l||(ul(e,t,a,!1),l=(a&t.childLanes)!==0),n){if(l)return yo(e,t,a);t.flags|=128}if(n=t.memoizedState,n!==null&&(n.rendering=null,n.tail=null,n.lastEffect=null),Yn(t,Ie.current),l)break;return null;case 22:return t.lanes=0,nd(e,t,a,t.pendingProps);case 24:Oa(t,Be,e.memoizedState.cache)}return ya(e,t,a)}function hd(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps)Ye=!0;else{if(!bo(e,a)&&(t.flags&128)===0)return Ye=!1,Ov(e,t,a);Ye=(e.flags&131072)!==0}else Ye=!1,$&&(t.flags&1048576)!==0&&Vs(t,On,t.index);switch(t.lanes=0,t.tag){case 16:e:{var l=t.pendingProps;if(e=sl(t.elementType),t.type=e,typeof e=="function")Tc(e)?(l=hl(e,l),t.tag=1,t=od(null,t,e,l,a)):(t.tag=0,t=so(null,t,e,l,a));else{if(e!=null){var n=e.$$typeof;if(n===j){t.tag=11,t=td(null,t,e,l,a);break e}else if(n===xe){t.tag=14,t=ad(null,t,e,l,a);break e}else if(n===pe){t.tag=10,t.type=e,t=md(null,t,a);break e}}throw t=le(e)||e,Error(v(306,t,""))}}return t;case 0:return so(e,t,t.type,t.pendingProps,a);case 1:return l=t.type,n=hl(l,t.pendingProps),od(e,t,l,n,a);case 3:e:{if(di(t,t.stateNode.containerInfo),e===null)throw Error(v(387));l=t.pendingProps;var i=t.memoizedState;n=i.element,qc(e,t),qn(t,l,null,a);var u=t.memoizedState;if(l=u.cache,Oa(t,Be,l),l!==i.cache&&Mc(t,[Be],a,!0),Bn(),l=u.element,i.isDehydrated)if(i={element:l,isDehydrated:!1,cache:u.cache},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){t=rd(e,t,l,a);break e}else if(l!==n){n=Mt(Error(v(424)),t),Cn(n),t=rd(e,t,l,a);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Te=Bt(e.firstChild),Ze=t,$=!0,Aa=null,Ut=!0,a=lf(t,null,l,a),t.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(nl(),l===n){t=ya(e,t,a);break e}Ge(e,t,l,a)}t=t.child}return t;case 26:return Zl(e,t),e===null?(a=wm(t.type,null,t.pendingProps,null))?t.memoizedState=a:$||(t.stateNode=bm(t.type,t.pendingProps,Sa.current,t)):t.memoizedState=wm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Vu(t),e===null&&$&&(l=t.stateNode=Hm(t.type,t.pendingProps,Sa.current),Ze=t,Ut=!0,n=Te,Va(t.type)?(hr=n,Te=Bt(l.firstChild)):Te=n),Ge(e,t,t.pendingProps.children,a),Zl(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&$&&((n=l=Te)&&(l=N1(l,t.type,t.pendingProps,Ut),l!==null?(t.stateNode=l,Ze=t,Te=Bt(l.firstChild),Ut=!1,n=!0):n=!1),n||_a(t)),Vu(t),n=t.type,i=t.pendingProps,u=e!==null?e.memoizedProps:null,l=i.children,ir(n,i)?l=null:u!==null&&ir(n,u)&&(t.flags|=32),t.memoizedState!==null&&(n=Zc(e,t,bv,null,null,a),sn._currentValue=n),Zl(e,t),Ge(e,t,l,a),t.child;case 6:return e===null&&$&&((e=a=Te)&&(a=T1(a,t.pendingProps,Ut),a!==null?(t.stateNode=a,Ze=t,Te=null,e=!0):e=!1),e||_a(t)),null;case 13:return sd(e,t,a);case 4:return di(t,t.stateNode.containerInfo),l=t.pendingProps,e===null?t.child=dl(t,null,l,a):Ge(e,t,l,a),t.child;case 11:return td(e,t,t.type,t.pendingProps,a);case 7:return l=t.pendingProps,Zl(e,t),Ge(e,t,l,a),t.child;case 8:return Ge(e,t,t.pendingProps.children,a),t.child;case 12:return Ge(e,t,t.pendingProps.children,a),t.child;case 10:return md(e,t,a);case 9:return n=t.type._context,l=t.pendingProps.children,cl(t),n=Fe(n),l=l(n),t.flags|=1,Ge(e,t,l,a),t.child;case 14:return ad(e,t,t.type,t.pendingProps,a);case 15:return ld(e,t,t.type,t.pendingProps,a);case 19:return yo(e,t,a);case 31:return Av(e,t,a);case 22:return nd(e,t,a,t.pendingProps);case 24:return cl(t),l=Fe(Be),e===null?(n=Uc(),n===null&&(n=Se,i=Dc(),n.pooledCache=i,i.refCount++,i!==null&&(n.pooledCacheLanes|=a),n=i),t.memoizedState={parent:l,cache:n},Bc(t),Oa(t,Be,n)):((e.lanes&a)!==0&&(qc(e,t),qn(t,null,null,a),Bn()),n=e.memoizedState,i=t.memoizedState,n.parent!==l?(n={parent:l,cache:l},t.memoizedState=n,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=n),Oa(t,Be,l)):(l=i.cache,Oa(t,Be,l),l!==n.cache&&Mc(t,[Be],a,!0))),Ge(e,t,t.pendingProps.children,a),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),l=t.pendingProps,l.name!=null&&l.name!=="auto"?t.flags|=e===null?18882560:18874368:$&&Bi(t),e!==null&&e.memoizedProps.name!==l.name?t.flags|=4194816:Zl(e,t),Ge(e,t,l.children,a),t.child;case 29:throw t.pendingProps}throw Error(v(156,t.tag))}function ba(e){e.flags|=4}function po(e,t,a,l,n){var i;if((i=(e.mode&32)!==0)&&(i=a===null?Qm(t,l):Qm(t,l)&&(l.src!==a.src||l.srcSet!==a.srcSet)),i){if(e.flags|=16777216,(n&335544128)===n)if(e.stateNode.complete)e.flags|=8192;else if($d())e.flags|=8192;else throw fl=Qi,Hc}else e.flags&=-16777217}function vd(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Vm(t))if($d())e.flags|=8192;else throw fl=Qi,Hc}function ou(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?Xr():536870912,e.lanes|=t,Fl|=t)}function Qn(e,t){if(!$)switch(e.tailMode){case"visible":break;case"collapsed":for(var a=e.tail,l=null;a!==null;)a.alternate!==null&&(l=a),a=a.sibling;l===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:l.sibling=null;break;default:for(t=e.tail,a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null}}function Ee(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,l=0;if(t)for(var n=e.child;n!==null;)a|=n.lanes|n.childLanes,l|=n.subtreeFlags&1206910976,l|=n.flags&1206910976,n.return=e,n=n.sibling;else for(n=e.child;n!==null;)a|=n.lanes|n.childLanes,l|=n.subtreeFlags,l|=n.flags,n.return=e,n=n.sibling;return e.subtreeFlags|=l,e.childLanes=a,t}function Cv(e,t,a){var l=t.pendingProps;switch(Ac(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ee(t),null;case 1:return Ee(t),null;case 3:return a=t.stateNode,l=null,e!==null&&(l=e.memoizedState.cache),t.memoizedState.cache!==l&&(t.flags|=2048),ha(Be),zl(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(Yl(t)?ba(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Oc())),Ee(t),null;case 26:var n=t.type,i=t.memoizedState;return e===null?(ba(t),i!==null?(Ee(t),vd(t,i)):(Ee(t),po(t,n,null,l,a))):i?i!==e.memoizedState?(ba(t),Ee(t),vd(t,i)):(Ee(t),t.flags&=-16777217):(e=e.memoizedProps,e!==l&&ba(t),Ee(t),po(t,n,e,l,a)),null;case 27:if(mi(t),a=Sa.current,n=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==l&&ba(t);else{if(!l){if(t.stateNode===null)throw Error(v(166));return Ee(t),t.subtreeFlags&=-33554433,null}e=Kt.current,Yl(t)?Ks(t):(e=Hm(n,l,a),t.stateNode=e,ba(t))}return Ee(t),t.subtreeFlags&=-33554433,null;case 5:if(mi(t),n=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==l&&ba(t);else{if(!l){if(t.stateNode===null)throw Error(v(166));return Ee(t),t.subtreeFlags&=-33554433,null}if(i=Kt.current,Yl(t))Ks(t);else{var u=ei(Sa.current);switch(i){case 1:i=u.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:i=u.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":i=u.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":i=u.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":i=u.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof l.is=="string"?u.createElement("select",{is:l.is}):u.createElement("select"),l.multiple?i.multiple=!0:l.size&&(i.size=l.size);break;default:i=typeof l.is=="string"?u.createElement(n,{is:l.is}):u.createElement(n)}}i[$e]=t,i[ft]=l;e:for(u=t.child;u!==null;){if(u.tag===5||u.tag===6)i.appendChild(u.stateNode);else if(u.tag!==4&&u.tag!==27&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===t)break e;for(;u.sibling===null;){if(u.return===null||u.return===t)break e;u=u.return}u.sibling.return=u.return,u=u.sibling}t.stateNode=i;e:switch(et(i,n,l),n){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}l&&ba(t)}}return Ee(t),t.subtreeFlags&=-33554433,po(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,a),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==l&&ba(t);else{if(typeof l!="string"&&t.stateNode===null)throw Error(v(166));if(e=Sa.current,Yl(t)){if(e=t.stateNode,a=t.memoizedProps,l=null,n=Ze,n!==null)switch(n.tag){case 27:case 5:l=n.memoizedProps}e[$e]=t,e=!!(e.nodeValue===a||l!==null&&l.suppressHydrationWarning===!0||hm(e.nodeValue,a)),e||_a(t,!0)}else e=ei(e).createTextNode(l),e[$e]=t,t.stateNode=e}return Ee(t),null;case 31:if(a=t.memoizedState,e===null||e.memoizedState!==null){if(l=Yl(t),a!==null){if(e===null){if(!l)throw Error(v(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(v(557));e[$e]=t}else nl(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ee(t),e=!1}else a=Oc(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return t.flags&256?(Nt(t),t):(Nt(t),null);if((t.flags&128)!==0)throw Error(v(558))}return Ee(t),null;case 13:if(l=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(n=Yl(t),l!==null&&l.dehydrated!==null){if(e===null){if(!n)throw Error(v(318));if(n=t.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(v(317));n[$e]=t}else nl(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ee(t),n=!1}else n=Oc(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),n=!0;if(!n)return t.flags&256?(Nt(t),t):(Nt(t),null)}return Nt(t),(t.flags&128)!==0?(t.lanes=a,t):(a=l!==null,e=e!==null&&e.memoizedState!==null,a&&(l=t.child,n=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(n=l.alternate.memoizedState.cachePool.pool),i=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(i=l.memoizedState.cachePool.pool),i!==n&&(l.flags|=2048)),a!==e&&a&&(t.child.flags|=8192),ou(t,t.updateQueue),Ee(t),null);case 4:return zl(),e===null&&er(t.stateNode.containerInfo),t.flags|=67108864,Ee(t),null;case 10:return ha(t.type),Ee(t),null;case 19:if(Qc(t),l=t.memoizedState,l===null)return Ee(t),null;if(n=(t.flags&128)!==0,i=l.rendering,i===null)if(n)Qn(l,!1);else{if(Ce!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=Ji(e),i!==null){for(t.flags|=128,Qn(l,!1),e=i.updateQueue,t.updateQueue=e,ou(t,e),t.subtreeFlags=0,e=a,a=t.child;a!==null;)Gs(a,e),a=a.sibling;return Yn(t,Ie.current&1|2),$&&da(t,l.treeForkCount),t.child}e=e.sibling}l.tail!==null&&bt()>xu&&(t.flags|=128,n=!0,Qn(l,!1),t.lanes=4194304)}else{if(!n)if(e=Ji(i),e!==null){if(t.flags|=128,n=!0,e=e.updateQueue,t.updateQueue=e,ou(t,e),Qn(l,!0),l.tail===null&&l.tailMode!=="collapsed"&&l.tailMode!=="visible"&&!i.alternate&&!$)return Ee(t),null}else 2*bt()-l.renderingStartTime>xu&&a!==536870912&&(t.flags|=128,n=!0,Qn(l,!1),t.lanes=4194304);l.isBackwards?(i.sibling=t.child,t.child=i):(e=l.last,e!==null?e.sibling=i:t.child=i,l.last=i)}if(l.tail!==null){e=l.tail;e:{for(a=e;a!==null;){if(a.alternate!==null){a=!1;break e}a=a.sibling}a=!0}return l.rendering=e,l.tail=e.sibling,l.renderingStartTime=bt(),e.sibling=null,i=Ie.current,i=n?i&1|2:i&1,l.tailMode==="visible"||l.tailMode==="collapsed"||!a||$?Yn(t,i):(a=i,Ne(We,t),Ne(Ie,a),lt===null&&(lt=t)),$&&da(t,l.treeForkCount),e}return Ee(t),null;case 22:case 23:return Nt(t),Gc(),l=t.memoizedState!==null,e!==null?e.memoizedState!==null!==l&&(t.flags|=8192):l&&(t.flags|=8192),l?(a&536870912)!==0&&(t.flags&128)===0&&(Ee(t),t.subtreeFlags&6&&(t.flags|=8192)):Ee(t),a=t.updateQueue,a!==null&&ou(t,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),l=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(l=t.memoizedState.cachePool.pool),l!==a&&(t.flags|=2048),e!==null&&ke(rl),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),ha(Be),Ee(t),null;case 25:return null;case 30:return t.flags|=33554432,Ee(t),null}throw Error(v(156,t.tag))}function Mv(e,t){switch(Ac(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return ha(Be),zl(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return mi(t),null;case 31:if(t.memoizedState!==null){if(Nt(t),t.alternate===null)throw Error(v(340));nl()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Nt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(v(340));nl()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Qc(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return zl(),null;case 10:return ha(t.type),null;case 22:case 23:return Nt(t),Gc(),e!==null&&ke(rl),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return ha(Be),null;case 25:return null;default:return null}}function gd(e,t){switch(Ac(t),t.tag){case 3:ha(Be),zl();break;case 26:case 27:case 5:mi(t);break;case 4:zl();break;case 31:t.memoizedState!==null&&Nt(t);break;case 13:Nt(t);break;case 19:Qc(t);break;case 10:ha(t.type);break;case 22:case 23:Nt(t),Gc(),e!==null&&ke(rl);break;case 24:ha(Be)}}function Vn(e,t){try{var a=t.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var n=l.next;a=n;do{if((a.tag&e)===e){l=void 0;var i=a.create,u=a.inst;l=i(),u.destroy=l}a=a.next}while(a!==n)}}catch(o){he(t,t.return,o)}}function qa(e,t,a){try{var l=t.updateQueue,n=l!==null?l.lastEffect:null;if(n!==null){var i=n.next;l=i;do{if((l.tag&e)===e){var u=l.inst,o=u.destroy;if(o!==void 0){u.destroy=void 0,n=t;var r=a,h=o;try{h()}catch(b){he(n,r,b)}}}l=l.next}while(l!==i)}}catch(b){he(t,t.return,b)}}function yd(e){var t=e.updateQueue;if(t!==null){var a=e.stateNode;try{uf(t,a)}catch(l){he(e,e.return,l)}}}function bd(e,t,a){a.props=hl(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(l){he(e,t,l)}}function Ft(e,t){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var l=e.stateNode;break;case 30:var n=e.stateNode,i=ra(e.memoizedProps,n);(n.ref===null||n.ref.name!==i)&&(n.ref=Em(i)),l=n.ref;break;case 7:if(e.stateNode===null){var u=new _t(e);x(e.child,!1,S1,u,void 0,void 0),e.stateNode=u}l=e.stateNode;break;default:l=e.stateNode}typeof a=="function"?e.refCleanup=a(l):a.current=l}}catch(o){he(e,t,o)}}function Pe(e,t){var a=e.ref,l=e.refCleanup;if(a!==null)if(typeof l=="function")try{l()}catch(n){he(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(n){he(e,t,n)}else a.current=null}function ru(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var a=0;a<t.length;a++)Mm(e.stateNode,t[a])}function pd(e){for(var t=e.return;t!==null&&(So(t)&&Mm(e.stateNode,t.stateNode),!xo(t));)t=t.return}function Zn(e){for(var t=e.return;t!==null&&(So(t)&&z1(e.stateNode,t.stateNode),!xo(t));)t=t.return}function xo(e){return e.tag===5||e.tag===3||e.tag===27}function So(e){return e&&e.tag===7&&e.stateNode!==null}function zo(e){var t=e.type,a=e.memoizedProps,l=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":a.autoFocus&&l.focus();break e;case"img":a.src?l.src=a.src:a.srcSet&&(l.srcset=a.srcSet)}}catch(n){he(e,e.return,n)}}function No(e,t,a){try{var l=e.stateNode;l1(l,e.type,a,t),l[ft]=t}catch(n){he(e,e.return,n)}}function xd(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Va(e.type)||e.tag===4}function To(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||xd(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Va(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Eo(e,t,a,l){var n=e.tag;if(n===5||n===6)n=e.stateNode,t?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(n,t):(t=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.appendChild(n),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=Jt)),ru(e,l),ne=!0;else if(n!==4&&(n===27&&(ru(e,l),l=null,Va(e.type)&&(a=e.stateNode,t=null)),e=e.child,e!==null))for(Eo(e,t,a,l),e=e.sibling;e!==null;)Eo(e,t,a,l),e=e.sibling}function su(e,t,a,l){var n=e.tag;if(n===5||n===6)n=e.stateNode,t?a.insertBefore(n,t):a.appendChild(n),ru(e,l),ne=!0;else if(n!==4&&(n===27&&(ru(e,l),l=null,Va(e.type)&&(a=e.stateNode)),e=e.child,e!==null))for(su(e,t,a,l),e=e.sibling;e!==null;)su(e,t,a,l),e=e.sibling}function Sd(e){var t=e.stateNode,a=e.memoizedProps;try{for(var l=e.type,n=t.attributes;n.length;)t.removeAttributeNode(n[0]);et(t,l,a),t[$e]=e,t[ft]=a}catch(i){he(e,e.return,i)}}var fu=!1,Tt=null;function zd(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(fu=!0)}var Wt=null;function Nd(){var e=Wt;return Wt=null,e}var mt=0;function Kl(e,t,a,l,n){return mt=0,Td(e.child,t,a,l,n)}function Td(e,t,a,l,n){for(var i=!1;e!==null;){if(e.tag===5){var u=e.stateNode;if(l!==null){var o=or(u);l.push(o),o.view&&(i=!0)}else i||or(u).view&&(i=!0);fu=!0,Nm(u,mt===0?t:t+"_"+mt,a),mt++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||Td(e.child,t,a,l,n)&&(i=!0));e=e.sibling}return i}function It(e,t){for(;e!==null;)e.tag===5?Tm(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||It(e.child,t)),e=e.sibling}function du(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(du(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(v(544));var a=t.name;t=sa(t.default,t.share),t!=="none"&&(Kl(e,a,t,null,!1)||It(e.child,!1))}e=e.sibling}}function jo(e,t){if(e.tag===30){var a=e.stateNode,l=e.memoizedProps,n=ra(l,a),i=sa(l.default,a.paired?l.share:l.enter);i!=="none"?Kl(e,n,i,null,!1)?(du(e),a.paired||t||en(e,l.onEnter)):It(e.child,!1):du(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)jo(e,t),e=e.sibling;else du(e)}function Ao(e){if(Tt!==null&&Tt.size!==0){var t=Tt;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.memoizedProps,l=a.name;if(l!=null&&l!=="auto"){var n=t.get(l);if(n!==void 0){var i=sa(a.default,a.share);if(i!=="none"&&(Kl(e,l,i,null,!1)?(i=e.stateNode,n.paired=i,i.paired=n,en(e,a.onShare)):It(e.child,!1)),t.delete(l),t.size===0)break}}}Ao(e)}e=e.sibling}}}function _o(e){if(e.tag===30){var t=e.memoizedProps,a=ra(t,e.stateNode),l=Tt!==null?Tt.get(a):void 0,n=sa(t.default,l!==void 0?t.share:t.exit);n!=="none"&&(Kl(e,a,n,null,!1)?l!==void 0?(n=e.stateNode,l.paired=n,n.paired=l,Tt.delete(a),en(e,t.onShare)):en(e,t.onExit):It(e.child,!1)),Tt!==null&&Ao(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)_o(e),e=e.sibling;else Tt!==null&&Ao(e)}function Ed(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,a=ra(t,e.stateNode);t=sa(t.default,t.update),e.flags&=-5,t!=="none"&&Kl(e,a,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Ed(e);e=e.sibling}}function Oo(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,It(e.child,!1))}Oo(e)}e=e.sibling}}function mu(e){if(e.tag===30)e.stateNode.paired=null,It(e.child,!1),Oo(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)mu(e),e=e.sibling;else Oo(e)}function jd(e){for(e=e.child;e!==null;)e.tag===30?It(e.child,!1):(e.subtreeFlags&33554432)!==0&&jd(e),e=e.sibling}function Co(e,t,a,l,n,i,u){for(var o=!1;t!==null;){if(t.tag===5){var r=t.stateNode;if(i!==null&&mt<i.length){var h=i[mt],b=or(r);(h.view||b.view)&&(o=!0);var z;if(z=(e.flags&4)===0)if(b.clip)z=!0;else{z=h.rect;var d=b.rect;z=z.y!==d.y||z.x!==d.x||z.height!==d.height||z.width!==d.width}z&&(e.flags|=4),b.abs?b=!h.abs:(h=h.rect,b=b.rect,b=h.height!==b.height||h.width!==b.width),b&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Nm(r,mt===0?a:a+"_"+mt,n),o&&(e.flags&4)!==0||(Wt===null&&(Wt=[]),Wt.push(r,mt===0?l:l+"_"+mt,t.memoizedProps)),mt++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u?e.flags|=t.flags&32:Co(e,t.child,a,l,n,i,u)&&(o=!0));t=t.sibling}return o}function Ad(e,t){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,l=e.stateNode,n=ra(a,l),i=sa(a.default,a.update),u;u=e.memoizedState,e.memoizedState=null,l=e;var o=e.child;mt=0,n=Co(l,o,n,n,i,u,!1),(e.flags&4)!==0&&n&&en(e,a.onUpdate)}else(e.subtreeFlags&33554432)!==0&&Ad(e);e=e.sibling}}var Ke=!1,de=!1,Pt=!1,Mo=!1,_d=typeof WeakSet=="function"?WeakSet:Set,Je=null,ea=!1,Kn=!1,hu=!1,Do=!1;function Dv(e,t,a){if(e=e.containerInfo,lr=fn,e=Ms(e),yc(e)){if("selectionStart"in e)var l={start:e.selectionStart,end:e.selectionEnd};else e:{l=(l=e.ownerDocument)&&l.defaultView||window;var n=l.getSelection&&l.getSelection();if(n&&n.rangeCount!==0){l=n.anchorNode;var i=n.anchorOffset,u=n.focusNode;n=n.focusOffset;try{l.nodeType,u.nodeType}catch{l=null;break e}var o=0,r=-1,h=-1,b=0,z=0,d=e,y=null;t:for(;;){for(var E;d!==l||i!==0&&d.nodeType!==3||(r=o+i),d!==u||n!==0&&d.nodeType!==3||(h=o+n),d.nodeType===3&&(o+=d.nodeValue.length),(E=d.firstChild)!==null;)y=d,d=E;for(;;){if(d===e)break t;if(y===l&&++b===i&&(r=o),y===u&&++z===n&&(h=o),(E=d.nextSibling)!==null)break;d=y,y=d.parentNode}d=E}l=r===-1||h===-1?null:{start:r,end:h}}else l=null}l=l||{start:0,end:0}}else l=null;for(nr={focusedElem:e,selectionRange:l},fn=!1,a=(a&335544064)===a,Je=t,t=a?9270:1024;Je!==null;){if(e=Je,a&&(l=e.deletions,l!==null))for(i=0;i<l.length;i++)a&&_o(l[i]);if(e.alternate===null&&(e.flags&2)!==0)a&&zd(e),vu(a);else{if(e.tag===22){if(l=e.alternate,e.memoizedState!==null){l!==null&&l.memoizedState===null&&a&&_o(l),vu(a);continue}else if(l!==null&&l.memoizedState!==null){a&&zd(e),vu(a);continue}}l=e.child,(e.subtreeFlags&t)!==0&&l!==null?(l.return=e,Je=l):(a&&Ed(e),vu(a))}}Tt=null}function vu(e){for(;Je!==null;){var t=Je,a=e,l=t.alternate,n=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((n&1024)!==0&&l!==null){a=void 0,n=l.memoizedProps,l=l.memoizedState;var i=t.stateNode;try{var u=hl(t.type,n);a=i.getSnapshotBeforeUpdate(u,l),i.__reactInternalSnapshotBeforeUpdate=a}catch(o){he(t,t.return,o)}}break;case 3:if((n&1024)!==0){if(l=t.stateNode.containerInfo,a=l.nodeType,a===9)fr(l);else if(a===1)switch(l.nodeName){case"HEAD":case"HTML":case"BODY":fr(l);break;default:l.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&l!==null&&(a=ra(l.memoizedProps,l.stateNode),n=t.memoizedProps,n=sa(n.default,n.update),n!=="none"&&Kl(l,a,n,l.memoizedState=[],!0));break;default:if((n&1024)!==0)throw Error(v(163))}if(l=t.sibling,l!==null){l.return=t.return,Je=l;break}Je=t.return}}function Od(e,t,a){var l=a.flags;switch(a.tag){case 0:case 11:case 15:ta(e,a),l&4&&Vn(5,a);break;case 1:if(ta(e,a),l&4)if(e=a.stateNode,t===null)try{e.componentDidMount()}catch(u){he(a,a.return,u)}else{var n=hl(a.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(n,t,e.__reactInternalSnapshotBeforeUpdate)}catch(u){he(a,a.return,u)}}l&64&&yd(a),l&512&&Ft(a,a.return);break;case 3:if(ta(e,a),l&64&&(e=a.updateQueue,e!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}try{uf(e,t)}catch(u){he(a,a.return,u)}}break;case 27:t===null&&l&4&&Sd(a);case 26:case 5:ta(e,a),t===null&&l&4&&zo(a),l&512&&Ft(a,a.return);break;case 12:ta(e,a);break;case 31:ta(e,a),l&4&&Rd(e,a);break;case 13:ta(e,a),l&4&&Ud(e,a),l&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=Vv.bind(null,a),E1(e,a))));break;case 22:if(l=a.memoizedState!==null||Ke,!l){var i=t!==null&&t.memoizedState!==null||de;t=Ke,n=de,Ke=l,(de=i)&&!n?(l=2,(a.subtreeFlags&8772)!==0&&(l|=1),Xt(e,a,l)):ta(e,a),Ke=t,de=n}break;case 30:ta(e,a),l&512&&Ft(a,a.return);break;case 7:l&512&&Ft(a,a.return);default:ta(e,a)}}function Ro(e,t){for(e=e.child;e!==null;)Cd(e,t),e=e.sibling}function Cd(e,t){switch(e.tag){case 5:case 26:try{var a=e.stateNode;if(t){var l=a.style;typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"}else{var n=e.stateNode,i=e.memoizedProps.style,u=i!=null&&i.hasOwnProperty("display")?i.display:null;n.style.display=u==null||typeof u=="boolean"?"":(""+u).trim()}}catch(r){he(e,e.return,r)}Uo(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,ne=!0}catch(r){he(e,e.return,r)}break;case 18:try{var o=e.stateNode;t?zm(o,!0):zm(e.stateNode,!1)}catch(r){he(e,e.return,r)}break;case 22:case 23:e.memoizedState===null&&Ro(e,t);break;default:Ro(e,t)}}function Uo(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var a=e,l=t;switch(a.tag){case 4:Cd(a,l);break e;case 22:a.memoizedState===null&&Uo(a,l);break e;default:Uo(a,l)}}e=e.sibling}}function Md(e){var t=e.alternate;t!==null&&(e.alternate=null,Md(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&xi(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var je=null,ht=!1;function Lt(e,t,a){for(a=a.child;a!==null;)Dd(e,t,a),a=a.sibling}function Dd(e,t,a){if(pt&&typeof pt.onCommitFiberUnmount=="function")try{pt.onCommitFiberUnmount(vn,a)}catch{}switch(a.tag){case 26:de||Pe(a,t),Lt(e,t,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!de&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:de||Pe(a,t),Zn(a);var l=je,n=ht;Va(a.type)&&(je=a.stateNode,ht=!1),Lt(e,t,a),Bm(a.stateNode,a.type,a.memoizedProps),je=l,ht=n;break;case 5:de||Pe(a,t),Zn(a);case 6:if(a.tag===6&&Zn(a),l=je,n=ht,je=null,Lt(e,t,a),je=l,ht=n,je!==null)if(ht)try{(je.nodeType===9?je.body:je.nodeName==="HTML"?je.ownerDocument.body:je).removeChild(a.stateNode),ne=!0}catch(i){he(a,t,i)}else try{je.removeChild(a.stateNode),ne=!0}catch(i){he(a,t,i)}break;case 18:je!==null&&(ht?(e=je,Sm(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),dn(e)):Sm(je,a.stateNode));break;case 4:l=je,n=ht,je=a.stateNode.containerInfo,ht=!0,Lt(e,t,a),je=l,ht=n;break;case 0:case 11:case 14:case 15:qa(2,a,t),de||qa(4,a,t),Lt(e,t,a);break;case 1:de||(Pe(a,t),l=a.stateNode,typeof l.componentWillUnmount=="function"&&bd(a,t,l)),Lt(e,t,a);break;case 21:Lt(e,t,a);break;case 22:de=(l=de)||a.memoizedState!==null,Lt(e,t,a),de=l;break;case 30:Pe(a,t),Lt(e,t,a);break;case 7:de||Pe(a,t),Lt(e,t,a);break;default:Lt(e,t,a)}}function Rd(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{dn(e)}catch(a){he(t,t.return,a)}}}function Ud(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{dn(e)}catch(a){he(t,t.return,a)}}function Rv(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new _d),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new _d),t;default:throw Error(v(435,e.tag))}}function gu(e,t){var a=Rv(e);t.forEach(function(l){if(!a.has(l)){a.add(l);var n=Zv.bind(null,e,l);l.then(n,n)}})}function ct(e,t,a){var l=t.deletions;if(l!==null)for(var n=0;n<l.length;n++){var i=l[n],u=e,o=t,r=o;e:for(;r!==null;){switch(r.tag){case 27:if(Va(r.type)){je=r.stateNode,ht=!1;break e}break;case 5:je=r.stateNode,ht=!1;break e;case 3:case 4:je=r.stateNode.containerInfo,ht=!0;break e}r=r.return}if(je===null)throw Error(v(160));Dd(u,o,i),je=null,ht=!1,u=i.alternate,u!==null&&(u.return=null),i.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Hd(t,e,a),t=t.sibling}var Gt=null;function Hd(e,t,a){var l=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(n&4&&(l=e.updateQueue,l=l!==null?l.events:null,l!==null))for(var i=0;i<l.length;i++){var u=l[i];u.ref.impl=u.nextImpl}ct(t,e,a),ot(e),n&4&&(qa(3,e,e.return),Vn(3,e),qa(5,e,e.return));break;case 1:ct(t,e,a),ot(e),n&512&&(de||l===null||Pe(l,l.return)),n&64&&Ke&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?t:a.concat(t))));break;case 26:if(i=Gt,ct(t,e,a),ot(e),n&512&&(de||l===null||Pe(l,l.return)),n&4)if(n=l!==null?l.memoizedState:null,a=e.memoizedState,l===null)if(a===null)if(e.stateNode===null)if(Ke)e.stateNode=bm(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,a=e.memoizedProps,n=i.ownerDocument||i;t:switch(t){case"title":l=n.getElementsByTagName("title")[0],(!l||l[bn]||l[$e]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=n.createElement(t),n.head.insertBefore(l,n.querySelector("head > title"))),et(l,t,a),l[$e]=e,Ve(l),t=l;break e;case"link":if(i=Xm("link","href",n).get(t+(a.href||""))){for(u=0;u<i.length;u++)if(l=i[u],l.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&l.getAttribute("rel")===(a.rel==null?null:a.rel)&&l.getAttribute("title")===(a.title==null?null:a.title)&&l.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){i.splice(u,1);break t}}l=n.createElement(t),et(l,t,a),n.head.appendChild(l);break;case"meta":if(i=Xm("meta","content",n).get(t+(a.content||""))){for(u=0;u<i.length;u++)if(l=i[u],l.getAttribute("content")===(a.content==null?null:""+a.content)&&l.getAttribute("name")===(a.name==null?null:a.name)&&l.getAttribute("property")===(a.property==null?null:a.property)&&l.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&l.getAttribute("charset")===(a.charSet==null?null:a.charSet)){i.splice(u,1);break t}}l=n.createElement(t),et(l,t,a),n.head.appendChild(l);break;default:throw Error(v(468,t))}l[$e]=e,Ve(l),t=l}e.stateNode=t}else Ke||br(i,e.type,e.stateNode);else e.stateNode=Gm(i,a,e.memoizedProps);else n!==a?(n===null?(t=l.stateNode,t===null||de||t.parentNode.removeChild(t)):n.count--,a===null?Ke||br(i,e.type,e.stateNode):Gm(i,a,e.memoizedProps)):a===null&&e.stateNode!==null&&No(e,e.memoizedProps,l.memoizedProps);break;case 27:ct(t,e,a),ot(e),n&512&&(de||l===null||Pe(l,l.return)),l!==null&&n&4&&No(e,e.memoizedProps,l.memoizedProps);break;case 5:if(i=Pt,Pt=!1,ct(t,e,a),Pt=i,ot(e),n&512&&(de||l===null||Pe(l,l.return)),e.flags&32){t=e.stateNode;try{_l(t,""),ne=!0}catch(b){he(e,e.return,b)}}n&4&&e.stateNode!=null&&(t=e.memoizedProps,No(e,t,l!==null?l.memoizedProps:t)),n&1024&&(Mo=!0);break;case 6:if(ct(t,e,a),ot(e),n&4){if(e.stateNode===null)throw Error(v(162));t=e.memoizedProps,a=e.stateNode;try{a.nodeValue=t,ne=!0}catch(b){he(e,e.return,b)}}break;case 3:if(ne=!1,Mu=null,i=Gt,Gt=ti(t.containerInfo),ct(t,e,a),Gt=i,ot(e),n&4&&l!==null&&l.memoizedState.isDehydrated)try{dn(t.containerInfo)}catch(b){he(e,e.return,b)}Mo&&(Mo=!1,Bd(e)),ne=!1;break;case 4:n=Pt,Pt=Ke,l=ts(),i=Gt,Gt=ti(e.stateNode.containerInfo),ct(t,e,a),ot(e),Gt=i,ne&&Kn&&(hu=!0),ne=l,Pt=n;break;case 12:ct(t,e,a),ot(e);break;case 31:ct(t,e,a),ot(e),n&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,gu(e,t)));break;case 13:ct(t,e,a),ot(e),e.child.flags&8192&&e.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(pu=bt()),n&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,gu(e,t)));break;case 22:i=e.memoizedState!==null,u=l!==null&&l.memoizedState!==null;var o=Ke,r=de,h=Pt;Ke=o||i,Pt=h||i,de=r||u,ct(t,e,a),de=r,Pt=h,Ke=o,ot(e),n&8192&&(t=e.stateNode,t._visibility=i?t._visibility&-2:t._visibility|1,!i||l===null||u||Ke||de||(t=u||de,a=Ke,l=de,Ke=i||Ke,de=t,Ya(e,2),Ke=a,de=l),!i&&Pt||Ro(e,i)),n&4&&(t=e.updateQueue,t!==null&&(a=t.retryQueue,a!==null&&(t.retryQueue=null,gu(e,a))));break;case 19:ct(t,e,a),ot(e),n&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,gu(e,t)));break;case 30:n&512&&(de||l===null||Pe(l,l.return)),n=ts(),i=Kn,u=(a&335544064)===a,o=e.memoizedProps,Kn=u&&sa(o.default,o.update)!=="none",ct(t,e,a),ot(e),u&&l!==null&&ne&&(e.flags|=4),Kn=i,ne=n;break;case 21:break;case 7:n&512&&(de||l===null||Pe(l,l.return)),l&&l.stateNode!==null&&(l.stateNode._fragmentFiber=e);default:ct(t,e,a),ot(e)}}function ot(e){var t=e.flags;if(t&2){try{for(var a,l=e.return;l!==null;){if(xd(l)){a=l;break}l=l.return}l=null;for(var n=e.return;n!==null;){if(So(n)){var i=n.stateNode;l===null?l=[i]:l.push(i)}if(xo(n))break;n=n.return}var u=l;if(a==null)throw Error(v(160));switch(a.tag){case 27:var o=a.stateNode,r=To(e);su(e,r,o,u);break;case 5:var h=a.stateNode;a.flags&32&&(_l(h,""),a.flags&=-33);var b=To(e);su(e,b,h,u);break;case 3:case 4:var z=a.stateNode.containerInfo,d=To(e);Eo(e,d,z,u);break;default:throw Error(v(161))}}catch(y){he(e,e.return,y)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Bd(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Bd(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,fn=!0,t.reset(),fn=!1),e=e.sibling}}function Jl(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)qd(t,e),t=t.sibling;else Ad(t)}function qd(e,t){var a=e.alternate;if(a===null)jo(e,!1);else switch(e.tag){case 3:if(Do=ea=!1,Nd(),Jl(t,e),!ea&&!hu){if(e=Wt,e!==null)for(var l=0;l<e.length;l+=3){a=e[l];var n=e[l+1];Tm(a,e[l+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+n+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Do=!0}Wt=null;break;case 5:Jl(t,e);break;case 4:l=ea,ea=!1,Jl(t,e),ea&&(hu=!0),ea=l;break;case 22:e.memoizedState===null&&(a.memoizedState!==null?jo(e,!1):Jl(t,e));break;case 30:l=ea,n=Nd(),ea=!1,Jl(t,e),ea&&(e.flags|=4);var i=e.memoizedProps,u=e.stateNode;t=ra(i,u),u=ra(a.memoizedProps,u);var o=sa(i.default,i.update);o==="none"?t=!1:(i=a.memoizedState,a.memoizedState=null,a=e.child,mt=0,t=Co(e,a,t,u,o,i,!0),mt!==(i===null?0:i.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(en(e,e.memoizedProps.onUpdate),Wt=n):n!==null&&(n.push.apply(n,Wt),Wt=n),ea=(e.flags&32)!==0?!0:l;break;default:Jl(t,e)}}function ta(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Od(e,t.alternate,t),t=t.sibling}function Ya(e,t){for(e=e.child;e!==null;){var a=e,l=t;switch(a.tag){case 0:case 11:case 14:case 15:qa(4,a,a.return),Ya(a,l);break;case 1:Pe(a,a.return);var n=a.stateNode;typeof n.componentWillUnmount=="function"&&bd(a,a.return,n),Ya(a,l);break;case 27:(l&2)!==0&&Bm(a.stateNode,a.type,a.memoizedProps);case 5:Pe(a,a.return),a.tag!==5&&a.tag!==27||Zn(a),Ya(a,l);break;case 6:Zn(a);break;case 26:Pe(a,a.return),n=a.stateNode,a.memoizedState!==null||n===null||de||n.parentNode.removeChild(n),Ya(a,l);break;case 22:a.memoizedState===null&&Ya(a,l);break;case 30:Pe(a,a.return),Ya(a,l);break;case 7:Pe(a,a.return);default:Ya(a,l)}e=e.sibling}}function Xt(e,t,a){for(a=(t.subtreeFlags&8772)!==0?a:a&-2,t=t.child;t!==null;){var l=t.alternate,n=e,i=t,u=i.flags,o=(a&1)!==0;switch(i.tag){case 0:case 11:case 15:Xt(n,i,a),Vn(4,i);break;case 1:if(Xt(n,i,a),l=i,n=l.stateNode,typeof n.componentDidMount=="function")try{n.componentDidMount()}catch(b){he(l,l.return,b)}if(l=i,n=l.updateQueue,n!==null){var r=l.stateNode;try{var h=n.shared.hiddenCallbacks;if(h!==null)for(n.shared.hiddenCallbacks=null,n=0;n<h.length;n++)nf(h[n],r)}catch(b){he(l,l.return,b)}}o&&u&64&&yd(i),Ft(i,i.return);break;case 27:(a&2)!==0&&Sd(i);case 5:i.tag!==5&&i.tag!==27||pd(i),Xt(n,i,a),o&&l===null&&u&4&&zo(i),Ft(i,i.return);break;case 6:pd(i);break;case 26:r=i.stateNode,i.memoizedState!==null||r===null||Ke||br(ti(r.ownerDocument),i.type,r),Xt(n,i,a),o&&l===null&&u&4&&zo(i),Ft(i,i.return);break;case 12:Xt(n,i,a);break;case 31:Xt(n,i,a),o&&u&4&&Rd(n,i);break;case 13:Xt(n,i,a),o&&u&4&&Ud(n,i);break;case 22:i.memoizedState===null&&Xt(n,i,a),Ft(i,i.return);break;case 30:Xt(n,i,a),Ft(i,i.return);break;case 7:Ft(i,i.return);default:Xt(n,i,a)}t=t.sibling}}function Ho(e,t){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&Mn(a))}function Bo(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Mn(e))}function Ht(e,t,a,l){var n=(a&335544064)===a;if(t.subtreeFlags&(n?10262:10256))for(t=t.child;t!==null;)Yd(e,t,a,l),t=t.sibling;else n&&jd(t)}function Yd(e,t,a,l){var n=(a&335544064)===a;n&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&mu(t);var i=t.flags;switch(t.tag){case 0:case 11:case 15:Ht(e,t,a,l),i&2048&&Vn(9,t);break;case 1:Ht(e,t,a,l);break;case 3:Ht(e,t,a,l),n&&Do&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),i&2048&&(i=null,t.alternate!==null&&(i=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==i&&(t.refCount++,i!=null&&Mn(i)));break;case 12:if(i&2048){Ht(e,t,a,l),i=t.stateNode;try{var u=t.memoizedProps,o=u.id,r=u.onPostCommit;typeof r=="function"&&r(o,t.alternate===null?"mount":"update",i.passiveEffectDuration,-0)}catch(h){he(t,t.return,h)}}else Ht(e,t,a,l);break;case 31:Ht(e,t,a,l);break;case 13:Ht(e,t,a,l);break;case 23:break;case 22:u=t.stateNode,o=t.alternate,t.memoizedState!==null?(n&&o!==null&&o.memoizedState===null&&mu(o),u._visibility&2?Ht(e,t,a,l):Jn(e,t)):(n&&o!==null&&o.memoizedState!==null&&mu(t),u._visibility&2?Ht(e,t,a,l):(u._visibility|=2,kl(e,t,a,l,(t.subtreeFlags&10256)!==0||!1))),i&2048&&Ho(o,t);break;case 24:Ht(e,t,a,l),i&2048&&Bo(t.alternate,t);break;case 30:n&&(i=t.alternate,i!==null&&(It(i.child,!0),It(t.child,!0))),Ht(e,t,a,l);break;default:Ht(e,t,a,l)}}function kl(e,t,a,l,n){for(n=n&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var i=e,u=t,o=a,r=l,h=u.flags;switch(u.tag){case 0:case 11:case 15:kl(i,u,o,r,n),Vn(8,u);break;case 23:break;case 22:var b=u.stateNode;u.memoizedState!==null?b._visibility&2?kl(i,u,o,r,n):Jn(i,u):(b._visibility|=2,kl(i,u,o,r,n)),n&&h&2048&&Ho(u.alternate,u);break;case 24:kl(i,u,o,r,n),n&&h&2048&&Bo(u.alternate,u);break;default:kl(i,u,o,r,n)}t=t.sibling}}function Jn(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var a=e,l=t,n=l.flags;switch(l.tag){case 22:Jn(a,l),n&2048&&Ho(l.alternate,l);break;case 24:Jn(a,l),n&2048&&Bo(l.alternate,l);break;default:Jn(a,l)}t=t.sibling}}var vl=8192;function gl(e,t,a){if(e.subtreeFlags&vl)for(e=e.child;e!==null;)wd(e,t,a),e=e.sibling}function wd(e,t,a){switch(e.tag){case 26:gl(e,t,a),e.flags&vl&&(e.memoizedState!==null?w1(a,Gt,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&Km(a,e)));break;case 5:gl(e,t,a),e.flags&vl&&(e=e.stateNode,(t&335544128)===t&&Km(a,e));break;case 3:case 4:var l=Gt;Gt=ti(e.stateNode.containerInfo),gl(e,t,a),Gt=l;break;case 22:e.memoizedState===null&&(l=e.alternate,l!==null&&l.memoizedState!==null?(l=vl,vl=16777216,gl(e,t,a),vl=l):gl(e,t,a));break;case 30:if((e.flags&vl)!==0&&(l=e.memoizedProps.name,l!=null&&l!=="auto")){var n=e.stateNode;n.paired=null,Tt===null&&(Tt=new Map),Tt.set(l,n)}gl(e,t,a);break;default:gl(e,t,a)}}function Ld(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function kn(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var l=t[a];Je=l,Xd(l,e)}Ld(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Gd(e),e=e.sibling}function Gd(e){switch(e.tag){case 0:case 11:case 15:kn(e),e.flags&2048&&qa(9,e,e.return);break;case 3:kn(e);break;case 12:kn(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,yu(e)):kn(e);break;default:kn(e)}}function yu(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var l=t[a];Je=l,Xd(l,e)}Ld(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:qa(8,t,t.return),yu(t);break;case 22:a=t.stateNode,a._visibility&2&&(a._visibility&=-3,yu(t));break;default:yu(t)}e=e.sibling}}function Xd(e,t){for(;Je!==null;){var a=Je;switch(a.tag){case 0:case 11:case 15:qa(8,a,t);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var l=a.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:Mn(a.memoizedState.cache)}if(l=a.child,l!==null)l.return=a,Je=l;else e:for(a=e;Je!==null;){l=Je;var n=l.sibling,i=l.return;if(Md(l),l===a){Je=null;break e}if(n!==null){n.return=i,Je=n;break e}Je=i}}}var Uv={getCacheForType:function(e){var t=Fe(Be),a=t.data.get(e);return a===void 0&&(a=e(),t.data.set(e,a)),a},cacheSignal:function(){return Fe(Be).controller.signal}},Hv=typeof WeakMap=="function"?WeakMap:Map,oe=0,Se=null,F=null,I=0,me=0,Et=null,wa=!1,$l=!1,qo=!1,pa=0,Ce=0,La=0,yl=0,bu=0,jt=0,Fl=0,$n=null,vt=null,Yo=!1,pu=0,Qd=0,xu=1/0,Su=null,Ga=null,Ae=0,Qt=null,bl=null,aa=0,wo=0,Lo=null,Vd=null,Wl=null,Il=null,Pl=null,Fn=0,zu=null;function At(){return(oe&2)!==0&&I!==0?I&-I:C.T!==null?Fo():Kr()}function Zd(){if(jt===0)if((I&536870912)===0||$){var e=gi;gi<<=1,(gi&3932160)===0&&(gi=262144),jt=e}else jt=536870912;return e=We.current,e!==null&&(e.flags|=32),jt}function en(e,t){if(t!=null){var a=e.stateNode,l=a.ref;l===null&&(l=a.ref=Em(ra(e.memoizedProps,a))),Il===null&&(Il=[]),Il.push(t.bind(null,l))}}function gt(e,t,a){(e===Se&&(me===2||me===9)||e.cancelPendingCommit!==null)&&(tn(e,0),Xa(e,I,jt,!1)),yn(e,a),((oe&2)===0||e!==Se)&&(e===Se&&((oe&2)===0&&(yl|=a),Ce===4&&Xa(e,I,jt,!1)),la(e))}function Kd(e,t,a){if((oe&6)!==0)throw Error(v(327));var l=!a&&(t&127)===0&&(t&e.expiredLanes)===0||gn(e,t),n=l?Yv(e,t):Xo(e,t,!0),i=l;do{if(n===0){$l&&!l&&Xa(e,t,0,!1);break}else{if(a=e.current.alternate,i&&!Bv(a)){n=Xo(e,t,!1),i=!1;continue}if(n===2){if(i=t,e.errorRecoveryDisabledLanes&i)var u=0;else u=e.pendingLanes&-536870913,u=u!==0?u:u&536870912?536870912:0;if(u!==0){t=u;e:{var o=e;n=$n;var r=o.current.memoizedState.isDehydrated;if(r&&(tn(o,u).flags|=256),u=Xo(o,u,!1),u!==2&&u!==6){if(qo&&!r){o.errorRecoveryDisabledLanes|=i,yl|=i,n=4;break e}i=vt,vt=n,i!==null&&(vt===null?vt=i:vt.push.apply(vt,i))}n=u}if(i=!1,n!==2)continue}}if(n===1){tn(e,0),Xa(e,t,0,!0);break}e:{switch(l=e,i=n,i){case 0:case 1:throw Error(v(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Xa(l,t,jt,!wa);break e;case 2:vt=null;break;case 3:case 5:break;default:throw Error(v(329))}if((t&62914560)===t&&(n=pu+300-bt(),10<n)){if(Xa(l,t,jt,!wa),bi(l,0,!0)!==0)break e;aa=t,l.timeoutHandle=cr(Jd.bind(null,l,a,vt,Su,Yo,t,jt,yl,Fl,wa,i,"Throttled",-0,0),n);break e}Jd(l,a,vt,Su,Yo,t,jt,yl,Fl,wa,i,null,-0,0)}}break}while(!0);la(e)}function Jd(e,t,a,l,n,i,u,o,r,h,b,z,d,y){e.timeoutHandle=-1;var E=t.subtreeFlags,O=(i&335544064)===i;if(z=null,(O||E&8192||(E&16785408)===16785408)&&(z={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Jt},Tt=null,wd(t,i,z),O&&(E=z,O=e.containerInfo,O=(O.nodeType===9?O:O.ownerDocument).__reactViewTransition,O!=null&&(E.count++,E.waitingForViewTransition=!0,E=ni.bind(E),O.finished.then(E,E))),E=(i&62914560)===i?pu-bt():(i&4194048)===i?Qd-bt():0,E=L1(z,E),E!==null)){aa=i,e.cancelPendingCommit=E(tm.bind(null,e,t,i,a,l,n,u,o,r,h,b,z,null,d,y)),Xa(e,i,u,!h);return}tm(e,t,i,a,l,n,u,o,r,h,b,z)}function Bv(e){for(var t=e;;){var a=t.tag;if((a===0||a===11||a===15)&&t.flags&16384&&(a=t.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var l=0;l<a.length;l++){var n=a[l],i=n.getSnapshot;n=n.value;try{if(!zt(i(),n))return!1}catch{return!1}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Xa(e,t,a,l){t=Gr(e,t),t&=~bu,t&=~yl,e.suspendedLanes|=t,e.pingedLanes&=~t,l&&(e.warmLanes|=t),l=e.expirationTimes;for(var n=t;0<n;){var i=31-xt(n),u=1<<i;l[i]=-1,n&=~u}a!==0&&Qr(e,a,t)}function Nu(){return(oe&6)===0?(Wn(0),!1):!0}function Go(){if(F!==null){if(me===0)var e=F.return;else e=F,ma=il=null,kc(e),Gl=null,Un=0,e=F;for(;e!==null;)gd(e.alternate,e),e=e.return;F=null}}function tn(e,t){var a=e.timeoutHandle;return a!==-1&&(e.timeoutHandle=-1,u1(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),aa=0,Go(),Se=e,F=a=fa(e.current,null),I=t,me=0,Et=null,wa=!1,$l=gn(e,t),qo=!1,Fl=jt=bu=yl=La=Ce=0,vt=$n=null,Yo=!1,pa=Gr(e,t),Mi(),a}function kd(e,t){K=null,C.H=au,t===Ll||t===Xi?(t=ef(),me=3):t===Hc?(t=ef(),me=4):me=t===ro?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Et=t,F===null&&(Ce=1,lu(e,Mt(t,e.current)))}function $d(){var e=We.current;return e===null?!0:(I&4194048)===I?lt===null:(I&62914560)===I||(I&536870912)!==0?e===lt:!1}function Fd(){var e=C.H;return C.H=au,e===null?au:e}function Wd(){var e=C.A;return C.A=Uv,e}function Tu(){Ce=4,wa||(I&4194048)!==I&&We.current!==null||($l=!0),(La&134217727)===0&&(yl&134217727)===0||Se===null||Xa(Se,I,jt,!1)}function Xo(e,t,a){var l=oe;oe|=2;var n=Fd(),i=Wd();(Se!==e||I!==t)&&(Su=null,tn(e,t)),t=!1;var u=Ce;e:do try{if(me!==0&&F!==null){var o=F,r=Et;switch(me){case 8:Go(),u=6;break e;case 3:case 2:case 9:case 6:We.current===null&&(t=!0);var h=me;if(me=0,Et=null,an(e,o,r,h),a&&$l){u=0;break e}break;default:h=me,me=0,Et=null,an(e,o,r,h)}}qv(),u=Ce;break}catch(b){kd(e,b)}while(!0);return t&&e.shellSuspendCounter++,ma=il=null,oe=l,C.H=n,C.A=i,F===null&&(Se=null,I=0,Mi()),u}function qv(){for(;F!==null;)Id(F)}function Yv(e,t){var a=oe;oe|=2;var l=Fd(),n=Wd();Se!==e||I!==t?(Su=null,xu=bt()+500,tn(e,t)):$l=gn(e,t);e:do try{if(me!==0&&F!==null){t=F;var i=Et;t:switch(me){case 1:me=0,Et=null,an(e,t,i,1);break;case 2:case 9:if(Is(i)){me=0,Et=null,Pd(t);break}t=function(){me!==2&&me!==9||Se!==e||(me=7),la(e)},i.then(t,t);break e;case 3:me=7;break e;case 4:me=5;break e;case 7:Is(i)?(me=0,Et=null,Pd(t)):(me=0,Et=null,an(e,t,i,7));break;case 5:var u=null;switch(F.tag){case 26:u=F.memoizedState;case 5:case 27:var o=F;if(u?Vm(u):o.stateNode.complete){me=0,Et=null;var r=o.sibling;if(r!==null)F=r;else{var h=o.return;h!==null?(F=h,Eu(h)):F=null}break t}}me=0,Et=null,an(e,t,i,5);break;case 6:me=0,Et=null,an(e,t,i,6);break;case 8:Go(),Ce=6;break e;default:throw Error(v(462))}}wv();break}catch(b){kd(e,b)}while(!0);return ma=il=null,C.H=l,C.A=n,oe=a,F!==null?0:(Se=null,I=0,Mi(),Ce)}function wv(){for(;F!==null&&!ah();)Id(F)}function Id(e){var t=hd(e.alternate,e,pa);e.memoizedProps=e.pendingProps,t===null?Eu(e):F=t}function Pd(e){var t=e,a=t.alternate;switch(t.tag){case 15:case 0:t=cd(a,t,t.pendingProps,t.type,void 0,I);break;case 11:t=cd(a,t,t.pendingProps,t.type.render,t.ref,I);break;case 5:kc(t);var l=t;l===Ze&&($?(qi(l),l.tag===5&&l.stateNode!=null&&(Te=l.stateNode)):(qi(l),$=!0));default:gd(a,t),t=F=Gs(t,pa),t=hd(a,t,pa)}e.memoizedProps=e.pendingProps,t===null?Eu(e):F=t}function an(e,t,a,l){ma=il=null,kc(t),Gl=null,Un=0;var n=t.return;try{if(jv(e,n,t,a,I)){Ce=1,lu(e,Mt(a,e.current)),F=null;return}}catch(i){if(n!==null)throw F=n,i;Ce=1,lu(e,Mt(a,e.current)),F=null;return}t.flags&32768?($||l===1?e=!0:$l||(I&536870912)!==0?e=!1:(wa=e=!0,(l===2||l===9||l===3||l===6)&&(l=We.current,l!==null&&l.tag===13&&(l.flags|=16384))),em(t,e)):Eu(t)}function Eu(e){var t=e;do{if((t.flags&32768)!==0){em(t,wa);return}e=t.return;var a=Cv(t.alternate,t,pa);if(a!==null){F=a;return}if(t=t.sibling,t!==null){F=t;return}F=t=e}while(t!==null);Ce===0&&(Ce=5)}function em(e,t){do{var a=Mv(e.alternate,e);if(a!==null){a.flags&=32767,F=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!t&&(e=e.sibling,e!==null)){F=e;return}F=e=a}while(e!==null);Ce=6,F=null}function tm(e,t,a,l,n,i,u,o,r,h,b,z){e.cancelPendingCommit=null;do ju();while(Ae!==0);if((oe&6)!==0)throw Error(v(327));if(t!==null){if(t===e.current)throw Error(v(177));e===Se&&(F=Se=null,I=0),bl=t,Qt=e,aa=a,Lo=n,Vd=l,Lv(e,t,a,u,o,r,z)}}function Lv(e,t,a,l,n,i,u){var o=t.lanes|t.childLanes;if(wo=o,o|=zc,dh(e,a,o,l,n,i),Il=null,(a&335544064)===a?(Pl=hv(e),l=10262):(Pl=null,l=10256),(t.subtreeFlags&l)!==0||(t.flags&l)!==0?(e.callbackNode=null,e.callbackPriority=0,Kv(hi,function(){return Ko(),null})):(e.callbackNode=null,e.callbackPriority=0),fu=!1,l=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||l){l=C.T,C.T=null,n=Q.p,Q.p=2,i=oe,oe|=4;try{Dv(e,t,a)}finally{oe=i,Q.p=n,C.T=l}}Ae=1,fu?Wl=d1(u,e.containerInfo,Pl,Qo,Vo,Xv,Zo,Ko,Gv):(Qo(),Vo(),Zo())}function Gv(e){if(Ae!==0){var t=Qt.onRecoverableError;t(e,{componentStack:null})}}function Xv(){Ae===3&&(Ae=0,qd(bl,Qt),Ae=4)}function Qo(){if(Ae===1){Ae=0;var e=Qt,t=bl,a=aa,l=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||l){l=C.T,C.T=null;var n=Q.p;Q.p=2;var i=oe;oe|=4;try{Kn=hu=!1,Hd(t,e,a),a=nr;var u=Ms(e.containerInfo),o=a.focusedElem,r=a.selectionRange;if(u!==o&&o&&o.ownerDocument&&Cs(o.ownerDocument.documentElement,o)){if(r!==null&&yc(o)){var h=r.start,b=r.end;if(b===void 0&&(b=h),"selectionStart"in o)o.selectionStart=h,o.selectionEnd=Math.min(b,o.value.length);else{var z=o.ownerDocument||document,d=z&&z.defaultView||window;if(d.getSelection){var y=d.getSelection(),E=o.textContent.length,O=Math.min(r.start,E),J=r.end===void 0?O:Math.min(r.end,E);!y.extend&&O>J&&(u=J,J=O,O=u);var m=Os(o,O),s=Os(o,J);if(m&&s&&(y.rangeCount!==1||y.anchorNode!==m.node||y.anchorOffset!==m.offset||y.focusNode!==s.node||y.focusOffset!==s.offset)){var g=z.createRange();g.setStart(m.node,m.offset),y.removeAllRanges(),O>J?(y.addRange(g),y.extend(s.node,s.offset)):(g.setEnd(s.node,s.offset),y.addRange(g))}}}}for(z=[],y=o;y=y.parentNode;)y.nodeType===1&&z.push({element:y,left:y.scrollLeft,top:y.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<z.length;o++){var S=z[o];S.element.scrollLeft=S.left,S.element.scrollTop=S.top}}fn=!!lr,nr=lr=null}finally{oe=i,Q.p=n,C.T=l}}e.current=t,Ae=2}}function Vo(){if(Ae===2){Ae=0;var e=Qt,t=bl,a=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||a){a=C.T,C.T=null;var l=Q.p;Q.p=2;var n=oe;oe|=4;try{Od(e,t.alternate,t)}finally{oe=n,Q.p=l,C.T=a}}Ae=3}}function Zo(){if(Ae===4||Ae===3){Ae=0;var e=Wl;Wl=null,lh();var t=Qt,a=bl,l=aa,n=Vd,i=(l&335544064)===l?10262:10256;if((a.subtreeFlags&i)!==0||(a.flags&i)!==0?Ae=5:(Ae=0,bl=Qt=null,am(t,t.pendingLanes)),i=t.pendingLanes,i===0&&(Ga=null),Pu(l),a=a.stateNode,pt&&typeof pt.onCommitFiberRoot=="function")try{pt.onCommitFiberRoot(vn,a,void 0,(a.current.flags&128)===128)}catch{}if(n!==null){a=C.T,i=Q.p,Q.p=2,C.T=null;try{for(var u=t.onRecoverableError,o=0;o<n.length;o++){var r=n[o];u(r.value,{componentStack:r.stack})}}finally{C.T=a,Q.p=i}}if(n=Il,u=Pl,Pl=null,n!==null&&(Il=null,u===null&&(u=[]),e!==null))for(r=0;r<n.length;r++)a=(0,n[r])(u),a!==void 0&&e.finished.finally(a);(aa&3)!==0&&ju(),la(t),i=t.pendingLanes,(l&261930)!==0&&(i&42)!==0?t===zu?Fn++:(Fn=0,zu=t):(Fn=0,zu=null),Wn(0)}}function am(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Mn(t)))}function ju(){return Wl!==null&&(Wl.skipTransition(),Wl=null),Qo(),Vo(),Zo(),Ko()}function Ko(){if(Ae!==5)return!1;var e=Qt,t=wo;wo=0;var a=Pu(aa),l=C.T,n=Q.p;try{Q.p=32>a?32:a,C.T=null,a=Lo,Lo=null;var i=Qt,u=aa;if(Ae=0,bl=Qt=null,aa=0,(oe&6)!==0)throw Error(v(331));var o=oe;if(oe|=4,Gd(i.current),Yd(i,i.current,u,a),oe=o,Wn(0,!1),pt&&typeof pt.onPostCommitFiberRoot=="function")try{pt.onPostCommitFiberRoot(vn,i)}catch{}return!0}finally{Q.p=n,C.T=l,am(e,t)}}function lm(e,t,a){t=Mt(a,t),t=oo(e.stateNode,t,2),e=Ra(e,t,2),e!==null&&(yn(e,2),la(e))}function he(e,t,a){if(e.tag===3)lm(e,e,a);else for(;t!==null;){if(t.tag===3){lm(t,e,a);break}else if(t.tag===1){var l=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(Ga===null||!Ga.has(l))){e=Mt(a,e),a=Pf(2),l=Ra(t,a,2),l!==null&&(ed(a,l,t,e),yn(l,2),la(l));break}}t=t.return}}function Jo(e,t,a){var l=e.pingCache;if(l===null){l=e.pingCache=new Hv;var n=new Set;l.set(t,n)}else n=l.get(t),n===void 0&&(n=new Set,l.set(t,n));n.has(a)||(qo=!0,n.add(a),e=Qv.bind(null,e,t,a),t.then(e,e))}function Qv(e,t,a){var l=e.pingCache;l!==null&&l.delete(t),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,Se===e&&(I&a)===a&&((Ce===4||Ce===3&&(I&62914560)===I&&300>bt()-pu)&&(oe&2)===0?tn(e,0):bu|=a,Fl===I&&(Fl=0)),la(e)}function nm(e,t){t===0&&(t=Xr()),e=al(e,t),e!==null&&(yn(e,t),la(e))}function Vv(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),nm(e,a)}function Zv(e,t){var a=0;switch(e.tag){case 31:case 13:var l=e.stateNode,n=e.memoizedState;n!==null&&(a=n.retryLane);break;case 19:l=e.stateNode;break;case 22:l=e.stateNode._retryCache;break;default:throw Error(v(314))}l!==null&&l.delete(t),nm(e,a)}function Kv(e,t){return $u(e,t)}var ln=null,nn=null,ko=!1,Au=!1,$o=!1,Qa=0;function la(e){e!==nn&&e.next===null&&(nn===null?ln=nn=e:nn=nn.next=e),Au=!0,ko||(ko=!0,kv())}function Wn(e,t){if(!$o&&Au){$o=!0;do for(var a=!1,l=ln;l!==null;){if(e!==0){var n=l.pendingLanes;if(n===0)var i=0;else{var u=l.suspendedLanes,o=l.pingedLanes;i=(1<<31-xt(42|e)+1)-1,i&=n&~(u&~o),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(a=!0,om(l,i))}else i=I,i=bi(l,l===Se?i:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(i&3)===0||gn(l,i)||(a=!0,om(l,i));l=l.next}while(a);$o=!1}}function Jv(){im()}function im(){Au=ko=!1;var e=0;Qa!==0&&i1()&&(e=Qa);for(var t=bt(),a=null,l=ln;l!==null;){var n=l.next,i=um(l,t);i===0?(l.next=null,a===null?ln=n:a.next=n,n===null&&(nn=a)):(a=l,(e!==0||(i&3)!==0)&&(Au=!0)),l=n}Ae!==0&&Ae!==5||Wn(e),Qa!==0&&(Qa=0)}function um(e,t){for(var a=e.suspendedLanes,l=e.pingedLanes,n=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var u=31-xt(i),o=1<<u,r=n[u];r===-1?((o&a)===0||(o&l)!==0)&&(n[u]=fh(o,t)):r<=t&&(e.expiredLanes|=o),i&=~o}if(t=Se,a=I,a=bi(e,e===t?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l=e.callbackNode,a===0||e===t&&(me===2||me===9)||e.cancelPendingCommit!==null)return l!==null&&l!==null&&Fu(l),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||gn(e,a)){if(t=a&-a,t===e.callbackPriority)return t;switch(l!==null&&Fu(l),Pu(a)){case 2:case 8:a=wr;break;case 32:a=hi;break;case 268435456:a=Lr;break;default:a=hi}return l=cm.bind(null,e),a=$u(a,l),e.callbackPriority=t,e.callbackNode=a,t}return l!==null&&l!==null&&Fu(l),e.callbackPriority=2,e.callbackNode=null,2}function cm(e,t){if(Ae!==0&&Ae!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(ju()&&e.callbackNode!==a)return null;var l=I;return l=bi(e,e===Se?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l===0?null:(Kd(e,l,t),um(e,bt()),e.callbackNode!=null&&e.callbackNode===a?cm.bind(null,e):null)}function om(e,t){if(ju())return null;Kd(e,t,!0)}function kv(){c1(function(){(oe&6)!==0?$u(Yr,Jv):im()})}function Fo(){if(Qa===0){var e=ol;e===0&&(e=vi,vi<<=1,(vi&261888)===0&&(vi=256)),Qa=e}return Qa}function rm(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Ni(e)}function $v(e,t,a,l,n){if(t==="submit"&&a&&a.stateNode===n){var i=rm((n[ft]||null).action),u=l.submitter;u&&(t=(t=u[ft]||null)?rm(t.formAction):u.getAttribute("formAction"),t!==null&&(i=t,u=null));var o=new Ai("action","action",null,l,n);e.push({event:o,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(Qa!==0){var r=new FormData(n,u);lo(a,{pending:!0,data:r,method:n.method,action:i},null,r)}}else typeof i=="function"&&(o.preventDefault(),r=new FormData(n,u),lo(a,{pending:!0,data:r,method:n.method,action:i},i,r))},currentTarget:n}]})}}for(var Wo=0;Wo<Sc.length;Wo++){var Io=Sc[Wo],Fv=Io.toLowerCase(),Wv=Io[0].toUpperCase()+Io.slice(1);wt(Fv,"on"+Wv)}wt(Us,"onAnimationEnd"),wt(Hs,"onAnimationIteration"),wt(Bs,"onAnimationStart"),wt("dblclick","onDoubleClick"),wt("focusin","onFocus"),wt("focusout","onBlur"),wt(uv,"onTransitionRun"),wt(cv,"onTransitionStart"),wt(ov,"onTransitionCancel"),wt(qs,"onTransitionEnd"),jl("onMouseEnter",["mouseout","mouseover"]),jl("onMouseLeave",["mouseout","mouseover"]),jl("onPointerEnter",["pointerout","pointerover"]),jl("onPointerLeave",["pointerout","pointerover"]),Pa("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Pa("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Pa("onBeforeInput",["compositionend","keypress","textInput","paste"]),Pa("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Pa("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Pa("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var In="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Iv=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(In));function sm(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var l=e[a],n=l.event;l=l.listeners;e:{var i=void 0;if(t)for(var u=l.length-1;0<=u;u--){var o=l[u],r=o.instance,h=o.currentTarget;if(o=o.listener,r!==i&&n.isPropagationStopped())break e;i=o,n.currentTarget=h;try{i(n)}catch(b){Ci(b)}n.currentTarget=null,i=r}else for(u=0;u<l.length;u++){if(o=l[u],r=o.instance,h=o.currentTarget,o=o.listener,r!==i&&n.isPropagationStopped())break e;i=o,n.currentTarget=h;try{i(n)}catch(b){Ci(b)}n.currentTarget=null,i=r}}}}function W(e,t){var a=t[kr];a===void 0&&(a=t[kr]=new Set);var l=e+"__bubble";a.has(l)||(fm(t,e,2,!1),a.add(l))}function Po(e,t,a){var l=0;t&&(l|=4),fm(a,e,l,t)}var _u="_reactListening"+Math.random().toString(36).slice(2);function er(e){if(!e[_u]){e[_u]=!0,Wr.forEach(function(a){a!=="selectionchange"&&(Iv.has(a)||Po(a,!1,e),Po(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[_u]||(t[_u]=!0,Po("selectionchange",!1,t))}}function fm(e,t,a,l){switch(e0(t)){case 2:var n=V1;break;case 8:n=Z1;break;default:n=xr}a=n.bind(null,t,a,e),n=void 0,!cc||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(n=!0),l?n!==void 0?e.addEventListener(t,a,{capture:!0,passive:n}):e.addEventListener(t,a,!0):n!==void 0?e.addEventListener(t,a,{passive:n}):e.addEventListener(t,a,!1)}function tr(e,t,a,l,n){var i=l;if((t&1)===0&&(t&2)===0&&l!==null)e:for(;;){if(l===null)return;var u=l.tag;if(u===3||u===4){var o=l.stateNode.containerInfo;if(o===n)break;if(u===4)for(u=l.return;u!==null;){var r=u.tag;if((r===3||r===4)&&u.stateNode.containerInfo===n)return;u=u.return}for(;o!==null;){if(u=Ia(o),u===null)return;if(r=u.tag,r===5||r===6||r===26||r===27){l=i=u;continue e}o=o.parentNode}}l=l.return}ss(function(){var h=i,b=ic(a),z=[];e:{var d=Ys.get(e);if(d!==void 0){var y=Ai,E=e;switch(e){case"keypress":if(Ei(a)===0)break e;case"keydown":case"keyup":y=Bh;break;case"focusin":E="focus",y=fc;break;case"focusout":E="blur",y=fc;break;case"beforeblur":case"afterblur":y=fc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":y=ms;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":y=Th;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":y=Gh;break;case Us:case Hs:case Bs:y=Ah;break;case qs:y=Qh;break;case"scroll":case"scrollend":y=zh;break;case"wheel":y=Zh;break;case"copy":case"cut":case"paste":y=Oh;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":y=vs;break;case"submit":y=wh;break;case"toggle":case"beforetoggle":y=Jh}var O=(t&4)!==0,J=!O&&(e==="scroll"||e==="scrollend"),m=O?d!==null?d+"Capture":null:d;O=[];for(var s=h,g;s!==null;){var S=s;if(g=S.stateNode,S=S.tag,S!==5&&S!==26&&S!==27||g===null||m===null||(S=xn(s,m),S!=null&&O.push(Pn(s,S,g))),J)break;s=s.return}0<O.length&&(d=new y(d,E,null,a,b),z.push({event:d,listeners:O}))}}if((t&7)===0){e:{if(y=e==="mouseover"||e==="pointerover",d=e==="mouseout"||e==="pointerout",y&&a!==nc&&(E=a.relatedTarget||a.fromElement)&&(Ia(E)||E[Nl]))break e;(d||y)&&(E=b.window===b?b:(y=b.ownerDocument)?y.defaultView||y.parentWindow:window,d?(y=a.relatedTarget||a.toElement,d=h,y=y?Ia(y):null,y!==null&&(J=w(y),O=y.tag,y!==J||O!==5&&O!==27&&O!==6)&&(y=null)):(d=null,y=h),d!==y&&(O=ms,S="onMouseLeave",m="onMouseEnter",s="mouse",(e==="pointerout"||e==="pointerover")&&(O=vs,S="onPointerLeave",m="onPointerEnter",s="pointer"),J=d==null?E:pn(d),g=y==null?E:pn(y),E=new O(S,s+"leave",d,a,b),E.target=J,E.relatedTarget=g,S=null,Ia(b)===h&&(O=new O(m,s+"enter",y,a,b),O.target=g,O.relatedTarget=J,S=O),J=S,O=d&&y?Xe(d,y,Pv):null,d!==null&&dm(z,E,d,O,!1),y!==null&&J!==null&&dm(z,J,y,O,!0)))}e:{if(d=h?pn(h):window,y=d.nodeName&&d.nodeName.toLowerCase(),y==="select"||y==="input"&&d.type==="file")var _=Ns;else if(Ss(d))if(Ts)_=lv;else{_=tv;var P=ev}else y=d.nodeName,!y||y.toLowerCase()!=="input"||d.type!=="checkbox"&&d.type!=="radio"?h&&lc(h.elementType)&&(_=Ns):_=av;if(_&&(_=_(e,h))){zs(z,_,a,b);break e}P&&P(e,d,h)}switch(P=h?pn(h):window,e){case"focusin":(Ss(P)||P.contentEditable==="true")&&(Dl=P,bc=h,_n=null);break;case"focusout":_n=bc=Dl=null;break;case"mousedown":pc=!0;break;case"contextmenu":case"mouseup":case"dragend":pc=!1,Ds(z,a,b);break;case"selectionchange":if(iv)break;case"keydown":case"keyup":Ds(z,a,b)}var U;if(mc)e:{switch(e){case"compositionstart":var L="onCompositionStart";break e;case"compositionend":L="onCompositionEnd";break e;case"compositionupdate":L="onCompositionUpdate";break e}L=void 0}else Ml?ps(e,a)&&(L="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(L="onCompositionStart");L&&(gs&&a.locale!=="ko"&&(Ml||L!=="onCompositionStart"?L==="onCompositionEnd"&&Ml&&(U=fs()):(Ta=b,oc="value"in Ta?Ta.value:Ta.textContent,Ml=!0)),P=Ou(h,L),0<P.length&&(L=new hs(L,e,null,a,b),z.push({event:L,listeners:P}),U?L.data=U:(U=xs(a),U!==null&&(L.data=U)))),(U=$h?Fh(e,a):Wh(e,a))&&(L=Ou(h,"onBeforeInput"),0<L.length&&(P=new hs("onBeforeInput","beforeinput",null,a,b),z.push({event:P,listeners:L}),P.data=U)),$v(z,e,h,a,b)}sm(z,t)})}function Pn(e,t,a){return{instance:e,listener:t,currentTarget:a}}function Ou(e,t){for(var a=t+"Capture",l=[];e!==null;){var n=e,i=n.stateNode;if(n=n.tag,n!==5&&n!==26&&n!==27||i===null||(n=xn(e,a),n!=null&&l.unshift(Pn(e,n,i)),n=xn(e,t),n!=null&&l.push(Pn(e,n,i))),e.tag===3)return l;e=e.return}return[]}function Pv(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function dm(e,t,a,l,n){for(var i=t._reactName,u=[];a!==null&&a!==l;){var o=a,r=o.alternate,h=o.stateNode;if(o=o.tag,r!==null&&r===l)break;o!==5&&o!==26&&o!==27||h===null||(r=h,n?(h=xn(a,i),h!=null&&u.unshift(Pn(a,h,r))):n||(h=xn(a,i),h!=null&&u.push(Pn(a,h,r)))),a=a.return}u.length!==0&&e.push({event:t,listeners:u})}var e1=/\r\n?/g,t1=/\u0000|\uFFFD/g;function mm(e){return(typeof e=="string"?e:""+e).replace(e1,`
`).replace(t1,"")}function hm(e,t){return t=mm(t),mm(e)===t}function ve(e,t,a,l,n,i){switch(a){case"children":if(typeof l=="string")t==="body"||t==="textarea"&&l===""||_l(e,l);else if(typeof l=="number"||typeof l=="bigint")t!=="body"&&_l(e,""+l);else return;break;case"className":zi(e,"class",l);break;case"tabIndex":zi(e,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":zi(e,a,l);break;case"style":os(e,l,i);return;case"data":if(t!=="object"){zi(e,"data",l);break}case"src":case"href":if(l===""&&(t!=="a"||a!=="href")){e.removeAttribute(a);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(a);break}l=Ni(l),e.setAttribute(a,l);break;case"action":case"formAction":if(typeof l=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(a==="formAction"?(t!=="input"&&ve(e,t,"name",n.name,n,null),ve(e,t,"formEncType",n.formEncType,n,null),ve(e,t,"formMethod",n.formMethod,n,null),ve(e,t,"formTarget",n.formTarget,n,null)):(ve(e,t,"encType",n.encType,n,null),ve(e,t,"method",n.method,n,null),ve(e,t,"target",n.target,n,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(a);break}l=Ni(l),e.setAttribute(a,l);break;case"onClick":l!=null&&(e.onclick=Jt);return;case"onScroll":l!=null&&W("scroll",e);return;case"onScrollEnd":l!=null&&W("scrollend",e);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(v(61));if(a=l.__html,a!=null){if(n.children!=null)throw Error(v(60));(i!=null?i.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"multiple":e.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":e.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){e.removeAttribute("xlink:href");break}a=Ni(l),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(a,l):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":l===!0?e.setAttribute(a,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(a,l):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?e.setAttribute(a,l):e.removeAttribute(a);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?e.removeAttribute(a):e.setAttribute(a,l);break;case"popover":W("beforetoggle",e),W("toggle",e),Si(e,"popover",l);break;case"xlinkActuate":ca(e,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":ca(e,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":ca(e,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":ca(e,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":ca(e,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":ca(e,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":ca(e,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":ca(e,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":ca(e,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":Si(e,"is",l);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=xh.get(a)||a,Si(e,a,l);else return}ne=!0}function ar(e,t,a,l,n,i){switch(a){case"style":os(e,l,i);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(v(61));if(a=l.__html,a!=null){if(n.children!=null)throw Error(v(60));(i!=null?i.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"children":if(typeof l=="string")_l(e,l);else if(typeof l=="number"||typeof l=="bigint")_l(e,""+l);else return;break;case"onScroll":l!=null&&W("scroll",e);return;case"onScrollEnd":l!=null&&W("scrollend",e);return;case"onClick":l!=null&&(e.onclick=Jt);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Ir.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(n=a.endsWith("Capture"),i=a.slice(2,n?a.length-7:void 0),t=e[ft]||null,t=t!=null?t[a]:null,typeof t=="function"&&e.removeEventListener(i,t,n),typeof l=="function")){typeof t!="function"&&t!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(i,l,n);break e}ne=!0,a in e?e[a]=l:l===!0?e.setAttribute(a,""):Si(e,a,l)}return}ne=!0}function et(e,t,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":W("error",e),W("load",e);var l=!1,n=!1,i;for(i in a)if(a.hasOwnProperty(i)){var u=a[i];if(u!=null)switch(i){case"src":l=!0;break;case"srcSet":n=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(v(137,t));default:ve(e,t,i,u,a,null)}}n&&ve(e,t,"srcSet",a.srcSet,a,null),l&&ve(e,t,"src",a.src,a,null);return;case"input":W("invalid",e);var o=i=u=n=null,r=null,h=null;for(l in a)if(a.hasOwnProperty(l)){var b=a[l];if(b!=null)switch(l){case"name":n=b;break;case"type":u=b;break;case"checked":r=b;break;case"defaultChecked":h=b;break;case"value":i=b;break;case"defaultValue":o=b;break;case"children":case"dangerouslySetInnerHTML":if(b!=null)throw Error(v(137,t));break;default:ve(e,t,l,b,a,null)}}ns(e,i,o,r,h,u,n,!1);return;case"select":W("invalid",e),l=u=i=null;for(n in a)if(a.hasOwnProperty(n)&&(o=a[n],o!=null))switch(n){case"value":i=o;break;case"defaultValue":u=o;break;case"multiple":l=o;default:ve(e,t,n,o,a,null)}t=i,a=u,e.multiple=!!l,t!=null?Al(e,!!l,t,!1):a!=null&&Al(e,!!l,a,!0);return;case"textarea":W("invalid",e),i=n=l=null;for(u in a)if(a.hasOwnProperty(u)&&(o=a[u],o!=null))switch(u){case"value":l=o;break;case"defaultValue":n=o;break;case"children":i=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(v(91));break;default:ve(e,t,u,o,a,null)}us(e,l,n,i);return;case"option":for(r in a)if(a.hasOwnProperty(r)&&(l=a[r],l!=null))switch(r){case"selected":e.selected=l&&typeof l!="function"&&typeof l!="symbol";break;default:ve(e,t,r,l,a,null)}return;case"dialog":W("beforetoggle",e),W("toggle",e),W("cancel",e),W("close",e);break;case"iframe":case"object":W("load",e);break;case"video":case"audio":for(l=0;l<In.length;l++)W(In[l],e);break;case"image":W("error",e),W("load",e);break;case"details":W("toggle",e);break;case"embed":case"source":case"link":W("error",e),W("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(h in a)if(a.hasOwnProperty(h)&&(l=a[h],l!=null))switch(h){case"children":case"dangerouslySetInnerHTML":throw Error(v(137,t));default:ve(e,t,h,l,a,null)}return;default:if(lc(t)){for(b in a)a.hasOwnProperty(b)&&(l=a[b],l!==void 0&&ar(e,t,b,l,a,void 0));return}}for(o in a)a.hasOwnProperty(o)&&(l=a[o],l!=null&&ve(e,t,o,l,a,null))}var a1={};function l1(e,t,a,l){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var n=null,i=null,u=null,o=null,r=null,h=null,b=null;for(y in a){var z=a[y];if(a.hasOwnProperty(y)&&z!=null)switch(y){case"checked":break;case"value":break;case"defaultValue":r=z;default:l.hasOwnProperty(y)||ve(e,t,y,null,l,z)}}for(var d in l){var y=l[d];if(z=a[d],l.hasOwnProperty(d)&&(y!=null||z!=null))switch(d){case"type":y!==z&&(ne=!0),i=y;break;case"name":y!==z&&(ne=!0),n=y;break;case"checked":y!==z&&(ne=!0),h=y;break;case"defaultChecked":y!==z&&(ne=!0),b=y;break;case"value":y!==z&&(ne=!0),u=y;break;case"defaultValue":y!==z&&(ne=!0),o=y;break;case"children":case"dangerouslySetInnerHTML":if(y!=null)throw Error(v(137,t));break;default:y!==z&&ve(e,t,d,y,l,z)}}tc(e,u,o,r,h,b,i,n);return;case"select":y=u=o=d=null;for(i in a)if(r=a[i],a.hasOwnProperty(i)&&r!=null)switch(i){case"value":break;case"multiple":y=r;default:l.hasOwnProperty(i)||ve(e,t,i,null,l,r)}for(n in l)if(i=l[n],r=a[n],l.hasOwnProperty(n)&&(i!=null||r!=null))switch(n){case"value":i!==r&&(ne=!0),d=i;break;case"defaultValue":i!==r&&(ne=!0),o=i;break;case"multiple":i!==r&&(ne=!0),u=i;default:i!==r&&ve(e,t,n,i,l,r)}t=o,a=u,l=y,d!=null?Al(e,!!a,d,!1):!!l!=!!a&&(t!=null?Al(e,!!a,t,!0):Al(e,!!a,a?[]:"",!1));return;case"textarea":y=d=null;for(o in a)if(n=a[o],a.hasOwnProperty(o)&&n!=null&&!l.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:ve(e,t,o,null,l,n)}for(u in l)if(n=l[u],i=a[u],l.hasOwnProperty(u)&&(n!=null||i!=null))switch(u){case"value":n!==i&&(ne=!0),d=n;break;case"defaultValue":n!==i&&(ne=!0),y=n;break;case"children":break;case"dangerouslySetInnerHTML":if(n!=null)throw Error(v(91));break;default:n!==i&&ve(e,t,u,n,l,i)}is(e,d,y);return;case"option":for(var E in a)if(d=a[E],a.hasOwnProperty(E)&&d!=null&&!l.hasOwnProperty(E))switch(E){case"selected":e.selected=!1;break;default:ve(e,t,E,null,l,d)}for(r in l)if(d=l[r],y=a[r],l.hasOwnProperty(r)&&d!==y&&(d!=null||y!=null))switch(r){case"selected":d!==y&&(ne=!0),e.selected=d&&typeof d!="function"&&typeof d!="symbol";break;default:ve(e,t,r,d,l,y)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var O in a)d=a[O],a.hasOwnProperty(O)&&d!=null&&!l.hasOwnProperty(O)&&ve(e,t,O,null,l,d);for(h in l)if(d=l[h],y=a[h],l.hasOwnProperty(h)&&d!==y&&(d!=null||y!=null))switch(h){case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(v(137,t));break;default:ve(e,t,h,d,l,y)}return;default:if(lc(t)){for(var J in a)d=a[J],a.hasOwnProperty(J)&&d!==void 0&&!l.hasOwnProperty(J)&&ar(e,t,J,void 0,l,d);for(b in l)d=l[b],y=a[b],!l.hasOwnProperty(b)||d===y||d===void 0&&y===void 0||ar(e,t,b,d,l,y);return}}for(var m in a)d=a[m],a.hasOwnProperty(m)&&d!=null&&!l.hasOwnProperty(m)&&ve(e,t,m,null,l,d);for(z in l)d=l[z],y=a[z],!l.hasOwnProperty(z)||d===y||d==null&&y==null||ve(e,t,z,d,l,y)}function vm(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function n1(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,a=performance.getEntriesByType("resource"),l=0;l<a.length;l++){var n=a[l],i=n.transferSize,u=n.initiatorType,o=n.duration;if(i&&o&&vm(u)){for(u=0,o=n.responseEnd,l+=1;l<a.length;l++){var r=a[l],h=r.startTime;if(h>o)break;var b=r.transferSize,z=r.initiatorType;b&&vm(z)&&(r=r.responseEnd,u+=b*(r<o?1:(o-h)/(r-h)))}if(--l,t+=8*(i+u)/(n.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var lr=null,nr=null;function ei(e){return e.nodeType===9?e:e.ownerDocument}function gm(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function ym(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function bm(e,t,a,l){return a=ei(a).createElement(e),a[$e]=l,a[ft]=t,et(a,e,t),Ve(a),a}function ir(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var ur=null;function i1(){var e=window.event;return e&&e.type==="popstate"?e===ur?!1:(ur=e,!0):(ur=null,!1)}var cr=typeof setTimeout=="function"?setTimeout:void 0,u1=typeof clearTimeout=="function"?clearTimeout:void 0,pm=typeof Promise=="function"?Promise:void 0,xm=typeof requestAnimationFrame=="function"?requestAnimationFrame:cr,c1=typeof queueMicrotask=="function"?queueMicrotask:typeof pm<"u"?function(e){return pm.resolve(null).then(e).catch(o1)}:cr;function o1(e){setTimeout(function(){throw e})}function Va(e){return e==="head"}function Sm(e,t){var a=t,l=0;do{var n=a.nextSibling;if(e.removeChild(a),n&&n.nodeType===8)if(a=n.data,a==="/$"||a==="/&"){if(l===0){e.removeChild(n),dn(t);return}l--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")l++;else if(a==="html")vr(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,vr(a);for(var i=a.firstChild;i;){var u=i.nextSibling,o=i.nodeName;i[bn]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&i.rel.toLowerCase()==="stylesheet"||a.removeChild(i),i=u}}else a==="body"&&vr(e.ownerDocument.body);a=n}while(a);dn(t)}function zm(e,t){var a=e;e=0;do{var l=a.nextSibling;if(a.nodeType===1?t?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(t?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),l&&l.nodeType===8)if(a=l.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=l}while(a)}function Nm(e,t,a){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,a!=null&&(e.style.viewTransitionClass=a),a=getComputedStyle(e),a.display==="inline"){if(t=e.getClientRects(),t.length===1)var l=1;else for(var n=l=0;n<t.length;n++){var i=t[n];0<i.width&&0<i.height&&l++}l===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+a.paddingTop,e.marginBottom="-"+a.paddingBottom)}}function Tm(e,t){e=e.style,t=t.style;var a=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(a=t.display,e.display=a==null||typeof a=="boolean"?"":a,a=t.margin,a!=null?e.margin=a:(a=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=a==null||typeof a=="boolean"?"":a,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function r1(e,t,a){return a=a.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=a.innerHeight&&e.left<=a.innerWidth}}function or(e){var t=e.getBoundingClientRect(),a=getComputedStyle(e);return r1(t,a,e)}function s1(e){return e.documentElement.clientHeight}function f1(e){this.addEventListener("load",e),this.addEventListener("error",e)}function d1(e,t,a,l,n,i,u,o,r){var h=t.nodeType===9?t:t.ownerDocument;try{var b=h.startViewTransition({update:function(){var d=h.defaultView,y=d.navigation&&d.navigation.transition,E=h.fonts.status;l();var O=[];if(E==="loaded"&&(s1(h),h.fonts.status==="loading"&&O.push(h.fonts.ready)),E=O.length,e!==null)for(var J=e.suspenseyImages,m=0,s=0;s<J.length;s++){var g=J[s];if(!g.complete){var S=g.getBoundingClientRect();if(0<S.bottom&&0<S.right&&S.top<d.innerHeight&&S.left<d.innerWidth){if(m+=Zm(g),m>Du){O.length=E;break}g=new Promise(f1.bind(g)),O.push(g)}}}if(0<O.length)return d=Promise.race([Promise.all(O),new Promise(function(_){return setTimeout(_,500)})]).then(n,n),(y?Promise.allSettled([y.finished,d]):d).then(i,i);if(n(),y)return y.finished.then(i,i);i()},types:a});h.__reactViewTransition=b;var z=[];return b.ready.then(function(){for(var d=h.documentElement.getAnimations({subtree:!0}),y=0;y<d.length;y++){var E=d[y],O=E.effect,J=O.pseudoElement;if(J!=null&&J.startsWith("::view-transition")){z.push(E),E=O.getKeyframes();for(var m=J=void 0,s=!0,g=0;g<E.length;g++){var S=E[g],_=S.width;if(J===void 0)J=_;else if(J!==_){s=!1;break}if(_=S.height,m===void 0)m=_;else if(m!==_){s=!1;break}delete S.width,delete S.height,S.transform==="none"&&delete S.transform}s&&J!==void 0&&m!==void 0&&(O.setKeyframes(E),s=getComputedStyle(O.target,O.pseudoElement),s.width!==J||s.height!==m)&&(s=E[0],s.width=J,s.height=m,s=E[E.length-1],s.width=J,s.height=m,O.setKeyframes(E))}}u()},function(d){h.__reactViewTransition===b&&(h.__reactViewTransition=null);try{if(typeof d=="object"&&d!==null)switch(d.name){case"InvalidStateError":(d.message==="View transition was skipped because document visibility state is hidden."||d.message==="Skipping view transition because document visibility state has become hidden."||d.message==="Skipping view transition because viewport size changed."||d.message==="Transition was aborted because of invalid state")&&(d=null)}d!==null&&r(d)}finally{l(),n(),u()}}),b.finished.finally(function(){for(var d=0;d<z.length;d++)z[d].cancel();h.__reactViewTransition===b&&(h.__reactViewTransition=null),o()}),b}catch{return l(),n(),u(),null}}function pl(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}pl.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:A({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},pl.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,a=e.getAnimations({subtree:!0}),l=[],n=0;n<a.length;n++){var i=a[n].effect;i!==null&&i.target===e&&i.pseudoElement===t&&l.push(a[n])}return l},pl.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Em(e){return{name:e,group:new pl("group",e),imagePair:new pl("image-pair",e),old:new pl("old",e),new:new pl("new",e)}}function _t(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}_t.prototype.addEventListener=function(e,t,a){var l=null,n=null;if(!(a!=null&&typeof a!="boolean"&&(l=a.signal||null,l!==null&&l.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var i=this._eventListeners;if(Am(i,e,t,a)===-1){var u=this,o=t;a!=null&&typeof a!="boolean"&&a.once===!0&&(o=function(r){u.removeEventListener(e,t,a),typeof t=="function"?t.call(this,r):t.handleEvent(r)}),l!==null&&(n=u.removeEventListener.bind(u,e,t,a),l.addEventListener("abort",n,{once:!0}),n=l.removeEventListener.bind(l,"abort",n)),l=un(a),i.push({type:e,listener:t,optionsOrUseCapture:a,attachedListener:o,cleanup:n}),x(this._fragmentFiber.child,!1,m1,e,o,l)}this._eventListeners=i}};function m1(e,t,a,l){return Z(e).addEventListener(t,a,l),!1}_t.prototype.removeEventListener=function(e,t,a){var l=this._eventListeners;if(l!==null&&(t=Am(l,e,t,a),t!==-1)){var n=l[t];a=n.attachedListener;var i=n.cleanup;n=un(n.optionsOrUseCapture),x(this._fragmentFiber.child,!1,h1,e,a,n),l.splice(t,1),i!==null&&i()}};function h1(e,t,a,l){return Z(e).removeEventListener(t,a,l),!1}function un(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function jm(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Am(e,t,a,l){if(e.length===0)return-1;l=jm(l);for(var n=0;n<e.length;n++){var i=e[n];if(i.type===t&&i.listener===a&&jm(i.optionsOrUseCapture)===l)return n}return-1}_t.prototype.dispatchEvent=function(e){var t=D(this._fragmentFiber);if(t===null)return!0;t=Z(t);var a=this._eventListeners;if(a!==null&&0<a.length||!e.bubbles){var l=t.nodeType===9?t.createComment(""):document.createTextNode("");if(a)for(var n=0;n<a.length;n++){var i=a[n];l.addEventListener(i.type,i.attachedListener,un(i.optionsOrUseCapture))}if(t.appendChild(l),e=l.dispatchEvent(e),a)for(n=0;n<a.length;n++)i=a[n],l.removeEventListener(i.type,i.attachedListener,un(i.optionsOrUseCapture));return t.removeChild(l),e}return t.dispatchEvent(e)},_t.prototype.focus=function(e){x(this._fragmentFiber.child,!0,_m,e,void 0,void 0)};function _m(e,t){return e.tag===6?!1:(e=Z(e),j1(e,t))}_t.prototype.focusLast=function(e){var t=[];x(this._fragmentFiber.child,!0,rr,t,void 0,void 0);for(var a=t.length-1;0<=a&&!_m(t[a],e);a--);};function rr(e,t){return t.push(e),!1}_t.prototype.blur=function(){var e=D(this._fragmentFiber);e!==null&&(e=Z(e),e=ei(e).activeElement,e!==null&&x(this._fragmentFiber.child,!1,v1,e,void 0,void 0))};function v1(e,t){return e.tag===6?!1:(e=Z(e),e===t||e.contains(t)?(t.blur(),!0):!1)}_t.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),x(this._fragmentFiber.child,!1,g1,e,void 0,void 0)};function g1(e,t){return e.tag===6||(e=Z(e),t.observe(e)),!1}_t.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),x(this._fragmentFiber.child,!1,y1,e,void 0,void 0);for(var a=t=0;a<Vt.length;a++){var l=Vt[a];l.fragmentInstance===this&&l.observer===e?e.unobserve(l.instance):Vt[t++]=l}Vt.length=t}};function y1(e,t){return e.tag===6||(e=Z(e),t.unobserve(e)),!1}var Vt=[],sr=!1;function b1(e,t,a){Vt.push({fragmentInstance:e,observer:t,instance:a}),sr||(sr=!0,A1(function(){sr=!1;var l=Vt;Vt=[];for(var n=0;n<l.length;n++){var i=l[n];i.observer.unobserve(i.instance)}}))}_t.prototype.getClientRects=function(){var e=[];return x(this._fragmentFiber.child,!1,p1,e,void 0,void 0),e};function p1(e,t){if(e.tag===6){e=e.stateNode;var a=e.ownerDocument.createRange();a.selectNodeContents(e),t.push.apply(t,a.getClientRects())}else e=Z(e),t.push.apply(t,e.getClientRects());return!1}_t.prototype.getRootNode=function(e){var t=D(this._fragmentFiber);return t===null?this:Z(t).getRootNode(e)},_t.prototype.compareDocumentPosition=function(e){var t=D(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];x(this._fragmentFiber.child,!1,rr,a,void 0,void 0);var l=Z(t);if(a.length===0){if(a=l,ge(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(a=t)}t=this._fragmentFiber;var n=l=a.compareDocumentPosition(e);return a===e?n=Node.DOCUMENT_POSITION_CONTAINS:l&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=ae(t)[1],a===null?n=Node.DOCUMENT_POSITION_PRECEDING:(e=Z(a).compareDocumentPosition(e),n=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),n|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=Z(a[0]),n=Z(a[a.length-1]);var i=ge(this._fragmentFiber)?t.parentElement:l;if(i==null)return Node.DOCUMENT_POSITION_DISCONNECTED;l=i.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,i=i.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY;var u=t.compareDocumentPosition(e),o=n.compareDocumentPosition(e),r=u&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=l&&i&&u&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,t=l&&t===e||i&&n===e||r||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!l&&t===e||!i&&n===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:u,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||x1(t,this._fragmentFiber,a[0],a[a.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function x1(e,t,a,l,n){var i=Ia(n);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!i)e:{for(;i!==null;){if(i.tag===7&&(i===t||i.alternate===t)){a=!0;break e}i=i.return}a=!1}return a}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(i===null)return i=n.ownerDocument,n===i||n===i.documentElement||n===i.body;e:{for(i=t,t=D(t);i!==null;){if(!(i.tag!==5&&i.tag!==3&&i.tag!==27||i!==t&&i.alternate!==t)){i=!0;break e}i=i.return}i=!1}return i}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!i)&&!(t=i===a)&&(t=Xe(a,i,rt),t===null?t=!1:(x(t,!0,nt,i,a),i=De,De=null,t=i!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!i)&&!(t=i===l)&&(t=Xe(l,i,rt),t===null?t=!1:(x(t,!0,at,i,l),i=De,_e=De=null,t=i!==null)),t):!1}function Om(e,t){var a=e.ownerDocument.createRange();a.selectNodeContents(e),e=a.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}_t.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(v(566));var t=[];x(this._fragmentFiber.child,!1,rr,t,void 0,void 0);var a=e!==!1;if(t.length===0){var l=ae(this._fragmentFiber);if(l=a?l[1]||l[0]||D(this._fragmentFiber):l[0]||l[1],l===null)return;if(l.tag===6){e=Z(l),Om(e,a);return}if(l=Z(l),l.nodeType!==9){if(l.nodeType===11){a="host"in l?l.host:null,a!==null&&a.scrollIntoView(e);return}l.scrollIntoView(e)}}for(l=a?t.length-1:0;l!==(a?-1:t.length);){var n=t[l];n.tag===6?(n=Z(n),Om(n,a)):Z(n).scrollIntoView(e),l+=a?-1:1}};function S1(e,t){return e=Z(e),Cm(e,t),!1}function Cm(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function Mm(e,t){var a=t._eventListeners;if(a!==null)for(var l=0;l<a.length;l++){var n=a[l];e.addEventListener(n.type,n.attachedListener,un(n.optionsOrUseCapture))}e.nodeType!==3&&(a=t._observers,a!==null&&a.forEach(function(i){for(var u=0,o=0;o<Vt.length;o++){var r=Vt[o];(r.fragmentInstance!==t||r.observer!==i||r.instance!==e)&&(Vt[u++]=r)}Vt.length=u,i.observe(e)}),Cm(e,t))}function z1(e,t){var a=t._eventListeners;if(a!==null)for(var l=0;l<a.length;l++){var n=a[l];e.removeEventListener(n.type,n.attachedListener,un(n.optionsOrUseCapture))}e.nodeType!==3&&(a=t._observers,a!==null&&a.forEach(function(i){typeof i.rootMargin=="string"?b1(t,i,e):i.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function fr(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var a=t;switch(t=t.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":fr(a),xi(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function N1(e,t,a,l){for(;e.nodeType===1;){var n=a;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!l&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(l){if(!e[bn])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==n.rel||e.getAttribute("href")!==(n.href==null||n.href===""?null:n.href)||e.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin)||e.getAttribute("title")!==(n.title==null?null:n.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(n.src==null?null:n.src)||e.getAttribute("type")!==(n.type==null?null:n.type)||e.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var i=n.name==null?null:""+n.name;if(n.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=Bt(e.nextSibling),e===null)break}return null}function T1(e,t,a){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Bt(e.nextSibling),e===null))return null;return e}function Dm(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Bt(e.nextSibling),e===null))return null;return e}function dr(e){return e.data==="$?"||e.data==="$~"}function mr(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function E1(e,t){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||a.readyState!=="loading")t();else{var l=function(){t(),a.removeEventListener("DOMContentLoaded",l)};a.addEventListener("DOMContentLoaded",l),e._reactRetry=l}}function Bt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var hr=null;function Rm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(t===0)return Bt(e.nextSibling);t--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||t++}e=e.nextSibling}return null}function Um(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(t===0)return e;t--}else a!=="/$"&&a!=="/&"||t++}e=e.previousSibling}return null}function j1(e,t){function a(){l=!0}if(e.ownerDocument.activeElement===e)return!0;var l=!1;try{e.ownerDocument.addEventListener("focus",a,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",a,!0)}return l}function A1(e){xm(function(){xm(function(t){return e(t)})})}function Hm(e,t,a){switch(t=ei(a),e){case"html":if(e=t.documentElement,!e)throw Error(v(452));return e;case"head":if(e=t.head,!e)throw Error(v(453));return e;case"body":if(e=t.body,!e)throw Error(v(454));return e;default:throw Error(v(451))}}function Bm(e,t,a){for(var l in a){var n=a[l];a.hasOwnProperty(l)&&n!=null&&ve(e,t,l,null,a1,n)}a.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Jt&&(e.onclick=null),xi(e)}function vr(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);xi(e)}var qt=new Map,qm=new Set;function ti(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var xa=Q.d;Q.d={f:_1,r:O1,D:C1,C:M1,L:D1,m:R1,X:H1,S:U1,M:B1};function _1(){var e=xa.f(),t=Nu();return e||t}function O1(e){var t=Tl(e);t!==null&&t.tag===5&&t.type==="form"?wf(t):xa.r(e)}var cn=typeof document>"u"?null:document;function Ym(e,t,a){var l=cn;if(l&&typeof t=="string"&&t){var n=Ot(t);n='link[rel="'+e+'"][href="'+n+'"]',typeof a=="string"&&(n+='[crossorigin="'+a+'"]'),qm.has(n)||(qm.add(n),e={rel:e,crossOrigin:a,href:t},l.querySelector(n)===null&&(t=l.createElement("link"),et(t,"link",e),Ve(t),l.head.appendChild(t)))}}function C1(e){xa.D(e),Ym("dns-prefetch",e,null)}function M1(e,t){xa.C(e,t),Ym("preconnect",e,t)}function D1(e,t,a){xa.L(e,t,a);var l=cn;if(l&&e&&t){var n='link[rel="preload"][as="'+Ot(t)+'"]';t==="image"&&a&&a.imageSrcSet?(n+='[imagesrcset="'+Ot(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(n+='[imagesizes="'+Ot(a.imageSizes)+'"]')):n+='[href="'+Ot(e)+'"]';var i=n;switch(t){case"style":i=on(e);break;case"script":i=rn(e)}if(!(qt.has(i)||(e=A({rel:"preload",href:t==="image"&&a&&a.imageSrcSet?void 0:e,as:t},a),qt.set(i,e),l.querySelector(n)!==null||t==="style"&&l.querySelector(ai(i))||t==="script"&&l.querySelector(li(i))))){var u=l.createElement("link");et(u,"link",e),t==="style"&&(u[pi]=!0,u.onload=u.onerror=function(){Fr(u)}),Ve(u),l.head.appendChild(u)}}}function R1(e,t){xa.m(e,t);var a=cn;if(a&&e){var l=t&&typeof t.as=="string"?t.as:"script",n='link[rel="modulepreload"][as="'+Ot(l)+'"][href="'+Ot(e)+'"]',i=n;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=rn(e)}if(!qt.has(i)&&(e=A({rel:"modulepreload",href:e},t),qt.set(i,e),a.querySelector(n)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(li(i)))return}l=a.createElement("link"),et(l,"link",e),Ve(l),a.head.appendChild(l)}}}function U1(e,t,a){xa.S(e,t,a);var l=cn;if(l&&e){var n=El(l).hoistableStyles,i=on(e);t=t||"default";var u=n.get(i);if(!u){var o={loading:0,preload:null};if(u=l.querySelector(ai(i)))o.loading=5;else{e=A({rel:"stylesheet",href:e,"data-precedence":t},a),(a=qt.get(i))&&gr(e,a);var r=u=l.createElement("link");Ve(r),et(r,"link",e),r._p=new Promise(function(h,b){r.onload=h,r.onerror=b}),r.addEventListener("load",function(){o.loading|=1}),r.addEventListener("error",function(){o.loading|=2}),o.loading|=4,Cu(u,t,l)}u={type:"stylesheet",instance:u,count:1,state:o},n.set(i,u)}}}function H1(e,t){xa.X(e,t);var a=cn;if(a&&e){var l=El(a).hoistableScripts,n=rn(e),i=l.get(n);i||(i=a.querySelector(li(n)),i||(e=A({src:e,async:!0},t),(t=qt.get(n))&&yr(e,t),i=a.createElement("script"),Ve(i),et(i,"link",e),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},l.set(n,i))}}function B1(e,t){xa.M(e,t);var a=cn;if(a&&e){var l=El(a).hoistableScripts,n=rn(e),i=l.get(n);i||(i=a.querySelector(li(n)),i||(e=A({src:e,async:!0,type:"module"},t),(t=qt.get(n))&&yr(e,t),i=a.createElement("script"),Ve(i),et(i,"link",e),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},l.set(n,i))}}function wm(e,t,a,l){var n=(n=Sa.current)?ti(n):null;if(!n)throw Error(v(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=on(a.href),t=El(n).hoistableStyles,l=t.get(a),l||(l={type:"style",instance:null,count:0,state:null},t.set(a,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=on(a.href);var i=El(n).hoistableStyles,u=i.get(e);if(u||(n=n.ownerDocument||n,u={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,u),(i=n.querySelector(ai(e)))?i._p||(u.instance=i,u.state.loading=5):(i=qt.get(e),i||(i={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},qt.set(e,i)),q1(n,e,i,u.state))),t&&l===null)throw Error(v(528,""));return u}if(t&&l!==null)throw Error(v(529,""));return null;case"script":return t=a.async,a=a.src,typeof a=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(a=rn(a),t=El(n).hoistableScripts,l=t.get(a),l||(l={type:"script",instance:null,count:0,state:null},t.set(a,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(v(444,e))}}function on(e){return'href="'+Ot(e)+'"'}function ai(e){return'link[rel="stylesheet"]['+e+"]"}function Lm(e){return A({},e,{"data-precedence":e.precedence,precedence:null})}function q1(e,t,a,l){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[pi]!==!0){l.loading=1;return}}else t=e.createElement("link"),t[pi]=!0,t.onload=t.onerror=Fr.bind(null,t),et(t,"link",a),Ve(t),e.head.appendChild(t);l.preload=t,t.addEventListener("load",function(){return l.loading|=1}),t.addEventListener("error",function(){return l.loading|=2})}function rn(e){return'[src="'+Ot(e)+'"]'}function li(e){return"script[async]"+e}function Gm(e,t,a){if(t.count++,t.instance===null)switch(t.type){case"style":var l=e.querySelector('style[data-href~="'+Ot(a.href)+'"]');if(l)return t.instance=l,Ve(l),l;var n=A({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return l=(e.ownerDocument||e).createElement("style"),Ve(l),et(l,"style",n),Cu(l,a.precedence,e),t.instance=l;case"stylesheet":n=on(a.href);var i=e.querySelector(ai(n));if(i)return t.state.loading|=4,t.instance=i,Ve(i),i;l=Lm(a),(n=qt.get(n))&&gr(l,n),i=(e.ownerDocument||e).createElement("link"),Ve(i);var u=i;return u._p=new Promise(function(o,r){u.onload=o,u.onerror=r}),et(i,"link",l),t.state.loading|=4,Cu(i,a.precedence,e),t.instance=i;case"script":return i=rn(a.src),(n=e.querySelector(li(i)))?(t.instance=n,Ve(n),n):(l=a,(n=qt.get(i))&&(l=A({},a),yr(l,n)),e=e.ownerDocument||e,n=e.createElement("script"),Ve(n),et(n,"link",l),e.head.appendChild(n),t.instance=n);case"void":return null;default:throw Error(v(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(l=t.instance,t.state.loading|=4,Cu(l,a.precedence,e));return t.instance}function Cu(e,t,a){for(var l=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),n=l.length?l[l.length-1]:null,i=n,u=0;u<l.length;u++){var o=l[u];if(o.dataset.precedence===t)i=o;else if(i!==n)break}i?i.parentNode.insertBefore(e,i.nextSibling):(t=a.nodeType===9?a.head:a,t.insertBefore(e,t.firstChild))}function gr(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function yr(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Mu=null;function Xm(e,t,a){if(Mu===null){var l=new Map,n=Mu=new Map;n.set(a,l)}else n=Mu,l=n.get(a),l||(l=new Map,n.set(a,l));if(l.has(e))return l;for(l.set(e,null),a=a.getElementsByTagName(e),n=0;n<a.length;n++){var i=a[n];if(!(i[bn]||i[$e]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var u=i.getAttribute(t)||"";u=e+u;var o=l.get(u);o?o.push(i):l.set(u,[i])}}return l}function br(e,t,a){e=e.ownerDocument||e,e.head.insertBefore(a,t==="title"?e.querySelector("head > title"):null)}function Y1(e,t,a){if(a===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Qm(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function Vm(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Zm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Km(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=Zm(t),e.suspenseyImages.push(t)),e=G1.bind(e),t.decode().then(e,e))}function w1(e,t,a,l){if(a.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var n=on(l.href),i=t.querySelector(ai(n));if(i){t=i._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=ni.bind(e),t.then(e,e)),a.state.loading|=4,a.instance=i,Ve(i);return}i=t.ownerDocument||t,l=Lm(l),(n=qt.get(n))&&gr(l,n),i=i.createElement("link"),Ve(i);var u=i;u._p=new Promise(function(o,r){u.onload=o,u.onerror=r}),et(i,"link",l),a.instance=i}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,t),(t=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=ni.bind(e),t.addEventListener("load",a),t.addEventListener("error",a))}}var Du=0;function L1(e,t){return e.stylesheets&&e.count===0&&Uu(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var l=setTimeout(function(){if(e.stylesheets&&Uu(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4+t);0<e.imgBytes&&Du===0&&(Du=62500*n1());var n=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Uu(e,e.stylesheets),e.unsuspend)){var i=e.unsuspend;e.unsuspend=null,i()}},(e.imgBytes>Du?50:800)+t);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(l),clearTimeout(n)}}:null}function Jm(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Uu(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function ni(){this.count--,Jm(this)}function G1(){this.imgCount--,Jm(this)}var Ru=null;function Uu(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Ru=new Map,t.forEach(X1,e),Ru=null,ni.call(e))}function X1(e,t){if(!(t.state.loading&4)){var a=Ru.get(e);if(a)var l=a.get(null);else{a=new Map,Ru.set(e,a);for(var n=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<n.length;i++){var u=n[i];(u.nodeName==="LINK"||u.getAttribute("media")!=="not all")&&(a.set(u.dataset.precedence,u),l=u)}l&&a.set(null,l)}n=t.instance,u=n.getAttribute("data-precedence"),i=a.get(u)||l,i===l&&a.set(null,n),a.set(u,n),this.count++,l=ni.bind(this),n.addEventListener("load",l),n.addEventListener("error",l),i?i.parentNode.insertBefore(n,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(n,e.firstChild)),t.state.loading|=4}}var sn={$$typeof:pe,Provider:null,Consumer:null,_currentValue:ia,_currentValue2:ia,_threadCount:0};function Q1(e,t,a,l,n,i,u,o,r){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Wu(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Wu(0),this.hiddenUpdates=Wu(null),this.identifierPrefix=l,this.onUncaughtError=n,this.onCaughtError=i,this.onRecoverableError=u,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=r,this.transitionTypes=null,this.incompleteTransitions=new Map}function km(e,t,a,l,n,i,u,o,r,h,b,z){return e=new Q1(e,t,a,u,r,h,b,z,o),t=1,i===!0&&(t|=24),i=dt(3,null,null,t),e.current=i,i.stateNode=e,t=Dc(),t.refCount++,e.pooledCache=t,t.refCount++,i.memoizedState={element:l,isDehydrated:a,cache:t},Bc(i),e}function $m(e){return e?(e=Hl,e):Hl}function Fm(e,t,a,l,n,i){n=$m(n),l.context===null?l.context=n:l.pendingContext=n,l=Da(t),l.payload={element:a},i=i===void 0?null:i,i!==null&&(l.callback=i),a=Ra(e,l,t),a!==null&&(gt(a,e,t),Hn(a,e,t))}function Wm(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function pr(e,t){Wm(e,t),(e=e.alternate)&&Wm(e,t)}function Im(e){if(e.tag===13||e.tag===31){var t=al(e,67108864);t!==null&&gt(t,e,67108864),pr(e,67108864)}}function Pm(e){if(e.tag===13||e.tag===31){var t=At();t=Iu(t);var a=al(e,t);a!==null&&gt(a,e,t),pr(e,t)}}var fn=!0;function V1(e,t,a,l){var n=C.T;C.T=null;var i=Q.p;try{Q.p=2,xr(e,t,a,l)}finally{Q.p=i,C.T=n}}function Z1(e,t,a,l){var n=C.T;C.T=null;var i=Q.p;try{Q.p=8,xr(e,t,a,l)}finally{Q.p=i,C.T=n}}function xr(e,t,a,l){if(fn){var n=Sr(l);if(n===null)tr(e,t,l,Hu,a),t0(e,l);else if(J1(n,e,t,a,l))l.stopPropagation();else if(t0(e,l),t&4&&-1<K1.indexOf(e)){for(;n!==null;){var i=Tl(n);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var u=Wa(i.pendingLanes);if(u!==0){var o=i;for(o.pendingLanes|=2,o.entangledLanes|=2;u;){var r=1<<31-xt(u);o.entanglements[1]|=r,u&=~r}la(i),(oe&6)===0&&(xu=bt()+500,Wn(0))}}break;case 31:case 13:o=al(i,2),o!==null&&gt(o,i,2),Nu(),pr(i,2)}if(i=Sr(l),i===null&&tr(e,t,l,Hu,a),i===n)break;n=i}n!==null&&l.stopPropagation()}else tr(e,t,l,null,a)}}function Sr(e){return e=ic(e),zr(e)}var Hu=null;function zr(e){if(Hu=null,e=Ia(e),e!==null){var t=w(e);if(t===null)e=null;else{var a=t.tag;if(a===13){if(e=k(t),e!==null)return e;e=null}else if(a===31){if(e=Me(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Hu=e,null}function e0(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(nh()){case Yr:return 2;case wr:return 8;case hi:case ih:return 32;case Lr:return 268435456;default:return 32}default:return 32}}var Nr=!1,Za=null,Ka=null,Ja=null,ii=new Map,ui=new Map,ka=[],K1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function t0(e,t){switch(e){case"focusin":case"focusout":Za=null;break;case"dragenter":case"dragleave":Ka=null;break;case"mouseover":case"mouseout":Ja=null;break;case"pointerover":case"pointerout":ii.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":ui.delete(t.pointerId)}}function ci(e,t,a,l,n,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:a,eventSystemFlags:l,nativeEvent:i,targetContainers:[n]},t!==null&&(t=Tl(t),t!==null&&Im(t)),e):(e.eventSystemFlags|=l,t=e.targetContainers,n!==null&&t.indexOf(n)===-1&&t.push(n),e)}function J1(e,t,a,l,n){switch(t){case"focusin":return Za=ci(Za,e,t,a,l,n),!0;case"dragenter":return Ka=ci(Ka,e,t,a,l,n),!0;case"mouseover":return Ja=ci(Ja,e,t,a,l,n),!0;case"pointerover":var i=n.pointerId;return ii.set(i,ci(ii.get(i)||null,e,t,a,l,n)),!0;case"gotpointercapture":return i=n.pointerId,ui.set(i,ci(ui.get(i)||null,e,t,a,l,n)),!0}return!1}function a0(e){var t=Ia(e.target);if(t!==null){var a=w(t);if(a!==null){if(t=a.tag,t===13){if(t=k(a),t!==null){e.blockedOn=t,Jr(e.priority,function(){Pm(a)});return}}else if(t===31){if(t=Me(a),t!==null){e.blockedOn=t,Jr(e.priority,function(){Pm(a)});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Bu(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=Sr(e.nativeEvent);if(a===null){a=e.nativeEvent;var l=new a.constructor(a.type,a);nc=l,a.target.dispatchEvent(l),nc=null}else return t=Tl(a),t!==null&&Im(t),e.blockedOn=a,!1;t.shift()}return!0}function l0(e,t,a){Bu(e)&&a.delete(t)}function k1(){Nr=!1,Za!==null&&Bu(Za)&&(Za=null),Ka!==null&&Bu(Ka)&&(Ka=null),Ja!==null&&Bu(Ja)&&(Ja=null),ii.forEach(l0),ui.forEach(l0)}function qu(e,t){e.blockedOn===t&&(e.blockedOn=null,Nr||(Nr=!0,p.unstable_scheduleCallback(p.unstable_NormalPriority,k1)))}var Yu=null;function n0(e){Yu!==e&&(Yu=e,p.unstable_scheduleCallback(p.unstable_NormalPriority,function(){Yu===e&&(Yu=null);for(var t=0;t<e.length;t+=3){var a=e[t],l=e[t+1],n=e[t+2];if(typeof l!="function"){if(zr(l||a)===null)continue;break}var i=Tl(a);i!==null&&(e.splice(t,3),t-=3,lo(i,{pending:!0,data:n,method:a.method,action:l},l,n))}}))}function dn(e){function t(r){return qu(r,e)}Za!==null&&qu(Za,e),Ka!==null&&qu(Ka,e),Ja!==null&&qu(Ja,e),ii.forEach(t),ui.forEach(t);for(var a=0;a<ka.length;a++){var l=ka[a];l.blockedOn===e&&(l.blockedOn=null)}for(;0<ka.length&&(a=ka[0],a.blockedOn===null);)a0(a),a.blockedOn===null&&ka.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(l=0;l<a.length;l+=3){var n=a[l],i=a[l+1],u=n[ft]||null;if(typeof i=="function")u||n0(a);else if(u){var o=null;if(i&&i.hasAttribute("formAction")){if(n=i,u=i[ft]||null)o=u.formAction;else if(zr(n)!==null)continue}else o=u.action;typeof o=="function"?a[l+1]=o:(a.splice(l,3),l-=3),n0(a)}}}function i0(){function e(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(u){return n=u})},focusReset:"manual",scroll:"manual"})}function t(){n!==null&&(n(),n=null),l||setTimeout(a,20)}function a(){if(!l&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,n=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(a,100),function(){l=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),n!==null&&(n(),n=null)}}}function Tr(e){this._internalRoot=e}wu.prototype.render=Tr.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(v(409));var a=t.current,l=At();Fm(a,l,e,t,null,null)},wu.prototype.unmount=Tr.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Fm(e.current,2,null,e,null,null),Nu(),t[Nl]=null}};function wu(e){this._internalRoot=e}wu.prototype.unstable_scheduleHydration=function(e){if(e){var t=Kr();e={blockedOn:null,target:e,priority:t};for(var a=0;a<ka.length&&t!==0&&t<ka[a].priority;a++);ka.splice(a,0,e),a===0&&a0(e)}};var u0=N.version;if(u0!=="19.3.1")throw Error(v(527,u0,"19.3.1"));Q.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(v(188)):(e=Object.keys(e).join(","),Error(v(268,e)));return e=ze(t),e=e!==null?M(e):null,e=e===null?null:e.stateNode,e};var $1={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:C,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Lu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Lu.isDisabled&&Lu.supportsFiber)try{vn=Lu.inject($1),pt=Lu}catch{}}return ri.createRoot=function(e,t){if(!B(e))throw Error(v(299));var a=!1,l="",n=$f,i=Ff,u=Wf;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(l=t.identifierPrefix),t.onUncaughtError!==void 0&&(n=t.onUncaughtError),t.onCaughtError!==void 0&&(i=t.onCaughtError),t.onRecoverableError!==void 0&&(u=t.onRecoverableError)),t=km(e,1,!1,null,null,a,l,null,n,i,u,i0),e[Nl]=t.current,er(e),new Tr(t)},ri.hydrateRoot=function(e,t,a){if(!B(e))throw Error(v(299));var l=!1,n="",i=$f,u=Ff,o=Wf,r=null;return a!=null&&(a.unstable_strictMode===!0&&(l=!0),a.identifierPrefix!==void 0&&(n=a.identifierPrefix),a.onUncaughtError!==void 0&&(i=a.onUncaughtError),a.onCaughtError!==void 0&&(u=a.onCaughtError),a.onRecoverableError!==void 0&&(o=a.onRecoverableError),a.formState!==void 0&&(r=a.formState)),t=km(e,1,!0,t,a??null,l,n,r,i,u,o,i0),t.context=$m(null),a=t.current,l=At(),l=Iu(l),n=Da(l),n.callback=null,Ra(a,n,l),a=l,t.current.lanes=a,yn(t,a),la(t),e[Nl]=t.current,er(e),new wu(t)},ri.version="19.3.1",ri}var g0;function cg(){if(g0)return Ar.exports;g0=1;function p(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(p)}catch(N){console.error(N)}}return p(),Ar.exports=ug(),Ar.exports}var og=cg();/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rg=p=>p==null?void 0:p.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function sg(p,N,H=[]){if(N==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:rg(p),size:24,node:N,...H.length>0?{aliases:H}:{}}}/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fg=p=>{let N="",H=!1;for(const v of p){if(v==="-"||v==="_"||v<=" "){H=N.length>0;continue}N.length===0?N+=v.toLowerCase():N+=H?v.toUpperCase():v,H=!1}return N};/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dg=p=>{const N=fg(p);return N.charAt(0).toUpperCase()+N.slice(1)};/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rr=(...p)=>p.filter((N,H,v)=>!!N&&N.trim()!==""&&v.indexOf(N)===H).join(" ").trim();/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xl={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function Mr(p){return p!=null}function mg(p,N={}){var D,ge;const H=N.attributeNames??{},v=ae=>H[ae]??ae,B=p.size??p.width??xl.width,w=p.size??p.height??xl.height,k=((D=p.aliases)==null?void 0:D.filter(ae=>typeof ae=="string"&&ae.trim()!=="").map(ae=>`lucide-${ae}`))??[],Me=[...p.name?[`lucide-${p.name}`]:[],...k],ue=((ge=N.className)==null?void 0:ge.split(" ").filter(Boolean))??[],ze=N.includeDefaultClasses===!1?Rr(...ue):Rr("lucide",...Me,...ue),M=N.absoluteStrokeWidth?Number(N.strokeWidth??xl["stroke-width"])*Number(p.size??p.width??xl.width)/Number(N.size??N.width??xl.width):N.strokeWidth??xl["stroke-width"];return["svg",{...Object.entries(xl).reduce((ae,[se,Z])=>(ae[v(se)]=Z,ae),{}),..."color"in N&&N.color&&{[v("stroke")]:N.color},..."size"in N&&Mr(N.size)&&{[v("width")]:N.size,[v("height")]:N.size},..."width"in N&&Mr(N.width)&&{[v("width")]:N.width},..."height"in N&&Mr(N.height)&&{[v("height")]:N.height},[v("stroke-width")]:M,...ze&&{[v("class")]:ze},[v("viewBox")]:`0 0 ${B} ${w}`,...N.hasA11yProp===!1?{[v("aria-hidden")]:"true"}:{},..."attributes"in N&&N.attributes},p.node.map(ae=>{const[se,Z,De]=ae,_e=N.nonScalingStroke?{[v("vector-effect")]:"non-scaling-stroke",...Z}:Z;return De?[se,_e,De]:[se,_e]})]}/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function hg(p,N={}){return mg(p,{...N,attributeNames:{...N.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vg=p=>{for(const N in p)if(N.startsWith("aria-")||N==="role"||N==="title")return!0;return!1},gg=ie.createContext({}),yg=()=>ie.useContext(gg),bg=ie.forwardRef(({color:p,size:N,width:H,height:v,strokeWidth:B,absoluteStrokeWidth:w,nonScalingStroke:k,className:Me="",children:ue,iconNode:ze=[],icon:M={node:ze,aliases:[],size:24},...x},D)=>{const{size:ge=24,strokeWidth:ae=2,absoluteStrokeWidth:se=!1,nonScalingStroke:Z=!1,color:De="currentColor",className:_e=""}=yg()??{},nt=!!ue||vg(x),[at,rt,Xe=[]]=hg(M,{color:p??De,width:H??N??ge,height:v??N??ge,strokeWidth:B??ae,absoluteStrokeWidth:w??se,nonScalingStroke:k??Z,className:Rr(_e,Me),hasA11yProp:nt,attributes:x});return ie.createElement(at,{ref:D,...rt},[...Xe.map(([A,R])=>ie.createElement(A,R)),...Array.isArray(ue)?ue:[ue]])});/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function re(p,N=[],H=[]){const v=typeof p=="string"?sg(p,N,H):p,B=ie.forwardRef(({className:w,...k},Me)=>ie.createElement(bg,{ref:Me,icon:v,className:w,...k}));return v.name&&(B.displayName=dg(v.name)),B}/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S0={name:"arrow-down",size:24,node:[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]]};S0.node;const pg=re(S0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z0={name:"arrow-right",size:24,node:[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]};z0.node;const xg=re(z0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N0={name:"arrow-up",size:24,node:[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]]};N0.node;const Sg=re(N0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T0={name:"book-bookmark",size:24,node:[["path",{d:"M10 2v7.751a.25.25 0 00.407.195l2.28-1.834a.5.5 0 01.627 0l2.28 1.834A.25.25 0 0016 9.751V2",key:"x9x4jl"}],["path",{d:"M4 19.5v-15A2.5 2.5 0 016.5 2H19a1 1 0 011 1v18a1 1 0 01-1 1H6.5a1 1 0 010-5H20",key:"1889un"}]],aliases:["book-marked"]};T0.node;const zg=re(T0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E0={name:"book-open",size:24,node:[["path",{d:"M12 5v16",key:"1f6ucr"}],["path",{d:"M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z",key:"1fyvmf"}]]};E0.node;const Xu=re(E0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j0={name:"bookmark",size:24,node:[["path",{d:"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z",key:"oz39mx"}]]};j0.node;const Ng=re(j0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A0={name:"check",size:24,node:[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]};A0.node;const Tg=re(A0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _0={name:"chevron-left",size:24,node:[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]};_0.node;const Eg=re(_0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const O0={name:"chevron-right",size:24,node:[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]};O0.node;const C0=re(O0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M0={name:"circle-check-big",size:24,node:[["path",{d:"M21.801 10A10 10 0 1 1 17 3.335",key:"yps3ct"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]],aliases:["check-circle"]};M0.node;const jg=re(M0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D0={name:"circle-check",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m16 9-5.5 5.5L8 12",key:"xofnsj"}]],aliases:["check-circle-2"]};D0.node;const Ag=re(D0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R0={name:"circle-exclamation-point",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]],aliases:["alert-circle","circle-alert"]};R0.node;const _g=re(R0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U0={name:"external-link",size:24,node:[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]};U0.node;const si=re(U0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H0={name:"eye",size:24,node:[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]};H0.node;const Og=re(H0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B0={name:"film",size:24,node:[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M7 3v18",key:"bbkbws"}],["path",{d:"M3 7.5h4",key:"zfgn84"}],["path",{d:"M3 12h18",key:"1i2n21"}],["path",{d:"M3 16.5h4",key:"1230mu"}],["path",{d:"M17 3v18",key:"in4fa5"}],["path",{d:"M17 7.5h4",key:"myr1c1"}],["path",{d:"M17 16.5h4",key:"go4c1d"}]]};B0.node;const Cg=re(B0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q0={name:"globe",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]]};q0.node;const Y0=re(q0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w0={name:"graduation-cap",size:24,node:[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",key:"j76jl0"}],["path",{d:"M22 10v6",key:"1lu8f3"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5",key:"1r8lef"}]]};w0.node;const Mg=re(w0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L0={name:"heart-handshake",size:24,node:[["path",{d:"M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676.6.6 0 0 1-.818.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.535 5.362a2 2 0 0 0 2.879.052 2.12 2.12 0 0 0-.004-3 2.124 2.124 0 1 0 3-3 2.124 2.124 0 0 0 3.004 0 2 2 0 0 0 0-2.828l-1.881-1.882a2.41 2.41 0 0 0-3.409 0l-1.71 1.71a2 2 0 0 1-2.828 0 2 2 0 0 1 0-2.828l2.823-2.762",key:"17lmqv"}]]};L0.node;const Ur=re(L0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G0={name:"heart",size:24,node:[["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",key:"mvr1a0"}]]};G0.node;const Dr=re(G0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const X0={name:"house",size:24,node:[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"r6nss1"}]],aliases:["home"]};X0.node;const Dg=re(X0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q0={name:"landmark",size:24,node:[["path",{d:"M10 18v-7",key:"wt116b"}],["path",{d:"M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z",key:"yxxwt6"}],["path",{d:"M14 18v-7",key:"vav6t3"}],["path",{d:"M18 18v-7",key:"aexdmj"}],["path",{d:"M3 22h18",key:"8prr45"}],["path",{d:"M6 18v-7",key:"1ivflk"}]]};Q0.node;const Rg=re(Q0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V0={name:"map-pin",size:24,node:[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]]};V0.node;const y0=re(V0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z0={name:"menu",size:24,node:[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]]};Z0.node;const Ug=re(Z0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K0={name:"message-square",size:24,node:[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",key:"18887p"}]]};K0.node;const Hg=re(K0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J0={name:"newspaper",size:24,node:[["path",{d:"M15 18h-5",key:"95g1m2"}],["path",{d:"M18 14h-8",key:"sponae"}],["path",{d:"M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2",key:"39pd36"}],["rect",{width:"8",height:"4",x:"10",y:"6",rx:"1",key:"aywv1n"}]]};J0.node;const b0=re(J0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k0={name:"send",size:24,node:[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]]};k0.node;const Bg=re(k0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $0={name:"shopping-bag",size:24,node:[["path",{d:"M16 10a4 4 0 0 1-8 0",key:"1ltviw"}],["path",{d:"M3.103 6.034h17.794",key:"awc11p"}],["path",{d:"M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z",key:"o988cm"}]]};$0.node;const F0=re($0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W0={name:"sparkles",size:24,node:[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],aliases:["stars"]};W0.node;const Gu=re(W0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I0={name:"target",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]]};I0.node;const qg=re(I0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P0={name:"users-round",size:24,node:[["path",{d:"M18 21a8 8 0 0 0-16 0",key:"3ypg7q"}],["circle",{cx:"10",cy:"8",r:"5",key:"o932ke"}],["path",{d:"M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3",key:"10s06x"}]],aliases:["users-2"]};P0.node;const Yg=re(P0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eh={name:"x",size:24,node:[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]};eh.node;const wg=re(eh);function Lg(){const[p,N]=ie.useState(!1),[H,v]=ie.useState(!1);ie.useEffect(()=>{const k=()=>{v(window.scrollY>80)};return k(),window.addEventListener("scroll",k,{passive:!0}),()=>window.removeEventListener("scroll",k)},[]);const B=H||p,w=[{name:"Inicio",href:"#inicio"},{name:"Nosotros",href:"#nosotros"},{name:"Patrimonio",href:"#patrimonio"},{name:"Cultura",href:"#cultura"},{name:"Impacto Social",href:"#impacto"},{name:"Librería",href:"#libreria"},{name:"Colabora",href:"#colabora"},{name:"Contacto",href:"#contacto"}];return c.jsxs("header",{className:`navbar-wrapper ${B?"is-solid":"is-overlay"}`,children:[B&&c.jsx("div",{className:"inca-pattern-border"}),c.jsxs("div",{className:"container nav-content",children:[c.jsxs("a",{href:"#inicio",className:"brand-logo",children:[c.jsx("div",{className:"brand-icon",children:c.jsx(Xu,{size:24,color:"#fff"})}),c.jsxs("div",{className:"brand-texts",children:[c.jsx("span",{className:"brand-title font-display",children:"BIBLIOTECA INCA"}),c.jsx("span",{className:"brand-sub",children:"Instituto de Cultura Andina"})]})]}),c.jsxs("nav",{className:"desktop-menu",children:[w.map(k=>c.jsx("a",{href:k.href,className:"nav-link",children:k.name},k.name)),c.jsxs("a",{href:"#colabora",className:"btn btn-primary nav-cta",children:[c.jsx(Ur,{size:16}),c.jsx("span",{children:"Apoyar Legado"})]})]}),c.jsx("button",{className:"mobile-toggle",onClick:()=>N(!p),"aria-label":"Abrir menú",children:p?c.jsx(wg,{size:26}):c.jsx(Ug,{size:26})})]}),p&&c.jsx("div",{className:"mobile-menu",children:c.jsxs("div",{className:"mobile-links",children:[w.map(k=>c.jsx("a",{href:k.href,className:"mobile-link",onClick:()=>N(!1),children:k.name},k.name)),c.jsxs("a",{href:"#colabora",className:"btn btn-primary",style:{marginTop:"1rem",width:"100%"},onClick:()=>N(!1),children:[c.jsx(Ur,{size:18}),c.jsx("span",{children:"Colaborar con la Biblioteca"})]})]})}),c.jsx("style",{children:`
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
          gap: 1.35rem;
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
        .nav-link:hover {
          color: var(--primary-andina);
        }
        .is-overlay .nav-link:hover {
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
      `})]})}const mn=[{id:1,location:"Cochabamba · Bolivia",titleLine1:"BIBLIOTECA",titleLine2:"INCA",cardTitle:`BIBLIOTECA
INCA`,description:"Más de cuatro décadas custodiando el pensamiento, la literatura y la memoria viva de las culturas andinas desde el corazón de Bolivia.",ctaText:"EXPLORAR PATRIMONIO",ctaHref:"#patrimonio",image:"https://images.unsplash.com/photo-1513705215874-6888a1801116?auto=format&fit=crop&w=1600&q=85"},{id:2,location:"Archivo Histórico · +300.000 Ejemplares",titleLine1:"MEMORIA",titleLine2:"ANDINA",cardTitle:`MEMORIA
ANDINA`,description:"Colecciones únicas de historia, filosofía, arte y letras reunidas para investigadores, estudiantes y amantes del libro latinoamericano.",ctaText:"NUESTRA HISTORIA",ctaHref:"#nosotros",image:"https://images.unsplash.com/photo-1572376819224-abcd703bf2bc?auto=format&fit=crop&w=1600&q=85"},{id:3,location:"6 Naciones · Bolivia, Perú, Ecuador, Colombia, Venezuela y Chile",titleLine1:"LEGADO",titleLine2:"CONTINENTAL",cardTitle:`LEGADO
CONTINENTAL`,description:"Un puente bibliográfico entre seis repúblicas hermanas, reconocido internacionalmente por el proyecto LARRP y universidades del mundo.",ctaText:"VER COLECCIÓN",ctaHref:"#patrimonio",image:"https://images.unsplash.com/photo-1770131748972-b1a08d57efbc?auto=format&fit=crop&w=1600&q=85"},{id:4,location:"Cine, Libros y Diálogo · El Frutillar",titleLine1:"CULTURA",titleLine2:"VIVA",cardTitle:`CULTURA
VIVA`,description:"Proyecciones cinematográficas, presentaciones de autores, encuentros de periodistas y actividades inmersivas abiertas a la comunidad.",ctaText:"ACTIVIDADES CULTURALES",ctaHref:"#cultura",image:"https://images.unsplash.com/photo-1762791111002-6e5f5544df0f?auto=format&fit=crop&w=1600&q=85"},{id:5,location:"Fundación 1985 · Don Alfredo Montalvo",titleLine1:"FUTURO",titleLine2:"COMPARTIDO",cardTitle:`FUTURO
COMPARTIDO`,description:"Súmate mediante alianzas institucionales, voluntariado o donaciones para preservar y digitalizar este tesoro cultural para nuevas generaciones.",ctaText:"APOYAR EL LEGADO",ctaHref:"#colabora",image:"https://images.unsplash.com/photo-1769092992534-f2d0210162b9?auto=format&fit=crop&w=1600&q=85"}],p0=6e3,x0=780;function Gg(){const[p,N]=ie.useState(0),[H,v]=ie.useState(0),[B,w]=ie.useState(null),[k,Me]=ie.useState(!1),ue=ie.useRef(null),ze=ie.useRef(null),M=ie.useRef(new Map),x=ie.useRef(new Map),D=ie.useRef("next"),ge=ie.useRef(!1),ae=ie.useRef(null),se=mn.length,Z=mn[p],De=mn[H],_e=ie.useMemo(()=>{const A=[];for(let R=1;R<se;R+=1)A.push(mn[(p+R)%se]);return A},[p,se]),nt=ie.useCallback((A,R="next")=>{if(A===p||ge.current)return;D.current=R;const Le=ue.current,ye=mn[A],Re=M.current.get(ye.id),Ue=new Map;M.current.forEach((Qe,pe)=>{Qe&&Ue.set(pe,Qe.getBoundingClientRect())}),x.current=Ue;let st=null;if(Le&&Re){const Qe=Le.getBoundingClientRect(),pe=Re.getBoundingClientRect();pe.width>0&&pe.height>0&&(st={top:pe.top-Qe.top,left:pe.left-Qe.left,width:pe.width,height:pe.height,heroWidth:Qe.width,heroHeight:Qe.height})}ge.current=!0,w({id:ye.id,targetIndex:A,image:ye.image,title:ye.titleLine1,startRect:st,key:`${ye.id}-${Date.now()}`}),N(A)},[p]),at=ie.useCallback(()=>{nt((p+1)%se,"next")},[p,se,nt]),rt=ie.useCallback(()=>{nt((p-1+se)%se,"prev")},[p,se,nt]);ie.useEffect(()=>{if(k)return;const A=setInterval(()=>{at()},p0);return()=>clearInterval(A)},[at,k]),ie.useLayoutEffect(()=>{if(!B||!ze.current)return;const A=ze.current,{startRect:R,targetIndex:Le}=B;let ye;R?ye=A.animate([{top:`${R.top}px`,left:`${R.left}px`,width:`${R.width}px`,height:`${R.height}px`,borderRadius:"14px",boxShadow:"0 24px 45px rgba(0,0,0,0.55)"},{top:"0px",left:"0px",width:`${R.heroWidth}px`,height:`${R.heroHeight}px`,borderRadius:"0px",boxShadow:"0 0 0 rgba(0,0,0,0)"}],{duration:x0,easing:"cubic-bezier(0.65, 0, 0.35, 1)",fill:"forwards"}):ye=A.animate([{opacity:0,transform:"scale(1.06)"},{opacity:1,transform:"scale(1)"}],{duration:620,easing:"cubic-bezier(0.22, 1, 0.36, 1)",fill:"forwards"});const Re=()=>{v(Le),ae.current=requestAnimationFrame(()=>{w(null),ge.current=!1})};return ye.onfinish=Re,()=>{ae.current&&cancelAnimationFrame(ae.current),ye.cancel()}},[B]),ie.useLayoutEffect(()=>{const A=x.current;!A||A.size===0||(_e.forEach((R,Le)=>{const ye=M.current.get(R.id);if(!ye)return;const Re=A.get(R.id);if(Re){const Ue=ye.getBoundingClientRect(),st=Re.left-Ue.left,Qe=Re.top-Ue.top;(Math.abs(st)>1||Math.abs(Qe)>1)&&ye.animate([{transform:`translate3d(${st}px, ${Qe}px, 0)`},{transform:"translate3d(0, 0, 0)"}],{duration:x0-40,easing:"cubic-bezier(0.65, 0, 0.35, 1)"})}else{const Ue=D.current==="prev"?"-36px":"56px";ye.animate([{opacity:0,transform:`translate3d(${Ue}, 0, 0) scale(0.92)`},{opacity:1,transform:"translate3d(0, 0, 0) scale(1)"}],{duration:650,delay:140,easing:"cubic-bezier(0.22, 1, 0.36, 1)",fill:"both"})}}),x.current=new Map)},[_e]);const Xe=String(p+1).padStart(2,"0");return c.jsxs("section",{id:"inicio",ref:ue,className:"cover-hero","aria-label":"Portada Biblioteca Inca",children:[c.jsx("div",{className:"cover-progress-track","aria-hidden":"true",children:c.jsx("div",{className:`cover-progress-bar ${k?"is-paused":""}`,style:{animationDuration:`${p0}ms`}},`progress-${Z.id}`)}),c.jsxs("div",{className:"cover-bg-layer",children:[c.jsx("img",{src:De.image,alt:`${De.titleLine1} ${De.titleLine2}`,className:"cover-bg-img",loading:"eager",decoding:"async"}),c.jsx("div",{className:"cover-bg-scrim"})]}),B&&c.jsxs("div",{ref:ze,className:"cover-expanding-layer","aria-hidden":"true",children:[c.jsx("img",{src:B.image,alt:"",className:"cover-bg-img",loading:"eager"}),c.jsx("div",{className:"cover-bg-scrim"})]},B.key),c.jsxs("div",{className:"container cover-stage",children:[c.jsxs("div",{className:"cover-left",children:[c.jsxs("div",{className:"cover-eyebrow-wrap",children:[c.jsx("span",{className:"cover-accent-line"}),c.jsx("p",{className:"cover-location",children:Z.location})]}),c.jsxs("h1",{className:"cover-title",children:[c.jsx("span",{className:"cover-title-line",children:Z.titleLine1}),c.jsx("span",{className:"cover-title-line",children:Z.titleLine2})]}),c.jsx("p",{className:"cover-desc",children:Z.description}),c.jsxs("div",{className:"cover-cta-row",children:[c.jsx("a",{href:Z.ctaHref,className:"cover-icon-btn","aria-label":"Guardar o explorar",children:c.jsx(Ng,{size:16,fill:"currentColor"})}),c.jsx("a",{href:Z.ctaHref,className:"cover-pill-btn",children:Z.ctaText})]})]},`content-${Z.id}`),c.jsxs("div",{className:"cover-right",onMouseEnter:()=>Me(!0),onMouseLeave:()=>Me(!1),children:[c.jsx("div",{className:"cover-cards-track",children:_e.map(A=>c.jsxs("button",{type:"button",ref:R=>{R?M.current.set(A.id,R):M.current.delete(A.id)},className:"cover-card",onClick:()=>nt(mn.findIndex(R=>R.id===A.id),"next"),"aria-label":`Ver ${A.titleLine1} ${A.titleLine2}`,children:[c.jsx("img",{src:A.image,alt:`${A.titleLine1} ${A.titleLine2}`,className:"cover-card-img",loading:"eager",decoding:"async"}),c.jsx("div",{className:"cover-card-scrim"}),c.jsxs("div",{className:"cover-card-content",children:[c.jsx("span",{className:"cover-card-bar"}),c.jsx("span",{className:"cover-card-loc",children:A.location}),c.jsx("span",{className:"cover-card-title",children:A.cardTitle.split(`
`).map((R,Le)=>c.jsxs(tg.Fragment,{children:[R,Le===0&&c.jsx("br",{})]},Le))})]})]},A.id))}),c.jsxs("div",{className:"cover-controls-row",children:[c.jsxs("div",{className:"cover-arrows",children:[c.jsx("button",{type:"button",className:"cover-arrow-btn",onClick:rt,"aria-label":"Diapositiva anterior",children:c.jsx(Eg,{size:18})}),c.jsx("button",{type:"button",className:"cover-arrow-btn",onClick:at,"aria-label":"Siguiente diapositiva",children:c.jsx(C0,{size:18})})]}),c.jsx("div",{className:"cover-divider-line"}),c.jsx("div",{className:"cover-counter","aria-live":"polite",children:c.jsx("span",{className:"cover-counter-num",children:Xe},Xe)})]})]})]}),c.jsxs("a",{href:"#presentacion",className:"cover-scroll-cue","aria-label":"Desplazar hacia abajo para explorar la biblioteca",children:[c.jsx(pg,{size:15}),c.jsx("span",{children:"Explorar sitio"})]}),c.jsx("style",{children:`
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
      `})]})}const yt={tagline:"Preservamos el conocimiento. Compartimos nuestra cultura. Construimos futuro.",heroDesc:"Un espacio cultural fundado en 1985 por Alfredo Montalvo en Cochabamba, Bolivia. Custodio de más de 300.000 ejemplares y del pensamiento de 6 naciones andinas.",location:"Cochabamba, Bolivia",address:"Avenida Segunda Circunvalación, casi calle Roma, zona El Frutillar",linktree:"https://linktr.ee/bibliotecainca",stats:[{value:"+300.000",label:"Ejemplares de colección",desc:"Literatura, filosofía, arte e historia"},{value:"6",label:"Países Andinos",desc:"Bolivia, Perú, Ecuador, Colombia, Venezuela y Chile"},{value:"1985",label:"Año de Fundación",desc:"Más de 4 décadas conservando la memoria"},{value:"ARL / LARRP",label:"Reconocimiento Internacional",desc:"Miembro del Latin Americanist Research Resources Project"}],countries:[{name:"Bolivia",flag:"🇧🇴",desc:"Historia republicana, culturas originarias, sociología y minería andina."},{name:"Perú",flag:"🇵🇪",desc:"Legado incaico, virreinato, literatura y estudios andinos."},{name:"Ecuador",flag:"🇪🇨",desc:"Pensamiento crítico, historia indígena y letras contemporáneas."},{name:"Colombia",flag:"🇨🇴",desc:"Letras universales, periodismo, archivo histórico y poesía."},{name:"Venezuela",flag:"🇻🇪",desc:"Ensayo sociopolítico, historia libertadora y literatura clásica."},{name:"Chile",flag:"🇨🇱",desc:"Poesía cumbre, crónica histórica e investigación latinoamericana."}],activities:[{id:"proyecciones",title:"Proyecciones Cinematográficas",desc:"Ciclos de exhibición audiovisual y cine-debate para acercar la historia, el cine de autor y las expresiones vivas de la región.",icon:"Film",image:"https://images.openai.com/static-rsc-4/ufjeG4CF4nXw5LsnwYHMkz49eE26sP92O_ulb-LTtc-zxtLqX1uxpJntYhGuCuTOe8rOr3W4J3xZUzj0SKxd_EI30EO91U5PcR8jGTtxaAiLzjfrXPe4lrGhoXbAqXlD8ZRLPfMrYUrWJ59IaoxQzbg3zCDnX4zeyjFUoDhDhzE?purpose=inline"},{id:"presentaciones",title:"Presentaciones de Libros",desc:"Encuentros con autores, investigadores y pensadores para dialogar y fomentar el debate constructivo en torno a las nuevas publicaciones.",icon:"BookOpen",image:"https://images.openai.com/static-rsc-4/QSyv5ZT344-lCQmUSbZ_K8hwoaA-2AomO8YM5_St9ELtxTKiCWrgOY2fkLWkbr4MeUOmbpypzOnZs-TfqfFFpJvnTh6uMwzX4OJwi0ucStL_YA1L4aywVA2kYfWVdS3lZP83tC47ij9mG8cmuI7aXANrLgZgi8lSQtWi3KO4LgQ?purpose=inline"},{id:"inmersivas",title:"Actividades Culturales e Inmersivas",desc:"Experiencias participativas que visibilizan el colorido, las tradiciones indígenas y las expresiones vivas de la cosmovisión andina.",icon:"Sparkles",image:"https://images.openai.com/static-rsc-4/izbWWoX_7c4YGmhHVaXCV1o6B9s-OGgEIsvNDJqaE3OfsDxq3Y0hdHzayIp536yLmSKMkIT3B8ZNglqXXkkwQ68LrQ84LzucsIn3R8S66rAachEbP10vr-iVZrj9QaGKYSY3aYeHeP_ww1Ygx4Ha8UMp9BFpbgplju0j8h2YcQ0?purpose=inline"},{id:"periodismo",title:"Encuentros de Periodistas de los Andes",desc:"Mesas de diálogo e intercambio para reflexionar sobre los desafíos de la comunicación y el relato periodístico de América Latina.",icon:"MessageSquare",image:"https://images.openai.com/static-rsc-4/niOBARc5Ory9ApE1qSojYl3Sxz4DcpS6i6HUJKlzcDXyACWRxjaI2qWHsNBFne8yTor6J74_bO2K4rrsWaJVbfZr3vUiFFVbOZvcS-LJ043_M7XC0koQCT7Jnll5pXzbn5JnE4v8mvl3wKVhToS-b0Nq73HXyCXWHeTV6bVGFaI?purpose=inline"},{id:"libreria",title:"Librería y Circulación de Obras",desc:"Un rincón para adquirir volúmenes especiales, libros de ocasión e investigaciones académicas, impulsando la lectura en casa.",icon:"ShoppingBag",image:"https://images.openai.com/static-rsc-4/xG7hZm_uIfPeHmojshuvhgTR5zYNLWbGeGjM3JfoB0KT7nQeLrHvR9vLE1BuOAcoMihmh9OomRNW3DsTK-Vmm8lxsmLIMuBMmg2Acu13nUuC65jKnnXHLiANb2HMvbGlaBF-S5f9XCAuYLf8us2zvzPfIQNamhM5I4ScrDurNgU?purpose=inline"}],socialImpact:[{title:"Acceso Democrático al Conocimiento",desc:"Consulta abierta para estudiantes escolares, universitarios e investigadores nacionales e internacionales.",icon:"GraduationCap"},{title:"Apoyo a la Investigación Global",desc:"Provisión de fuentes primarias y bibliografía andina especializada a universidades e institutos de América y Europa.",icon:"Globe"},{title:"Internado para Investigadores",desc:"Históricamente habilitó residencias donde académicos podían hospedarse in situ para dedicarse a sus tesis y publicaciones.",icon:"Home"},{title:"Atención Médica Solidaria",desc:"A través de la Fundación Biblioteca Inca se impulsó un consultorio de salud solidario subvencionado para familias del entorno.",icon:"Heart"}],audiences:["Estudiantes Universitarios y Escolares","Investigadores Nacionales e Internacionales","Docentes, Historiadores y Académicos","Escritores, Ensayistas y Poetas","Periodistas y Profesionales de la Comunicación","Comunidades y Organizaciones Culturales"],milestones:[{year:"1985",text:"Fundación de la Biblioteca Inca por Don Alfredo Montalvo en Cochabamba."},{year:"2000",text:"Incorporación oficial a la Association of Research Libraries (ARL) - Proyecto LARRP."},{year:"2001",text:"Alfredo Montalvo es distinguido como 'Ciudadano Meritorio de Cochabamba' por su aporte cívico y cultural."},{year:"Presente",text:"Proceso de apertura institucional, preservación digital y articulación de alianzas para la autosustentabilidad."}]};function Xg(){return c.jsxs("section",{id:"presentacion",className:"hero-section",children:[c.jsxs("div",{className:"container hero-container",children:[c.jsxs("div",{className:"hero-content",children:[c.jsxs("div",{className:"section-tag",children:[c.jsx(Gu,{size:14}),c.jsx("span",{children:"Fundada en 1985 · Cochabamba, Bolivia"})]}),c.jsxs("h1",{className:"hero-title",children:["Una puerta viva al ",c.jsx("span",{className:"text-highlight",children:"conocimiento"})," y la cultura latinoamericana"]}),c.jsx("p",{className:"hero-subtitle",children:yt.tagline}),c.jsx("p",{className:"hero-description",children:yt.heroDesc}),c.jsxs("div",{className:"hero-actions",children:[c.jsxs("a",{href:"#patrimonio",className:"btn btn-primary",children:[c.jsx(Xu,{size:18}),c.jsx("span",{children:"Explorar Patrimonio"})]}),c.jsxs("a",{href:"#colabora",className:"btn btn-outline",children:[c.jsx("span",{children:"Alianzas y Donaciones"}),c.jsx(C0,{size:18})]})]}),c.jsx("div",{className:"hero-stats",children:yt.stats.map((p,N)=>c.jsxs("div",{className:"stat-card",children:[c.jsx("span",{className:"stat-number font-serif",children:p.value}),c.jsx("span",{className:"stat-label",children:p.label}),c.jsx("span",{className:"stat-desc",children:p.desc})]},N))})]}),c.jsx("div",{className:"hero-visual",children:c.jsxs("div",{className:"image-frame",children:[c.jsx("img",{src:"https://images.openai.com/static-rsc-4/zN-AqngVZl3YS1MUl-x-t-UaVNNmavMd4Bhm0TK8OXMDYQMH5-s2rtshEZQvm-YDGgYqppQMRlS1j-l8IkdGCMR0pqrAJAVX2RFYSl4c1PAbdfDa1AdI0R9TH9ZLespxXtrXRbI9izx745UNgK177BdMXSQ4xPmpR4_Ccuz6Bt8?purpose=inline",alt:"Instalaciones y colecciones de la Biblioteca Inca",className:"main-hero-img"}),c.jsxs("div",{className:"image-badge",children:[c.jsx("div",{className:"badge-bullet"}),c.jsx("span",{children:"Custodia de la Memoria Andina"})]})]})})]}),c.jsx("style",{children:`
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
      `})]})}function Qg(){return c.jsxs("section",{id:"nosotros",className:"section about-section",children:[c.jsxs("div",{className:"container",children:[c.jsxs("div",{className:"about-header text-center",children:[c.jsxs("div",{className:"section-tag",children:[c.jsx(Rg,{size:14}),c.jsx("span",{children:"Nuestra Identidad y Legado"})]}),c.jsx("h2",{className:"section-title",children:"Una historia construida a través del conocimiento"}),c.jsxs("p",{className:"section-desc mx-auto",children:["Fundada en 1985 por ",c.jsx("strong",{children:"Don Alfredo Montalvo"}),", la Biblioteca Inca nació de una pasión inquebrantable por recopilar la memoria viva del continente y proyectar iniciativas de impacto educativo y social."]})]}),c.jsxs("div",{className:"history-grid",children:[c.jsxs("div",{className:"history-text",children:[c.jsx("h3",{className:"history-subtitle",children:"El legado de Don Alfredo Montalvo"}),c.jsx("p",{children:"Su trabajo no se limitó a reunir publicaciones: también estuvo íntimamente vinculado con iniciativas sociales y culturales que buscaban aportar al desarrollo de la sociedad cochabambina y boliviana."}),c.jsx("p",{children:"Esta dedicación tenaz durante décadas permitió construir un patrimonio bibliográfico de incalculable valor para quienes buscan conocer, estudiar y descubrir la historia profunda, el pensamiento crítico y la identidad latinoamericana."}),c.jsxs("div",{className:"meaning-box",children:[c.jsx("span",{className:"meaning-title font-display",children:'¿QUÉ SIGNIFICA "INCA"?'}),c.jsxs("p",{children:["Las siglas ",c.jsx("strong",{children:"INCA"})," corresponden a ",c.jsx("strong",{children:"Instituto de Cultura Andina"}),", en homenaje y referencia directa al patrimonio histórico y sabiduría milenaria del Tahuantinsuyo."]})]})]}),c.jsxs("div",{className:"history-image-card",children:[c.jsx("img",{src:"https://images.openai.com/static-rsc-4/NZ8Clz5Oi4m9ka7I8VSWYUFFnzkRHi_gkxItHUzgIHFcycUcE2XPWrpxy49E_QTKYiRgVHY0DFnBn74K7g03lCWHgCQw4V0FsAV5v_UN5NvbMGWNozlmqqQLuzHaTQOCp_E0DM_t9DGV2o3BTKtyhZW7Hqr2YCENnJ3VsJ6UhmM?purpose=inline",alt:"Herencia y arquitectura colonial e histórica",className:"about-img"}),c.jsxs("div",{className:"about-quote",children:[c.jsx("p",{children:'"El conocimiento y la memoria andina pertenecen a las futuras generaciones."'}),c.jsx("cite",{children:"— Don Alfredo Montalvo, Ciudadano Meritorio de Cochabamba (2001)"})]})]})]}),c.jsxs("div",{className:"mv-cards-grid",children:[c.jsxs("div",{className:"mv-card",children:[c.jsx("div",{className:"mv-icon-wrapper mission",children:c.jsx(qg,{size:28})}),c.jsx("h3",{className:"mv-title",children:"Nuestra Misión"}),c.jsxs("p",{className:"mv-text",children:["Aportar a la cultura mediante la ",c.jsx("strong",{children:"preservación, promoción y difusión"})," del conocimiento, los libros y las expresiones culturales latinoamericanas, asegurando el acceso libre a la investigación y el debate plural."]})]}),c.jsxs("div",{className:"mv-card",children:[c.jsx("div",{className:"mv-icon-wrapper vision",children:c.jsx(Og,{size:28})}),c.jsx("h3",{className:"mv-title",children:"Nuestra Visión"}),c.jsxs("p",{className:"mv-text",children:["Ser una ",c.jsx("strong",{children:"institución autosustentable"}),", capaz de proyectar y difundir la riqueza intelectual latinoamericana a todo el mundo, generando oportunidades de encuentro fraterno, aprendizaje continuo y participación cultural activa."]})]})]}),c.jsxs("div",{className:"milestones-section",children:[c.jsx("h3",{className:"text-center font-serif",style:{fontSize:"1.6rem",marginBottom:"2rem"},children:"Hitos y Reconocimientos"}),c.jsx("div",{className:"timeline-grid",children:yt.milestones.map((p,N)=>c.jsxs("div",{className:"timeline-item",children:[c.jsx("div",{className:"timeline-badge font-serif",children:p.year}),c.jsx("p",{className:"timeline-content",children:p.text})]},N))})]})]}),c.jsx("style",{children:`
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
      `})]})}function Vg(){return c.jsxs("section",{id:"patrimonio",className:"section heritage-section",children:[c.jsxs("div",{className:"container",children:[c.jsxs("div",{className:"text-center heritage-header",children:[c.jsxs("div",{className:"section-tag",children:[c.jsx(zg,{size:14}),c.jsx("span",{children:"Patrimonio Bibliográfico"})]}),c.jsx("h2",{className:"section-title",children:"Un legado de más de 300.000 ejemplares"}),c.jsx("p",{className:"section-desc mx-auto",children:"Una de las colecciones privadas y culturales más voluminosas e importantes de Sudamérica, dedicada a preservar el pensamiento crítico, la memoria histórica y la producción intelectual de los países andinos."})]}),c.jsxs("div",{className:"heritage-hero-card",children:[c.jsxs("div",{className:"heritage-card-content",children:[c.jsx("span",{className:"heritage-badge font-display",children:"COBERTURA REGIONAL ESPECIALIZADA"}),c.jsx("h3",{className:"font-serif",style:{fontSize:"2rem",color:"#fff",marginBottom:"1rem"},children:"6 Países Andinos Conectados por la Memoria"}),c.jsx("p",{style:{color:"#e7e5e4",fontSize:"1.05rem",lineHeight:1.7,maxWidth:"680px"},children:"La colección reúne libros, tesis, documentos inéditos, investigaciones académicas, publicaciones gubernamentales y folletos de valor histórico incalculable provenientes de las naciones que integraron o limitaron con el mundo andino."})]}),c.jsxs("div",{className:"heritage-card-numbers",children:[c.jsxs("div",{className:"big-stat",children:[c.jsx("span",{className:"big-num font-serif",children:"+300.000"}),c.jsx("span",{className:"big-label",children:"Ejemplares Registrados"})]}),c.jsxs("div",{className:"big-stat",children:[c.jsx("span",{className:"big-num font-serif",children:"6"}),c.jsx("span",{className:"big-label",children:"Naciones Hermenadas"})]})]})]}),c.jsx("div",{className:"countries-grid",children:yt.countries.map((p,N)=>c.jsxs("div",{className:"country-card",children:[c.jsxs("div",{className:"country-header",children:[c.jsx("span",{className:"country-flag",children:p.flag}),c.jsx("h4",{className:"country-name font-serif",children:p.name})]}),c.jsx("p",{className:"country-desc",children:p.desc})]},N))}),c.jsxs("div",{className:"disciplines-box",children:[c.jsx("h3",{className:"font-serif text-center",style:{fontSize:"1.5rem",marginBottom:"1.5rem"},children:"Principales Áreas y Disciplinas de Consulta"}),c.jsx("div",{className:"disciplines-chips",children:["Historia Colonial y Republicana","Arqueología y Culturas Originarias","Filosofía y Ensayística Latinoamericana","Literatura, Narrativa y Poesía Andina","Sociología, Indigenismo y Movimientos Sociales","Minería, Economía y Recursos Naturales","Derecho, Geopolítica y Periodismo Histórico"].map((p,N)=>c.jsxs("div",{className:"discipline-chip",children:[c.jsx(Tg,{size:16,className:"chip-icon"}),c.jsx("span",{children:p})]},N))})]})]}),c.jsx("style",{children:`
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
      `})]})}function Zg(){const p=N=>{switch(N){case"Film":return c.jsx(Cg,{size:24});case"BookOpen":return c.jsx(Xu,{size:24});case"MessageSquare":return c.jsx(Hg,{size:24});case"ShoppingBag":return c.jsx(F0,{size:24});default:return c.jsx(Gu,{size:24})}};return c.jsxs("section",{id:"cultura",className:"section culture-section",children:[c.jsxs("div",{className:"container",children:[c.jsxs("div",{className:"text-center culture-header",children:[c.jsxs("div",{className:"section-tag",children:[c.jsx(Gu,{size:14}),c.jsx("span",{children:"Actividades y Encuentros"})]}),c.jsx("h2",{className:"section-title",children:"Un espacio vivo para compartir conocimiento"}),c.jsx("p",{className:"section-desc mx-auto",children:"La Biblioteca Inca trasciende la consulta pasiva de libros: es una plataforma activa para la tertulia, la apreciación artística y el intercambio multidisciplinario."})]}),c.jsx("div",{className:"activities-grid",children:yt.activities.map(N=>c.jsxs("div",{className:"activity-card",children:[c.jsxs("div",{className:"activity-img-wrapper",children:[c.jsx("img",{src:N.image,alt:N.title,className:"activity-img"}),c.jsx("div",{className:"activity-icon-badge",children:p(N.icon)})]}),c.jsxs("div",{className:"activity-body",children:[c.jsx("h3",{className:"activity-title font-serif",children:N.title}),c.jsx("p",{className:"activity-text",children:N.desc})]})]},N.id))})]}),c.jsx("style",{children:`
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
      `})]})}function Kg(){const p=N=>{switch(N){case"GraduationCap":return c.jsx(Mg,{size:24});case"Globe":return c.jsx(Y0,{size:24});case"Home":return c.jsx(Dg,{size:24});case"Heart":return c.jsx(Dr,{size:24});default:return c.jsx(Dr,{size:24})}};return c.jsxs("section",{id:"impacto",className:"section impact-section",children:[c.jsxs("div",{className:"container",children:[c.jsxs("div",{className:"text-center impact-header",children:[c.jsxs("div",{className:"section-tag",children:[c.jsx(Dr,{size:14}),c.jsx("span",{children:"Compromiso Comunitario"})]}),c.jsx("h2",{className:"section-title",children:"El conocimiento también transforma vidas"}),c.jsx("p",{className:"section-desc mx-auto",children:"La trayectoria de la Biblioteca Inca ha demostrado que la cultura es una herramienta potente de desarrollo humano. Sus acciones han trascendido los anaqueles para tocar directamente a la comunidad y a la investigación global."})]}),c.jsx("div",{className:"impact-grid",children:yt.socialImpact.map((N,H)=>c.jsxs("div",{className:"impact-card",children:[c.jsx("div",{className:"impact-icon-box",children:p(N.icon)}),c.jsx("h3",{className:"impact-card-title",children:N.title}),c.jsx("p",{className:"impact-card-desc",children:N.desc})]},H))}),c.jsx("div",{className:"audiences-banner",children:c.jsxs("div",{className:"audiences-content",children:[c.jsxs("div",{className:"audiences-left",children:[c.jsxs("span",{className:"section-tag",style:{background:"rgba(255,255,255,0.12)",color:"#fed7aa"},children:[c.jsx(Yg,{size:14}),c.jsx("span",{children:"Comunidad Diversa"})]}),c.jsx("h3",{className:"font-serif",style:{fontSize:"1.85rem",color:"#fff",margin:"0.75rem 0"},children:"Un espacio de puertas abiertas"}),c.jsx("p",{style:{color:"#e7e5e4",fontSize:"1rem",lineHeight:1.6},children:"Diseñada para acoger y nutrir las inquietudes intelectuales de múltiples disciplinas, generando sinergia entre el saber académico riguroso y el amor ciudadano por los libros."})]}),c.jsx("div",{className:"audiences-list",children:yt.audiences.map((N,H)=>c.jsxs("div",{className:"audience-item",children:[c.jsx(Ag,{size:18,color:"#f59e0b"}),c.jsx("span",{children:N})]},H))})]})})]}),c.jsx("style",{children:`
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
      `})]})}function Jg(){return c.jsxs("section",{id:"libreria",className:"section bookstore-section",children:[c.jsx("div",{className:"container",children:c.jsxs("div",{className:"bookstore-grid",children:[c.jsxs("div",{className:"bookstore-content",children:[c.jsxs("div",{className:"section-tag",children:[c.jsx(F0,{size:14}),c.jsx("span",{children:"Espacio de Circulación"})]}),c.jsx("h2",{className:"section-title",children:"Descubre, encuentra y conserva conocimiento"}),c.jsxs("p",{className:"bookstore-desc",children:["Además de ser un repositorio patrimonial para consulta e investigación, la Biblioteca Inca cuenta con un ",c.jsx("strong",{children:"espacio de librería"})," donde lectores, coleccionistas y estudiantes pueden adquirir obras selectas y títulos especializados."]}),c.jsxs("div",{className:"bookstore-features",children:[c.jsxs("div",{className:"b-feature",children:[c.jsx("span",{className:"b-dot"}),c.jsxs("div",{children:[c.jsx("strong",{children:"Obras Especializadas:"})," Títulos de historia, antropología, sociología y letras latinoamericanas."]})]}),c.jsxs("div",{className:"b-feature",children:[c.jsx("span",{className:"b-dot"}),c.jsxs("div",{children:[c.jsx("strong",{children:"Conservación y Fomento:"})," Cada adquisición contribuye directamente a mantener activa la circulación de libros y el cuidado del acervo."]})]}),c.jsxs("div",{className:"b-feature",children:[c.jsx("span",{className:"b-dot"}),c.jsxs("div",{children:[c.jsx("strong",{children:"Visitas y Catálogo:"})," Consulta las modalidades de visita y disponibilidad de títulos para coleccionistas."]})]})]}),c.jsx("div",{className:"bookstore-action",children:c.jsxs("a",{href:yt.linktree,target:"_blank",rel:"noopener noreferrer",className:"btn btn-primary",children:[c.jsx("span",{children:"Consultar Obras y Novedades"}),c.jsx(si,{size:17})]})})]}),c.jsx("div",{className:"bookstore-visual",children:c.jsxs("div",{className:"bookstore-img-box",children:[c.jsx("img",{src:"https://images.openai.com/static-rsc-4/xG7hZm_uIfPeHmojshuvhgTR5zYNLWbGeGjM3JfoB0KT7nQeLrHvR9vLE1BuOAcoMihmh9OomRNW3DsTK-Vmm8lxsmLIMuBMmg2Acu13nUuC65jKnnXHLiANb2HMvbGlaBF-S5f9XCAuYLf8us2zvzPfIQNamhM5I4ScrDurNgU?purpose=inline",alt:"Ambiente de librería y café literario",className:"bookstore-img"}),c.jsxs("div",{className:"bookstore-badge",children:[c.jsx(Gu,{size:16,color:"#c9822b"}),c.jsx("span",{children:"Libros de Ocasión y Joyas Editoriales"})]})]})})]})}),c.jsx("style",{children:`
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
      `})]})}function kg(){const p=[{title:"Patrimonio que merece preservarse",desc:"Protección física, catalogación moderna y conservación preventiva de una colección única de +300.000 ejemplares.",icon:"ShieldCheck"},{title:"Cultura que merece difundirse",desc:"Digitalización de archivos raros y fomento del conocimiento andino hacia colegios, universidades y la sociedad civil.",icon:"Sparkles"},{title:"Alianzas Internacionales",desc:"Convenios con fundaciones, universidades e institutos de investigación interesados en la memoria andina.",icon:"Building2"},{title:"Hacia la Autosustentabilidad",desc:"Construcción de un modelo institucional sólido que garantice el futuro del legado a largo plazo.",icon:"HeartHandshake"}];return c.jsxs("section",{id:"colabora",className:"section collaborate-section",children:[c.jsx("div",{className:"container",children:c.jsxs("div",{className:"collaborate-box",children:[c.jsxs("div",{className:"text-center",children:[c.jsxs("div",{className:"section-tag",style:{background:"rgba(201, 130, 43, 0.15)",color:"var(--gold-inca)"},children:[c.jsx(Ur,{size:14}),c.jsx("span",{children:"Colaboración y Futuro"})]}),c.jsx("h2",{className:"section-title",style:{color:"#ffffff"},children:"Sé parte de nuestro legado"}),c.jsx("p",{className:"collaborate-intro mx-auto",children:"La conservación del patrimonio cultural es una responsabilidad compartida. Buscamos establecer alianzas estratégicas y vínculos institucionales con entidades, fundaciones y personas que valoren la riqueza intelectual de América Latina."})]}),c.jsx("div",{className:"pillars-grid",children:p.map((N,H)=>c.jsxs("div",{className:"pillar-item",children:[c.jsxs("div",{className:"pillar-badge",children:["0",H+1]}),c.jsx("h3",{className:"pillar-title font-serif",children:N.title}),c.jsx("p",{className:"pillar-desc",children:N.desc})]},H))}),c.jsxs("div",{className:"collaborate-action-card",children:[c.jsxs("div",{className:"action-text",children:[c.jsx("h3",{className:"font-serif",style:{fontSize:"1.6rem",color:"#1c1917",marginBottom:"0.6rem"},children:"¿Representas a una universidad, fundación o deseas colaborar?"}),c.jsx("p",{style:{color:"var(--text-muted)",fontSize:"0.98rem",lineHeight:1.6},children:"Estamos abiertos a iniciativas de conservación, investigación conjunta, pasantías académicas y apoyo institucional."})]}),c.jsx("div",{className:"action-button-wrap",children:c.jsxs("a",{href:"#contacto",className:"btn btn-primary",style:{padding:"0.95rem 2rem"},children:[c.jsx("span",{children:"Iniciar Diálogo Institucional"}),c.jsx(xg,{size:18})]})})]})]})}),c.jsx("style",{children:`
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
      `})]})}function $g(){const[p,N]=ie.useState({nombre:"",email:"",interes:"visita",mensaje:""}),[H,v]=ie.useState(!1),B=w=>{w.preventDefault(),v(!0)};return c.jsxs("section",{id:"contacto",className:"section contact-section",children:[c.jsx("div",{className:"container",children:c.jsxs("div",{className:"contact-grid",children:[c.jsxs("div",{className:"contact-info",children:[c.jsxs("div",{className:"section-tag",children:[c.jsx(y0,{size:14}),c.jsx("span",{children:"Visítanos y Conecta"})]}),c.jsx("h2",{className:"section-title",children:"Encuéntranos en Cochabamba"}),c.jsx("p",{className:"contact-desc",children:"Un rincón histórico de encuentro con las letras andinas en el corazón de Bolivia."}),c.jsxs("div",{className:"info-cards",children:[c.jsxs("div",{className:"info-card",children:[c.jsx("div",{className:"info-icon",children:c.jsx(y0,{size:22})}),c.jsxs("div",{className:"info-details",children:[c.jsx("span",{className:"info-label",children:"Dirección"}),c.jsx("p",{className:"info-val",children:yt.address}),c.jsx("span",{className:"info-sub",children:yt.location})]})]}),c.jsxs("div",{className:"info-card",children:[c.jsx("div",{className:"info-icon",children:c.jsx(Y0,{size:22})}),c.jsxs("div",{className:"info-details",children:[c.jsx("span",{className:"info-label",children:"Canales Oficiales y Redes"}),c.jsxs("a",{href:yt.linktree,target:"_blank",rel:"noopener noreferrer",className:"info-link",children:[c.jsx("span",{children:"linktr.ee/bibliotecainca"}),c.jsx(si,{size:14})]})]})]}),c.jsxs("div",{className:"schedule-alert",children:[c.jsx(_g,{size:20,className:"alert-icon"}),c.jsxs("div",{children:[c.jsx("strong",{children:"Modalidad de Visita y Horarios:"}),c.jsx("p",{children:"Las visitas a las salas y colecciones se gestionan con modalidades especiales y eventos programados. Recomendamos consultar previamente a través de sus canales oficiales para coordinar su visita."})]})]}),c.jsxs("div",{className:"press-links-box",children:[c.jsx("span",{className:"press-title font-display",children:"COBERTURA PERIODÍSTICA:"}),c.jsxs("div",{className:"press-links",children:[c.jsxs("a",{href:"https://www.lostiempos.com/oh/actualidad/20251117/biblioteca-inca-mas-300-mil-libros-seis-paises-y-un-legado-historico",target:"_blank",rel:"noopener noreferrer",className:"press-tag",children:[c.jsx(b0,{size:14}),c.jsx("span",{children:"Reportaje Los Tiempos"})]}),c.jsxs("a",{href:"https://www.opinion.com.bo/cultura/biblioteca-inca-abre-puertas-visitas-ventas/20251006140116981218.amp.html",target:"_blank",rel:"noopener noreferrer",className:"press-tag",children:[c.jsx(b0,{size:14}),c.jsx("span",{children:"Artículo Diario Opinión"})]})]})]})]})]}),c.jsxs("div",{className:"contact-form-card",children:[c.jsx("h3",{className:"font-serif",style:{fontSize:"1.75rem",marginBottom:"0.5rem"},children:"Envíanos un mensaje"}),c.jsx("p",{style:{color:"var(--text-muted)",fontSize:"0.95rem",marginBottom:"2rem"},children:"Para coordinar visitas académicas, consultas bibliográficas, propuestas de donación o alianzas culturales."}),H?c.jsxs("div",{className:"form-success",children:[c.jsx(jg,{size:48,color:"#16a34a"}),c.jsx("h4",{className:"font-serif",style:{fontSize:"1.35rem",marginTop:"1rem",marginBottom:"0.5rem"},children:"¡Mensaje Enviado!"}),c.jsx("p",{style:{color:"var(--text-muted)",fontSize:"0.95rem"},children:"Gracias por tu interés en la Biblioteca Inca. También puedes contactar directamente a través del enlace de Linktree."}),c.jsx("button",{type:"button",onClick:()=>v(!1),className:"btn btn-outline",style:{marginTop:"1.5rem"},children:"Enviar otra consulta"})]}):c.jsxs("form",{onSubmit:B,className:"actual-form",children:[c.jsxs("div",{className:"form-group",children:[c.jsx("label",{htmlFor:"nombre",children:"Nombre Completo *"}),c.jsx("input",{type:"text",id:"nombre",required:!0,placeholder:"Ej. Dra. Carmen Mendoza",value:p.nombre,onChange:w=>N({...p,nombre:w.target.value})})]}),c.jsxs("div",{className:"form-group",children:[c.jsx("label",{htmlFor:"email",children:"Correo Electrónico *"}),c.jsx("input",{type:"email",id:"email",required:!0,placeholder:"ejemplo@universidad.edu",value:p.email,onChange:w=>N({...p,email:w.target.value})})]}),c.jsxs("div",{className:"form-group",children:[c.jsx("label",{htmlFor:"interes",children:"Motivo de Contacto"}),c.jsxs("select",{id:"interes",value:p.interes,onChange:w=>N({...p,interes:w.target.value}),children:[c.jsx("option",{value:"visita",children:"Coordinar Visita / Lectura"}),c.jsx("option",{value:"investigacion",children:"Investigación Académica / Tesis"}),c.jsx("option",{value:"alianza",children:"Alianza Institucional o Donación"}),c.jsx("option",{value:"libreria",children:"Consulta sobre Librería y Ejemplares"}),c.jsx("option",{value:"otro",children:"Otro Motivo"})]})]}),c.jsxs("div",{className:"form-group",children:[c.jsx("label",{htmlFor:"mensaje",children:"Mensaje o Detalle"}),c.jsx("textarea",{id:"mensaje",rows:"4",required:!0,placeholder:"Escribe brevemente tu consulta o interés institucional...",value:p.mensaje,onChange:w=>N({...p,mensaje:w.target.value})})]}),c.jsxs("button",{type:"submit",className:"btn btn-primary",style:{width:"100%",marginTop:"0.5rem"},children:[c.jsx(Bg,{size:18}),c.jsx("span",{children:"Enviar Mensaje"})]})]})]})]})}),c.jsx("style",{children:`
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
      `})]})}function Fg(){const p=()=>{window.scrollTo({top:0,behavior:"smooth"})};return c.jsxs("footer",{className:"site-footer",children:[c.jsx("div",{className:"inca-pattern-border"}),c.jsxs("div",{className:"container footer-content",children:[c.jsxs("div",{className:"footer-top",children:[c.jsxs("div",{className:"footer-brand",children:[c.jsxs("div",{className:"brand-header",children:[c.jsx("div",{className:"footer-icon",children:c.jsx(Xu,{size:24,color:"#fff"})}),c.jsxs("div",{children:[c.jsx("h3",{className:"font-display",style:{fontSize:"1.25rem",color:"#fff",letterSpacing:"0.08em"},children:"BIBLIOTECA INCA"}),c.jsx("span",{style:{fontSize:"0.75rem",color:"#a8a29e",textTransform:"uppercase"},children:"Instituto de Cultura Andina"})]})]}),c.jsx("p",{className:"footer-motto",children:yt.tagline}),c.jsx("p",{className:"footer-loc",children:"Cochabamba, Bolivia · Desde 1985"})]}),c.jsxs("div",{className:"footer-links-group",children:[c.jsx("span",{className:"footer-col-title font-display",children:"SECCIONES"}),c.jsxs("div",{className:"footer-nav",children:[c.jsx("a",{href:"#inicio",children:"Inicio"}),c.jsx("a",{href:"#nosotros",children:"Nosotros e Historia"}),c.jsx("a",{href:"#patrimonio",children:"Patrimonio (+300.000 libros)"}),c.jsx("a",{href:"#cultura",children:"Actividades Culturales"}),c.jsx("a",{href:"#impacto",children:"Impacto Social"}),c.jsx("a",{href:"#libreria",children:"Librería"}),c.jsx("a",{href:"#colabora",children:"Alianzas y Donaciones"})]})]}),c.jsxs("div",{className:"footer-links-group",children:[c.jsx("span",{className:"footer-col-title font-display",children:"PAÍSES DE COLECCIÓN"}),c.jsxs("div",{className:"footer-nav",children:[c.jsx("span",{children:"🇧🇴 Bolivia"}),c.jsx("span",{children:"🇵🇪 Perú"}),c.jsx("span",{children:"🇪🇨 Ecuador"}),c.jsx("span",{children:"🇨🇴 Colombia"}),c.jsx("span",{children:"🇻🇪 Venezuela"}),c.jsx("span",{children:"🇨🇱 Chile"})]})]}),c.jsxs("div",{className:"footer-links-group",children:[c.jsx("span",{className:"footer-col-title font-display",children:"OFICIAL"}),c.jsxs("div",{className:"footer-nav",children:[c.jsxs("a",{href:yt.linktree,target:"_blank",rel:"noopener noreferrer",className:"external-item",children:[c.jsx("span",{children:"Linktree Institucional"}),c.jsx(si,{size:14})]}),c.jsxs("a",{href:"https://www.lostiempos.com/oh/actualidad/20251117/biblioteca-inca-mas-300-mil-libros-seis-paises-y-un-legado-historico",target:"_blank",rel:"noopener noreferrer",className:"external-item",children:[c.jsx("span",{children:"Reportaje Los Tiempos"}),c.jsx(si,{size:14})]}),c.jsxs("a",{href:"https://www.opinion.com.bo/cultura/biblioteca-inca-abre-puertas-visitas-ventas/20251006140116981218.amp.html",target:"_blank",rel:"noopener noreferrer",className:"external-item",children:[c.jsx("span",{children:"Nota Diario Opinión"}),c.jsx(si,{size:14})]})]})]})]}),c.jsxs("div",{className:"footer-bottom",children:[c.jsxs("p",{className:"copy-text",children:["© ",new Date().getFullYear()," Biblioteca Inca — Instituto de Cultura Andina. Preservando el legado de Don Alfredo Montalvo."]}),c.jsxs("button",{onClick:p,className:"scroll-top-btn","aria-label":"Volver arriba",children:[c.jsx("span",{children:"Volver arriba"}),c.jsx(Sg,{size:16})]})]})]}),c.jsx("style",{children:`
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
      `})]})}function Wg(){return c.jsxs("div",{className:"app-container",children:[c.jsx(Lg,{}),c.jsxs("main",{children:[c.jsx(Gg,{}),c.jsx(Xg,{}),c.jsx(Qg,{}),c.jsx(Vg,{}),c.jsx(Zg,{}),c.jsx(Kg,{}),c.jsx(Jg,{}),c.jsx(kg,{}),c.jsx($g,{})]}),c.jsx(Fg,{})]})}og.createRoot(document.getElementById("root")).render(c.jsx(ie.StrictMode,{children:c.jsx(Wg,{})}));
