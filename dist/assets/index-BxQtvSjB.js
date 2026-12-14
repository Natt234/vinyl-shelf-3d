(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();var Gf={exports:{}},Ma={},Wf={exports:{}},gt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var fv;function OM(){if(fv)return gt;fv=1;var n=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),c=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),d=Symbol.for("react.memo"),m=Symbol.for("react.lazy"),g=Symbol.iterator;function v(k){return k===null||typeof k!="object"?null:(k=g&&k[g]||k["@@iterator"],typeof k=="function"?k:null)}var x={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,E={};function S(k,re,Be){this.props=k,this.context=re,this.refs=E,this.updater=Be||x}S.prototype.isReactComponent={},S.prototype.setState=function(k,re){if(typeof k!="object"&&typeof k!="function"&&k!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,k,re,"setState")},S.prototype.forceUpdate=function(k){this.updater.enqueueForceUpdate(this,k,"forceUpdate")};function y(){}y.prototype=S.prototype;function D(k,re,Be){this.props=k,this.context=re,this.refs=E,this.updater=Be||x}var C=D.prototype=new y;C.constructor=D,M(C,S.prototype),C.isPureReactComponent=!0;var w=Array.isArray,B=Object.prototype.hasOwnProperty,F={current:null},N={key:!0,ref:!0,__self:!0,__source:!0};function O(k,re,Be){var J,fe={},we=null,xe=null;if(re!=null)for(J in re.ref!==void 0&&(xe=re.ref),re.key!==void 0&&(we=""+re.key),re)B.call(re,J)&&!N.hasOwnProperty(J)&&(fe[J]=re[J]);var De=arguments.length-2;if(De===1)fe.children=Be;else if(1<De){for(var Oe=Array(De),Qe=0;Qe<De;Qe++)Oe[Qe]=arguments[Qe+2];fe.children=Oe}if(k&&k.defaultProps)for(J in De=k.defaultProps,De)fe[J]===void 0&&(fe[J]=De[J]);return{$$typeof:n,type:k,key:we,ref:xe,props:fe,_owner:F.current}}function b(k,re){return{$$typeof:n,type:k.type,key:re,ref:k.ref,props:k.props,_owner:k._owner}}function R(k){return typeof k=="object"&&k!==null&&k.$$typeof===n}function L(k){var re={"=":"=0",":":"=2"};return"$"+k.replace(/[=:]/g,function(Be){return re[Be]})}var K=/\/+/g;function X(k,re){return typeof k=="object"&&k!==null&&k.key!=null?L(""+k.key):re.toString(36)}function ae(k,re,Be,J,fe){var we=typeof k;(we==="undefined"||we==="boolean")&&(k=null);var xe=!1;if(k===null)xe=!0;else switch(we){case"string":case"number":xe=!0;break;case"object":switch(k.$$typeof){case n:case e:xe=!0}}if(xe)return xe=k,fe=fe(xe),k=J===""?"."+X(xe,0):J,w(fe)?(Be="",k!=null&&(Be=k.replace(K,"$&/")+"/"),ae(fe,re,Be,"",function(Qe){return Qe})):fe!=null&&(R(fe)&&(fe=b(fe,Be+(!fe.key||xe&&xe.key===fe.key?"":(""+fe.key).replace(K,"$&/")+"/")+k)),re.push(fe)),1;if(xe=0,J=J===""?".":J+":",w(k))for(var De=0;De<k.length;De++){we=k[De];var Oe=J+X(we,De);xe+=ae(we,re,Be,Oe,fe)}else if(Oe=v(k),typeof Oe=="function")for(k=Oe.call(k),De=0;!(we=k.next()).done;)we=we.value,Oe=J+X(we,De++),xe+=ae(we,re,Be,Oe,fe);else if(we==="object")throw re=String(k),Error("Objects are not valid as a React child (found: "+(re==="[object Object]"?"object with keys {"+Object.keys(k).join(", ")+"}":re)+"). If you meant to render a collection of children, use an array instead.");return xe}function ce(k,re,Be){if(k==null)return k;var J=[],fe=0;return ae(k,J,"","",function(we){return re.call(Be,we,fe++)}),J}function le(k){if(k._status===-1){var re=k._result;re=re(),re.then(function(Be){(k._status===0||k._status===-1)&&(k._status=1,k._result=Be)},function(Be){(k._status===0||k._status===-1)&&(k._status=2,k._result=Be)}),k._status===-1&&(k._status=0,k._result=re)}if(k._status===1)return k._result.default;throw k._result}var se={current:null},z={transition:null},ue={ReactCurrentDispatcher:se,ReactCurrentBatchConfig:z,ReactCurrentOwner:F};function oe(){throw Error("act(...) is not supported in production builds of React.")}return gt.Children={map:ce,forEach:function(k,re,Be){ce(k,function(){re.apply(this,arguments)},Be)},count:function(k){var re=0;return ce(k,function(){re++}),re},toArray:function(k){return ce(k,function(re){return re})||[]},only:function(k){if(!R(k))throw Error("React.Children.only expected to receive a single React element child.");return k}},gt.Component=S,gt.Fragment=t,gt.Profiler=o,gt.PureComponent=D,gt.StrictMode=r,gt.Suspense=h,gt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ue,gt.act=oe,gt.cloneElement=function(k,re,Be){if(k==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+k+".");var J=M({},k.props),fe=k.key,we=k.ref,xe=k._owner;if(re!=null){if(re.ref!==void 0&&(we=re.ref,xe=F.current),re.key!==void 0&&(fe=""+re.key),k.type&&k.type.defaultProps)var De=k.type.defaultProps;for(Oe in re)B.call(re,Oe)&&!N.hasOwnProperty(Oe)&&(J[Oe]=re[Oe]===void 0&&De!==void 0?De[Oe]:re[Oe])}var Oe=arguments.length-2;if(Oe===1)J.children=Be;else if(1<Oe){De=Array(Oe);for(var Qe=0;Qe<Oe;Qe++)De[Qe]=arguments[Qe+2];J.children=De}return{$$typeof:n,type:k.type,key:fe,ref:we,props:J,_owner:xe}},gt.createContext=function(k){return k={$$typeof:u,_currentValue:k,_currentValue2:k,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},k.Provider={$$typeof:l,_context:k},k.Consumer=k},gt.createElement=O,gt.createFactory=function(k){var re=O.bind(null,k);return re.type=k,re},gt.createRef=function(){return{current:null}},gt.forwardRef=function(k){return{$$typeof:c,render:k}},gt.isValidElement=R,gt.lazy=function(k){return{$$typeof:m,_payload:{_status:-1,_result:k},_init:le}},gt.memo=function(k,re){return{$$typeof:d,type:k,compare:re===void 0?null:re}},gt.startTransition=function(k){var re=z.transition;z.transition={};try{k()}finally{z.transition=re}},gt.unstable_act=oe,gt.useCallback=function(k,re){return se.current.useCallback(k,re)},gt.useContext=function(k){return se.current.useContext(k)},gt.useDebugValue=function(){},gt.useDeferredValue=function(k){return se.current.useDeferredValue(k)},gt.useEffect=function(k,re){return se.current.useEffect(k,re)},gt.useId=function(){return se.current.useId()},gt.useImperativeHandle=function(k,re,Be){return se.current.useImperativeHandle(k,re,Be)},gt.useInsertionEffect=function(k,re){return se.current.useInsertionEffect(k,re)},gt.useLayoutEffect=function(k,re){return se.current.useLayoutEffect(k,re)},gt.useMemo=function(k,re){return se.current.useMemo(k,re)},gt.useReducer=function(k,re,Be){return se.current.useReducer(k,re,Be)},gt.useRef=function(k){return se.current.useRef(k)},gt.useState=function(k){return se.current.useState(k)},gt.useSyncExternalStore=function(k,re,Be){return se.current.useSyncExternalStore(k,re,Be)},gt.useTransition=function(){return se.current.useTransition()},gt.version="18.3.1",gt}var hv;function Hd(){return hv||(hv=1,Wf.exports=OM()),Wf.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var dv;function kM(){if(dv)return Ma;dv=1;var n=Hd(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(c,h,d){var m,g={},v=null,x=null;d!==void 0&&(v=""+d),h.key!==void 0&&(v=""+h.key),h.ref!==void 0&&(x=h.ref);for(m in h)r.call(h,m)&&!l.hasOwnProperty(m)&&(g[m]=h[m]);if(c&&c.defaultProps)for(m in h=c.defaultProps,h)g[m]===void 0&&(g[m]=h[m]);return{$$typeof:e,type:c,key:v,ref:x,props:g,_owner:o.current}}return Ma.Fragment=t,Ma.jsx=u,Ma.jsxs=u,Ma}var pv;function BM(){return pv||(pv=1,Gf.exports=kM()),Gf.exports}var Ee=BM(),Me=Hd(),lu={},jf={exports:{}},Hn={},Xf={exports:{}},Yf={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var mv;function zM(){return mv||(mv=1,(function(n){function e(z,ue){var oe=z.length;z.push(ue);e:for(;0<oe;){var k=oe-1>>>1,re=z[k];if(0<o(re,ue))z[k]=ue,z[oe]=re,oe=k;else break e}}function t(z){return z.length===0?null:z[0]}function r(z){if(z.length===0)return null;var ue=z[0],oe=z.pop();if(oe!==ue){z[0]=oe;e:for(var k=0,re=z.length,Be=re>>>1;k<Be;){var J=2*(k+1)-1,fe=z[J],we=J+1,xe=z[we];if(0>o(fe,oe))we<re&&0>o(xe,fe)?(z[k]=xe,z[we]=oe,k=we):(z[k]=fe,z[J]=oe,k=J);else if(we<re&&0>o(xe,oe))z[k]=xe,z[we]=oe,k=we;else break e}}return ue}function o(z,ue){var oe=z.sortIndex-ue.sortIndex;return oe!==0?oe:z.id-ue.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;n.unstable_now=function(){return l.now()}}else{var u=Date,c=u.now();n.unstable_now=function(){return u.now()-c}}var h=[],d=[],m=1,g=null,v=3,x=!1,M=!1,E=!1,S=typeof setTimeout=="function"?setTimeout:null,y=typeof clearTimeout=="function"?clearTimeout:null,D=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function C(z){for(var ue=t(d);ue!==null;){if(ue.callback===null)r(d);else if(ue.startTime<=z)r(d),ue.sortIndex=ue.expirationTime,e(h,ue);else break;ue=t(d)}}function w(z){if(E=!1,C(z),!M)if(t(h)!==null)M=!0,le(B);else{var ue=t(d);ue!==null&&se(w,ue.startTime-z)}}function B(z,ue){M=!1,E&&(E=!1,y(O),O=-1),x=!0;var oe=v;try{for(C(ue),g=t(h);g!==null&&(!(g.expirationTime>ue)||z&&!L());){var k=g.callback;if(typeof k=="function"){g.callback=null,v=g.priorityLevel;var re=k(g.expirationTime<=ue);ue=n.unstable_now(),typeof re=="function"?g.callback=re:g===t(h)&&r(h),C(ue)}else r(h);g=t(h)}if(g!==null)var Be=!0;else{var J=t(d);J!==null&&se(w,J.startTime-ue),Be=!1}return Be}finally{g=null,v=oe,x=!1}}var F=!1,N=null,O=-1,b=5,R=-1;function L(){return!(n.unstable_now()-R<b)}function K(){if(N!==null){var z=n.unstable_now();R=z;var ue=!0;try{ue=N(!0,z)}finally{ue?X():(F=!1,N=null)}}else F=!1}var X;if(typeof D=="function")X=function(){D(K)};else if(typeof MessageChannel<"u"){var ae=new MessageChannel,ce=ae.port2;ae.port1.onmessage=K,X=function(){ce.postMessage(null)}}else X=function(){S(K,0)};function le(z){N=z,F||(F=!0,X())}function se(z,ue){O=S(function(){z(n.unstable_now())},ue)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(z){z.callback=null},n.unstable_continueExecution=function(){M||x||(M=!0,le(B))},n.unstable_forceFrameRate=function(z){0>z||125<z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):b=0<z?Math.floor(1e3/z):5},n.unstable_getCurrentPriorityLevel=function(){return v},n.unstable_getFirstCallbackNode=function(){return t(h)},n.unstable_next=function(z){switch(v){case 1:case 2:case 3:var ue=3;break;default:ue=v}var oe=v;v=ue;try{return z()}finally{v=oe}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(z,ue){switch(z){case 1:case 2:case 3:case 4:case 5:break;default:z=3}var oe=v;v=z;try{return ue()}finally{v=oe}},n.unstable_scheduleCallback=function(z,ue,oe){var k=n.unstable_now();switch(typeof oe=="object"&&oe!==null?(oe=oe.delay,oe=typeof oe=="number"&&0<oe?k+oe:k):oe=k,z){case 1:var re=-1;break;case 2:re=250;break;case 5:re=1073741823;break;case 4:re=1e4;break;default:re=5e3}return re=oe+re,z={id:m++,callback:ue,priorityLevel:z,startTime:oe,expirationTime:re,sortIndex:-1},oe>k?(z.sortIndex=oe,e(d,z),t(h)===null&&z===t(d)&&(E?(y(O),O=-1):E=!0,se(w,oe-k))):(z.sortIndex=re,e(h,z),M||x||(M=!0,le(B))),z},n.unstable_shouldYield=L,n.unstable_wrapCallback=function(z){var ue=v;return function(){var oe=v;v=ue;try{return z.apply(this,arguments)}finally{v=oe}}}})(Yf)),Yf}var gv;function VM(){return gv||(gv=1,Xf.exports=zM()),Xf.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var vv;function HM(){if(vv)return Hn;vv=1;var n=Hd(),e=VM();function t(i){for(var s="https://reactjs.org/docs/error-decoder.html?invariant="+i,a=1;a<arguments.length;a++)s+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+i+"; visit "+s+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function l(i,s){u(i,s),u(i+"Capture",s)}function u(i,s){for(o[i]=s,i=0;i<s.length;i++)r.add(s[i])}var c=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),h=Object.prototype.hasOwnProperty,d=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,m={},g={};function v(i){return h.call(g,i)?!0:h.call(m,i)?!1:d.test(i)?g[i]=!0:(m[i]=!0,!1)}function x(i,s,a,f){if(a!==null&&a.type===0)return!1;switch(typeof s){case"function":case"symbol":return!0;case"boolean":return f?!1:a!==null?!a.acceptsBooleans:(i=i.toLowerCase().slice(0,5),i!=="data-"&&i!=="aria-");default:return!1}}function M(i,s,a,f){if(s===null||typeof s>"u"||x(i,s,a,f))return!0;if(f)return!1;if(a!==null)switch(a.type){case 3:return!s;case 4:return s===!1;case 5:return isNaN(s);case 6:return isNaN(s)||1>s}return!1}function E(i,s,a,f,p,_,T){this.acceptsBooleans=s===2||s===3||s===4,this.attributeName=f,this.attributeNamespace=p,this.mustUseProperty=a,this.propertyName=i,this.type=s,this.sanitizeURL=_,this.removeEmptyString=T}var S={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(i){S[i]=new E(i,0,!1,i,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(i){var s=i[0];S[s]=new E(s,1,!1,i[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(i){S[i]=new E(i,2,!1,i.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(i){S[i]=new E(i,2,!1,i,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(i){S[i]=new E(i,3,!1,i.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(i){S[i]=new E(i,3,!0,i,null,!1,!1)}),["capture","download"].forEach(function(i){S[i]=new E(i,4,!1,i,null,!1,!1)}),["cols","rows","size","span"].forEach(function(i){S[i]=new E(i,6,!1,i,null,!1,!1)}),["rowSpan","start"].forEach(function(i){S[i]=new E(i,5,!1,i.toLowerCase(),null,!1,!1)});var y=/[\-:]([a-z])/g;function D(i){return i[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(i){var s=i.replace(y,D);S[s]=new E(s,1,!1,i,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(i){var s=i.replace(y,D);S[s]=new E(s,1,!1,i,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(i){var s=i.replace(y,D);S[s]=new E(s,1,!1,i,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(i){S[i]=new E(i,1,!1,i.toLowerCase(),null,!1,!1)}),S.xlinkHref=new E("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(i){S[i]=new E(i,1,!1,i.toLowerCase(),null,!0,!0)});function C(i,s,a,f){var p=S.hasOwnProperty(s)?S[s]:null;(p!==null?p.type!==0:f||!(2<s.length)||s[0]!=="o"&&s[0]!=="O"||s[1]!=="n"&&s[1]!=="N")&&(M(s,a,p,f)&&(a=null),f||p===null?v(s)&&(a===null?i.removeAttribute(s):i.setAttribute(s,""+a)):p.mustUseProperty?i[p.propertyName]=a===null?p.type===3?!1:"":a:(s=p.attributeName,f=p.attributeNamespace,a===null?i.removeAttribute(s):(p=p.type,a=p===3||p===4&&a===!0?"":""+a,f?i.setAttributeNS(f,s,a):i.setAttribute(s,a))))}var w=n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,B=Symbol.for("react.element"),F=Symbol.for("react.portal"),N=Symbol.for("react.fragment"),O=Symbol.for("react.strict_mode"),b=Symbol.for("react.profiler"),R=Symbol.for("react.provider"),L=Symbol.for("react.context"),K=Symbol.for("react.forward_ref"),X=Symbol.for("react.suspense"),ae=Symbol.for("react.suspense_list"),ce=Symbol.for("react.memo"),le=Symbol.for("react.lazy"),se=Symbol.for("react.offscreen"),z=Symbol.iterator;function ue(i){return i===null||typeof i!="object"?null:(i=z&&i[z]||i["@@iterator"],typeof i=="function"?i:null)}var oe=Object.assign,k;function re(i){if(k===void 0)try{throw Error()}catch(a){var s=a.stack.trim().match(/\n( *(at )?)/);k=s&&s[1]||""}return`
`+k+i}var Be=!1;function J(i,s){if(!i||Be)return"";Be=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(s)if(s=function(){throw Error()},Object.defineProperty(s.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(s,[])}catch(ee){var f=ee}Reflect.construct(i,[],s)}else{try{s.call()}catch(ee){f=ee}i.call(s.prototype)}else{try{throw Error()}catch(ee){f=ee}i()}}catch(ee){if(ee&&f&&typeof ee.stack=="string"){for(var p=ee.stack.split(`
`),_=f.stack.split(`
`),T=p.length-1,U=_.length-1;1<=T&&0<=U&&p[T]!==_[U];)U--;for(;1<=T&&0<=U;T--,U--)if(p[T]!==_[U]){if(T!==1||U!==1)do if(T--,U--,0>U||p[T]!==_[U]){var V=`
`+p[T].replace(" at new "," at ");return i.displayName&&V.includes("<anonymous>")&&(V=V.replace("<anonymous>",i.displayName)),V}while(1<=T&&0<=U);break}}}finally{Be=!1,Error.prepareStackTrace=a}return(i=i?i.displayName||i.name:"")?re(i):""}function fe(i){switch(i.tag){case 5:return re(i.type);case 16:return re("Lazy");case 13:return re("Suspense");case 19:return re("SuspenseList");case 0:case 2:case 15:return i=J(i.type,!1),i;case 11:return i=J(i.type.render,!1),i;case 1:return i=J(i.type,!0),i;default:return""}}function we(i){if(i==null)return null;if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i;switch(i){case N:return"Fragment";case F:return"Portal";case b:return"Profiler";case O:return"StrictMode";case X:return"Suspense";case ae:return"SuspenseList"}if(typeof i=="object")switch(i.$$typeof){case L:return(i.displayName||"Context")+".Consumer";case R:return(i._context.displayName||"Context")+".Provider";case K:var s=i.render;return i=i.displayName,i||(i=s.displayName||s.name||"",i=i!==""?"ForwardRef("+i+")":"ForwardRef"),i;case ce:return s=i.displayName||null,s!==null?s:we(i.type)||"Memo";case le:s=i._payload,i=i._init;try{return we(i(s))}catch{}}return null}function xe(i){var s=i.type;switch(i.tag){case 24:return"Cache";case 9:return(s.displayName||"Context")+".Consumer";case 10:return(s._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return i=s.render,i=i.displayName||i.name||"",s.displayName||(i!==""?"ForwardRef("+i+")":"ForwardRef");case 7:return"Fragment";case 5:return s;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return we(s);case 8:return s===O?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof s=="function")return s.displayName||s.name||null;if(typeof s=="string")return s}return null}function De(i){switch(typeof i){case"boolean":case"number":case"string":case"undefined":return i;case"object":return i;default:return""}}function Oe(i){var s=i.type;return(i=i.nodeName)&&i.toLowerCase()==="input"&&(s==="checkbox"||s==="radio")}function Qe(i){var s=Oe(i)?"checked":"value",a=Object.getOwnPropertyDescriptor(i.constructor.prototype,s),f=""+i[s];if(!i.hasOwnProperty(s)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var p=a.get,_=a.set;return Object.defineProperty(i,s,{configurable:!0,get:function(){return p.call(this)},set:function(T){f=""+T,_.call(this,T)}}),Object.defineProperty(i,s,{enumerable:a.enumerable}),{getValue:function(){return f},setValue:function(T){f=""+T},stopTracking:function(){i._valueTracker=null,delete i[s]}}}}function xt(i){i._valueTracker||(i._valueTracker=Qe(i))}function mt(i){if(!i)return!1;var s=i._valueTracker;if(!s)return!0;var a=s.getValue(),f="";return i&&(f=Oe(i)?i.checked?"true":"false":i.value),i=f,i!==a?(s.setValue(i),!0):!1}function Pt(i){if(i=i||(typeof document<"u"?document:void 0),typeof i>"u")return null;try{return i.activeElement||i.body}catch{return i.body}}function W(i,s){var a=s.checked;return oe({},s,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??i._wrapperState.initialChecked})}function Kt(i,s){var a=s.defaultValue==null?"":s.defaultValue,f=s.checked!=null?s.checked:s.defaultChecked;a=De(s.value!=null?s.value:a),i._wrapperState={initialChecked:f,initialValue:a,controlled:s.type==="checkbox"||s.type==="radio"?s.checked!=null:s.value!=null}}function ft(i,s){s=s.checked,s!=null&&C(i,"checked",s,!1)}function ut(i,s){ft(i,s);var a=De(s.value),f=s.type;if(a!=null)f==="number"?(a===0&&i.value===""||i.value!=a)&&(i.value=""+a):i.value!==""+a&&(i.value=""+a);else if(f==="submit"||f==="reset"){i.removeAttribute("value");return}s.hasOwnProperty("value")?wt(i,s.type,a):s.hasOwnProperty("defaultValue")&&wt(i,s.type,De(s.defaultValue)),s.checked==null&&s.defaultChecked!=null&&(i.defaultChecked=!!s.defaultChecked)}function Ze(i,s,a){if(s.hasOwnProperty("value")||s.hasOwnProperty("defaultValue")){var f=s.type;if(!(f!=="submit"&&f!=="reset"||s.value!==void 0&&s.value!==null))return;s=""+i._wrapperState.initialValue,a||s===i.value||(i.value=s),i.defaultValue=s}a=i.name,a!==""&&(i.name=""),i.defaultChecked=!!i._wrapperState.initialChecked,a!==""&&(i.name=a)}function wt(i,s,a){(s!=="number"||Pt(i.ownerDocument)!==i)&&(a==null?i.defaultValue=""+i._wrapperState.initialValue:i.defaultValue!==""+a&&(i.defaultValue=""+a))}var Ke=Array.isArray;function I(i,s,a,f){if(i=i.options,s){s={};for(var p=0;p<a.length;p++)s["$"+a[p]]=!0;for(a=0;a<i.length;a++)p=s.hasOwnProperty("$"+i[a].value),i[a].selected!==p&&(i[a].selected=p),p&&f&&(i[a].defaultSelected=!0)}else{for(a=""+De(a),s=null,p=0;p<i.length;p++){if(i[p].value===a){i[p].selected=!0,f&&(i[p].defaultSelected=!0);return}s!==null||i[p].disabled||(s=i[p])}s!==null&&(s.selected=!0)}}function A(i,s){if(s.dangerouslySetInnerHTML!=null)throw Error(t(91));return oe({},s,{value:void 0,defaultValue:void 0,children:""+i._wrapperState.initialValue})}function Q(i,s){var a=s.value;if(a==null){if(a=s.children,s=s.defaultValue,a!=null){if(s!=null)throw Error(t(92));if(Ke(a)){if(1<a.length)throw Error(t(93));a=a[0]}s=a}s==null&&(s=""),a=s}i._wrapperState={initialValue:De(a)}}function me(i,s){var a=De(s.value),f=De(s.defaultValue);a!=null&&(a=""+a,a!==i.value&&(i.value=a),s.defaultValue==null&&i.defaultValue!==a&&(i.defaultValue=a)),f!=null&&(i.defaultValue=""+f)}function ve(i){var s=i.textContent;s===i._wrapperState.initialValue&&s!==""&&s!==null&&(i.value=s)}function de(i){switch(i){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function He(i,s){return i==null||i==="http://www.w3.org/1999/xhtml"?de(s):i==="http://www.w3.org/2000/svg"&&s==="foreignObject"?"http://www.w3.org/1999/xhtml":i}var pe,ge=(function(i){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(s,a,f,p){MSApp.execUnsafeLocalFunction(function(){return i(s,a,f,p)})}:i})(function(i,s){if(i.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in i)i.innerHTML=s;else{for(pe=pe||document.createElement("div"),pe.innerHTML="<svg>"+s.valueOf().toString()+"</svg>",s=pe.firstChild;i.firstChild;)i.removeChild(i.firstChild);for(;s.firstChild;)i.appendChild(s.firstChild)}});function nt(i,s){if(s){var a=i.firstChild;if(a&&a===i.lastChild&&a.nodeType===3){a.nodeValue=s;return}}i.textContent=s}var ye={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Ue=["Webkit","ms","Moz","O"];Object.keys(ye).forEach(function(i){Ue.forEach(function(s){s=s+i.charAt(0).toUpperCase()+i.substring(1),ye[s]=ye[i]})});function be(i,s,a){return s==null||typeof s=="boolean"||s===""?"":a||typeof s!="number"||s===0||ye.hasOwnProperty(i)&&ye[i]?(""+s).trim():s+"px"}function je(i,s){i=i.style;for(var a in s)if(s.hasOwnProperty(a)){var f=a.indexOf("--")===0,p=be(a,s[a],f);a==="float"&&(a="cssFloat"),f?i.setProperty(a,p):i[a]=p}}var Fe=oe({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ct(i,s){if(s){if(Fe[i]&&(s.children!=null||s.dangerouslySetInnerHTML!=null))throw Error(t(137,i));if(s.dangerouslySetInnerHTML!=null){if(s.children!=null)throw Error(t(60));if(typeof s.dangerouslySetInnerHTML!="object"||!("__html"in s.dangerouslySetInnerHTML))throw Error(t(61))}if(s.style!=null&&typeof s.style!="object")throw Error(t(62))}}function it(i,s){if(i.indexOf("-")===-1)return typeof s.is=="string";switch(i){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var _t=null;function G(i){return i=i.target||i.srcElement||window,i.correspondingUseElement&&(i=i.correspondingUseElement),i.nodeType===3?i.parentNode:i}var Pe=null,ie=null,he=null;function Le(i){if(i=aa(i)){if(typeof Pe!="function")throw Error(t(280));var s=i.stateNode;s&&(s=El(s),Pe(i.stateNode,i.type,s))}}function Ie(i){ie?he?he.push(i):he=[i]:ie=i}function rt(){if(ie){var i=ie,s=he;if(he=ie=null,Le(i),s)for(i=0;i<s.length;i++)Le(s[i])}}function Ft(i,s){return i(s)}function Qt(){}var St=!1;function Un(i,s,a){if(St)return i(s,a);St=!0;try{return Ft(i,s,a)}finally{St=!1,(ie!==null||he!==null)&&(Qt(),rt())}}function Cn(i,s){var a=i.stateNode;if(a===null)return null;var f=El(a);if(f===null)return null;a=f[s];e:switch(s){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(f=!f.disabled)||(i=i.type,f=!(i==="button"||i==="input"||i==="select"||i==="textarea")),i=!f;break e;default:i=!1}if(i)return null;if(a&&typeof a!="function")throw Error(t(231,s,typeof a));return a}var Ns=!1;if(c)try{var pr={};Object.defineProperty(pr,"passive",{get:function(){Ns=!0}}),window.addEventListener("test",pr,pr),window.removeEventListener("test",pr,pr)}catch{Ns=!1}function Vi(i,s,a,f,p,_,T,U,V){var ee=Array.prototype.slice.call(arguments,3);try{s.apply(a,ee)}catch(Se){this.onError(Se)}}var Hi=!1,Qr=null,Jr=!1,mr=null,il={onError:function(i){Hi=!0,Qr=i}};function Us(i,s,a,f,p,_,T,U,V){Hi=!1,Qr=null,Vi.apply(il,arguments)}function rl(i,s,a,f,p,_,T,U,V){if(Us.apply(this,arguments),Hi){if(Hi){var ee=Qr;Hi=!1,Qr=null}else throw Error(t(198));Jr||(Jr=!0,mr=ee)}}function Ci(i){var s=i,a=i;if(i.alternate)for(;s.return;)s=s.return;else{i=s;do s=i,(s.flags&4098)!==0&&(a=s.return),i=s.return;while(i)}return s.tag===3?a:null}function sl(i){if(i.tag===13){var s=i.memoizedState;if(s===null&&(i=i.alternate,i!==null&&(s=i.memoizedState)),s!==null)return s.dehydrated}return null}function ol(i){if(Ci(i)!==i)throw Error(t(188))}function cc(i){var s=i.alternate;if(!s){if(s=Ci(i),s===null)throw Error(t(188));return s!==i?null:i}for(var a=i,f=s;;){var p=a.return;if(p===null)break;var _=p.alternate;if(_===null){if(f=p.return,f!==null){a=f;continue}break}if(p.child===_.child){for(_=p.child;_;){if(_===a)return ol(p),i;if(_===f)return ol(p),s;_=_.sibling}throw Error(t(188))}if(a.return!==f.return)a=p,f=_;else{for(var T=!1,U=p.child;U;){if(U===a){T=!0,a=p,f=_;break}if(U===f){T=!0,f=p,a=_;break}U=U.sibling}if(!T){for(U=_.child;U;){if(U===a){T=!0,a=_,f=p;break}if(U===f){T=!0,f=_,a=p;break}U=U.sibling}if(!T)throw Error(t(189))}}if(a.alternate!==f)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?i:s}function P(i){return i=cc(i),i!==null?j(i):null}function j(i){if(i.tag===5||i.tag===6)return i;for(i=i.child;i!==null;){var s=j(i);if(s!==null)return s;i=i.sibling}return null}var te=e.unstable_scheduleCallback,ne=e.unstable_cancelCallback,Y=e.unstable_shouldYield,Re=e.unstable_requestPaint,Ae=e.unstable_now,Xe=e.unstable_getCurrentPriorityLevel,Ge=e.unstable_ImmediatePriority,st=e.unstable_UserBlockingPriority,at=e.unstable_NormalPriority,Ye=e.unstable_LowPriority,yt=e.unstable_IdlePriority,Rt=null,vt=null;function pn(i){if(vt&&typeof vt.onCommitFiberRoot=="function")try{vt.onCommitFiberRoot(Rt,i,void 0,(i.current.flags&128)===128)}catch{}}var ht=Math.clz32?Math.clz32:At,$e=Math.log,fi=Math.LN2;function At(i){return i>>>=0,i===0?32:31-($e(i)/fi|0)|0}var mn=64,hi=4194304;function Jt(i){switch(i&-i){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return i&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return i}}function Ri(i,s){var a=i.pendingLanes;if(a===0)return 0;var f=0,p=i.suspendedLanes,_=i.pingedLanes,T=a&268435455;if(T!==0){var U=T&~p;U!==0?f=Jt(U):(_&=T,_!==0&&(f=Jt(_)))}else T=a&~p,T!==0?f=Jt(T):_!==0&&(f=Jt(_));if(f===0)return 0;if(s!==0&&s!==f&&(s&p)===0&&(p=f&-f,_=s&-s,p>=_||p===16&&(_&4194240)!==0))return s;if((f&4)!==0&&(f|=a&16),s=i.entangledLanes,s!==0)for(i=i.entanglements,s&=f;0<s;)a=31-ht(s),p=1<<a,f|=i[a],s&=~p;return f}function Nt(i,s){switch(i){case 1:case 2:case 4:return s+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return s+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ei(i,s){for(var a=i.suspendedLanes,f=i.pingedLanes,p=i.expirationTimes,_=i.pendingLanes;0<_;){var T=31-ht(_),U=1<<T,V=p[T];V===-1?((U&a)===0||(U&f)!==0)&&(p[T]=Nt(U,s)):V<=s&&(i.expiredLanes|=U),_&=~U}}function Gi(i){return i=i.pendingLanes&-1073741825,i!==0?i:i&1073741824?1073741824:0}function Rn(){var i=mn;return mn<<=1,(mn&4194240)===0&&(mn=64),i}function ti(i){for(var s=[],a=0;31>a;a++)s.push(i);return s}function Fn(i,s,a){i.pendingLanes|=s,s!==536870912&&(i.suspendedLanes=0,i.pingedLanes=0),i=i.eventTimes,s=31-ht(s),i[s]=a}function al(i,s){var a=i.pendingLanes&~s;i.pendingLanes=s,i.suspendedLanes=0,i.pingedLanes=0,i.expiredLanes&=s,i.mutableReadLanes&=s,i.entangledLanes&=s,s=i.entanglements;var f=i.eventTimes;for(i=i.expirationTimes;0<a;){var p=31-ht(a),_=1<<p;s[p]=0,f[p]=-1,i[p]=-1,a&=~_}}function fc(i,s){var a=i.entangledLanes|=s;for(i=i.entanglements;a;){var f=31-ht(a),p=1<<f;p&s|i[f]&s&&(i[f]|=s),a&=~p}}var bt=0;function Gp(i){return i&=-i,1<i?4<i?(i&268435455)!==0?16:536870912:4:1}var Wp,hc,jp,Xp,Yp,dc=!1,ll=[],gr=null,vr=null,_r=null,jo=new Map,Xo=new Map,yr=[],sS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function qp(i,s){switch(i){case"focusin":case"focusout":gr=null;break;case"dragenter":case"dragleave":vr=null;break;case"mouseover":case"mouseout":_r=null;break;case"pointerover":case"pointerout":jo.delete(s.pointerId);break;case"gotpointercapture":case"lostpointercapture":Xo.delete(s.pointerId)}}function Yo(i,s,a,f,p,_){return i===null||i.nativeEvent!==_?(i={blockedOn:s,domEventName:a,eventSystemFlags:f,nativeEvent:_,targetContainers:[p]},s!==null&&(s=aa(s),s!==null&&hc(s)),i):(i.eventSystemFlags|=f,s=i.targetContainers,p!==null&&s.indexOf(p)===-1&&s.push(p),i)}function oS(i,s,a,f,p){switch(s){case"focusin":return gr=Yo(gr,i,s,a,f,p),!0;case"dragenter":return vr=Yo(vr,i,s,a,f,p),!0;case"mouseover":return _r=Yo(_r,i,s,a,f,p),!0;case"pointerover":var _=p.pointerId;return jo.set(_,Yo(jo.get(_)||null,i,s,a,f,p)),!0;case"gotpointercapture":return _=p.pointerId,Xo.set(_,Yo(Xo.get(_)||null,i,s,a,f,p)),!0}return!1}function Kp(i){var s=es(i.target);if(s!==null){var a=Ci(s);if(a!==null){if(s=a.tag,s===13){if(s=sl(a),s!==null){i.blockedOn=s,Yp(i.priority,function(){jp(a)});return}}else if(s===3&&a.stateNode.current.memoizedState.isDehydrated){i.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}i.blockedOn=null}function ul(i){if(i.blockedOn!==null)return!1;for(var s=i.targetContainers;0<s.length;){var a=mc(i.domEventName,i.eventSystemFlags,s[0],i.nativeEvent);if(a===null){a=i.nativeEvent;var f=new a.constructor(a.type,a);_t=f,a.target.dispatchEvent(f),_t=null}else return s=aa(a),s!==null&&hc(s),i.blockedOn=a,!1;s.shift()}return!0}function $p(i,s,a){ul(i)&&a.delete(s)}function aS(){dc=!1,gr!==null&&ul(gr)&&(gr=null),vr!==null&&ul(vr)&&(vr=null),_r!==null&&ul(_r)&&(_r=null),jo.forEach($p),Xo.forEach($p)}function qo(i,s){i.blockedOn===s&&(i.blockedOn=null,dc||(dc=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,aS)))}function Ko(i){function s(p){return qo(p,i)}if(0<ll.length){qo(ll[0],i);for(var a=1;a<ll.length;a++){var f=ll[a];f.blockedOn===i&&(f.blockedOn=null)}}for(gr!==null&&qo(gr,i),vr!==null&&qo(vr,i),_r!==null&&qo(_r,i),jo.forEach(s),Xo.forEach(s),a=0;a<yr.length;a++)f=yr[a],f.blockedOn===i&&(f.blockedOn=null);for(;0<yr.length&&(a=yr[0],a.blockedOn===null);)Kp(a),a.blockedOn===null&&yr.shift()}var Fs=w.ReactCurrentBatchConfig,cl=!0;function lS(i,s,a,f){var p=bt,_=Fs.transition;Fs.transition=null;try{bt=1,pc(i,s,a,f)}finally{bt=p,Fs.transition=_}}function uS(i,s,a,f){var p=bt,_=Fs.transition;Fs.transition=null;try{bt=4,pc(i,s,a,f)}finally{bt=p,Fs.transition=_}}function pc(i,s,a,f){if(cl){var p=mc(i,s,a,f);if(p===null)Lc(i,s,f,fl,a),qp(i,f);else if(oS(p,i,s,a,f))f.stopPropagation();else if(qp(i,f),s&4&&-1<sS.indexOf(i)){for(;p!==null;){var _=aa(p);if(_!==null&&Wp(_),_=mc(i,s,a,f),_===null&&Lc(i,s,f,fl,a),_===p)break;p=_}p!==null&&f.stopPropagation()}else Lc(i,s,f,null,a)}}var fl=null;function mc(i,s,a,f){if(fl=null,i=G(f),i=es(i),i!==null)if(s=Ci(i),s===null)i=null;else if(a=s.tag,a===13){if(i=sl(s),i!==null)return i;i=null}else if(a===3){if(s.stateNode.current.memoizedState.isDehydrated)return s.tag===3?s.stateNode.containerInfo:null;i=null}else s!==i&&(i=null);return fl=i,null}function Zp(i){switch(i){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Xe()){case Ge:return 1;case st:return 4;case at:case Ye:return 16;case yt:return 536870912;default:return 16}default:return 16}}var xr=null,gc=null,hl=null;function Qp(){if(hl)return hl;var i,s=gc,a=s.length,f,p="value"in xr?xr.value:xr.textContent,_=p.length;for(i=0;i<a&&s[i]===p[i];i++);var T=a-i;for(f=1;f<=T&&s[a-f]===p[_-f];f++);return hl=p.slice(i,1<f?1-f:void 0)}function dl(i){var s=i.keyCode;return"charCode"in i?(i=i.charCode,i===0&&s===13&&(i=13)):i=s,i===10&&(i=13),32<=i||i===13?i:0}function pl(){return!0}function Jp(){return!1}function jn(i){function s(a,f,p,_,T){this._reactName=a,this._targetInst=p,this.type=f,this.nativeEvent=_,this.target=T,this.currentTarget=null;for(var U in i)i.hasOwnProperty(U)&&(a=i[U],this[U]=a?a(_):_[U]);return this.isDefaultPrevented=(_.defaultPrevented!=null?_.defaultPrevented:_.returnValue===!1)?pl:Jp,this.isPropagationStopped=Jp,this}return oe(s.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=pl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=pl)},persist:function(){},isPersistent:pl}),s}var Os={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(i){return i.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},vc=jn(Os),$o=oe({},Os,{view:0,detail:0}),cS=jn($o),_c,yc,Zo,ml=oe({},$o,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Sc,button:0,buttons:0,relatedTarget:function(i){return i.relatedTarget===void 0?i.fromElement===i.srcElement?i.toElement:i.fromElement:i.relatedTarget},movementX:function(i){return"movementX"in i?i.movementX:(i!==Zo&&(Zo&&i.type==="mousemove"?(_c=i.screenX-Zo.screenX,yc=i.screenY-Zo.screenY):yc=_c=0,Zo=i),_c)},movementY:function(i){return"movementY"in i?i.movementY:yc}}),em=jn(ml),fS=oe({},ml,{dataTransfer:0}),hS=jn(fS),dS=oe({},$o,{relatedTarget:0}),xc=jn(dS),pS=oe({},Os,{animationName:0,elapsedTime:0,pseudoElement:0}),mS=jn(pS),gS=oe({},Os,{clipboardData:function(i){return"clipboardData"in i?i.clipboardData:window.clipboardData}}),vS=jn(gS),_S=oe({},Os,{data:0}),tm=jn(_S),yS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},xS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},SS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function MS(i){var s=this.nativeEvent;return s.getModifierState?s.getModifierState(i):(i=SS[i])?!!s[i]:!1}function Sc(){return MS}var ES=oe({},$o,{key:function(i){if(i.key){var s=yS[i.key]||i.key;if(s!=="Unidentified")return s}return i.type==="keypress"?(i=dl(i),i===13?"Enter":String.fromCharCode(i)):i.type==="keydown"||i.type==="keyup"?xS[i.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Sc,charCode:function(i){return i.type==="keypress"?dl(i):0},keyCode:function(i){return i.type==="keydown"||i.type==="keyup"?i.keyCode:0},which:function(i){return i.type==="keypress"?dl(i):i.type==="keydown"||i.type==="keyup"?i.keyCode:0}}),TS=jn(ES),wS=oe({},ml,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),nm=jn(wS),AS=oe({},$o,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Sc}),CS=jn(AS),RS=oe({},Os,{propertyName:0,elapsedTime:0,pseudoElement:0}),PS=jn(RS),bS=oe({},ml,{deltaX:function(i){return"deltaX"in i?i.deltaX:"wheelDeltaX"in i?-i.wheelDeltaX:0},deltaY:function(i){return"deltaY"in i?i.deltaY:"wheelDeltaY"in i?-i.wheelDeltaY:"wheelDelta"in i?-i.wheelDelta:0},deltaZ:0,deltaMode:0}),DS=jn(bS),LS=[9,13,27,32],Mc=c&&"CompositionEvent"in window,Qo=null;c&&"documentMode"in document&&(Qo=document.documentMode);var IS=c&&"TextEvent"in window&&!Qo,im=c&&(!Mc||Qo&&8<Qo&&11>=Qo),rm=" ",sm=!1;function om(i,s){switch(i){case"keyup":return LS.indexOf(s.keyCode)!==-1;case"keydown":return s.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function am(i){return i=i.detail,typeof i=="object"&&"data"in i?i.data:null}var ks=!1;function NS(i,s){switch(i){case"compositionend":return am(s);case"keypress":return s.which!==32?null:(sm=!0,rm);case"textInput":return i=s.data,i===rm&&sm?null:i;default:return null}}function US(i,s){if(ks)return i==="compositionend"||!Mc&&om(i,s)?(i=Qp(),hl=gc=xr=null,ks=!1,i):null;switch(i){case"paste":return null;case"keypress":if(!(s.ctrlKey||s.altKey||s.metaKey)||s.ctrlKey&&s.altKey){if(s.char&&1<s.char.length)return s.char;if(s.which)return String.fromCharCode(s.which)}return null;case"compositionend":return im&&s.locale!=="ko"?null:s.data;default:return null}}var FS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function lm(i){var s=i&&i.nodeName&&i.nodeName.toLowerCase();return s==="input"?!!FS[i.type]:s==="textarea"}function um(i,s,a,f){Ie(f),s=xl(s,"onChange"),0<s.length&&(a=new vc("onChange","change",null,a,f),i.push({event:a,listeners:s}))}var Jo=null,ea=null;function OS(i){Cm(i,0)}function gl(i){var s=Gs(i);if(mt(s))return i}function kS(i,s){if(i==="change")return s}var cm=!1;if(c){var Ec;if(c){var Tc="oninput"in document;if(!Tc){var fm=document.createElement("div");fm.setAttribute("oninput","return;"),Tc=typeof fm.oninput=="function"}Ec=Tc}else Ec=!1;cm=Ec&&(!document.documentMode||9<document.documentMode)}function hm(){Jo&&(Jo.detachEvent("onpropertychange",dm),ea=Jo=null)}function dm(i){if(i.propertyName==="value"&&gl(ea)){var s=[];um(s,ea,i,G(i)),Un(OS,s)}}function BS(i,s,a){i==="focusin"?(hm(),Jo=s,ea=a,Jo.attachEvent("onpropertychange",dm)):i==="focusout"&&hm()}function zS(i){if(i==="selectionchange"||i==="keyup"||i==="keydown")return gl(ea)}function VS(i,s){if(i==="click")return gl(s)}function HS(i,s){if(i==="input"||i==="change")return gl(s)}function GS(i,s){return i===s&&(i!==0||1/i===1/s)||i!==i&&s!==s}var di=typeof Object.is=="function"?Object.is:GS;function ta(i,s){if(di(i,s))return!0;if(typeof i!="object"||i===null||typeof s!="object"||s===null)return!1;var a=Object.keys(i),f=Object.keys(s);if(a.length!==f.length)return!1;for(f=0;f<a.length;f++){var p=a[f];if(!h.call(s,p)||!di(i[p],s[p]))return!1}return!0}function pm(i){for(;i&&i.firstChild;)i=i.firstChild;return i}function mm(i,s){var a=pm(i);i=0;for(var f;a;){if(a.nodeType===3){if(f=i+a.textContent.length,i<=s&&f>=s)return{node:a,offset:s-i};i=f}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=pm(a)}}function gm(i,s){return i&&s?i===s?!0:i&&i.nodeType===3?!1:s&&s.nodeType===3?gm(i,s.parentNode):"contains"in i?i.contains(s):i.compareDocumentPosition?!!(i.compareDocumentPosition(s)&16):!1:!1}function vm(){for(var i=window,s=Pt();s instanceof i.HTMLIFrameElement;){try{var a=typeof s.contentWindow.location.href=="string"}catch{a=!1}if(a)i=s.contentWindow;else break;s=Pt(i.document)}return s}function wc(i){var s=i&&i.nodeName&&i.nodeName.toLowerCase();return s&&(s==="input"&&(i.type==="text"||i.type==="search"||i.type==="tel"||i.type==="url"||i.type==="password")||s==="textarea"||i.contentEditable==="true")}function WS(i){var s=vm(),a=i.focusedElem,f=i.selectionRange;if(s!==a&&a&&a.ownerDocument&&gm(a.ownerDocument.documentElement,a)){if(f!==null&&wc(a)){if(s=f.start,i=f.end,i===void 0&&(i=s),"selectionStart"in a)a.selectionStart=s,a.selectionEnd=Math.min(i,a.value.length);else if(i=(s=a.ownerDocument||document)&&s.defaultView||window,i.getSelection){i=i.getSelection();var p=a.textContent.length,_=Math.min(f.start,p);f=f.end===void 0?_:Math.min(f.end,p),!i.extend&&_>f&&(p=f,f=_,_=p),p=mm(a,_);var T=mm(a,f);p&&T&&(i.rangeCount!==1||i.anchorNode!==p.node||i.anchorOffset!==p.offset||i.focusNode!==T.node||i.focusOffset!==T.offset)&&(s=s.createRange(),s.setStart(p.node,p.offset),i.removeAllRanges(),_>f?(i.addRange(s),i.extend(T.node,T.offset)):(s.setEnd(T.node,T.offset),i.addRange(s)))}}for(s=[],i=a;i=i.parentNode;)i.nodeType===1&&s.push({element:i,left:i.scrollLeft,top:i.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<s.length;a++)i=s[a],i.element.scrollLeft=i.left,i.element.scrollTop=i.top}}var jS=c&&"documentMode"in document&&11>=document.documentMode,Bs=null,Ac=null,na=null,Cc=!1;function _m(i,s,a){var f=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Cc||Bs==null||Bs!==Pt(f)||(f=Bs,"selectionStart"in f&&wc(f)?f={start:f.selectionStart,end:f.selectionEnd}:(f=(f.ownerDocument&&f.ownerDocument.defaultView||window).getSelection(),f={anchorNode:f.anchorNode,anchorOffset:f.anchorOffset,focusNode:f.focusNode,focusOffset:f.focusOffset}),na&&ta(na,f)||(na=f,f=xl(Ac,"onSelect"),0<f.length&&(s=new vc("onSelect","select",null,s,a),i.push({event:s,listeners:f}),s.target=Bs)))}function vl(i,s){var a={};return a[i.toLowerCase()]=s.toLowerCase(),a["Webkit"+i]="webkit"+s,a["Moz"+i]="moz"+s,a}var zs={animationend:vl("Animation","AnimationEnd"),animationiteration:vl("Animation","AnimationIteration"),animationstart:vl("Animation","AnimationStart"),transitionend:vl("Transition","TransitionEnd")},Rc={},ym={};c&&(ym=document.createElement("div").style,"AnimationEvent"in window||(delete zs.animationend.animation,delete zs.animationiteration.animation,delete zs.animationstart.animation),"TransitionEvent"in window||delete zs.transitionend.transition);function _l(i){if(Rc[i])return Rc[i];if(!zs[i])return i;var s=zs[i],a;for(a in s)if(s.hasOwnProperty(a)&&a in ym)return Rc[i]=s[a];return i}var xm=_l("animationend"),Sm=_l("animationiteration"),Mm=_l("animationstart"),Em=_l("transitionend"),Tm=new Map,wm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Sr(i,s){Tm.set(i,s),l(s,[i])}for(var Pc=0;Pc<wm.length;Pc++){var bc=wm[Pc],XS=bc.toLowerCase(),YS=bc[0].toUpperCase()+bc.slice(1);Sr(XS,"on"+YS)}Sr(xm,"onAnimationEnd"),Sr(Sm,"onAnimationIteration"),Sr(Mm,"onAnimationStart"),Sr("dblclick","onDoubleClick"),Sr("focusin","onFocus"),Sr("focusout","onBlur"),Sr(Em,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ia="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),qS=new Set("cancel close invalid load scroll toggle".split(" ").concat(ia));function Am(i,s,a){var f=i.type||"unknown-event";i.currentTarget=a,rl(f,s,void 0,i),i.currentTarget=null}function Cm(i,s){s=(s&4)!==0;for(var a=0;a<i.length;a++){var f=i[a],p=f.event;f=f.listeners;e:{var _=void 0;if(s)for(var T=f.length-1;0<=T;T--){var U=f[T],V=U.instance,ee=U.currentTarget;if(U=U.listener,V!==_&&p.isPropagationStopped())break e;Am(p,U,ee),_=V}else for(T=0;T<f.length;T++){if(U=f[T],V=U.instance,ee=U.currentTarget,U=U.listener,V!==_&&p.isPropagationStopped())break e;Am(p,U,ee),_=V}}}if(Jr)throw i=mr,Jr=!1,mr=null,i}function Ot(i,s){var a=s[kc];a===void 0&&(a=s[kc]=new Set);var f=i+"__bubble";a.has(f)||(Rm(s,i,2,!1),a.add(f))}function Dc(i,s,a){var f=0;s&&(f|=4),Rm(a,i,f,s)}var yl="_reactListening"+Math.random().toString(36).slice(2);function ra(i){if(!i[yl]){i[yl]=!0,r.forEach(function(a){a!=="selectionchange"&&(qS.has(a)||Dc(a,!1,i),Dc(a,!0,i))});var s=i.nodeType===9?i:i.ownerDocument;s===null||s[yl]||(s[yl]=!0,Dc("selectionchange",!1,s))}}function Rm(i,s,a,f){switch(Zp(s)){case 1:var p=lS;break;case 4:p=uS;break;default:p=pc}a=p.bind(null,s,a,i),p=void 0,!Ns||s!=="touchstart"&&s!=="touchmove"&&s!=="wheel"||(p=!0),f?p!==void 0?i.addEventListener(s,a,{capture:!0,passive:p}):i.addEventListener(s,a,!0):p!==void 0?i.addEventListener(s,a,{passive:p}):i.addEventListener(s,a,!1)}function Lc(i,s,a,f,p){var _=f;if((s&1)===0&&(s&2)===0&&f!==null)e:for(;;){if(f===null)return;var T=f.tag;if(T===3||T===4){var U=f.stateNode.containerInfo;if(U===p||U.nodeType===8&&U.parentNode===p)break;if(T===4)for(T=f.return;T!==null;){var V=T.tag;if((V===3||V===4)&&(V=T.stateNode.containerInfo,V===p||V.nodeType===8&&V.parentNode===p))return;T=T.return}for(;U!==null;){if(T=es(U),T===null)return;if(V=T.tag,V===5||V===6){f=_=T;continue e}U=U.parentNode}}f=f.return}Un(function(){var ee=_,Se=G(a),Te=[];e:{var _e=Tm.get(i);if(_e!==void 0){var ke=vc,Ve=i;switch(i){case"keypress":if(dl(a)===0)break e;case"keydown":case"keyup":ke=TS;break;case"focusin":Ve="focus",ke=xc;break;case"focusout":Ve="blur",ke=xc;break;case"beforeblur":case"afterblur":ke=xc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ke=em;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ke=hS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ke=CS;break;case xm:case Sm:case Mm:ke=mS;break;case Em:ke=PS;break;case"scroll":ke=cS;break;case"wheel":ke=DS;break;case"copy":case"cut":case"paste":ke=vS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ke=nm}var We=(s&4)!==0,Yt=!We&&i==="scroll",$=We?_e!==null?_e+"Capture":null:_e;We=[];for(var H=ee,Z;H!==null;){Z=H;var Ce=Z.stateNode;if(Z.tag===5&&Ce!==null&&(Z=Ce,$!==null&&(Ce=Cn(H,$),Ce!=null&&We.push(sa(H,Ce,Z)))),Yt)break;H=H.return}0<We.length&&(_e=new ke(_e,Ve,null,a,Se),Te.push({event:_e,listeners:We}))}}if((s&7)===0){e:{if(_e=i==="mouseover"||i==="pointerover",ke=i==="mouseout"||i==="pointerout",_e&&a!==_t&&(Ve=a.relatedTarget||a.fromElement)&&(es(Ve)||Ve[Wi]))break e;if((ke||_e)&&(_e=Se.window===Se?Se:(_e=Se.ownerDocument)?_e.defaultView||_e.parentWindow:window,ke?(Ve=a.relatedTarget||a.toElement,ke=ee,Ve=Ve?es(Ve):null,Ve!==null&&(Yt=Ci(Ve),Ve!==Yt||Ve.tag!==5&&Ve.tag!==6)&&(Ve=null)):(ke=null,Ve=ee),ke!==Ve)){if(We=em,Ce="onMouseLeave",$="onMouseEnter",H="mouse",(i==="pointerout"||i==="pointerover")&&(We=nm,Ce="onPointerLeave",$="onPointerEnter",H="pointer"),Yt=ke==null?_e:Gs(ke),Z=Ve==null?_e:Gs(Ve),_e=new We(Ce,H+"leave",ke,a,Se),_e.target=Yt,_e.relatedTarget=Z,Ce=null,es(Se)===ee&&(We=new We($,H+"enter",Ve,a,Se),We.target=Z,We.relatedTarget=Yt,Ce=We),Yt=Ce,ke&&Ve)t:{for(We=ke,$=Ve,H=0,Z=We;Z;Z=Vs(Z))H++;for(Z=0,Ce=$;Ce;Ce=Vs(Ce))Z++;for(;0<H-Z;)We=Vs(We),H--;for(;0<Z-H;)$=Vs($),Z--;for(;H--;){if(We===$||$!==null&&We===$.alternate)break t;We=Vs(We),$=Vs($)}We=null}else We=null;ke!==null&&Pm(Te,_e,ke,We,!1),Ve!==null&&Yt!==null&&Pm(Te,Yt,Ve,We,!0)}}e:{if(_e=ee?Gs(ee):window,ke=_e.nodeName&&_e.nodeName.toLowerCase(),ke==="select"||ke==="input"&&_e.type==="file")var qe=kS;else if(lm(_e))if(cm)qe=HS;else{qe=zS;var Je=BS}else(ke=_e.nodeName)&&ke.toLowerCase()==="input"&&(_e.type==="checkbox"||_e.type==="radio")&&(qe=VS);if(qe&&(qe=qe(i,ee))){um(Te,qe,a,Se);break e}Je&&Je(i,_e,ee),i==="focusout"&&(Je=_e._wrapperState)&&Je.controlled&&_e.type==="number"&&wt(_e,"number",_e.value)}switch(Je=ee?Gs(ee):window,i){case"focusin":(lm(Je)||Je.contentEditable==="true")&&(Bs=Je,Ac=ee,na=null);break;case"focusout":na=Ac=Bs=null;break;case"mousedown":Cc=!0;break;case"contextmenu":case"mouseup":case"dragend":Cc=!1,_m(Te,a,Se);break;case"selectionchange":if(jS)break;case"keydown":case"keyup":_m(Te,a,Se)}var et;if(Mc)e:{switch(i){case"compositionstart":var ot="onCompositionStart";break e;case"compositionend":ot="onCompositionEnd";break e;case"compositionupdate":ot="onCompositionUpdate";break e}ot=void 0}else ks?om(i,a)&&(ot="onCompositionEnd"):i==="keydown"&&a.keyCode===229&&(ot="onCompositionStart");ot&&(im&&a.locale!=="ko"&&(ks||ot!=="onCompositionStart"?ot==="onCompositionEnd"&&ks&&(et=Qp()):(xr=Se,gc="value"in xr?xr.value:xr.textContent,ks=!0)),Je=xl(ee,ot),0<Je.length&&(ot=new tm(ot,i,null,a,Se),Te.push({event:ot,listeners:Je}),et?ot.data=et:(et=am(a),et!==null&&(ot.data=et)))),(et=IS?NS(i,a):US(i,a))&&(ee=xl(ee,"onBeforeInput"),0<ee.length&&(Se=new tm("onBeforeInput","beforeinput",null,a,Se),Te.push({event:Se,listeners:ee}),Se.data=et))}Cm(Te,s)})}function sa(i,s,a){return{instance:i,listener:s,currentTarget:a}}function xl(i,s){for(var a=s+"Capture",f=[];i!==null;){var p=i,_=p.stateNode;p.tag===5&&_!==null&&(p=_,_=Cn(i,a),_!=null&&f.unshift(sa(i,_,p)),_=Cn(i,s),_!=null&&f.push(sa(i,_,p))),i=i.return}return f}function Vs(i){if(i===null)return null;do i=i.return;while(i&&i.tag!==5);return i||null}function Pm(i,s,a,f,p){for(var _=s._reactName,T=[];a!==null&&a!==f;){var U=a,V=U.alternate,ee=U.stateNode;if(V!==null&&V===f)break;U.tag===5&&ee!==null&&(U=ee,p?(V=Cn(a,_),V!=null&&T.unshift(sa(a,V,U))):p||(V=Cn(a,_),V!=null&&T.push(sa(a,V,U)))),a=a.return}T.length!==0&&i.push({event:s,listeners:T})}var KS=/\r\n?/g,$S=/\u0000|\uFFFD/g;function bm(i){return(typeof i=="string"?i:""+i).replace(KS,`
`).replace($S,"")}function Sl(i,s,a){if(s=bm(s),bm(i)!==s&&a)throw Error(t(425))}function Ml(){}var Ic=null,Nc=null;function Uc(i,s){return i==="textarea"||i==="noscript"||typeof s.children=="string"||typeof s.children=="number"||typeof s.dangerouslySetInnerHTML=="object"&&s.dangerouslySetInnerHTML!==null&&s.dangerouslySetInnerHTML.__html!=null}var Fc=typeof setTimeout=="function"?setTimeout:void 0,ZS=typeof clearTimeout=="function"?clearTimeout:void 0,Dm=typeof Promise=="function"?Promise:void 0,QS=typeof queueMicrotask=="function"?queueMicrotask:typeof Dm<"u"?function(i){return Dm.resolve(null).then(i).catch(JS)}:Fc;function JS(i){setTimeout(function(){throw i})}function Oc(i,s){var a=s,f=0;do{var p=a.nextSibling;if(i.removeChild(a),p&&p.nodeType===8)if(a=p.data,a==="/$"){if(f===0){i.removeChild(p),Ko(s);return}f--}else a!=="$"&&a!=="$?"&&a!=="$!"||f++;a=p}while(a);Ko(s)}function Mr(i){for(;i!=null;i=i.nextSibling){var s=i.nodeType;if(s===1||s===3)break;if(s===8){if(s=i.data,s==="$"||s==="$!"||s==="$?")break;if(s==="/$")return null}}return i}function Lm(i){i=i.previousSibling;for(var s=0;i;){if(i.nodeType===8){var a=i.data;if(a==="$"||a==="$!"||a==="$?"){if(s===0)return i;s--}else a==="/$"&&s++}i=i.previousSibling}return null}var Hs=Math.random().toString(36).slice(2),Pi="__reactFiber$"+Hs,oa="__reactProps$"+Hs,Wi="__reactContainer$"+Hs,kc="__reactEvents$"+Hs,eM="__reactListeners$"+Hs,tM="__reactHandles$"+Hs;function es(i){var s=i[Pi];if(s)return s;for(var a=i.parentNode;a;){if(s=a[Wi]||a[Pi]){if(a=s.alternate,s.child!==null||a!==null&&a.child!==null)for(i=Lm(i);i!==null;){if(a=i[Pi])return a;i=Lm(i)}return s}i=a,a=i.parentNode}return null}function aa(i){return i=i[Pi]||i[Wi],!i||i.tag!==5&&i.tag!==6&&i.tag!==13&&i.tag!==3?null:i}function Gs(i){if(i.tag===5||i.tag===6)return i.stateNode;throw Error(t(33))}function El(i){return i[oa]||null}var Bc=[],Ws=-1;function Er(i){return{current:i}}function kt(i){0>Ws||(i.current=Bc[Ws],Bc[Ws]=null,Ws--)}function Ut(i,s){Ws++,Bc[Ws]=i.current,i.current=s}var Tr={},gn=Er(Tr),On=Er(!1),ts=Tr;function js(i,s){var a=i.type.contextTypes;if(!a)return Tr;var f=i.stateNode;if(f&&f.__reactInternalMemoizedUnmaskedChildContext===s)return f.__reactInternalMemoizedMaskedChildContext;var p={},_;for(_ in a)p[_]=s[_];return f&&(i=i.stateNode,i.__reactInternalMemoizedUnmaskedChildContext=s,i.__reactInternalMemoizedMaskedChildContext=p),p}function kn(i){return i=i.childContextTypes,i!=null}function Tl(){kt(On),kt(gn)}function Im(i,s,a){if(gn.current!==Tr)throw Error(t(168));Ut(gn,s),Ut(On,a)}function Nm(i,s,a){var f=i.stateNode;if(s=s.childContextTypes,typeof f.getChildContext!="function")return a;f=f.getChildContext();for(var p in f)if(!(p in s))throw Error(t(108,xe(i)||"Unknown",p));return oe({},a,f)}function wl(i){return i=(i=i.stateNode)&&i.__reactInternalMemoizedMergedChildContext||Tr,ts=gn.current,Ut(gn,i),Ut(On,On.current),!0}function Um(i,s,a){var f=i.stateNode;if(!f)throw Error(t(169));a?(i=Nm(i,s,ts),f.__reactInternalMemoizedMergedChildContext=i,kt(On),kt(gn),Ut(gn,i)):kt(On),Ut(On,a)}var ji=null,Al=!1,zc=!1;function Fm(i){ji===null?ji=[i]:ji.push(i)}function nM(i){Al=!0,Fm(i)}function wr(){if(!zc&&ji!==null){zc=!0;var i=0,s=bt;try{var a=ji;for(bt=1;i<a.length;i++){var f=a[i];do f=f(!0);while(f!==null)}ji=null,Al=!1}catch(p){throw ji!==null&&(ji=ji.slice(i+1)),te(Ge,wr),p}finally{bt=s,zc=!1}}return null}var Xs=[],Ys=0,Cl=null,Rl=0,ni=[],ii=0,ns=null,Xi=1,Yi="";function is(i,s){Xs[Ys++]=Rl,Xs[Ys++]=Cl,Cl=i,Rl=s}function Om(i,s,a){ni[ii++]=Xi,ni[ii++]=Yi,ni[ii++]=ns,ns=i;var f=Xi;i=Yi;var p=32-ht(f)-1;f&=~(1<<p),a+=1;var _=32-ht(s)+p;if(30<_){var T=p-p%5;_=(f&(1<<T)-1).toString(32),f>>=T,p-=T,Xi=1<<32-ht(s)+p|a<<p|f,Yi=_+i}else Xi=1<<_|a<<p|f,Yi=i}function Vc(i){i.return!==null&&(is(i,1),Om(i,1,0))}function Hc(i){for(;i===Cl;)Cl=Xs[--Ys],Xs[Ys]=null,Rl=Xs[--Ys],Xs[Ys]=null;for(;i===ns;)ns=ni[--ii],ni[ii]=null,Yi=ni[--ii],ni[ii]=null,Xi=ni[--ii],ni[ii]=null}var Xn=null,Yn=null,zt=!1,pi=null;function km(i,s){var a=ai(5,null,null,0);a.elementType="DELETED",a.stateNode=s,a.return=i,s=i.deletions,s===null?(i.deletions=[a],i.flags|=16):s.push(a)}function Bm(i,s){switch(i.tag){case 5:var a=i.type;return s=s.nodeType!==1||a.toLowerCase()!==s.nodeName.toLowerCase()?null:s,s!==null?(i.stateNode=s,Xn=i,Yn=Mr(s.firstChild),!0):!1;case 6:return s=i.pendingProps===""||s.nodeType!==3?null:s,s!==null?(i.stateNode=s,Xn=i,Yn=null,!0):!1;case 13:return s=s.nodeType!==8?null:s,s!==null?(a=ns!==null?{id:Xi,overflow:Yi}:null,i.memoizedState={dehydrated:s,treeContext:a,retryLane:1073741824},a=ai(18,null,null,0),a.stateNode=s,a.return=i,i.child=a,Xn=i,Yn=null,!0):!1;default:return!1}}function Gc(i){return(i.mode&1)!==0&&(i.flags&128)===0}function Wc(i){if(zt){var s=Yn;if(s){var a=s;if(!Bm(i,s)){if(Gc(i))throw Error(t(418));s=Mr(a.nextSibling);var f=Xn;s&&Bm(i,s)?km(f,a):(i.flags=i.flags&-4097|2,zt=!1,Xn=i)}}else{if(Gc(i))throw Error(t(418));i.flags=i.flags&-4097|2,zt=!1,Xn=i}}}function zm(i){for(i=i.return;i!==null&&i.tag!==5&&i.tag!==3&&i.tag!==13;)i=i.return;Xn=i}function Pl(i){if(i!==Xn)return!1;if(!zt)return zm(i),zt=!0,!1;var s;if((s=i.tag!==3)&&!(s=i.tag!==5)&&(s=i.type,s=s!=="head"&&s!=="body"&&!Uc(i.type,i.memoizedProps)),s&&(s=Yn)){if(Gc(i))throw Vm(),Error(t(418));for(;s;)km(i,s),s=Mr(s.nextSibling)}if(zm(i),i.tag===13){if(i=i.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(t(317));e:{for(i=i.nextSibling,s=0;i;){if(i.nodeType===8){var a=i.data;if(a==="/$"){if(s===0){Yn=Mr(i.nextSibling);break e}s--}else a!=="$"&&a!=="$!"&&a!=="$?"||s++}i=i.nextSibling}Yn=null}}else Yn=Xn?Mr(i.stateNode.nextSibling):null;return!0}function Vm(){for(var i=Yn;i;)i=Mr(i.nextSibling)}function qs(){Yn=Xn=null,zt=!1}function jc(i){pi===null?pi=[i]:pi.push(i)}var iM=w.ReactCurrentBatchConfig;function la(i,s,a){if(i=a.ref,i!==null&&typeof i!="function"&&typeof i!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var f=a.stateNode}if(!f)throw Error(t(147,i));var p=f,_=""+i;return s!==null&&s.ref!==null&&typeof s.ref=="function"&&s.ref._stringRef===_?s.ref:(s=function(T){var U=p.refs;T===null?delete U[_]:U[_]=T},s._stringRef=_,s)}if(typeof i!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,i))}return i}function bl(i,s){throw i=Object.prototype.toString.call(s),Error(t(31,i==="[object Object]"?"object with keys {"+Object.keys(s).join(", ")+"}":i))}function Hm(i){var s=i._init;return s(i._payload)}function Gm(i){function s($,H){if(i){var Z=$.deletions;Z===null?($.deletions=[H],$.flags|=16):Z.push(H)}}function a($,H){if(!i)return null;for(;H!==null;)s($,H),H=H.sibling;return null}function f($,H){for($=new Map;H!==null;)H.key!==null?$.set(H.key,H):$.set(H.index,H),H=H.sibling;return $}function p($,H){return $=Ir($,H),$.index=0,$.sibling=null,$}function _($,H,Z){return $.index=Z,i?(Z=$.alternate,Z!==null?(Z=Z.index,Z<H?($.flags|=2,H):Z):($.flags|=2,H)):($.flags|=1048576,H)}function T($){return i&&$.alternate===null&&($.flags|=2),$}function U($,H,Z,Ce){return H===null||H.tag!==6?(H=Of(Z,$.mode,Ce),H.return=$,H):(H=p(H,Z),H.return=$,H)}function V($,H,Z,Ce){var qe=Z.type;return qe===N?Se($,H,Z.props.children,Ce,Z.key):H!==null&&(H.elementType===qe||typeof qe=="object"&&qe!==null&&qe.$$typeof===le&&Hm(qe)===H.type)?(Ce=p(H,Z.props),Ce.ref=la($,H,Z),Ce.return=$,Ce):(Ce=eu(Z.type,Z.key,Z.props,null,$.mode,Ce),Ce.ref=la($,H,Z),Ce.return=$,Ce)}function ee($,H,Z,Ce){return H===null||H.tag!==4||H.stateNode.containerInfo!==Z.containerInfo||H.stateNode.implementation!==Z.implementation?(H=kf(Z,$.mode,Ce),H.return=$,H):(H=p(H,Z.children||[]),H.return=$,H)}function Se($,H,Z,Ce,qe){return H===null||H.tag!==7?(H=fs(Z,$.mode,Ce,qe),H.return=$,H):(H=p(H,Z),H.return=$,H)}function Te($,H,Z){if(typeof H=="string"&&H!==""||typeof H=="number")return H=Of(""+H,$.mode,Z),H.return=$,H;if(typeof H=="object"&&H!==null){switch(H.$$typeof){case B:return Z=eu(H.type,H.key,H.props,null,$.mode,Z),Z.ref=la($,null,H),Z.return=$,Z;case F:return H=kf(H,$.mode,Z),H.return=$,H;case le:var Ce=H._init;return Te($,Ce(H._payload),Z)}if(Ke(H)||ue(H))return H=fs(H,$.mode,Z,null),H.return=$,H;bl($,H)}return null}function _e($,H,Z,Ce){var qe=H!==null?H.key:null;if(typeof Z=="string"&&Z!==""||typeof Z=="number")return qe!==null?null:U($,H,""+Z,Ce);if(typeof Z=="object"&&Z!==null){switch(Z.$$typeof){case B:return Z.key===qe?V($,H,Z,Ce):null;case F:return Z.key===qe?ee($,H,Z,Ce):null;case le:return qe=Z._init,_e($,H,qe(Z._payload),Ce)}if(Ke(Z)||ue(Z))return qe!==null?null:Se($,H,Z,Ce,null);bl($,Z)}return null}function ke($,H,Z,Ce,qe){if(typeof Ce=="string"&&Ce!==""||typeof Ce=="number")return $=$.get(Z)||null,U(H,$,""+Ce,qe);if(typeof Ce=="object"&&Ce!==null){switch(Ce.$$typeof){case B:return $=$.get(Ce.key===null?Z:Ce.key)||null,V(H,$,Ce,qe);case F:return $=$.get(Ce.key===null?Z:Ce.key)||null,ee(H,$,Ce,qe);case le:var Je=Ce._init;return ke($,H,Z,Je(Ce._payload),qe)}if(Ke(Ce)||ue(Ce))return $=$.get(Z)||null,Se(H,$,Ce,qe,null);bl(H,Ce)}return null}function Ve($,H,Z,Ce){for(var qe=null,Je=null,et=H,ot=H=0,ln=null;et!==null&&ot<Z.length;ot++){et.index>ot?(ln=et,et=null):ln=et.sibling;var Ct=_e($,et,Z[ot],Ce);if(Ct===null){et===null&&(et=ln);break}i&&et&&Ct.alternate===null&&s($,et),H=_(Ct,H,ot),Je===null?qe=Ct:Je.sibling=Ct,Je=Ct,et=ln}if(ot===Z.length)return a($,et),zt&&is($,ot),qe;if(et===null){for(;ot<Z.length;ot++)et=Te($,Z[ot],Ce),et!==null&&(H=_(et,H,ot),Je===null?qe=et:Je.sibling=et,Je=et);return zt&&is($,ot),qe}for(et=f($,et);ot<Z.length;ot++)ln=ke(et,$,ot,Z[ot],Ce),ln!==null&&(i&&ln.alternate!==null&&et.delete(ln.key===null?ot:ln.key),H=_(ln,H,ot),Je===null?qe=ln:Je.sibling=ln,Je=ln);return i&&et.forEach(function(Nr){return s($,Nr)}),zt&&is($,ot),qe}function We($,H,Z,Ce){var qe=ue(Z);if(typeof qe!="function")throw Error(t(150));if(Z=qe.call(Z),Z==null)throw Error(t(151));for(var Je=qe=null,et=H,ot=H=0,ln=null,Ct=Z.next();et!==null&&!Ct.done;ot++,Ct=Z.next()){et.index>ot?(ln=et,et=null):ln=et.sibling;var Nr=_e($,et,Ct.value,Ce);if(Nr===null){et===null&&(et=ln);break}i&&et&&Nr.alternate===null&&s($,et),H=_(Nr,H,ot),Je===null?qe=Nr:Je.sibling=Nr,Je=Nr,et=ln}if(Ct.done)return a($,et),zt&&is($,ot),qe;if(et===null){for(;!Ct.done;ot++,Ct=Z.next())Ct=Te($,Ct.value,Ce),Ct!==null&&(H=_(Ct,H,ot),Je===null?qe=Ct:Je.sibling=Ct,Je=Ct);return zt&&is($,ot),qe}for(et=f($,et);!Ct.done;ot++,Ct=Z.next())Ct=ke(et,$,ot,Ct.value,Ce),Ct!==null&&(i&&Ct.alternate!==null&&et.delete(Ct.key===null?ot:Ct.key),H=_(Ct,H,ot),Je===null?qe=Ct:Je.sibling=Ct,Je=Ct);return i&&et.forEach(function(FM){return s($,FM)}),zt&&is($,ot),qe}function Yt($,H,Z,Ce){if(typeof Z=="object"&&Z!==null&&Z.type===N&&Z.key===null&&(Z=Z.props.children),typeof Z=="object"&&Z!==null){switch(Z.$$typeof){case B:e:{for(var qe=Z.key,Je=H;Je!==null;){if(Je.key===qe){if(qe=Z.type,qe===N){if(Je.tag===7){a($,Je.sibling),H=p(Je,Z.props.children),H.return=$,$=H;break e}}else if(Je.elementType===qe||typeof qe=="object"&&qe!==null&&qe.$$typeof===le&&Hm(qe)===Je.type){a($,Je.sibling),H=p(Je,Z.props),H.ref=la($,Je,Z),H.return=$,$=H;break e}a($,Je);break}else s($,Je);Je=Je.sibling}Z.type===N?(H=fs(Z.props.children,$.mode,Ce,Z.key),H.return=$,$=H):(Ce=eu(Z.type,Z.key,Z.props,null,$.mode,Ce),Ce.ref=la($,H,Z),Ce.return=$,$=Ce)}return T($);case F:e:{for(Je=Z.key;H!==null;){if(H.key===Je)if(H.tag===4&&H.stateNode.containerInfo===Z.containerInfo&&H.stateNode.implementation===Z.implementation){a($,H.sibling),H=p(H,Z.children||[]),H.return=$,$=H;break e}else{a($,H);break}else s($,H);H=H.sibling}H=kf(Z,$.mode,Ce),H.return=$,$=H}return T($);case le:return Je=Z._init,Yt($,H,Je(Z._payload),Ce)}if(Ke(Z))return Ve($,H,Z,Ce);if(ue(Z))return We($,H,Z,Ce);bl($,Z)}return typeof Z=="string"&&Z!==""||typeof Z=="number"?(Z=""+Z,H!==null&&H.tag===6?(a($,H.sibling),H=p(H,Z),H.return=$,$=H):(a($,H),H=Of(Z,$.mode,Ce),H.return=$,$=H),T($)):a($,H)}return Yt}var Ks=Gm(!0),Wm=Gm(!1),Dl=Er(null),Ll=null,$s=null,Xc=null;function Yc(){Xc=$s=Ll=null}function qc(i){var s=Dl.current;kt(Dl),i._currentValue=s}function Kc(i,s,a){for(;i!==null;){var f=i.alternate;if((i.childLanes&s)!==s?(i.childLanes|=s,f!==null&&(f.childLanes|=s)):f!==null&&(f.childLanes&s)!==s&&(f.childLanes|=s),i===a)break;i=i.return}}function Zs(i,s){Ll=i,Xc=$s=null,i=i.dependencies,i!==null&&i.firstContext!==null&&((i.lanes&s)!==0&&(Bn=!0),i.firstContext=null)}function ri(i){var s=i._currentValue;if(Xc!==i)if(i={context:i,memoizedValue:s,next:null},$s===null){if(Ll===null)throw Error(t(308));$s=i,Ll.dependencies={lanes:0,firstContext:i}}else $s=$s.next=i;return s}var rs=null;function $c(i){rs===null?rs=[i]:rs.push(i)}function jm(i,s,a,f){var p=s.interleaved;return p===null?(a.next=a,$c(s)):(a.next=p.next,p.next=a),s.interleaved=a,qi(i,f)}function qi(i,s){i.lanes|=s;var a=i.alternate;for(a!==null&&(a.lanes|=s),a=i,i=i.return;i!==null;)i.childLanes|=s,a=i.alternate,a!==null&&(a.childLanes|=s),a=i,i=i.return;return a.tag===3?a.stateNode:null}var Ar=!1;function Zc(i){i.updateQueue={baseState:i.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Xm(i,s){i=i.updateQueue,s.updateQueue===i&&(s.updateQueue={baseState:i.baseState,firstBaseUpdate:i.firstBaseUpdate,lastBaseUpdate:i.lastBaseUpdate,shared:i.shared,effects:i.effects})}function Ki(i,s){return{eventTime:i,lane:s,tag:0,payload:null,callback:null,next:null}}function Cr(i,s,a){var f=i.updateQueue;if(f===null)return null;if(f=f.shared,(Mt&2)!==0){var p=f.pending;return p===null?s.next=s:(s.next=p.next,p.next=s),f.pending=s,qi(i,a)}return p=f.interleaved,p===null?(s.next=s,$c(f)):(s.next=p.next,p.next=s),f.interleaved=s,qi(i,a)}function Il(i,s,a){if(s=s.updateQueue,s!==null&&(s=s.shared,(a&4194240)!==0)){var f=s.lanes;f&=i.pendingLanes,a|=f,s.lanes=a,fc(i,a)}}function Ym(i,s){var a=i.updateQueue,f=i.alternate;if(f!==null&&(f=f.updateQueue,a===f)){var p=null,_=null;if(a=a.firstBaseUpdate,a!==null){do{var T={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};_===null?p=_=T:_=_.next=T,a=a.next}while(a!==null);_===null?p=_=s:_=_.next=s}else p=_=s;a={baseState:f.baseState,firstBaseUpdate:p,lastBaseUpdate:_,shared:f.shared,effects:f.effects},i.updateQueue=a;return}i=a.lastBaseUpdate,i===null?a.firstBaseUpdate=s:i.next=s,a.lastBaseUpdate=s}function Nl(i,s,a,f){var p=i.updateQueue;Ar=!1;var _=p.firstBaseUpdate,T=p.lastBaseUpdate,U=p.shared.pending;if(U!==null){p.shared.pending=null;var V=U,ee=V.next;V.next=null,T===null?_=ee:T.next=ee,T=V;var Se=i.alternate;Se!==null&&(Se=Se.updateQueue,U=Se.lastBaseUpdate,U!==T&&(U===null?Se.firstBaseUpdate=ee:U.next=ee,Se.lastBaseUpdate=V))}if(_!==null){var Te=p.baseState;T=0,Se=ee=V=null,U=_;do{var _e=U.lane,ke=U.eventTime;if((f&_e)===_e){Se!==null&&(Se=Se.next={eventTime:ke,lane:0,tag:U.tag,payload:U.payload,callback:U.callback,next:null});e:{var Ve=i,We=U;switch(_e=s,ke=a,We.tag){case 1:if(Ve=We.payload,typeof Ve=="function"){Te=Ve.call(ke,Te,_e);break e}Te=Ve;break e;case 3:Ve.flags=Ve.flags&-65537|128;case 0:if(Ve=We.payload,_e=typeof Ve=="function"?Ve.call(ke,Te,_e):Ve,_e==null)break e;Te=oe({},Te,_e);break e;case 2:Ar=!0}}U.callback!==null&&U.lane!==0&&(i.flags|=64,_e=p.effects,_e===null?p.effects=[U]:_e.push(U))}else ke={eventTime:ke,lane:_e,tag:U.tag,payload:U.payload,callback:U.callback,next:null},Se===null?(ee=Se=ke,V=Te):Se=Se.next=ke,T|=_e;if(U=U.next,U===null){if(U=p.shared.pending,U===null)break;_e=U,U=_e.next,_e.next=null,p.lastBaseUpdate=_e,p.shared.pending=null}}while(!0);if(Se===null&&(V=Te),p.baseState=V,p.firstBaseUpdate=ee,p.lastBaseUpdate=Se,s=p.shared.interleaved,s!==null){p=s;do T|=p.lane,p=p.next;while(p!==s)}else _===null&&(p.shared.lanes=0);as|=T,i.lanes=T,i.memoizedState=Te}}function qm(i,s,a){if(i=s.effects,s.effects=null,i!==null)for(s=0;s<i.length;s++){var f=i[s],p=f.callback;if(p!==null){if(f.callback=null,f=a,typeof p!="function")throw Error(t(191,p));p.call(f)}}}var ua={},bi=Er(ua),ca=Er(ua),fa=Er(ua);function ss(i){if(i===ua)throw Error(t(174));return i}function Qc(i,s){switch(Ut(fa,s),Ut(ca,i),Ut(bi,ua),i=s.nodeType,i){case 9:case 11:s=(s=s.documentElement)?s.namespaceURI:He(null,"");break;default:i=i===8?s.parentNode:s,s=i.namespaceURI||null,i=i.tagName,s=He(s,i)}kt(bi),Ut(bi,s)}function Qs(){kt(bi),kt(ca),kt(fa)}function Km(i){ss(fa.current);var s=ss(bi.current),a=He(s,i.type);s!==a&&(Ut(ca,i),Ut(bi,a))}function Jc(i){ca.current===i&&(kt(bi),kt(ca))}var Ht=Er(0);function Ul(i){for(var s=i;s!==null;){if(s.tag===13){var a=s.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return s}else if(s.tag===19&&s.memoizedProps.revealOrder!==void 0){if((s.flags&128)!==0)return s}else if(s.child!==null){s.child.return=s,s=s.child;continue}if(s===i)break;for(;s.sibling===null;){if(s.return===null||s.return===i)return null;s=s.return}s.sibling.return=s.return,s=s.sibling}return null}var ef=[];function tf(){for(var i=0;i<ef.length;i++)ef[i]._workInProgressVersionPrimary=null;ef.length=0}var Fl=w.ReactCurrentDispatcher,nf=w.ReactCurrentBatchConfig,os=0,Gt=null,en=null,on=null,Ol=!1,ha=!1,da=0,rM=0;function vn(){throw Error(t(321))}function rf(i,s){if(s===null)return!1;for(var a=0;a<s.length&&a<i.length;a++)if(!di(i[a],s[a]))return!1;return!0}function sf(i,s,a,f,p,_){if(os=_,Gt=s,s.memoizedState=null,s.updateQueue=null,s.lanes=0,Fl.current=i===null||i.memoizedState===null?lM:uM,i=a(f,p),ha){_=0;do{if(ha=!1,da=0,25<=_)throw Error(t(301));_+=1,on=en=null,s.updateQueue=null,Fl.current=cM,i=a(f,p)}while(ha)}if(Fl.current=zl,s=en!==null&&en.next!==null,os=0,on=en=Gt=null,Ol=!1,s)throw Error(t(300));return i}function of(){var i=da!==0;return da=0,i}function Di(){var i={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return on===null?Gt.memoizedState=on=i:on=on.next=i,on}function si(){if(en===null){var i=Gt.alternate;i=i!==null?i.memoizedState:null}else i=en.next;var s=on===null?Gt.memoizedState:on.next;if(s!==null)on=s,en=i;else{if(i===null)throw Error(t(310));en=i,i={memoizedState:en.memoizedState,baseState:en.baseState,baseQueue:en.baseQueue,queue:en.queue,next:null},on===null?Gt.memoizedState=on=i:on=on.next=i}return on}function pa(i,s){return typeof s=="function"?s(i):s}function af(i){var s=si(),a=s.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=i;var f=en,p=f.baseQueue,_=a.pending;if(_!==null){if(p!==null){var T=p.next;p.next=_.next,_.next=T}f.baseQueue=p=_,a.pending=null}if(p!==null){_=p.next,f=f.baseState;var U=T=null,V=null,ee=_;do{var Se=ee.lane;if((os&Se)===Se)V!==null&&(V=V.next={lane:0,action:ee.action,hasEagerState:ee.hasEagerState,eagerState:ee.eagerState,next:null}),f=ee.hasEagerState?ee.eagerState:i(f,ee.action);else{var Te={lane:Se,action:ee.action,hasEagerState:ee.hasEagerState,eagerState:ee.eagerState,next:null};V===null?(U=V=Te,T=f):V=V.next=Te,Gt.lanes|=Se,as|=Se}ee=ee.next}while(ee!==null&&ee!==_);V===null?T=f:V.next=U,di(f,s.memoizedState)||(Bn=!0),s.memoizedState=f,s.baseState=T,s.baseQueue=V,a.lastRenderedState=f}if(i=a.interleaved,i!==null){p=i;do _=p.lane,Gt.lanes|=_,as|=_,p=p.next;while(p!==i)}else p===null&&(a.lanes=0);return[s.memoizedState,a.dispatch]}function lf(i){var s=si(),a=s.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=i;var f=a.dispatch,p=a.pending,_=s.memoizedState;if(p!==null){a.pending=null;var T=p=p.next;do _=i(_,T.action),T=T.next;while(T!==p);di(_,s.memoizedState)||(Bn=!0),s.memoizedState=_,s.baseQueue===null&&(s.baseState=_),a.lastRenderedState=_}return[_,f]}function $m(){}function Zm(i,s){var a=Gt,f=si(),p=s(),_=!di(f.memoizedState,p);if(_&&(f.memoizedState=p,Bn=!0),f=f.queue,uf(eg.bind(null,a,f,i),[i]),f.getSnapshot!==s||_||on!==null&&on.memoizedState.tag&1){if(a.flags|=2048,ma(9,Jm.bind(null,a,f,p,s),void 0,null),an===null)throw Error(t(349));(os&30)!==0||Qm(a,s,p)}return p}function Qm(i,s,a){i.flags|=16384,i={getSnapshot:s,value:a},s=Gt.updateQueue,s===null?(s={lastEffect:null,stores:null},Gt.updateQueue=s,s.stores=[i]):(a=s.stores,a===null?s.stores=[i]:a.push(i))}function Jm(i,s,a,f){s.value=a,s.getSnapshot=f,tg(s)&&ng(i)}function eg(i,s,a){return a(function(){tg(s)&&ng(i)})}function tg(i){var s=i.getSnapshot;i=i.value;try{var a=s();return!di(i,a)}catch{return!0}}function ng(i){var s=qi(i,1);s!==null&&_i(s,i,1,-1)}function ig(i){var s=Di();return typeof i=="function"&&(i=i()),s.memoizedState=s.baseState=i,i={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:pa,lastRenderedState:i},s.queue=i,i=i.dispatch=aM.bind(null,Gt,i),[s.memoizedState,i]}function ma(i,s,a,f){return i={tag:i,create:s,destroy:a,deps:f,next:null},s=Gt.updateQueue,s===null?(s={lastEffect:null,stores:null},Gt.updateQueue=s,s.lastEffect=i.next=i):(a=s.lastEffect,a===null?s.lastEffect=i.next=i:(f=a.next,a.next=i,i.next=f,s.lastEffect=i)),i}function rg(){return si().memoizedState}function kl(i,s,a,f){var p=Di();Gt.flags|=i,p.memoizedState=ma(1|s,a,void 0,f===void 0?null:f)}function Bl(i,s,a,f){var p=si();f=f===void 0?null:f;var _=void 0;if(en!==null){var T=en.memoizedState;if(_=T.destroy,f!==null&&rf(f,T.deps)){p.memoizedState=ma(s,a,_,f);return}}Gt.flags|=i,p.memoizedState=ma(1|s,a,_,f)}function sg(i,s){return kl(8390656,8,i,s)}function uf(i,s){return Bl(2048,8,i,s)}function og(i,s){return Bl(4,2,i,s)}function ag(i,s){return Bl(4,4,i,s)}function lg(i,s){if(typeof s=="function")return i=i(),s(i),function(){s(null)};if(s!=null)return i=i(),s.current=i,function(){s.current=null}}function ug(i,s,a){return a=a!=null?a.concat([i]):null,Bl(4,4,lg.bind(null,s,i),a)}function cf(){}function cg(i,s){var a=si();s=s===void 0?null:s;var f=a.memoizedState;return f!==null&&s!==null&&rf(s,f[1])?f[0]:(a.memoizedState=[i,s],i)}function fg(i,s){var a=si();s=s===void 0?null:s;var f=a.memoizedState;return f!==null&&s!==null&&rf(s,f[1])?f[0]:(i=i(),a.memoizedState=[i,s],i)}function hg(i,s,a){return(os&21)===0?(i.baseState&&(i.baseState=!1,Bn=!0),i.memoizedState=a):(di(a,s)||(a=Rn(),Gt.lanes|=a,as|=a,i.baseState=!0),s)}function sM(i,s){var a=bt;bt=a!==0&&4>a?a:4,i(!0);var f=nf.transition;nf.transition={};try{i(!1),s()}finally{bt=a,nf.transition=f}}function dg(){return si().memoizedState}function oM(i,s,a){var f=Dr(i);if(a={lane:f,action:a,hasEagerState:!1,eagerState:null,next:null},pg(i))mg(s,a);else if(a=jm(i,s,a,f),a!==null){var p=bn();_i(a,i,f,p),gg(a,s,f)}}function aM(i,s,a){var f=Dr(i),p={lane:f,action:a,hasEagerState:!1,eagerState:null,next:null};if(pg(i))mg(s,p);else{var _=i.alternate;if(i.lanes===0&&(_===null||_.lanes===0)&&(_=s.lastRenderedReducer,_!==null))try{var T=s.lastRenderedState,U=_(T,a);if(p.hasEagerState=!0,p.eagerState=U,di(U,T)){var V=s.interleaved;V===null?(p.next=p,$c(s)):(p.next=V.next,V.next=p),s.interleaved=p;return}}catch{}finally{}a=jm(i,s,p,f),a!==null&&(p=bn(),_i(a,i,f,p),gg(a,s,f))}}function pg(i){var s=i.alternate;return i===Gt||s!==null&&s===Gt}function mg(i,s){ha=Ol=!0;var a=i.pending;a===null?s.next=s:(s.next=a.next,a.next=s),i.pending=s}function gg(i,s,a){if((a&4194240)!==0){var f=s.lanes;f&=i.pendingLanes,a|=f,s.lanes=a,fc(i,a)}}var zl={readContext:ri,useCallback:vn,useContext:vn,useEffect:vn,useImperativeHandle:vn,useInsertionEffect:vn,useLayoutEffect:vn,useMemo:vn,useReducer:vn,useRef:vn,useState:vn,useDebugValue:vn,useDeferredValue:vn,useTransition:vn,useMutableSource:vn,useSyncExternalStore:vn,useId:vn,unstable_isNewReconciler:!1},lM={readContext:ri,useCallback:function(i,s){return Di().memoizedState=[i,s===void 0?null:s],i},useContext:ri,useEffect:sg,useImperativeHandle:function(i,s,a){return a=a!=null?a.concat([i]):null,kl(4194308,4,lg.bind(null,s,i),a)},useLayoutEffect:function(i,s){return kl(4194308,4,i,s)},useInsertionEffect:function(i,s){return kl(4,2,i,s)},useMemo:function(i,s){var a=Di();return s=s===void 0?null:s,i=i(),a.memoizedState=[i,s],i},useReducer:function(i,s,a){var f=Di();return s=a!==void 0?a(s):s,f.memoizedState=f.baseState=s,i={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:i,lastRenderedState:s},f.queue=i,i=i.dispatch=oM.bind(null,Gt,i),[f.memoizedState,i]},useRef:function(i){var s=Di();return i={current:i},s.memoizedState=i},useState:ig,useDebugValue:cf,useDeferredValue:function(i){return Di().memoizedState=i},useTransition:function(){var i=ig(!1),s=i[0];return i=sM.bind(null,i[1]),Di().memoizedState=i,[s,i]},useMutableSource:function(){},useSyncExternalStore:function(i,s,a){var f=Gt,p=Di();if(zt){if(a===void 0)throw Error(t(407));a=a()}else{if(a=s(),an===null)throw Error(t(349));(os&30)!==0||Qm(f,s,a)}p.memoizedState=a;var _={value:a,getSnapshot:s};return p.queue=_,sg(eg.bind(null,f,_,i),[i]),f.flags|=2048,ma(9,Jm.bind(null,f,_,a,s),void 0,null),a},useId:function(){var i=Di(),s=an.identifierPrefix;if(zt){var a=Yi,f=Xi;a=(f&~(1<<32-ht(f)-1)).toString(32)+a,s=":"+s+"R"+a,a=da++,0<a&&(s+="H"+a.toString(32)),s+=":"}else a=rM++,s=":"+s+"r"+a.toString(32)+":";return i.memoizedState=s},unstable_isNewReconciler:!1},uM={readContext:ri,useCallback:cg,useContext:ri,useEffect:uf,useImperativeHandle:ug,useInsertionEffect:og,useLayoutEffect:ag,useMemo:fg,useReducer:af,useRef:rg,useState:function(){return af(pa)},useDebugValue:cf,useDeferredValue:function(i){var s=si();return hg(s,en.memoizedState,i)},useTransition:function(){var i=af(pa)[0],s=si().memoizedState;return[i,s]},useMutableSource:$m,useSyncExternalStore:Zm,useId:dg,unstable_isNewReconciler:!1},cM={readContext:ri,useCallback:cg,useContext:ri,useEffect:uf,useImperativeHandle:ug,useInsertionEffect:og,useLayoutEffect:ag,useMemo:fg,useReducer:lf,useRef:rg,useState:function(){return lf(pa)},useDebugValue:cf,useDeferredValue:function(i){var s=si();return en===null?s.memoizedState=i:hg(s,en.memoizedState,i)},useTransition:function(){var i=lf(pa)[0],s=si().memoizedState;return[i,s]},useMutableSource:$m,useSyncExternalStore:Zm,useId:dg,unstable_isNewReconciler:!1};function mi(i,s){if(i&&i.defaultProps){s=oe({},s),i=i.defaultProps;for(var a in i)s[a]===void 0&&(s[a]=i[a]);return s}return s}function ff(i,s,a,f){s=i.memoizedState,a=a(f,s),a=a==null?s:oe({},s,a),i.memoizedState=a,i.lanes===0&&(i.updateQueue.baseState=a)}var Vl={isMounted:function(i){return(i=i._reactInternals)?Ci(i)===i:!1},enqueueSetState:function(i,s,a){i=i._reactInternals;var f=bn(),p=Dr(i),_=Ki(f,p);_.payload=s,a!=null&&(_.callback=a),s=Cr(i,_,p),s!==null&&(_i(s,i,p,f),Il(s,i,p))},enqueueReplaceState:function(i,s,a){i=i._reactInternals;var f=bn(),p=Dr(i),_=Ki(f,p);_.tag=1,_.payload=s,a!=null&&(_.callback=a),s=Cr(i,_,p),s!==null&&(_i(s,i,p,f),Il(s,i,p))},enqueueForceUpdate:function(i,s){i=i._reactInternals;var a=bn(),f=Dr(i),p=Ki(a,f);p.tag=2,s!=null&&(p.callback=s),s=Cr(i,p,f),s!==null&&(_i(s,i,f,a),Il(s,i,f))}};function vg(i,s,a,f,p,_,T){return i=i.stateNode,typeof i.shouldComponentUpdate=="function"?i.shouldComponentUpdate(f,_,T):s.prototype&&s.prototype.isPureReactComponent?!ta(a,f)||!ta(p,_):!0}function _g(i,s,a){var f=!1,p=Tr,_=s.contextType;return typeof _=="object"&&_!==null?_=ri(_):(p=kn(s)?ts:gn.current,f=s.contextTypes,_=(f=f!=null)?js(i,p):Tr),s=new s(a,_),i.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=Vl,i.stateNode=s,s._reactInternals=i,f&&(i=i.stateNode,i.__reactInternalMemoizedUnmaskedChildContext=p,i.__reactInternalMemoizedMaskedChildContext=_),s}function yg(i,s,a,f){i=s.state,typeof s.componentWillReceiveProps=="function"&&s.componentWillReceiveProps(a,f),typeof s.UNSAFE_componentWillReceiveProps=="function"&&s.UNSAFE_componentWillReceiveProps(a,f),s.state!==i&&Vl.enqueueReplaceState(s,s.state,null)}function hf(i,s,a,f){var p=i.stateNode;p.props=a,p.state=i.memoizedState,p.refs={},Zc(i);var _=s.contextType;typeof _=="object"&&_!==null?p.context=ri(_):(_=kn(s)?ts:gn.current,p.context=js(i,_)),p.state=i.memoizedState,_=s.getDerivedStateFromProps,typeof _=="function"&&(ff(i,s,_,a),p.state=i.memoizedState),typeof s.getDerivedStateFromProps=="function"||typeof p.getSnapshotBeforeUpdate=="function"||typeof p.UNSAFE_componentWillMount!="function"&&typeof p.componentWillMount!="function"||(s=p.state,typeof p.componentWillMount=="function"&&p.componentWillMount(),typeof p.UNSAFE_componentWillMount=="function"&&p.UNSAFE_componentWillMount(),s!==p.state&&Vl.enqueueReplaceState(p,p.state,null),Nl(i,a,p,f),p.state=i.memoizedState),typeof p.componentDidMount=="function"&&(i.flags|=4194308)}function Js(i,s){try{var a="",f=s;do a+=fe(f),f=f.return;while(f);var p=a}catch(_){p=`
Error generating stack: `+_.message+`
`+_.stack}return{value:i,source:s,stack:p,digest:null}}function df(i,s,a){return{value:i,source:null,stack:a??null,digest:s??null}}function pf(i,s){try{console.error(s.value)}catch(a){setTimeout(function(){throw a})}}var fM=typeof WeakMap=="function"?WeakMap:Map;function xg(i,s,a){a=Ki(-1,a),a.tag=3,a.payload={element:null};var f=s.value;return a.callback=function(){ql||(ql=!0,Pf=f),pf(i,s)},a}function Sg(i,s,a){a=Ki(-1,a),a.tag=3;var f=i.type.getDerivedStateFromError;if(typeof f=="function"){var p=s.value;a.payload=function(){return f(p)},a.callback=function(){pf(i,s)}}var _=i.stateNode;return _!==null&&typeof _.componentDidCatch=="function"&&(a.callback=function(){pf(i,s),typeof f!="function"&&(Pr===null?Pr=new Set([this]):Pr.add(this));var T=s.stack;this.componentDidCatch(s.value,{componentStack:T!==null?T:""})}),a}function Mg(i,s,a){var f=i.pingCache;if(f===null){f=i.pingCache=new fM;var p=new Set;f.set(s,p)}else p=f.get(s),p===void 0&&(p=new Set,f.set(s,p));p.has(a)||(p.add(a),i=wM.bind(null,i,s,a),s.then(i,i))}function Eg(i){do{var s;if((s=i.tag===13)&&(s=i.memoizedState,s=s!==null?s.dehydrated!==null:!0),s)return i;i=i.return}while(i!==null);return null}function Tg(i,s,a,f,p){return(i.mode&1)===0?(i===s?i.flags|=65536:(i.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(s=Ki(-1,1),s.tag=2,Cr(a,s,1))),a.lanes|=1),i):(i.flags|=65536,i.lanes=p,i)}var hM=w.ReactCurrentOwner,Bn=!1;function Pn(i,s,a,f){s.child=i===null?Wm(s,null,a,f):Ks(s,i.child,a,f)}function wg(i,s,a,f,p){a=a.render;var _=s.ref;return Zs(s,p),f=sf(i,s,a,f,_,p),a=of(),i!==null&&!Bn?(s.updateQueue=i.updateQueue,s.flags&=-2053,i.lanes&=~p,$i(i,s,p)):(zt&&a&&Vc(s),s.flags|=1,Pn(i,s,f,p),s.child)}function Ag(i,s,a,f,p){if(i===null){var _=a.type;return typeof _=="function"&&!Ff(_)&&_.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(s.tag=15,s.type=_,Cg(i,s,_,f,p)):(i=eu(a.type,null,f,s,s.mode,p),i.ref=s.ref,i.return=s,s.child=i)}if(_=i.child,(i.lanes&p)===0){var T=_.memoizedProps;if(a=a.compare,a=a!==null?a:ta,a(T,f)&&i.ref===s.ref)return $i(i,s,p)}return s.flags|=1,i=Ir(_,f),i.ref=s.ref,i.return=s,s.child=i}function Cg(i,s,a,f,p){if(i!==null){var _=i.memoizedProps;if(ta(_,f)&&i.ref===s.ref)if(Bn=!1,s.pendingProps=f=_,(i.lanes&p)!==0)(i.flags&131072)!==0&&(Bn=!0);else return s.lanes=i.lanes,$i(i,s,p)}return mf(i,s,a,f,p)}function Rg(i,s,a){var f=s.pendingProps,p=f.children,_=i!==null?i.memoizedState:null;if(f.mode==="hidden")if((s.mode&1)===0)s.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ut(to,qn),qn|=a;else{if((a&1073741824)===0)return i=_!==null?_.baseLanes|a:a,s.lanes=s.childLanes=1073741824,s.memoizedState={baseLanes:i,cachePool:null,transitions:null},s.updateQueue=null,Ut(to,qn),qn|=i,null;s.memoizedState={baseLanes:0,cachePool:null,transitions:null},f=_!==null?_.baseLanes:a,Ut(to,qn),qn|=f}else _!==null?(f=_.baseLanes|a,s.memoizedState=null):f=a,Ut(to,qn),qn|=f;return Pn(i,s,p,a),s.child}function Pg(i,s){var a=s.ref;(i===null&&a!==null||i!==null&&i.ref!==a)&&(s.flags|=512,s.flags|=2097152)}function mf(i,s,a,f,p){var _=kn(a)?ts:gn.current;return _=js(s,_),Zs(s,p),a=sf(i,s,a,f,_,p),f=of(),i!==null&&!Bn?(s.updateQueue=i.updateQueue,s.flags&=-2053,i.lanes&=~p,$i(i,s,p)):(zt&&f&&Vc(s),s.flags|=1,Pn(i,s,a,p),s.child)}function bg(i,s,a,f,p){if(kn(a)){var _=!0;wl(s)}else _=!1;if(Zs(s,p),s.stateNode===null)Gl(i,s),_g(s,a,f),hf(s,a,f,p),f=!0;else if(i===null){var T=s.stateNode,U=s.memoizedProps;T.props=U;var V=T.context,ee=a.contextType;typeof ee=="object"&&ee!==null?ee=ri(ee):(ee=kn(a)?ts:gn.current,ee=js(s,ee));var Se=a.getDerivedStateFromProps,Te=typeof Se=="function"||typeof T.getSnapshotBeforeUpdate=="function";Te||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(U!==f||V!==ee)&&yg(s,T,f,ee),Ar=!1;var _e=s.memoizedState;T.state=_e,Nl(s,f,T,p),V=s.memoizedState,U!==f||_e!==V||On.current||Ar?(typeof Se=="function"&&(ff(s,a,Se,f),V=s.memoizedState),(U=Ar||vg(s,a,U,f,_e,V,ee))?(Te||typeof T.UNSAFE_componentWillMount!="function"&&typeof T.componentWillMount!="function"||(typeof T.componentWillMount=="function"&&T.componentWillMount(),typeof T.UNSAFE_componentWillMount=="function"&&T.UNSAFE_componentWillMount()),typeof T.componentDidMount=="function"&&(s.flags|=4194308)):(typeof T.componentDidMount=="function"&&(s.flags|=4194308),s.memoizedProps=f,s.memoizedState=V),T.props=f,T.state=V,T.context=ee,f=U):(typeof T.componentDidMount=="function"&&(s.flags|=4194308),f=!1)}else{T=s.stateNode,Xm(i,s),U=s.memoizedProps,ee=s.type===s.elementType?U:mi(s.type,U),T.props=ee,Te=s.pendingProps,_e=T.context,V=a.contextType,typeof V=="object"&&V!==null?V=ri(V):(V=kn(a)?ts:gn.current,V=js(s,V));var ke=a.getDerivedStateFromProps;(Se=typeof ke=="function"||typeof T.getSnapshotBeforeUpdate=="function")||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(U!==Te||_e!==V)&&yg(s,T,f,V),Ar=!1,_e=s.memoizedState,T.state=_e,Nl(s,f,T,p);var Ve=s.memoizedState;U!==Te||_e!==Ve||On.current||Ar?(typeof ke=="function"&&(ff(s,a,ke,f),Ve=s.memoizedState),(ee=Ar||vg(s,a,ee,f,_e,Ve,V)||!1)?(Se||typeof T.UNSAFE_componentWillUpdate!="function"&&typeof T.componentWillUpdate!="function"||(typeof T.componentWillUpdate=="function"&&T.componentWillUpdate(f,Ve,V),typeof T.UNSAFE_componentWillUpdate=="function"&&T.UNSAFE_componentWillUpdate(f,Ve,V)),typeof T.componentDidUpdate=="function"&&(s.flags|=4),typeof T.getSnapshotBeforeUpdate=="function"&&(s.flags|=1024)):(typeof T.componentDidUpdate!="function"||U===i.memoizedProps&&_e===i.memoizedState||(s.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||U===i.memoizedProps&&_e===i.memoizedState||(s.flags|=1024),s.memoizedProps=f,s.memoizedState=Ve),T.props=f,T.state=Ve,T.context=V,f=ee):(typeof T.componentDidUpdate!="function"||U===i.memoizedProps&&_e===i.memoizedState||(s.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||U===i.memoizedProps&&_e===i.memoizedState||(s.flags|=1024),f=!1)}return gf(i,s,a,f,_,p)}function gf(i,s,a,f,p,_){Pg(i,s);var T=(s.flags&128)!==0;if(!f&&!T)return p&&Um(s,a,!1),$i(i,s,_);f=s.stateNode,hM.current=s;var U=T&&typeof a.getDerivedStateFromError!="function"?null:f.render();return s.flags|=1,i!==null&&T?(s.child=Ks(s,i.child,null,_),s.child=Ks(s,null,U,_)):Pn(i,s,U,_),s.memoizedState=f.state,p&&Um(s,a,!0),s.child}function Dg(i){var s=i.stateNode;s.pendingContext?Im(i,s.pendingContext,s.pendingContext!==s.context):s.context&&Im(i,s.context,!1),Qc(i,s.containerInfo)}function Lg(i,s,a,f,p){return qs(),jc(p),s.flags|=256,Pn(i,s,a,f),s.child}var vf={dehydrated:null,treeContext:null,retryLane:0};function _f(i){return{baseLanes:i,cachePool:null,transitions:null}}function Ig(i,s,a){var f=s.pendingProps,p=Ht.current,_=!1,T=(s.flags&128)!==0,U;if((U=T)||(U=i!==null&&i.memoizedState===null?!1:(p&2)!==0),U?(_=!0,s.flags&=-129):(i===null||i.memoizedState!==null)&&(p|=1),Ut(Ht,p&1),i===null)return Wc(s),i=s.memoizedState,i!==null&&(i=i.dehydrated,i!==null)?((s.mode&1)===0?s.lanes=1:i.data==="$!"?s.lanes=8:s.lanes=1073741824,null):(T=f.children,i=f.fallback,_?(f=s.mode,_=s.child,T={mode:"hidden",children:T},(f&1)===0&&_!==null?(_.childLanes=0,_.pendingProps=T):_=tu(T,f,0,null),i=fs(i,f,a,null),_.return=s,i.return=s,_.sibling=i,s.child=_,s.child.memoizedState=_f(a),s.memoizedState=vf,i):yf(s,T));if(p=i.memoizedState,p!==null&&(U=p.dehydrated,U!==null))return dM(i,s,T,f,U,p,a);if(_){_=f.fallback,T=s.mode,p=i.child,U=p.sibling;var V={mode:"hidden",children:f.children};return(T&1)===0&&s.child!==p?(f=s.child,f.childLanes=0,f.pendingProps=V,s.deletions=null):(f=Ir(p,V),f.subtreeFlags=p.subtreeFlags&14680064),U!==null?_=Ir(U,_):(_=fs(_,T,a,null),_.flags|=2),_.return=s,f.return=s,f.sibling=_,s.child=f,f=_,_=s.child,T=i.child.memoizedState,T=T===null?_f(a):{baseLanes:T.baseLanes|a,cachePool:null,transitions:T.transitions},_.memoizedState=T,_.childLanes=i.childLanes&~a,s.memoizedState=vf,f}return _=i.child,i=_.sibling,f=Ir(_,{mode:"visible",children:f.children}),(s.mode&1)===0&&(f.lanes=a),f.return=s,f.sibling=null,i!==null&&(a=s.deletions,a===null?(s.deletions=[i],s.flags|=16):a.push(i)),s.child=f,s.memoizedState=null,f}function yf(i,s){return s=tu({mode:"visible",children:s},i.mode,0,null),s.return=i,i.child=s}function Hl(i,s,a,f){return f!==null&&jc(f),Ks(s,i.child,null,a),i=yf(s,s.pendingProps.children),i.flags|=2,s.memoizedState=null,i}function dM(i,s,a,f,p,_,T){if(a)return s.flags&256?(s.flags&=-257,f=df(Error(t(422))),Hl(i,s,T,f)):s.memoizedState!==null?(s.child=i.child,s.flags|=128,null):(_=f.fallback,p=s.mode,f=tu({mode:"visible",children:f.children},p,0,null),_=fs(_,p,T,null),_.flags|=2,f.return=s,_.return=s,f.sibling=_,s.child=f,(s.mode&1)!==0&&Ks(s,i.child,null,T),s.child.memoizedState=_f(T),s.memoizedState=vf,_);if((s.mode&1)===0)return Hl(i,s,T,null);if(p.data==="$!"){if(f=p.nextSibling&&p.nextSibling.dataset,f)var U=f.dgst;return f=U,_=Error(t(419)),f=df(_,f,void 0),Hl(i,s,T,f)}if(U=(T&i.childLanes)!==0,Bn||U){if(f=an,f!==null){switch(T&-T){case 4:p=2;break;case 16:p=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:p=32;break;case 536870912:p=268435456;break;default:p=0}p=(p&(f.suspendedLanes|T))!==0?0:p,p!==0&&p!==_.retryLane&&(_.retryLane=p,qi(i,p),_i(f,i,p,-1))}return Uf(),f=df(Error(t(421))),Hl(i,s,T,f)}return p.data==="$?"?(s.flags|=128,s.child=i.child,s=AM.bind(null,i),p._reactRetry=s,null):(i=_.treeContext,Yn=Mr(p.nextSibling),Xn=s,zt=!0,pi=null,i!==null&&(ni[ii++]=Xi,ni[ii++]=Yi,ni[ii++]=ns,Xi=i.id,Yi=i.overflow,ns=s),s=yf(s,f.children),s.flags|=4096,s)}function Ng(i,s,a){i.lanes|=s;var f=i.alternate;f!==null&&(f.lanes|=s),Kc(i.return,s,a)}function xf(i,s,a,f,p){var _=i.memoizedState;_===null?i.memoizedState={isBackwards:s,rendering:null,renderingStartTime:0,last:f,tail:a,tailMode:p}:(_.isBackwards=s,_.rendering=null,_.renderingStartTime=0,_.last=f,_.tail=a,_.tailMode=p)}function Ug(i,s,a){var f=s.pendingProps,p=f.revealOrder,_=f.tail;if(Pn(i,s,f.children,a),f=Ht.current,(f&2)!==0)f=f&1|2,s.flags|=128;else{if(i!==null&&(i.flags&128)!==0)e:for(i=s.child;i!==null;){if(i.tag===13)i.memoizedState!==null&&Ng(i,a,s);else if(i.tag===19)Ng(i,a,s);else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===s)break e;for(;i.sibling===null;){if(i.return===null||i.return===s)break e;i=i.return}i.sibling.return=i.return,i=i.sibling}f&=1}if(Ut(Ht,f),(s.mode&1)===0)s.memoizedState=null;else switch(p){case"forwards":for(a=s.child,p=null;a!==null;)i=a.alternate,i!==null&&Ul(i)===null&&(p=a),a=a.sibling;a=p,a===null?(p=s.child,s.child=null):(p=a.sibling,a.sibling=null),xf(s,!1,p,a,_);break;case"backwards":for(a=null,p=s.child,s.child=null;p!==null;){if(i=p.alternate,i!==null&&Ul(i)===null){s.child=p;break}i=p.sibling,p.sibling=a,a=p,p=i}xf(s,!0,a,null,_);break;case"together":xf(s,!1,null,null,void 0);break;default:s.memoizedState=null}return s.child}function Gl(i,s){(s.mode&1)===0&&i!==null&&(i.alternate=null,s.alternate=null,s.flags|=2)}function $i(i,s,a){if(i!==null&&(s.dependencies=i.dependencies),as|=s.lanes,(a&s.childLanes)===0)return null;if(i!==null&&s.child!==i.child)throw Error(t(153));if(s.child!==null){for(i=s.child,a=Ir(i,i.pendingProps),s.child=a,a.return=s;i.sibling!==null;)i=i.sibling,a=a.sibling=Ir(i,i.pendingProps),a.return=s;a.sibling=null}return s.child}function pM(i,s,a){switch(s.tag){case 3:Dg(s),qs();break;case 5:Km(s);break;case 1:kn(s.type)&&wl(s);break;case 4:Qc(s,s.stateNode.containerInfo);break;case 10:var f=s.type._context,p=s.memoizedProps.value;Ut(Dl,f._currentValue),f._currentValue=p;break;case 13:if(f=s.memoizedState,f!==null)return f.dehydrated!==null?(Ut(Ht,Ht.current&1),s.flags|=128,null):(a&s.child.childLanes)!==0?Ig(i,s,a):(Ut(Ht,Ht.current&1),i=$i(i,s,a),i!==null?i.sibling:null);Ut(Ht,Ht.current&1);break;case 19:if(f=(a&s.childLanes)!==0,(i.flags&128)!==0){if(f)return Ug(i,s,a);s.flags|=128}if(p=s.memoizedState,p!==null&&(p.rendering=null,p.tail=null,p.lastEffect=null),Ut(Ht,Ht.current),f)break;return null;case 22:case 23:return s.lanes=0,Rg(i,s,a)}return $i(i,s,a)}var Fg,Sf,Og,kg;Fg=function(i,s){for(var a=s.child;a!==null;){if(a.tag===5||a.tag===6)i.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===s)break;for(;a.sibling===null;){if(a.return===null||a.return===s)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},Sf=function(){},Og=function(i,s,a,f){var p=i.memoizedProps;if(p!==f){i=s.stateNode,ss(bi.current);var _=null;switch(a){case"input":p=W(i,p),f=W(i,f),_=[];break;case"select":p=oe({},p,{value:void 0}),f=oe({},f,{value:void 0}),_=[];break;case"textarea":p=A(i,p),f=A(i,f),_=[];break;default:typeof p.onClick!="function"&&typeof f.onClick=="function"&&(i.onclick=Ml)}ct(a,f);var T;a=null;for(ee in p)if(!f.hasOwnProperty(ee)&&p.hasOwnProperty(ee)&&p[ee]!=null)if(ee==="style"){var U=p[ee];for(T in U)U.hasOwnProperty(T)&&(a||(a={}),a[T]="")}else ee!=="dangerouslySetInnerHTML"&&ee!=="children"&&ee!=="suppressContentEditableWarning"&&ee!=="suppressHydrationWarning"&&ee!=="autoFocus"&&(o.hasOwnProperty(ee)?_||(_=[]):(_=_||[]).push(ee,null));for(ee in f){var V=f[ee];if(U=p!=null?p[ee]:void 0,f.hasOwnProperty(ee)&&V!==U&&(V!=null||U!=null))if(ee==="style")if(U){for(T in U)!U.hasOwnProperty(T)||V&&V.hasOwnProperty(T)||(a||(a={}),a[T]="");for(T in V)V.hasOwnProperty(T)&&U[T]!==V[T]&&(a||(a={}),a[T]=V[T])}else a||(_||(_=[]),_.push(ee,a)),a=V;else ee==="dangerouslySetInnerHTML"?(V=V?V.__html:void 0,U=U?U.__html:void 0,V!=null&&U!==V&&(_=_||[]).push(ee,V)):ee==="children"?typeof V!="string"&&typeof V!="number"||(_=_||[]).push(ee,""+V):ee!=="suppressContentEditableWarning"&&ee!=="suppressHydrationWarning"&&(o.hasOwnProperty(ee)?(V!=null&&ee==="onScroll"&&Ot("scroll",i),_||U===V||(_=[])):(_=_||[]).push(ee,V))}a&&(_=_||[]).push("style",a);var ee=_;(s.updateQueue=ee)&&(s.flags|=4)}},kg=function(i,s,a,f){a!==f&&(s.flags|=4)};function ga(i,s){if(!zt)switch(i.tailMode){case"hidden":s=i.tail;for(var a=null;s!==null;)s.alternate!==null&&(a=s),s=s.sibling;a===null?i.tail=null:a.sibling=null;break;case"collapsed":a=i.tail;for(var f=null;a!==null;)a.alternate!==null&&(f=a),a=a.sibling;f===null?s||i.tail===null?i.tail=null:i.tail.sibling=null:f.sibling=null}}function _n(i){var s=i.alternate!==null&&i.alternate.child===i.child,a=0,f=0;if(s)for(var p=i.child;p!==null;)a|=p.lanes|p.childLanes,f|=p.subtreeFlags&14680064,f|=p.flags&14680064,p.return=i,p=p.sibling;else for(p=i.child;p!==null;)a|=p.lanes|p.childLanes,f|=p.subtreeFlags,f|=p.flags,p.return=i,p=p.sibling;return i.subtreeFlags|=f,i.childLanes=a,s}function mM(i,s,a){var f=s.pendingProps;switch(Hc(s),s.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return _n(s),null;case 1:return kn(s.type)&&Tl(),_n(s),null;case 3:return f=s.stateNode,Qs(),kt(On),kt(gn),tf(),f.pendingContext&&(f.context=f.pendingContext,f.pendingContext=null),(i===null||i.child===null)&&(Pl(s)?s.flags|=4:i===null||i.memoizedState.isDehydrated&&(s.flags&256)===0||(s.flags|=1024,pi!==null&&(Lf(pi),pi=null))),Sf(i,s),_n(s),null;case 5:Jc(s);var p=ss(fa.current);if(a=s.type,i!==null&&s.stateNode!=null)Og(i,s,a,f,p),i.ref!==s.ref&&(s.flags|=512,s.flags|=2097152);else{if(!f){if(s.stateNode===null)throw Error(t(166));return _n(s),null}if(i=ss(bi.current),Pl(s)){f=s.stateNode,a=s.type;var _=s.memoizedProps;switch(f[Pi]=s,f[oa]=_,i=(s.mode&1)!==0,a){case"dialog":Ot("cancel",f),Ot("close",f);break;case"iframe":case"object":case"embed":Ot("load",f);break;case"video":case"audio":for(p=0;p<ia.length;p++)Ot(ia[p],f);break;case"source":Ot("error",f);break;case"img":case"image":case"link":Ot("error",f),Ot("load",f);break;case"details":Ot("toggle",f);break;case"input":Kt(f,_),Ot("invalid",f);break;case"select":f._wrapperState={wasMultiple:!!_.multiple},Ot("invalid",f);break;case"textarea":Q(f,_),Ot("invalid",f)}ct(a,_),p=null;for(var T in _)if(_.hasOwnProperty(T)){var U=_[T];T==="children"?typeof U=="string"?f.textContent!==U&&(_.suppressHydrationWarning!==!0&&Sl(f.textContent,U,i),p=["children",U]):typeof U=="number"&&f.textContent!==""+U&&(_.suppressHydrationWarning!==!0&&Sl(f.textContent,U,i),p=["children",""+U]):o.hasOwnProperty(T)&&U!=null&&T==="onScroll"&&Ot("scroll",f)}switch(a){case"input":xt(f),Ze(f,_,!0);break;case"textarea":xt(f),ve(f);break;case"select":case"option":break;default:typeof _.onClick=="function"&&(f.onclick=Ml)}f=p,s.updateQueue=f,f!==null&&(s.flags|=4)}else{T=p.nodeType===9?p:p.ownerDocument,i==="http://www.w3.org/1999/xhtml"&&(i=de(a)),i==="http://www.w3.org/1999/xhtml"?a==="script"?(i=T.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild)):typeof f.is=="string"?i=T.createElement(a,{is:f.is}):(i=T.createElement(a),a==="select"&&(T=i,f.multiple?T.multiple=!0:f.size&&(T.size=f.size))):i=T.createElementNS(i,a),i[Pi]=s,i[oa]=f,Fg(i,s,!1,!1),s.stateNode=i;e:{switch(T=it(a,f),a){case"dialog":Ot("cancel",i),Ot("close",i),p=f;break;case"iframe":case"object":case"embed":Ot("load",i),p=f;break;case"video":case"audio":for(p=0;p<ia.length;p++)Ot(ia[p],i);p=f;break;case"source":Ot("error",i),p=f;break;case"img":case"image":case"link":Ot("error",i),Ot("load",i),p=f;break;case"details":Ot("toggle",i),p=f;break;case"input":Kt(i,f),p=W(i,f),Ot("invalid",i);break;case"option":p=f;break;case"select":i._wrapperState={wasMultiple:!!f.multiple},p=oe({},f,{value:void 0}),Ot("invalid",i);break;case"textarea":Q(i,f),p=A(i,f),Ot("invalid",i);break;default:p=f}ct(a,p),U=p;for(_ in U)if(U.hasOwnProperty(_)){var V=U[_];_==="style"?je(i,V):_==="dangerouslySetInnerHTML"?(V=V?V.__html:void 0,V!=null&&ge(i,V)):_==="children"?typeof V=="string"?(a!=="textarea"||V!=="")&&nt(i,V):typeof V=="number"&&nt(i,""+V):_!=="suppressContentEditableWarning"&&_!=="suppressHydrationWarning"&&_!=="autoFocus"&&(o.hasOwnProperty(_)?V!=null&&_==="onScroll"&&Ot("scroll",i):V!=null&&C(i,_,V,T))}switch(a){case"input":xt(i),Ze(i,f,!1);break;case"textarea":xt(i),ve(i);break;case"option":f.value!=null&&i.setAttribute("value",""+De(f.value));break;case"select":i.multiple=!!f.multiple,_=f.value,_!=null?I(i,!!f.multiple,_,!1):f.defaultValue!=null&&I(i,!!f.multiple,f.defaultValue,!0);break;default:typeof p.onClick=="function"&&(i.onclick=Ml)}switch(a){case"button":case"input":case"select":case"textarea":f=!!f.autoFocus;break e;case"img":f=!0;break e;default:f=!1}}f&&(s.flags|=4)}s.ref!==null&&(s.flags|=512,s.flags|=2097152)}return _n(s),null;case 6:if(i&&s.stateNode!=null)kg(i,s,i.memoizedProps,f);else{if(typeof f!="string"&&s.stateNode===null)throw Error(t(166));if(a=ss(fa.current),ss(bi.current),Pl(s)){if(f=s.stateNode,a=s.memoizedProps,f[Pi]=s,(_=f.nodeValue!==a)&&(i=Xn,i!==null))switch(i.tag){case 3:Sl(f.nodeValue,a,(i.mode&1)!==0);break;case 5:i.memoizedProps.suppressHydrationWarning!==!0&&Sl(f.nodeValue,a,(i.mode&1)!==0)}_&&(s.flags|=4)}else f=(a.nodeType===9?a:a.ownerDocument).createTextNode(f),f[Pi]=s,s.stateNode=f}return _n(s),null;case 13:if(kt(Ht),f=s.memoizedState,i===null||i.memoizedState!==null&&i.memoizedState.dehydrated!==null){if(zt&&Yn!==null&&(s.mode&1)!==0&&(s.flags&128)===0)Vm(),qs(),s.flags|=98560,_=!1;else if(_=Pl(s),f!==null&&f.dehydrated!==null){if(i===null){if(!_)throw Error(t(318));if(_=s.memoizedState,_=_!==null?_.dehydrated:null,!_)throw Error(t(317));_[Pi]=s}else qs(),(s.flags&128)===0&&(s.memoizedState=null),s.flags|=4;_n(s),_=!1}else pi!==null&&(Lf(pi),pi=null),_=!0;if(!_)return s.flags&65536?s:null}return(s.flags&128)!==0?(s.lanes=a,s):(f=f!==null,f!==(i!==null&&i.memoizedState!==null)&&f&&(s.child.flags|=8192,(s.mode&1)!==0&&(i===null||(Ht.current&1)!==0?tn===0&&(tn=3):Uf())),s.updateQueue!==null&&(s.flags|=4),_n(s),null);case 4:return Qs(),Sf(i,s),i===null&&ra(s.stateNode.containerInfo),_n(s),null;case 10:return qc(s.type._context),_n(s),null;case 17:return kn(s.type)&&Tl(),_n(s),null;case 19:if(kt(Ht),_=s.memoizedState,_===null)return _n(s),null;if(f=(s.flags&128)!==0,T=_.rendering,T===null)if(f)ga(_,!1);else{if(tn!==0||i!==null&&(i.flags&128)!==0)for(i=s.child;i!==null;){if(T=Ul(i),T!==null){for(s.flags|=128,ga(_,!1),f=T.updateQueue,f!==null&&(s.updateQueue=f,s.flags|=4),s.subtreeFlags=0,f=a,a=s.child;a!==null;)_=a,i=f,_.flags&=14680066,T=_.alternate,T===null?(_.childLanes=0,_.lanes=i,_.child=null,_.subtreeFlags=0,_.memoizedProps=null,_.memoizedState=null,_.updateQueue=null,_.dependencies=null,_.stateNode=null):(_.childLanes=T.childLanes,_.lanes=T.lanes,_.child=T.child,_.subtreeFlags=0,_.deletions=null,_.memoizedProps=T.memoizedProps,_.memoizedState=T.memoizedState,_.updateQueue=T.updateQueue,_.type=T.type,i=T.dependencies,_.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),a=a.sibling;return Ut(Ht,Ht.current&1|2),s.child}i=i.sibling}_.tail!==null&&Ae()>no&&(s.flags|=128,f=!0,ga(_,!1),s.lanes=4194304)}else{if(!f)if(i=Ul(T),i!==null){if(s.flags|=128,f=!0,a=i.updateQueue,a!==null&&(s.updateQueue=a,s.flags|=4),ga(_,!0),_.tail===null&&_.tailMode==="hidden"&&!T.alternate&&!zt)return _n(s),null}else 2*Ae()-_.renderingStartTime>no&&a!==1073741824&&(s.flags|=128,f=!0,ga(_,!1),s.lanes=4194304);_.isBackwards?(T.sibling=s.child,s.child=T):(a=_.last,a!==null?a.sibling=T:s.child=T,_.last=T)}return _.tail!==null?(s=_.tail,_.rendering=s,_.tail=s.sibling,_.renderingStartTime=Ae(),s.sibling=null,a=Ht.current,Ut(Ht,f?a&1|2:a&1),s):(_n(s),null);case 22:case 23:return Nf(),f=s.memoizedState!==null,i!==null&&i.memoizedState!==null!==f&&(s.flags|=8192),f&&(s.mode&1)!==0?(qn&1073741824)!==0&&(_n(s),s.subtreeFlags&6&&(s.flags|=8192)):_n(s),null;case 24:return null;case 25:return null}throw Error(t(156,s.tag))}function gM(i,s){switch(Hc(s),s.tag){case 1:return kn(s.type)&&Tl(),i=s.flags,i&65536?(s.flags=i&-65537|128,s):null;case 3:return Qs(),kt(On),kt(gn),tf(),i=s.flags,(i&65536)!==0&&(i&128)===0?(s.flags=i&-65537|128,s):null;case 5:return Jc(s),null;case 13:if(kt(Ht),i=s.memoizedState,i!==null&&i.dehydrated!==null){if(s.alternate===null)throw Error(t(340));qs()}return i=s.flags,i&65536?(s.flags=i&-65537|128,s):null;case 19:return kt(Ht),null;case 4:return Qs(),null;case 10:return qc(s.type._context),null;case 22:case 23:return Nf(),null;case 24:return null;default:return null}}var Wl=!1,yn=!1,vM=typeof WeakSet=="function"?WeakSet:Set,ze=null;function eo(i,s){var a=i.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(f){jt(i,s,f)}else a.current=null}function Mf(i,s,a){try{a()}catch(f){jt(i,s,f)}}var Bg=!1;function _M(i,s){if(Ic=cl,i=vm(),wc(i)){if("selectionStart"in i)var a={start:i.selectionStart,end:i.selectionEnd};else e:{a=(a=i.ownerDocument)&&a.defaultView||window;var f=a.getSelection&&a.getSelection();if(f&&f.rangeCount!==0){a=f.anchorNode;var p=f.anchorOffset,_=f.focusNode;f=f.focusOffset;try{a.nodeType,_.nodeType}catch{a=null;break e}var T=0,U=-1,V=-1,ee=0,Se=0,Te=i,_e=null;t:for(;;){for(var ke;Te!==a||p!==0&&Te.nodeType!==3||(U=T+p),Te!==_||f!==0&&Te.nodeType!==3||(V=T+f),Te.nodeType===3&&(T+=Te.nodeValue.length),(ke=Te.firstChild)!==null;)_e=Te,Te=ke;for(;;){if(Te===i)break t;if(_e===a&&++ee===p&&(U=T),_e===_&&++Se===f&&(V=T),(ke=Te.nextSibling)!==null)break;Te=_e,_e=Te.parentNode}Te=ke}a=U===-1||V===-1?null:{start:U,end:V}}else a=null}a=a||{start:0,end:0}}else a=null;for(Nc={focusedElem:i,selectionRange:a},cl=!1,ze=s;ze!==null;)if(s=ze,i=s.child,(s.subtreeFlags&1028)!==0&&i!==null)i.return=s,ze=i;else for(;ze!==null;){s=ze;try{var Ve=s.alternate;if((s.flags&1024)!==0)switch(s.tag){case 0:case 11:case 15:break;case 1:if(Ve!==null){var We=Ve.memoizedProps,Yt=Ve.memoizedState,$=s.stateNode,H=$.getSnapshotBeforeUpdate(s.elementType===s.type?We:mi(s.type,We),Yt);$.__reactInternalSnapshotBeforeUpdate=H}break;case 3:var Z=s.stateNode.containerInfo;Z.nodeType===1?Z.textContent="":Z.nodeType===9&&Z.documentElement&&Z.removeChild(Z.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Ce){jt(s,s.return,Ce)}if(i=s.sibling,i!==null){i.return=s.return,ze=i;break}ze=s.return}return Ve=Bg,Bg=!1,Ve}function va(i,s,a){var f=s.updateQueue;if(f=f!==null?f.lastEffect:null,f!==null){var p=f=f.next;do{if((p.tag&i)===i){var _=p.destroy;p.destroy=void 0,_!==void 0&&Mf(s,a,_)}p=p.next}while(p!==f)}}function jl(i,s){if(s=s.updateQueue,s=s!==null?s.lastEffect:null,s!==null){var a=s=s.next;do{if((a.tag&i)===i){var f=a.create;a.destroy=f()}a=a.next}while(a!==s)}}function Ef(i){var s=i.ref;if(s!==null){var a=i.stateNode;switch(i.tag){case 5:i=a;break;default:i=a}typeof s=="function"?s(i):s.current=i}}function zg(i){var s=i.alternate;s!==null&&(i.alternate=null,zg(s)),i.child=null,i.deletions=null,i.sibling=null,i.tag===5&&(s=i.stateNode,s!==null&&(delete s[Pi],delete s[oa],delete s[kc],delete s[eM],delete s[tM])),i.stateNode=null,i.return=null,i.dependencies=null,i.memoizedProps=null,i.memoizedState=null,i.pendingProps=null,i.stateNode=null,i.updateQueue=null}function Vg(i){return i.tag===5||i.tag===3||i.tag===4}function Hg(i){e:for(;;){for(;i.sibling===null;){if(i.return===null||Vg(i.return))return null;i=i.return}for(i.sibling.return=i.return,i=i.sibling;i.tag!==5&&i.tag!==6&&i.tag!==18;){if(i.flags&2||i.child===null||i.tag===4)continue e;i.child.return=i,i=i.child}if(!(i.flags&2))return i.stateNode}}function Tf(i,s,a){var f=i.tag;if(f===5||f===6)i=i.stateNode,s?a.nodeType===8?a.parentNode.insertBefore(i,s):a.insertBefore(i,s):(a.nodeType===8?(s=a.parentNode,s.insertBefore(i,a)):(s=a,s.appendChild(i)),a=a._reactRootContainer,a!=null||s.onclick!==null||(s.onclick=Ml));else if(f!==4&&(i=i.child,i!==null))for(Tf(i,s,a),i=i.sibling;i!==null;)Tf(i,s,a),i=i.sibling}function wf(i,s,a){var f=i.tag;if(f===5||f===6)i=i.stateNode,s?a.insertBefore(i,s):a.appendChild(i);else if(f!==4&&(i=i.child,i!==null))for(wf(i,s,a),i=i.sibling;i!==null;)wf(i,s,a),i=i.sibling}var fn=null,gi=!1;function Rr(i,s,a){for(a=a.child;a!==null;)Gg(i,s,a),a=a.sibling}function Gg(i,s,a){if(vt&&typeof vt.onCommitFiberUnmount=="function")try{vt.onCommitFiberUnmount(Rt,a)}catch{}switch(a.tag){case 5:yn||eo(a,s);case 6:var f=fn,p=gi;fn=null,Rr(i,s,a),fn=f,gi=p,fn!==null&&(gi?(i=fn,a=a.stateNode,i.nodeType===8?i.parentNode.removeChild(a):i.removeChild(a)):fn.removeChild(a.stateNode));break;case 18:fn!==null&&(gi?(i=fn,a=a.stateNode,i.nodeType===8?Oc(i.parentNode,a):i.nodeType===1&&Oc(i,a),Ko(i)):Oc(fn,a.stateNode));break;case 4:f=fn,p=gi,fn=a.stateNode.containerInfo,gi=!0,Rr(i,s,a),fn=f,gi=p;break;case 0:case 11:case 14:case 15:if(!yn&&(f=a.updateQueue,f!==null&&(f=f.lastEffect,f!==null))){p=f=f.next;do{var _=p,T=_.destroy;_=_.tag,T!==void 0&&((_&2)!==0||(_&4)!==0)&&Mf(a,s,T),p=p.next}while(p!==f)}Rr(i,s,a);break;case 1:if(!yn&&(eo(a,s),f=a.stateNode,typeof f.componentWillUnmount=="function"))try{f.props=a.memoizedProps,f.state=a.memoizedState,f.componentWillUnmount()}catch(U){jt(a,s,U)}Rr(i,s,a);break;case 21:Rr(i,s,a);break;case 22:a.mode&1?(yn=(f=yn)||a.memoizedState!==null,Rr(i,s,a),yn=f):Rr(i,s,a);break;default:Rr(i,s,a)}}function Wg(i){var s=i.updateQueue;if(s!==null){i.updateQueue=null;var a=i.stateNode;a===null&&(a=i.stateNode=new vM),s.forEach(function(f){var p=CM.bind(null,i,f);a.has(f)||(a.add(f),f.then(p,p))})}}function vi(i,s){var a=s.deletions;if(a!==null)for(var f=0;f<a.length;f++){var p=a[f];try{var _=i,T=s,U=T;e:for(;U!==null;){switch(U.tag){case 5:fn=U.stateNode,gi=!1;break e;case 3:fn=U.stateNode.containerInfo,gi=!0;break e;case 4:fn=U.stateNode.containerInfo,gi=!0;break e}U=U.return}if(fn===null)throw Error(t(160));Gg(_,T,p),fn=null,gi=!1;var V=p.alternate;V!==null&&(V.return=null),p.return=null}catch(ee){jt(p,s,ee)}}if(s.subtreeFlags&12854)for(s=s.child;s!==null;)jg(s,i),s=s.sibling}function jg(i,s){var a=i.alternate,f=i.flags;switch(i.tag){case 0:case 11:case 14:case 15:if(vi(s,i),Li(i),f&4){try{va(3,i,i.return),jl(3,i)}catch(We){jt(i,i.return,We)}try{va(5,i,i.return)}catch(We){jt(i,i.return,We)}}break;case 1:vi(s,i),Li(i),f&512&&a!==null&&eo(a,a.return);break;case 5:if(vi(s,i),Li(i),f&512&&a!==null&&eo(a,a.return),i.flags&32){var p=i.stateNode;try{nt(p,"")}catch(We){jt(i,i.return,We)}}if(f&4&&(p=i.stateNode,p!=null)){var _=i.memoizedProps,T=a!==null?a.memoizedProps:_,U=i.type,V=i.updateQueue;if(i.updateQueue=null,V!==null)try{U==="input"&&_.type==="radio"&&_.name!=null&&ft(p,_),it(U,T);var ee=it(U,_);for(T=0;T<V.length;T+=2){var Se=V[T],Te=V[T+1];Se==="style"?je(p,Te):Se==="dangerouslySetInnerHTML"?ge(p,Te):Se==="children"?nt(p,Te):C(p,Se,Te,ee)}switch(U){case"input":ut(p,_);break;case"textarea":me(p,_);break;case"select":var _e=p._wrapperState.wasMultiple;p._wrapperState.wasMultiple=!!_.multiple;var ke=_.value;ke!=null?I(p,!!_.multiple,ke,!1):_e!==!!_.multiple&&(_.defaultValue!=null?I(p,!!_.multiple,_.defaultValue,!0):I(p,!!_.multiple,_.multiple?[]:"",!1))}p[oa]=_}catch(We){jt(i,i.return,We)}}break;case 6:if(vi(s,i),Li(i),f&4){if(i.stateNode===null)throw Error(t(162));p=i.stateNode,_=i.memoizedProps;try{p.nodeValue=_}catch(We){jt(i,i.return,We)}}break;case 3:if(vi(s,i),Li(i),f&4&&a!==null&&a.memoizedState.isDehydrated)try{Ko(s.containerInfo)}catch(We){jt(i,i.return,We)}break;case 4:vi(s,i),Li(i);break;case 13:vi(s,i),Li(i),p=i.child,p.flags&8192&&(_=p.memoizedState!==null,p.stateNode.isHidden=_,!_||p.alternate!==null&&p.alternate.memoizedState!==null||(Rf=Ae())),f&4&&Wg(i);break;case 22:if(Se=a!==null&&a.memoizedState!==null,i.mode&1?(yn=(ee=yn)||Se,vi(s,i),yn=ee):vi(s,i),Li(i),f&8192){if(ee=i.memoizedState!==null,(i.stateNode.isHidden=ee)&&!Se&&(i.mode&1)!==0)for(ze=i,Se=i.child;Se!==null;){for(Te=ze=Se;ze!==null;){switch(_e=ze,ke=_e.child,_e.tag){case 0:case 11:case 14:case 15:va(4,_e,_e.return);break;case 1:eo(_e,_e.return);var Ve=_e.stateNode;if(typeof Ve.componentWillUnmount=="function"){f=_e,a=_e.return;try{s=f,Ve.props=s.memoizedProps,Ve.state=s.memoizedState,Ve.componentWillUnmount()}catch(We){jt(f,a,We)}}break;case 5:eo(_e,_e.return);break;case 22:if(_e.memoizedState!==null){qg(Te);continue}}ke!==null?(ke.return=_e,ze=ke):qg(Te)}Se=Se.sibling}e:for(Se=null,Te=i;;){if(Te.tag===5){if(Se===null){Se=Te;try{p=Te.stateNode,ee?(_=p.style,typeof _.setProperty=="function"?_.setProperty("display","none","important"):_.display="none"):(U=Te.stateNode,V=Te.memoizedProps.style,T=V!=null&&V.hasOwnProperty("display")?V.display:null,U.style.display=be("display",T))}catch(We){jt(i,i.return,We)}}}else if(Te.tag===6){if(Se===null)try{Te.stateNode.nodeValue=ee?"":Te.memoizedProps}catch(We){jt(i,i.return,We)}}else if((Te.tag!==22&&Te.tag!==23||Te.memoizedState===null||Te===i)&&Te.child!==null){Te.child.return=Te,Te=Te.child;continue}if(Te===i)break e;for(;Te.sibling===null;){if(Te.return===null||Te.return===i)break e;Se===Te&&(Se=null),Te=Te.return}Se===Te&&(Se=null),Te.sibling.return=Te.return,Te=Te.sibling}}break;case 19:vi(s,i),Li(i),f&4&&Wg(i);break;case 21:break;default:vi(s,i),Li(i)}}function Li(i){var s=i.flags;if(s&2){try{e:{for(var a=i.return;a!==null;){if(Vg(a)){var f=a;break e}a=a.return}throw Error(t(160))}switch(f.tag){case 5:var p=f.stateNode;f.flags&32&&(nt(p,""),f.flags&=-33);var _=Hg(i);wf(i,_,p);break;case 3:case 4:var T=f.stateNode.containerInfo,U=Hg(i);Tf(i,U,T);break;default:throw Error(t(161))}}catch(V){jt(i,i.return,V)}i.flags&=-3}s&4096&&(i.flags&=-4097)}function yM(i,s,a){ze=i,Xg(i)}function Xg(i,s,a){for(var f=(i.mode&1)!==0;ze!==null;){var p=ze,_=p.child;if(p.tag===22&&f){var T=p.memoizedState!==null||Wl;if(!T){var U=p.alternate,V=U!==null&&U.memoizedState!==null||yn;U=Wl;var ee=yn;if(Wl=T,(yn=V)&&!ee)for(ze=p;ze!==null;)T=ze,V=T.child,T.tag===22&&T.memoizedState!==null?Kg(p):V!==null?(V.return=T,ze=V):Kg(p);for(;_!==null;)ze=_,Xg(_),_=_.sibling;ze=p,Wl=U,yn=ee}Yg(i)}else(p.subtreeFlags&8772)!==0&&_!==null?(_.return=p,ze=_):Yg(i)}}function Yg(i){for(;ze!==null;){var s=ze;if((s.flags&8772)!==0){var a=s.alternate;try{if((s.flags&8772)!==0)switch(s.tag){case 0:case 11:case 15:yn||jl(5,s);break;case 1:var f=s.stateNode;if(s.flags&4&&!yn)if(a===null)f.componentDidMount();else{var p=s.elementType===s.type?a.memoizedProps:mi(s.type,a.memoizedProps);f.componentDidUpdate(p,a.memoizedState,f.__reactInternalSnapshotBeforeUpdate)}var _=s.updateQueue;_!==null&&qm(s,_,f);break;case 3:var T=s.updateQueue;if(T!==null){if(a=null,s.child!==null)switch(s.child.tag){case 5:a=s.child.stateNode;break;case 1:a=s.child.stateNode}qm(s,T,a)}break;case 5:var U=s.stateNode;if(a===null&&s.flags&4){a=U;var V=s.memoizedProps;switch(s.type){case"button":case"input":case"select":case"textarea":V.autoFocus&&a.focus();break;case"img":V.src&&(a.src=V.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(s.memoizedState===null){var ee=s.alternate;if(ee!==null){var Se=ee.memoizedState;if(Se!==null){var Te=Se.dehydrated;Te!==null&&Ko(Te)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}yn||s.flags&512&&Ef(s)}catch(_e){jt(s,s.return,_e)}}if(s===i){ze=null;break}if(a=s.sibling,a!==null){a.return=s.return,ze=a;break}ze=s.return}}function qg(i){for(;ze!==null;){var s=ze;if(s===i){ze=null;break}var a=s.sibling;if(a!==null){a.return=s.return,ze=a;break}ze=s.return}}function Kg(i){for(;ze!==null;){var s=ze;try{switch(s.tag){case 0:case 11:case 15:var a=s.return;try{jl(4,s)}catch(V){jt(s,a,V)}break;case 1:var f=s.stateNode;if(typeof f.componentDidMount=="function"){var p=s.return;try{f.componentDidMount()}catch(V){jt(s,p,V)}}var _=s.return;try{Ef(s)}catch(V){jt(s,_,V)}break;case 5:var T=s.return;try{Ef(s)}catch(V){jt(s,T,V)}}}catch(V){jt(s,s.return,V)}if(s===i){ze=null;break}var U=s.sibling;if(U!==null){U.return=s.return,ze=U;break}ze=s.return}}var xM=Math.ceil,Xl=w.ReactCurrentDispatcher,Af=w.ReactCurrentOwner,oi=w.ReactCurrentBatchConfig,Mt=0,an=null,$t=null,hn=0,qn=0,to=Er(0),tn=0,_a=null,as=0,Yl=0,Cf=0,ya=null,zn=null,Rf=0,no=1/0,Zi=null,ql=!1,Pf=null,Pr=null,Kl=!1,br=null,$l=0,xa=0,bf=null,Zl=-1,Ql=0;function bn(){return(Mt&6)!==0?Ae():Zl!==-1?Zl:Zl=Ae()}function Dr(i){return(i.mode&1)===0?1:(Mt&2)!==0&&hn!==0?hn&-hn:iM.transition!==null?(Ql===0&&(Ql=Rn()),Ql):(i=bt,i!==0||(i=window.event,i=i===void 0?16:Zp(i.type)),i)}function _i(i,s,a,f){if(50<xa)throw xa=0,bf=null,Error(t(185));Fn(i,a,f),((Mt&2)===0||i!==an)&&(i===an&&((Mt&2)===0&&(Yl|=a),tn===4&&Lr(i,hn)),Vn(i,f),a===1&&Mt===0&&(s.mode&1)===0&&(no=Ae()+500,Al&&wr()))}function Vn(i,s){var a=i.callbackNode;ei(i,s);var f=Ri(i,i===an?hn:0);if(f===0)a!==null&&ne(a),i.callbackNode=null,i.callbackPriority=0;else if(s=f&-f,i.callbackPriority!==s){if(a!=null&&ne(a),s===1)i.tag===0?nM(Zg.bind(null,i)):Fm(Zg.bind(null,i)),QS(function(){(Mt&6)===0&&wr()}),a=null;else{switch(Gp(f)){case 1:a=Ge;break;case 4:a=st;break;case 16:a=at;break;case 536870912:a=yt;break;default:a=at}a=sv(a,$g.bind(null,i))}i.callbackPriority=s,i.callbackNode=a}}function $g(i,s){if(Zl=-1,Ql=0,(Mt&6)!==0)throw Error(t(327));var a=i.callbackNode;if(io()&&i.callbackNode!==a)return null;var f=Ri(i,i===an?hn:0);if(f===0)return null;if((f&30)!==0||(f&i.expiredLanes)!==0||s)s=Jl(i,f);else{s=f;var p=Mt;Mt|=2;var _=Jg();(an!==i||hn!==s)&&(Zi=null,no=Ae()+500,us(i,s));do try{EM();break}catch(U){Qg(i,U)}while(!0);Yc(),Xl.current=_,Mt=p,$t!==null?s=0:(an=null,hn=0,s=tn)}if(s!==0){if(s===2&&(p=Gi(i),p!==0&&(f=p,s=Df(i,p))),s===1)throw a=_a,us(i,0),Lr(i,f),Vn(i,Ae()),a;if(s===6)Lr(i,f);else{if(p=i.current.alternate,(f&30)===0&&!SM(p)&&(s=Jl(i,f),s===2&&(_=Gi(i),_!==0&&(f=_,s=Df(i,_))),s===1))throw a=_a,us(i,0),Lr(i,f),Vn(i,Ae()),a;switch(i.finishedWork=p,i.finishedLanes=f,s){case 0:case 1:throw Error(t(345));case 2:cs(i,zn,Zi);break;case 3:if(Lr(i,f),(f&130023424)===f&&(s=Rf+500-Ae(),10<s)){if(Ri(i,0)!==0)break;if(p=i.suspendedLanes,(p&f)!==f){bn(),i.pingedLanes|=i.suspendedLanes&p;break}i.timeoutHandle=Fc(cs.bind(null,i,zn,Zi),s);break}cs(i,zn,Zi);break;case 4:if(Lr(i,f),(f&4194240)===f)break;for(s=i.eventTimes,p=-1;0<f;){var T=31-ht(f);_=1<<T,T=s[T],T>p&&(p=T),f&=~_}if(f=p,f=Ae()-f,f=(120>f?120:480>f?480:1080>f?1080:1920>f?1920:3e3>f?3e3:4320>f?4320:1960*xM(f/1960))-f,10<f){i.timeoutHandle=Fc(cs.bind(null,i,zn,Zi),f);break}cs(i,zn,Zi);break;case 5:cs(i,zn,Zi);break;default:throw Error(t(329))}}}return Vn(i,Ae()),i.callbackNode===a?$g.bind(null,i):null}function Df(i,s){var a=ya;return i.current.memoizedState.isDehydrated&&(us(i,s).flags|=256),i=Jl(i,s),i!==2&&(s=zn,zn=a,s!==null&&Lf(s)),i}function Lf(i){zn===null?zn=i:zn.push.apply(zn,i)}function SM(i){for(var s=i;;){if(s.flags&16384){var a=s.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var f=0;f<a.length;f++){var p=a[f],_=p.getSnapshot;p=p.value;try{if(!di(_(),p))return!1}catch{return!1}}}if(a=s.child,s.subtreeFlags&16384&&a!==null)a.return=s,s=a;else{if(s===i)break;for(;s.sibling===null;){if(s.return===null||s.return===i)return!0;s=s.return}s.sibling.return=s.return,s=s.sibling}}return!0}function Lr(i,s){for(s&=~Cf,s&=~Yl,i.suspendedLanes|=s,i.pingedLanes&=~s,i=i.expirationTimes;0<s;){var a=31-ht(s),f=1<<a;i[a]=-1,s&=~f}}function Zg(i){if((Mt&6)!==0)throw Error(t(327));io();var s=Ri(i,0);if((s&1)===0)return Vn(i,Ae()),null;var a=Jl(i,s);if(i.tag!==0&&a===2){var f=Gi(i);f!==0&&(s=f,a=Df(i,f))}if(a===1)throw a=_a,us(i,0),Lr(i,s),Vn(i,Ae()),a;if(a===6)throw Error(t(345));return i.finishedWork=i.current.alternate,i.finishedLanes=s,cs(i,zn,Zi),Vn(i,Ae()),null}function If(i,s){var a=Mt;Mt|=1;try{return i(s)}finally{Mt=a,Mt===0&&(no=Ae()+500,Al&&wr())}}function ls(i){br!==null&&br.tag===0&&(Mt&6)===0&&io();var s=Mt;Mt|=1;var a=oi.transition,f=bt;try{if(oi.transition=null,bt=1,i)return i()}finally{bt=f,oi.transition=a,Mt=s,(Mt&6)===0&&wr()}}function Nf(){qn=to.current,kt(to)}function us(i,s){i.finishedWork=null,i.finishedLanes=0;var a=i.timeoutHandle;if(a!==-1&&(i.timeoutHandle=-1,ZS(a)),$t!==null)for(a=$t.return;a!==null;){var f=a;switch(Hc(f),f.tag){case 1:f=f.type.childContextTypes,f!=null&&Tl();break;case 3:Qs(),kt(On),kt(gn),tf();break;case 5:Jc(f);break;case 4:Qs();break;case 13:kt(Ht);break;case 19:kt(Ht);break;case 10:qc(f.type._context);break;case 22:case 23:Nf()}a=a.return}if(an=i,$t=i=Ir(i.current,null),hn=qn=s,tn=0,_a=null,Cf=Yl=as=0,zn=ya=null,rs!==null){for(s=0;s<rs.length;s++)if(a=rs[s],f=a.interleaved,f!==null){a.interleaved=null;var p=f.next,_=a.pending;if(_!==null){var T=_.next;_.next=p,f.next=T}a.pending=f}rs=null}return i}function Qg(i,s){do{var a=$t;try{if(Yc(),Fl.current=zl,Ol){for(var f=Gt.memoizedState;f!==null;){var p=f.queue;p!==null&&(p.pending=null),f=f.next}Ol=!1}if(os=0,on=en=Gt=null,ha=!1,da=0,Af.current=null,a===null||a.return===null){tn=1,_a=s,$t=null;break}e:{var _=i,T=a.return,U=a,V=s;if(s=hn,U.flags|=32768,V!==null&&typeof V=="object"&&typeof V.then=="function"){var ee=V,Se=U,Te=Se.tag;if((Se.mode&1)===0&&(Te===0||Te===11||Te===15)){var _e=Se.alternate;_e?(Se.updateQueue=_e.updateQueue,Se.memoizedState=_e.memoizedState,Se.lanes=_e.lanes):(Se.updateQueue=null,Se.memoizedState=null)}var ke=Eg(T);if(ke!==null){ke.flags&=-257,Tg(ke,T,U,_,s),ke.mode&1&&Mg(_,ee,s),s=ke,V=ee;var Ve=s.updateQueue;if(Ve===null){var We=new Set;We.add(V),s.updateQueue=We}else Ve.add(V);break e}else{if((s&1)===0){Mg(_,ee,s),Uf();break e}V=Error(t(426))}}else if(zt&&U.mode&1){var Yt=Eg(T);if(Yt!==null){(Yt.flags&65536)===0&&(Yt.flags|=256),Tg(Yt,T,U,_,s),jc(Js(V,U));break e}}_=V=Js(V,U),tn!==4&&(tn=2),ya===null?ya=[_]:ya.push(_),_=T;do{switch(_.tag){case 3:_.flags|=65536,s&=-s,_.lanes|=s;var $=xg(_,V,s);Ym(_,$);break e;case 1:U=V;var H=_.type,Z=_.stateNode;if((_.flags&128)===0&&(typeof H.getDerivedStateFromError=="function"||Z!==null&&typeof Z.componentDidCatch=="function"&&(Pr===null||!Pr.has(Z)))){_.flags|=65536,s&=-s,_.lanes|=s;var Ce=Sg(_,U,s);Ym(_,Ce);break e}}_=_.return}while(_!==null)}tv(a)}catch(qe){s=qe,$t===a&&a!==null&&($t=a=a.return);continue}break}while(!0)}function Jg(){var i=Xl.current;return Xl.current=zl,i===null?zl:i}function Uf(){(tn===0||tn===3||tn===2)&&(tn=4),an===null||(as&268435455)===0&&(Yl&268435455)===0||Lr(an,hn)}function Jl(i,s){var a=Mt;Mt|=2;var f=Jg();(an!==i||hn!==s)&&(Zi=null,us(i,s));do try{MM();break}catch(p){Qg(i,p)}while(!0);if(Yc(),Mt=a,Xl.current=f,$t!==null)throw Error(t(261));return an=null,hn=0,tn}function MM(){for(;$t!==null;)ev($t)}function EM(){for(;$t!==null&&!Y();)ev($t)}function ev(i){var s=rv(i.alternate,i,qn);i.memoizedProps=i.pendingProps,s===null?tv(i):$t=s,Af.current=null}function tv(i){var s=i;do{var a=s.alternate;if(i=s.return,(s.flags&32768)===0){if(a=mM(a,s,qn),a!==null){$t=a;return}}else{if(a=gM(a,s),a!==null){a.flags&=32767,$t=a;return}if(i!==null)i.flags|=32768,i.subtreeFlags=0,i.deletions=null;else{tn=6,$t=null;return}}if(s=s.sibling,s!==null){$t=s;return}$t=s=i}while(s!==null);tn===0&&(tn=5)}function cs(i,s,a){var f=bt,p=oi.transition;try{oi.transition=null,bt=1,TM(i,s,a,f)}finally{oi.transition=p,bt=f}return null}function TM(i,s,a,f){do io();while(br!==null);if((Mt&6)!==0)throw Error(t(327));a=i.finishedWork;var p=i.finishedLanes;if(a===null)return null;if(i.finishedWork=null,i.finishedLanes=0,a===i.current)throw Error(t(177));i.callbackNode=null,i.callbackPriority=0;var _=a.lanes|a.childLanes;if(al(i,_),i===an&&($t=an=null,hn=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||Kl||(Kl=!0,sv(at,function(){return io(),null})),_=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||_){_=oi.transition,oi.transition=null;var T=bt;bt=1;var U=Mt;Mt|=4,Af.current=null,_M(i,a),jg(a,i),WS(Nc),cl=!!Ic,Nc=Ic=null,i.current=a,yM(a),Re(),Mt=U,bt=T,oi.transition=_}else i.current=a;if(Kl&&(Kl=!1,br=i,$l=p),_=i.pendingLanes,_===0&&(Pr=null),pn(a.stateNode),Vn(i,Ae()),s!==null)for(f=i.onRecoverableError,a=0;a<s.length;a++)p=s[a],f(p.value,{componentStack:p.stack,digest:p.digest});if(ql)throw ql=!1,i=Pf,Pf=null,i;return($l&1)!==0&&i.tag!==0&&io(),_=i.pendingLanes,(_&1)!==0?i===bf?xa++:(xa=0,bf=i):xa=0,wr(),null}function io(){if(br!==null){var i=Gp($l),s=oi.transition,a=bt;try{if(oi.transition=null,bt=16>i?16:i,br===null)var f=!1;else{if(i=br,br=null,$l=0,(Mt&6)!==0)throw Error(t(331));var p=Mt;for(Mt|=4,ze=i.current;ze!==null;){var _=ze,T=_.child;if((ze.flags&16)!==0){var U=_.deletions;if(U!==null){for(var V=0;V<U.length;V++){var ee=U[V];for(ze=ee;ze!==null;){var Se=ze;switch(Se.tag){case 0:case 11:case 15:va(8,Se,_)}var Te=Se.child;if(Te!==null)Te.return=Se,ze=Te;else for(;ze!==null;){Se=ze;var _e=Se.sibling,ke=Se.return;if(zg(Se),Se===ee){ze=null;break}if(_e!==null){_e.return=ke,ze=_e;break}ze=ke}}}var Ve=_.alternate;if(Ve!==null){var We=Ve.child;if(We!==null){Ve.child=null;do{var Yt=We.sibling;We.sibling=null,We=Yt}while(We!==null)}}ze=_}}if((_.subtreeFlags&2064)!==0&&T!==null)T.return=_,ze=T;else e:for(;ze!==null;){if(_=ze,(_.flags&2048)!==0)switch(_.tag){case 0:case 11:case 15:va(9,_,_.return)}var $=_.sibling;if($!==null){$.return=_.return,ze=$;break e}ze=_.return}}var H=i.current;for(ze=H;ze!==null;){T=ze;var Z=T.child;if((T.subtreeFlags&2064)!==0&&Z!==null)Z.return=T,ze=Z;else e:for(T=H;ze!==null;){if(U=ze,(U.flags&2048)!==0)try{switch(U.tag){case 0:case 11:case 15:jl(9,U)}}catch(qe){jt(U,U.return,qe)}if(U===T){ze=null;break e}var Ce=U.sibling;if(Ce!==null){Ce.return=U.return,ze=Ce;break e}ze=U.return}}if(Mt=p,wr(),vt&&typeof vt.onPostCommitFiberRoot=="function")try{vt.onPostCommitFiberRoot(Rt,i)}catch{}f=!0}return f}finally{bt=a,oi.transition=s}}return!1}function nv(i,s,a){s=Js(a,s),s=xg(i,s,1),i=Cr(i,s,1),s=bn(),i!==null&&(Fn(i,1,s),Vn(i,s))}function jt(i,s,a){if(i.tag===3)nv(i,i,a);else for(;s!==null;){if(s.tag===3){nv(s,i,a);break}else if(s.tag===1){var f=s.stateNode;if(typeof s.type.getDerivedStateFromError=="function"||typeof f.componentDidCatch=="function"&&(Pr===null||!Pr.has(f))){i=Js(a,i),i=Sg(s,i,1),s=Cr(s,i,1),i=bn(),s!==null&&(Fn(s,1,i),Vn(s,i));break}}s=s.return}}function wM(i,s,a){var f=i.pingCache;f!==null&&f.delete(s),s=bn(),i.pingedLanes|=i.suspendedLanes&a,an===i&&(hn&a)===a&&(tn===4||tn===3&&(hn&130023424)===hn&&500>Ae()-Rf?us(i,0):Cf|=a),Vn(i,s)}function iv(i,s){s===0&&((i.mode&1)===0?s=1:(s=hi,hi<<=1,(hi&130023424)===0&&(hi=4194304)));var a=bn();i=qi(i,s),i!==null&&(Fn(i,s,a),Vn(i,a))}function AM(i){var s=i.memoizedState,a=0;s!==null&&(a=s.retryLane),iv(i,a)}function CM(i,s){var a=0;switch(i.tag){case 13:var f=i.stateNode,p=i.memoizedState;p!==null&&(a=p.retryLane);break;case 19:f=i.stateNode;break;default:throw Error(t(314))}f!==null&&f.delete(s),iv(i,a)}var rv;rv=function(i,s,a){if(i!==null)if(i.memoizedProps!==s.pendingProps||On.current)Bn=!0;else{if((i.lanes&a)===0&&(s.flags&128)===0)return Bn=!1,pM(i,s,a);Bn=(i.flags&131072)!==0}else Bn=!1,zt&&(s.flags&1048576)!==0&&Om(s,Rl,s.index);switch(s.lanes=0,s.tag){case 2:var f=s.type;Gl(i,s),i=s.pendingProps;var p=js(s,gn.current);Zs(s,a),p=sf(null,s,f,i,p,a);var _=of();return s.flags|=1,typeof p=="object"&&p!==null&&typeof p.render=="function"&&p.$$typeof===void 0?(s.tag=1,s.memoizedState=null,s.updateQueue=null,kn(f)?(_=!0,wl(s)):_=!1,s.memoizedState=p.state!==null&&p.state!==void 0?p.state:null,Zc(s),p.updater=Vl,s.stateNode=p,p._reactInternals=s,hf(s,f,i,a),s=gf(null,s,f,!0,_,a)):(s.tag=0,zt&&_&&Vc(s),Pn(null,s,p,a),s=s.child),s;case 16:f=s.elementType;e:{switch(Gl(i,s),i=s.pendingProps,p=f._init,f=p(f._payload),s.type=f,p=s.tag=PM(f),i=mi(f,i),p){case 0:s=mf(null,s,f,i,a);break e;case 1:s=bg(null,s,f,i,a);break e;case 11:s=wg(null,s,f,i,a);break e;case 14:s=Ag(null,s,f,mi(f.type,i),a);break e}throw Error(t(306,f,""))}return s;case 0:return f=s.type,p=s.pendingProps,p=s.elementType===f?p:mi(f,p),mf(i,s,f,p,a);case 1:return f=s.type,p=s.pendingProps,p=s.elementType===f?p:mi(f,p),bg(i,s,f,p,a);case 3:e:{if(Dg(s),i===null)throw Error(t(387));f=s.pendingProps,_=s.memoizedState,p=_.element,Xm(i,s),Nl(s,f,null,a);var T=s.memoizedState;if(f=T.element,_.isDehydrated)if(_={element:f,isDehydrated:!1,cache:T.cache,pendingSuspenseBoundaries:T.pendingSuspenseBoundaries,transitions:T.transitions},s.updateQueue.baseState=_,s.memoizedState=_,s.flags&256){p=Js(Error(t(423)),s),s=Lg(i,s,f,a,p);break e}else if(f!==p){p=Js(Error(t(424)),s),s=Lg(i,s,f,a,p);break e}else for(Yn=Mr(s.stateNode.containerInfo.firstChild),Xn=s,zt=!0,pi=null,a=Wm(s,null,f,a),s.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(qs(),f===p){s=$i(i,s,a);break e}Pn(i,s,f,a)}s=s.child}return s;case 5:return Km(s),i===null&&Wc(s),f=s.type,p=s.pendingProps,_=i!==null?i.memoizedProps:null,T=p.children,Uc(f,p)?T=null:_!==null&&Uc(f,_)&&(s.flags|=32),Pg(i,s),Pn(i,s,T,a),s.child;case 6:return i===null&&Wc(s),null;case 13:return Ig(i,s,a);case 4:return Qc(s,s.stateNode.containerInfo),f=s.pendingProps,i===null?s.child=Ks(s,null,f,a):Pn(i,s,f,a),s.child;case 11:return f=s.type,p=s.pendingProps,p=s.elementType===f?p:mi(f,p),wg(i,s,f,p,a);case 7:return Pn(i,s,s.pendingProps,a),s.child;case 8:return Pn(i,s,s.pendingProps.children,a),s.child;case 12:return Pn(i,s,s.pendingProps.children,a),s.child;case 10:e:{if(f=s.type._context,p=s.pendingProps,_=s.memoizedProps,T=p.value,Ut(Dl,f._currentValue),f._currentValue=T,_!==null)if(di(_.value,T)){if(_.children===p.children&&!On.current){s=$i(i,s,a);break e}}else for(_=s.child,_!==null&&(_.return=s);_!==null;){var U=_.dependencies;if(U!==null){T=_.child;for(var V=U.firstContext;V!==null;){if(V.context===f){if(_.tag===1){V=Ki(-1,a&-a),V.tag=2;var ee=_.updateQueue;if(ee!==null){ee=ee.shared;var Se=ee.pending;Se===null?V.next=V:(V.next=Se.next,Se.next=V),ee.pending=V}}_.lanes|=a,V=_.alternate,V!==null&&(V.lanes|=a),Kc(_.return,a,s),U.lanes|=a;break}V=V.next}}else if(_.tag===10)T=_.type===s.type?null:_.child;else if(_.tag===18){if(T=_.return,T===null)throw Error(t(341));T.lanes|=a,U=T.alternate,U!==null&&(U.lanes|=a),Kc(T,a,s),T=_.sibling}else T=_.child;if(T!==null)T.return=_;else for(T=_;T!==null;){if(T===s){T=null;break}if(_=T.sibling,_!==null){_.return=T.return,T=_;break}T=T.return}_=T}Pn(i,s,p.children,a),s=s.child}return s;case 9:return p=s.type,f=s.pendingProps.children,Zs(s,a),p=ri(p),f=f(p),s.flags|=1,Pn(i,s,f,a),s.child;case 14:return f=s.type,p=mi(f,s.pendingProps),p=mi(f.type,p),Ag(i,s,f,p,a);case 15:return Cg(i,s,s.type,s.pendingProps,a);case 17:return f=s.type,p=s.pendingProps,p=s.elementType===f?p:mi(f,p),Gl(i,s),s.tag=1,kn(f)?(i=!0,wl(s)):i=!1,Zs(s,a),_g(s,f,p),hf(s,f,p,a),gf(null,s,f,!0,i,a);case 19:return Ug(i,s,a);case 22:return Rg(i,s,a)}throw Error(t(156,s.tag))};function sv(i,s){return te(i,s)}function RM(i,s,a,f){this.tag=i,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=s,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=f,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ai(i,s,a,f){return new RM(i,s,a,f)}function Ff(i){return i=i.prototype,!(!i||!i.isReactComponent)}function PM(i){if(typeof i=="function")return Ff(i)?1:0;if(i!=null){if(i=i.$$typeof,i===K)return 11;if(i===ce)return 14}return 2}function Ir(i,s){var a=i.alternate;return a===null?(a=ai(i.tag,s,i.key,i.mode),a.elementType=i.elementType,a.type=i.type,a.stateNode=i.stateNode,a.alternate=i,i.alternate=a):(a.pendingProps=s,a.type=i.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=i.flags&14680064,a.childLanes=i.childLanes,a.lanes=i.lanes,a.child=i.child,a.memoizedProps=i.memoizedProps,a.memoizedState=i.memoizedState,a.updateQueue=i.updateQueue,s=i.dependencies,a.dependencies=s===null?null:{lanes:s.lanes,firstContext:s.firstContext},a.sibling=i.sibling,a.index=i.index,a.ref=i.ref,a}function eu(i,s,a,f,p,_){var T=2;if(f=i,typeof i=="function")Ff(i)&&(T=1);else if(typeof i=="string")T=5;else e:switch(i){case N:return fs(a.children,p,_,s);case O:T=8,p|=8;break;case b:return i=ai(12,a,s,p|2),i.elementType=b,i.lanes=_,i;case X:return i=ai(13,a,s,p),i.elementType=X,i.lanes=_,i;case ae:return i=ai(19,a,s,p),i.elementType=ae,i.lanes=_,i;case se:return tu(a,p,_,s);default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case R:T=10;break e;case L:T=9;break e;case K:T=11;break e;case ce:T=14;break e;case le:T=16,f=null;break e}throw Error(t(130,i==null?i:typeof i,""))}return s=ai(T,a,s,p),s.elementType=i,s.type=f,s.lanes=_,s}function fs(i,s,a,f){return i=ai(7,i,f,s),i.lanes=a,i}function tu(i,s,a,f){return i=ai(22,i,f,s),i.elementType=se,i.lanes=a,i.stateNode={isHidden:!1},i}function Of(i,s,a){return i=ai(6,i,null,s),i.lanes=a,i}function kf(i,s,a){return s=ai(4,i.children!==null?i.children:[],i.key,s),s.lanes=a,s.stateNode={containerInfo:i.containerInfo,pendingChildren:null,implementation:i.implementation},s}function bM(i,s,a,f,p){this.tag=s,this.containerInfo=i,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ti(0),this.expirationTimes=ti(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ti(0),this.identifierPrefix=f,this.onRecoverableError=p,this.mutableSourceEagerHydrationData=null}function Bf(i,s,a,f,p,_,T,U,V){return i=new bM(i,s,a,U,V),s===1?(s=1,_===!0&&(s|=8)):s=0,_=ai(3,null,null,s),i.current=_,_.stateNode=i,_.memoizedState={element:f,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},Zc(_),i}function DM(i,s,a){var f=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:F,key:f==null?null:""+f,children:i,containerInfo:s,implementation:a}}function ov(i){if(!i)return Tr;i=i._reactInternals;e:{if(Ci(i)!==i||i.tag!==1)throw Error(t(170));var s=i;do{switch(s.tag){case 3:s=s.stateNode.context;break e;case 1:if(kn(s.type)){s=s.stateNode.__reactInternalMemoizedMergedChildContext;break e}}s=s.return}while(s!==null);throw Error(t(171))}if(i.tag===1){var a=i.type;if(kn(a))return Nm(i,a,s)}return s}function av(i,s,a,f,p,_,T,U,V){return i=Bf(a,f,!0,i,p,_,T,U,V),i.context=ov(null),a=i.current,f=bn(),p=Dr(a),_=Ki(f,p),_.callback=s??null,Cr(a,_,p),i.current.lanes=p,Fn(i,p,f),Vn(i,f),i}function nu(i,s,a,f){var p=s.current,_=bn(),T=Dr(p);return a=ov(a),s.context===null?s.context=a:s.pendingContext=a,s=Ki(_,T),s.payload={element:i},f=f===void 0?null:f,f!==null&&(s.callback=f),i=Cr(p,s,T),i!==null&&(_i(i,p,T,_),Il(i,p,T)),T}function iu(i){if(i=i.current,!i.child)return null;switch(i.child.tag){case 5:return i.child.stateNode;default:return i.child.stateNode}}function lv(i,s){if(i=i.memoizedState,i!==null&&i.dehydrated!==null){var a=i.retryLane;i.retryLane=a!==0&&a<s?a:s}}function zf(i,s){lv(i,s),(i=i.alternate)&&lv(i,s)}function LM(){return null}var uv=typeof reportError=="function"?reportError:function(i){console.error(i)};function Vf(i){this._internalRoot=i}ru.prototype.render=Vf.prototype.render=function(i){var s=this._internalRoot;if(s===null)throw Error(t(409));nu(i,s,null,null)},ru.prototype.unmount=Vf.prototype.unmount=function(){var i=this._internalRoot;if(i!==null){this._internalRoot=null;var s=i.containerInfo;ls(function(){nu(null,i,null,null)}),s[Wi]=null}};function ru(i){this._internalRoot=i}ru.prototype.unstable_scheduleHydration=function(i){if(i){var s=Xp();i={blockedOn:null,target:i,priority:s};for(var a=0;a<yr.length&&s!==0&&s<yr[a].priority;a++);yr.splice(a,0,i),a===0&&Kp(i)}};function Hf(i){return!(!i||i.nodeType!==1&&i.nodeType!==9&&i.nodeType!==11)}function su(i){return!(!i||i.nodeType!==1&&i.nodeType!==9&&i.nodeType!==11&&(i.nodeType!==8||i.nodeValue!==" react-mount-point-unstable "))}function cv(){}function IM(i,s,a,f,p){if(p){if(typeof f=="function"){var _=f;f=function(){var ee=iu(T);_.call(ee)}}var T=av(s,f,i,0,null,!1,!1,"",cv);return i._reactRootContainer=T,i[Wi]=T.current,ra(i.nodeType===8?i.parentNode:i),ls(),T}for(;p=i.lastChild;)i.removeChild(p);if(typeof f=="function"){var U=f;f=function(){var ee=iu(V);U.call(ee)}}var V=Bf(i,0,!1,null,null,!1,!1,"",cv);return i._reactRootContainer=V,i[Wi]=V.current,ra(i.nodeType===8?i.parentNode:i),ls(function(){nu(s,V,a,f)}),V}function ou(i,s,a,f,p){var _=a._reactRootContainer;if(_){var T=_;if(typeof p=="function"){var U=p;p=function(){var V=iu(T);U.call(V)}}nu(s,T,i,p)}else T=IM(a,s,i,p,f);return iu(T)}Wp=function(i){switch(i.tag){case 3:var s=i.stateNode;if(s.current.memoizedState.isDehydrated){var a=Jt(s.pendingLanes);a!==0&&(fc(s,a|1),Vn(s,Ae()),(Mt&6)===0&&(no=Ae()+500,wr()))}break;case 13:ls(function(){var f=qi(i,1);if(f!==null){var p=bn();_i(f,i,1,p)}}),zf(i,1)}},hc=function(i){if(i.tag===13){var s=qi(i,134217728);if(s!==null){var a=bn();_i(s,i,134217728,a)}zf(i,134217728)}},jp=function(i){if(i.tag===13){var s=Dr(i),a=qi(i,s);if(a!==null){var f=bn();_i(a,i,s,f)}zf(i,s)}},Xp=function(){return bt},Yp=function(i,s){var a=bt;try{return bt=i,s()}finally{bt=a}},Pe=function(i,s,a){switch(s){case"input":if(ut(i,a),s=a.name,a.type==="radio"&&s!=null){for(a=i;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+s)+'][type="radio"]'),s=0;s<a.length;s++){var f=a[s];if(f!==i&&f.form===i.form){var p=El(f);if(!p)throw Error(t(90));mt(f),ut(f,p)}}}break;case"textarea":me(i,a);break;case"select":s=a.value,s!=null&&I(i,!!a.multiple,s,!1)}},Ft=If,Qt=ls;var NM={usingClientEntryPoint:!1,Events:[aa,Gs,El,Ie,rt,If]},Sa={findFiberByHostInstance:es,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},UM={bundleType:Sa.bundleType,version:Sa.version,rendererPackageName:Sa.rendererPackageName,rendererConfig:Sa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:w.ReactCurrentDispatcher,findHostInstanceByFiber:function(i){return i=P(i),i===null?null:i.stateNode},findFiberByHostInstance:Sa.findFiberByHostInstance||LM,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var au=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!au.isDisabled&&au.supportsFiber)try{Rt=au.inject(UM),vt=au}catch{}}return Hn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=NM,Hn.createPortal=function(i,s){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Hf(s))throw Error(t(200));return DM(i,s,null,a)},Hn.createRoot=function(i,s){if(!Hf(i))throw Error(t(299));var a=!1,f="",p=uv;return s!=null&&(s.unstable_strictMode===!0&&(a=!0),s.identifierPrefix!==void 0&&(f=s.identifierPrefix),s.onRecoverableError!==void 0&&(p=s.onRecoverableError)),s=Bf(i,1,!1,null,null,a,!1,f,p),i[Wi]=s.current,ra(i.nodeType===8?i.parentNode:i),new Vf(s)},Hn.findDOMNode=function(i){if(i==null)return null;if(i.nodeType===1)return i;var s=i._reactInternals;if(s===void 0)throw typeof i.render=="function"?Error(t(188)):(i=Object.keys(i).join(","),Error(t(268,i)));return i=P(s),i=i===null?null:i.stateNode,i},Hn.flushSync=function(i){return ls(i)},Hn.hydrate=function(i,s,a){if(!su(s))throw Error(t(200));return ou(null,i,s,!0,a)},Hn.hydrateRoot=function(i,s,a){if(!Hf(i))throw Error(t(405));var f=a!=null&&a.hydratedSources||null,p=!1,_="",T=uv;if(a!=null&&(a.unstable_strictMode===!0&&(p=!0),a.identifierPrefix!==void 0&&(_=a.identifierPrefix),a.onRecoverableError!==void 0&&(T=a.onRecoverableError)),s=av(s,null,i,1,a??null,p,!1,_,T),i[Wi]=s.current,ra(i),f)for(i=0;i<f.length;i++)a=f[i],p=a._getVersion,p=p(a._source),s.mutableSourceEagerHydrationData==null?s.mutableSourceEagerHydrationData=[a,p]:s.mutableSourceEagerHydrationData.push(a,p);return new ru(s)},Hn.render=function(i,s,a){if(!su(s))throw Error(t(200));return ou(null,i,s,!1,a)},Hn.unmountComponentAtNode=function(i){if(!su(i))throw Error(t(40));return i._reactRootContainer?(ls(function(){ou(null,null,i,!1,function(){i._reactRootContainer=null,i[Wi]=null})}),!0):!1},Hn.unstable_batchedUpdates=If,Hn.unstable_renderSubtreeIntoContainer=function(i,s,a,f){if(!su(a))throw Error(t(200));if(i==null||i._reactInternals===void 0)throw Error(t(38));return ou(i,s,a,!1,f)},Hn.version="18.3.1-next-f1338f8080-20240426",Hn}var _v;function GM(){if(_v)return jf.exports;_v=1;function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}return n(),jf.exports=HM(),jf.exports}var yv;function WM(){if(yv)return lu;yv=1;var n=GM();return lu.createRoot=n.createRoot,lu.hydrateRoot=n.hydrateRoot,lu}var jM=WM();const Gd=Me.createContext({});function Wd(n){const e=Me.useRef(null);return e.current===null&&(e.current=n()),e.current}const tc=Me.createContext(null),jd=Me.createContext({transformPagePoint:n=>n,isStatic:!1,reducedMotion:"never"});class XM extends Me.Component{getSnapshotBeforeUpdate(e){const t=this.props.childRef.current;if(t&&e.isPresent&&!this.props.isPresent){const r=this.props.sizeRef.current;r.height=t.offsetHeight||0,r.width=t.offsetWidth||0,r.top=t.offsetTop,r.left=t.offsetLeft}return null}componentDidUpdate(){}render(){return this.props.children}}function YM({children:n,isPresent:e}){const t=Me.useId(),r=Me.useRef(null),o=Me.useRef({width:0,height:0,top:0,left:0}),{nonce:l}=Me.useContext(jd);return Me.useInsertionEffect(()=>{const{width:u,height:c,top:h,left:d}=o.current;if(e||!r.current||!u||!c)return;r.current.dataset.motionPopId=t;const m=document.createElement("style");return l&&(m.nonce=l),document.head.appendChild(m),m.sheet&&m.sheet.insertRule(`
          [data-motion-pop-id="${t}"] {
            position: absolute !important;
            width: ${u}px !important;
            height: ${c}px !important;
            top: ${h}px !important;
            left: ${d}px !important;
          }
        `),()=>{document.head.removeChild(m)}},[e]),Ee.jsx(XM,{isPresent:e,childRef:r,sizeRef:o,children:Me.cloneElement(n,{ref:r})})}const qM=({children:n,initial:e,isPresent:t,onExitComplete:r,custom:o,presenceAffectsLayout:l,mode:u})=>{const c=Wd(KM),h=Me.useId(),d=Me.useCallback(g=>{c.set(g,!0);for(const v of c.values())if(!v)return;r&&r()},[c,r]),m=Me.useMemo(()=>({id:h,initial:e,isPresent:t,custom:o,onExitComplete:d,register:g=>(c.set(g,!1),()=>c.delete(g))}),l?[Math.random(),d]:[t,d]);return Me.useMemo(()=>{c.forEach((g,v)=>c.set(v,!1))},[t]),Me.useEffect(()=>{!t&&!c.size&&r&&r()},[t]),u==="popLayout"&&(n=Ee.jsx(YM,{isPresent:t,children:n})),Ee.jsx(tc.Provider,{value:m,children:n})};function KM(){return new Map}function j_(n=!0){const e=Me.useContext(tc);if(e===null)return[!0,null];const{isPresent:t,onExitComplete:r,register:o}=e,l=Me.useId();Me.useEffect(()=>{n&&o(l)},[n]);const u=Me.useCallback(()=>n&&r&&r(l),[l,r,n]);return!t&&r?[!1,u]:[!0]}const uu=n=>n.key||"";function xv(n){const e=[];return Me.Children.forEach(n,t=>{Me.isValidElement(t)&&e.push(t)}),e}const Xd=typeof window<"u",X_=Xd?Me.useLayoutEffect:Me.useEffect,Y_=({children:n,custom:e,initial:t=!0,onExitComplete:r,presenceAffectsLayout:o=!0,mode:l="sync",propagate:u=!1})=>{const[c,h]=j_(u),d=Me.useMemo(()=>xv(n),[n]),m=u&&!c?[]:d.map(uu),g=Me.useRef(!0),v=Me.useRef(d),x=Wd(()=>new Map),[M,E]=Me.useState(d),[S,y]=Me.useState(d);X_(()=>{g.current=!1,v.current=d;for(let w=0;w<S.length;w++){const B=uu(S[w]);m.includes(B)?x.delete(B):x.get(B)!==!0&&x.set(B,!1)}},[S,m.length,m.join("-")]);const D=[];if(d!==M){let w=[...d];for(let B=0;B<S.length;B++){const F=S[B],N=uu(F);m.includes(N)||(w.splice(B,0,F),D.push(F))}l==="wait"&&D.length&&(w=D),y(xv(w)),E(d);return}const{forceRender:C}=Me.useContext(Gd);return Ee.jsx(Ee.Fragment,{children:S.map(w=>{const B=uu(w),F=u&&!c?!1:d===S||m.includes(B),N=()=>{if(x.has(B))x.set(B,!0);else return;let O=!0;x.forEach(b=>{b||(O=!1)}),O&&(C==null||C(),y(v.current),u&&(h==null||h()),r&&r())};return Ee.jsx(qM,{isPresent:F,initial:!g.current||t?void 0:!1,custom:F?void 0:e,presenceAffectsLayout:o,mode:l,onExitComplete:F?void 0:N,children:w},B)})})},Qn=n=>n;let q_=Qn;const $M={useManualTiming:!1};function ZM(n){let e=new Set,t=new Set,r=!1,o=!1;const l=new WeakSet;let u={delta:0,timestamp:0,isProcessing:!1};function c(d){l.has(d)&&(h.schedule(d),n()),d(u)}const h={schedule:(d,m=!1,g=!1)=>{const x=g&&r?e:t;return m&&l.add(d),x.has(d)||x.add(d),d},cancel:d=>{t.delete(d),l.delete(d)},process:d=>{if(u=d,r){o=!0;return}r=!0,[e,t]=[t,e],e.forEach(c),e.clear(),r=!1,o&&(o=!1,h.process(d))}};return h}const cu=["read","resolveKeyframes","update","preRender","render","postRender"],QM=40;function K_(n,e){let t=!1,r=!0;const o={delta:0,timestamp:0,isProcessing:!1},l=()=>t=!0,u=cu.reduce((y,D)=>(y[D]=ZM(l),y),{}),{read:c,resolveKeyframes:h,update:d,preRender:m,render:g,postRender:v}=u,x=()=>{const y=performance.now();t=!1,o.delta=r?1e3/60:Math.max(Math.min(y-o.timestamp,QM),1),o.timestamp=y,o.isProcessing=!0,c.process(o),h.process(o),d.process(o),m.process(o),g.process(o),v.process(o),o.isProcessing=!1,t&&e&&(r=!1,n(x))},M=()=>{t=!0,r=!0,o.isProcessing||n(x)};return{schedule:cu.reduce((y,D)=>{const C=u[D];return y[D]=(w,B=!1,F=!1)=>(t||M(),C.schedule(w,B,F)),y},{}),cancel:y=>{for(let D=0;D<cu.length;D++)u[cu[D]].cancel(y)},state:o,steps:u}}const{schedule:Bt,cancel:Yr,state:dn,steps:qf}=K_(typeof requestAnimationFrame<"u"?requestAnimationFrame:Qn,!0),$_=Me.createContext({strict:!1}),Sv={animation:["animate","variants","whileHover","whileTap","exit","whileInView","whileFocus","whileDrag"],exit:["exit"],drag:["drag","dragControls"],focus:["whileFocus"],hover:["whileHover","onHoverStart","onHoverEnd"],tap:["whileTap","onTap","onTapStart","onTapCancel"],pan:["onPan","onPanStart","onPanSessionStart","onPanEnd"],inView:["whileInView","onViewportEnter","onViewportLeave"],layout:["layout","layoutId"]},Do={};for(const n in Sv)Do[n]={isEnabled:e=>Sv[n].some(t=>!!e[t])};function JM(n){for(const e in n)Do[e]={...Do[e],...n[e]}}const eE=new Set(["animate","exit","variants","initial","style","values","variants","transition","transformTemplate","custom","inherit","onBeforeLayoutMeasure","onAnimationStart","onAnimationComplete","onUpdate","onDragStart","onDrag","onDragEnd","onMeasureDragConstraints","onDirectionLock","onDragTransitionEnd","_dragX","_dragY","onHoverStart","onHoverEnd","onViewportEnter","onViewportLeave","globalTapTarget","ignoreStrict","viewport"]);function Wu(n){return n.startsWith("while")||n.startsWith("drag")&&n!=="draggable"||n.startsWith("layout")||n.startsWith("onTap")||n.startsWith("onPan")||n.startsWith("onLayout")||eE.has(n)}let Z_=n=>!Wu(n);function tE(n){n&&(Z_=e=>e.startsWith("on")?!Wu(e):n(e))}try{tE(require("@emotion/is-prop-valid").default)}catch{}function nE(n,e,t){const r={};for(const o in n)o==="values"&&typeof n.values=="object"||(Z_(o)||t===!0&&Wu(o)||!e&&!Wu(o)||n.draggable&&o.startsWith("onDrag"))&&(r[o]=n[o]);return r}function iE(n){if(typeof Proxy>"u")return n;const e=new Map,t=(...r)=>n(...r);return new Proxy(t,{get:(r,o)=>o==="create"?n:(e.has(o)||e.set(o,n(o)),e.get(o))})}const nc=Me.createContext({});function za(n){return typeof n=="string"||Array.isArray(n)}function ic(n){return n!==null&&typeof n=="object"&&typeof n.start=="function"}const Yd=["animate","whileInView","whileFocus","whileHover","whileTap","whileDrag","exit"],qd=["initial",...Yd];function rc(n){return ic(n.animate)||qd.some(e=>za(n[e]))}function Q_(n){return!!(rc(n)||n.variants)}function rE(n,e){if(rc(n)){const{initial:t,animate:r}=n;return{initial:t===!1||za(t)?t:void 0,animate:za(r)?r:void 0}}return n.inherit!==!1?e:{}}function sE(n){const{initial:e,animate:t}=rE(n,Me.useContext(nc));return Me.useMemo(()=>({initial:e,animate:t}),[Mv(e),Mv(t)])}function Mv(n){return Array.isArray(n)?n.join(" "):n}const oE=Symbol.for("motionComponentSymbol");function xo(n){return n&&typeof n=="object"&&Object.prototype.hasOwnProperty.call(n,"current")}function aE(n,e,t){return Me.useCallback(r=>{r&&n.onMount&&n.onMount(r),e&&(r?e.mount(r):e.unmount()),t&&(typeof t=="function"?t(r):xo(t)&&(t.current=r))},[e])}const Kd=n=>n.replace(/([a-z])([A-Z])/gu,"$1-$2").toLowerCase(),lE="framerAppearId",J_="data-"+Kd(lE),{schedule:$d}=K_(queueMicrotask,!1),ey=Me.createContext({});function uE(n,e,t,r,o){var l,u;const{visualElement:c}=Me.useContext(nc),h=Me.useContext($_),d=Me.useContext(tc),m=Me.useContext(jd).reducedMotion,g=Me.useRef(null);r=r||h.renderer,!g.current&&r&&(g.current=r(n,{visualState:e,parent:c,props:t,presenceContext:d,blockInitialAnimation:d?d.initial===!1:!1,reducedMotionConfig:m}));const v=g.current,x=Me.useContext(ey);v&&!v.projection&&o&&(v.type==="html"||v.type==="svg")&&cE(g.current,t,o,x);const M=Me.useRef(!1);Me.useInsertionEffect(()=>{v&&M.current&&v.update(t,d)});const E=t[J_],S=Me.useRef(!!E&&!(!((l=window.MotionHandoffIsComplete)===null||l===void 0)&&l.call(window,E))&&((u=window.MotionHasOptimisedAnimation)===null||u===void 0?void 0:u.call(window,E)));return X_(()=>{v&&(M.current=!0,window.MotionIsMounted=!0,v.updateFeatures(),$d.render(v.render),S.current&&v.animationState&&v.animationState.animateChanges())}),Me.useEffect(()=>{v&&(!S.current&&v.animationState&&v.animationState.animateChanges(),S.current&&(queueMicrotask(()=>{var y;(y=window.MotionHandoffMarkAsComplete)===null||y===void 0||y.call(window,E)}),S.current=!1))}),v}function cE(n,e,t,r){const{layoutId:o,layout:l,drag:u,dragConstraints:c,layoutScroll:h,layoutRoot:d}=e;n.projection=new t(n.latestValues,e["data-framer-portal-id"]?void 0:ty(n.parent)),n.projection.setOptions({layoutId:o,layout:l,alwaysMeasureLayout:!!u||c&&xo(c),visualElement:n,animationType:typeof l=="string"?l:"both",initialPromotionConfig:r,layoutScroll:h,layoutRoot:d})}function ty(n){if(n)return n.options.allowProjection!==!1?n.projection:ty(n.parent)}function fE({preloadedFeatures:n,createVisualElement:e,useRender:t,useVisualState:r,Component:o}){var l,u;n&&JM(n);function c(d,m){let g;const v={...Me.useContext(jd),...d,layoutId:hE(d)},{isStatic:x}=v,M=sE(d),E=r(d,x);if(!x&&Xd){dE();const S=pE(v);g=S.MeasureLayout,M.visualElement=uE(o,E,v,e,S.ProjectionNode)}return Ee.jsxs(nc.Provider,{value:M,children:[g&&M.visualElement?Ee.jsx(g,{visualElement:M.visualElement,...v}):null,t(o,d,aE(E,M.visualElement,m),E,x,M.visualElement)]})}c.displayName=`motion.${typeof o=="string"?o:`create(${(u=(l=o.displayName)!==null&&l!==void 0?l:o.name)!==null&&u!==void 0?u:""})`}`;const h=Me.forwardRef(c);return h[oE]=o,h}function hE({layoutId:n}){const e=Me.useContext(Gd).id;return e&&n!==void 0?e+"-"+n:n}function dE(n,e){Me.useContext($_).strict}function pE(n){const{drag:e,layout:t}=Do;if(!e&&!t)return{};const r={...e,...t};return{MeasureLayout:e!=null&&e.isEnabled(n)||t!=null&&t.isEnabled(n)?r.MeasureLayout:void 0,ProjectionNode:r.ProjectionNode}}const mE=["animate","circle","defs","desc","ellipse","g","image","line","filter","marker","mask","metadata","path","pattern","polygon","polyline","rect","stop","switch","symbol","svg","text","tspan","use","view"];function Zd(n){return typeof n!="string"||n.includes("-")?!1:!!(mE.indexOf(n)>-1||/[A-Z]/u.test(n))}function Ev(n){const e=[{},{}];return n==null||n.values.forEach((t,r)=>{e[0][r]=t.get(),e[1][r]=t.getVelocity()}),e}function Qd(n,e,t,r){if(typeof e=="function"){const[o,l]=Ev(r);e=e(t!==void 0?t:n.custom,o,l)}if(typeof e=="string"&&(e=n.variants&&n.variants[e]),typeof e=="function"){const[o,l]=Ev(r);e=e(t!==void 0?t:n.custom,o,l)}return e}const zh=n=>Array.isArray(n),gE=n=>!!(n&&typeof n=="object"&&n.mix&&n.toValue),vE=n=>zh(n)?n[n.length-1]||0:n,Tn=n=>!!(n&&n.getVelocity);function Uu(n){const e=Tn(n)?n.get():n;return gE(e)?e.toValue():e}function _E({scrapeMotionValuesFromProps:n,createRenderState:e,onUpdate:t},r,o,l){const u={latestValues:yE(r,o,l,n),renderState:e()};return t&&(u.onMount=c=>t({props:r,current:c,...u}),u.onUpdate=c=>t(c)),u}const ny=n=>(e,t)=>{const r=Me.useContext(nc),o=Me.useContext(tc),l=()=>_E(n,e,r,o);return t?l():Wd(l)};function yE(n,e,t,r){const o={},l=r(n,{});for(const v in l)o[v]=Uu(l[v]);let{initial:u,animate:c}=n;const h=rc(n),d=Q_(n);e&&d&&!h&&n.inherit!==!1&&(u===void 0&&(u=e.initial),c===void 0&&(c=e.animate));let m=t?t.initial===!1:!1;m=m||u===!1;const g=m?c:u;if(g&&typeof g!="boolean"&&!ic(g)){const v=Array.isArray(g)?g:[g];for(let x=0;x<v.length;x++){const M=Qd(n,v[x]);if(M){const{transitionEnd:E,transition:S,...y}=M;for(const D in y){let C=y[D];if(Array.isArray(C)){const w=m?C.length-1:0;C=C[w]}C!==null&&(o[D]=C)}for(const D in E)o[D]=E[D]}}}return o}const zo=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],Ls=new Set(zo),iy=n=>e=>typeof e=="string"&&e.startsWith(n),ry=iy("--"),xE=iy("var(--"),Jd=n=>xE(n)?SE.test(n.split("/*")[0].trim()):!1,SE=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu,sy=(n,e)=>e&&typeof n=="number"?e.transform(n):n,hr=(n,e,t)=>t>e?e:t<n?n:t,Vo={test:n=>typeof n=="number",parse:parseFloat,transform:n=>n},Va={...Vo,transform:n=>hr(0,1,n)},fu={...Vo,default:1},Ka=n=>({test:e=>typeof e=="string"&&e.endsWith(n)&&e.split(" ").length===1,parse:parseFloat,transform:e=>`${e}${n}`}),Vr=Ka("deg"),Fi=Ka("%"),tt=Ka("px"),ME=Ka("vh"),EE=Ka("vw"),Tv={...Fi,parse:n=>Fi.parse(n)/100,transform:n=>Fi.transform(n*100)},TE={borderWidth:tt,borderTopWidth:tt,borderRightWidth:tt,borderBottomWidth:tt,borderLeftWidth:tt,borderRadius:tt,radius:tt,borderTopLeftRadius:tt,borderTopRightRadius:tt,borderBottomRightRadius:tt,borderBottomLeftRadius:tt,width:tt,maxWidth:tt,height:tt,maxHeight:tt,top:tt,right:tt,bottom:tt,left:tt,padding:tt,paddingTop:tt,paddingRight:tt,paddingBottom:tt,paddingLeft:tt,margin:tt,marginTop:tt,marginRight:tt,marginBottom:tt,marginLeft:tt,backgroundPositionX:tt,backgroundPositionY:tt},wE={rotate:Vr,rotateX:Vr,rotateY:Vr,rotateZ:Vr,scale:fu,scaleX:fu,scaleY:fu,scaleZ:fu,skew:Vr,skewX:Vr,skewY:Vr,distance:tt,translateX:tt,translateY:tt,translateZ:tt,x:tt,y:tt,z:tt,perspective:tt,transformPerspective:tt,opacity:Va,originX:Tv,originY:Tv,originZ:tt},wv={...Vo,transform:Math.round},ep={...TE,...wE,zIndex:wv,size:tt,fillOpacity:Va,strokeOpacity:Va,numOctaves:wv},AE={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},CE=zo.length;function RE(n,e,t){let r="",o=!0;for(let l=0;l<CE;l++){const u=zo[l],c=n[u];if(c===void 0)continue;let h=!0;if(typeof c=="number"?h=c===(u.startsWith("scale")?1:0):h=parseFloat(c)===0,!h||t){const d=sy(c,ep[u]);if(!h){o=!1;const m=AE[u]||u;r+=`${m}(${d}) `}t&&(e[u]=d)}}return r=r.trim(),t?r=t(e,o?"":r):o&&(r="none"),r}function tp(n,e,t){const{style:r,vars:o,transformOrigin:l}=n;let u=!1,c=!1;for(const h in e){const d=e[h];if(Ls.has(h)){u=!0;continue}else if(ry(h)){o[h]=d;continue}else{const m=sy(d,ep[h]);h.startsWith("origin")?(c=!0,l[h]=m):r[h]=m}}if(e.transform||(u||t?r.transform=RE(e,n.transform,t):r.transform&&(r.transform="none")),c){const{originX:h="50%",originY:d="50%",originZ:m=0}=l;r.transformOrigin=`${h} ${d} ${m}`}}const PE={offset:"stroke-dashoffset",array:"stroke-dasharray"},bE={offset:"strokeDashoffset",array:"strokeDasharray"};function DE(n,e,t=1,r=0,o=!0){n.pathLength=1;const l=o?PE:bE;n[l.offset]=tt.transform(-r);const u=tt.transform(e),c=tt.transform(t);n[l.array]=`${u} ${c}`}function Av(n,e,t){return typeof n=="string"?n:tt.transform(e+t*n)}function LE(n,e,t){const r=Av(e,n.x,n.width),o=Av(t,n.y,n.height);return`${r} ${o}`}function np(n,{attrX:e,attrY:t,attrScale:r,originX:o,originY:l,pathLength:u,pathSpacing:c=1,pathOffset:h=0,...d},m,g){if(tp(n,d,g),m){n.style.viewBox&&(n.attrs.viewBox=n.style.viewBox);return}n.attrs=n.style,n.style={};const{attrs:v,style:x,dimensions:M}=n;v.transform&&(M&&(x.transform=v.transform),delete v.transform),M&&(o!==void 0||l!==void 0||x.transform)&&(x.transformOrigin=LE(M,o!==void 0?o:.5,l!==void 0?l:.5)),e!==void 0&&(v.x=e),t!==void 0&&(v.y=t),r!==void 0&&(v.scale=r),u!==void 0&&DE(v,u,c,h,!1)}const ip=()=>({style:{},transform:{},transformOrigin:{},vars:{}}),oy=()=>({...ip(),attrs:{}}),rp=n=>typeof n=="string"&&n.toLowerCase()==="svg";function ay(n,{style:e,vars:t},r,o){Object.assign(n.style,e,o&&o.getProjectionStyles(r));for(const l in t)n.style.setProperty(l,t[l])}const ly=new Set(["baseFrequency","diffuseConstant","kernelMatrix","kernelUnitLength","keySplines","keyTimes","limitingConeAngle","markerHeight","markerWidth","numOctaves","targetX","targetY","surfaceScale","specularConstant","specularExponent","stdDeviation","tableValues","viewBox","gradientTransform","pathLength","startOffset","textLength","lengthAdjust"]);function uy(n,e,t,r){ay(n,e,void 0,r);for(const o in e.attrs)n.setAttribute(ly.has(o)?o:Kd(o),e.attrs[o])}const ju={};function IE(n){Object.assign(ju,n)}function cy(n,{layout:e,layoutId:t}){return Ls.has(n)||n.startsWith("origin")||(e||t!==void 0)&&(!!ju[n]||n==="opacity")}function sp(n,e,t){var r;const{style:o}=n,l={};for(const u in o)(Tn(o[u])||e.style&&Tn(e.style[u])||cy(u,n)||((r=t==null?void 0:t.getValue(u))===null||r===void 0?void 0:r.liveStyle)!==void 0)&&(l[u]=o[u]);return l}function fy(n,e,t){const r=sp(n,e,t);for(const o in n)if(Tn(n[o])||Tn(e[o])){const l=zo.indexOf(o)!==-1?"attr"+o.charAt(0).toUpperCase()+o.substring(1):o;r[l]=n[o]}return r}function NE(n,e){try{e.dimensions=typeof n.getBBox=="function"?n.getBBox():n.getBoundingClientRect()}catch{e.dimensions={x:0,y:0,width:0,height:0}}}const Cv=["x","y","width","height","cx","cy","r"],UE={useVisualState:ny({scrapeMotionValuesFromProps:fy,createRenderState:oy,onUpdate:({props:n,prevProps:e,current:t,renderState:r,latestValues:o})=>{if(!t)return;let l=!!n.drag;if(!l){for(const c in o)if(Ls.has(c)){l=!0;break}}if(!l)return;let u=!e;if(e)for(let c=0;c<Cv.length;c++){const h=Cv[c];n[h]!==e[h]&&(u=!0)}u&&Bt.read(()=>{NE(t,r),Bt.render(()=>{np(r,o,rp(t.tagName),n.transformTemplate),uy(t,r)})})}})},FE={useVisualState:ny({scrapeMotionValuesFromProps:sp,createRenderState:ip})};function hy(n,e,t){for(const r in e)!Tn(e[r])&&!cy(r,t)&&(n[r]=e[r])}function OE({transformTemplate:n},e){return Me.useMemo(()=>{const t=ip();return tp(t,e,n),Object.assign({},t.vars,t.style)},[e])}function kE(n,e){const t=n.style||{},r={};return hy(r,t,n),Object.assign(r,OE(n,e)),r}function BE(n,e){const t={},r=kE(n,e);return n.drag&&n.dragListener!==!1&&(t.draggable=!1,r.userSelect=r.WebkitUserSelect=r.WebkitTouchCallout="none",r.touchAction=n.drag===!0?"none":`pan-${n.drag==="x"?"y":"x"}`),n.tabIndex===void 0&&(n.onTap||n.onTapStart||n.whileTap)&&(t.tabIndex=0),t.style=r,t}function zE(n,e,t,r){const o=Me.useMemo(()=>{const l=oy();return np(l,e,rp(r),n.transformTemplate),{...l.attrs,style:{...l.style}}},[e]);if(n.style){const l={};hy(l,n.style,n),o.style={...l,...o.style}}return o}function VE(n=!1){return(t,r,o,{latestValues:l},u)=>{const h=(Zd(t)?zE:BE)(r,l,u,t),d=nE(r,typeof t=="string",n),m=t!==Me.Fragment?{...d,...h,ref:o}:{},{children:g}=r,v=Me.useMemo(()=>Tn(g)?g.get():g,[g]);return Me.createElement(t,{...m,children:v})}}function HE(n,e){return function(r,{forwardMotionProps:o}={forwardMotionProps:!1}){const u={...Zd(r)?UE:FE,preloadedFeatures:n,useRender:VE(o),createVisualElement:e,Component:r};return fE(u)}}function dy(n,e){if(!Array.isArray(e))return!1;const t=e.length;if(t!==n.length)return!1;for(let r=0;r<t;r++)if(e[r]!==n[r])return!1;return!0}function sc(n,e,t){const r=n.getProps();return Qd(r,e,t!==void 0?t:r.custom,n)}function op(n,e){return n?n[e]||n.default||n:void 0}const py=new Set(["width","height","top","left","right","bottom",...zo]);let Fu;function GE(){Fu=void 0}const Oi={now:()=>(Fu===void 0&&Oi.set(dn.isProcessing||$M.useManualTiming?dn.timestamp:performance.now()),Fu),set:n=>{Fu=n,queueMicrotask(GE)}};function ap(n,e){n.indexOf(e)===-1&&n.push(e)}function lp(n,e){const t=n.indexOf(e);t>-1&&n.splice(t,1)}class up{constructor(){this.subscriptions=[]}add(e){return ap(this.subscriptions,e),()=>lp(this.subscriptions,e)}notify(e,t,r){const o=this.subscriptions.length;if(o)if(o===1)this.subscriptions[0](e,t,r);else for(let l=0;l<o;l++){const u=this.subscriptions[l];u&&u(e,t,r)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}}function my(n,e){return e?n*(1e3/e):0}const Rv=30,WE=n=>!isNaN(parseFloat(n));class jE{constructor(e,t={}){this.version="11.18.2",this.canTrackVelocity=null,this.events={},this.updateAndNotify=(r,o=!0)=>{const l=Oi.now();this.updatedAt!==l&&this.setPrevFrameValue(),this.prev=this.current,this.setCurrent(r),this.current!==this.prev&&this.events.change&&this.events.change.notify(this.current),o&&this.events.renderRequest&&this.events.renderRequest.notify(this.current)},this.hasAnimated=!1,this.setCurrent(e),this.owner=t.owner}setCurrent(e){this.current=e,this.updatedAt=Oi.now(),this.canTrackVelocity===null&&e!==void 0&&(this.canTrackVelocity=WE(this.current))}setPrevFrameValue(e=this.current){this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt}onChange(e){return this.on("change",e)}on(e,t){this.events[e]||(this.events[e]=new up);const r=this.events[e].add(t);return e==="change"?()=>{r(),Bt.read(()=>{this.events.change.getSize()||this.stop()})}:r}clearListeners(){for(const e in this.events)this.events[e].clear()}attach(e,t){this.passiveEffect=e,this.stopPassiveEffect=t}set(e,t=!0){!t||!this.passiveEffect?this.updateAndNotify(e,t):this.passiveEffect(e,this.updateAndNotify)}setWithVelocity(e,t,r){this.set(t),this.prev=void 0,this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt-r}jump(e,t=!0){this.updateAndNotify(e),this.prev=e,this.prevUpdatedAt=this.prevFrameValue=void 0,t&&this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}get(){return this.current}getPrevious(){return this.prev}getVelocity(){const e=Oi.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||e-this.updatedAt>Rv)return 0;const t=Math.min(this.updatedAt-this.prevUpdatedAt,Rv);return my(parseFloat(this.current)-parseFloat(this.prevFrameValue),t)}start(e){return this.stop(),new Promise(t=>{this.hasAnimated=!0,this.animation=e(t),this.events.animationStart&&this.events.animationStart.notify()}).then(()=>{this.events.animationComplete&&this.events.animationComplete.notify(),this.clearAnimation()})}stop(){this.animation&&(this.animation.stop(),this.events.animationCancel&&this.events.animationCancel.notify()),this.clearAnimation()}isAnimating(){return!!this.animation}clearAnimation(){delete this.animation}destroy(){this.clearListeners(),this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}}function Ha(n,e){return new jE(n,e)}function XE(n,e,t){n.hasValue(e)?n.getValue(e).set(t):n.addValue(e,Ha(t))}function YE(n,e){const t=sc(n,e);let{transitionEnd:r={},transition:o={},...l}=t||{};l={...l,...r};for(const u in l){const c=vE(l[u]);XE(n,u,c)}}function qE(n){return!!(Tn(n)&&n.add)}function Vh(n,e){const t=n.getValue("willChange");if(qE(t))return t.add(e)}function gy(n){return n.props[J_]}function cp(n){let e;return()=>(e===void 0&&(e=n()),e)}const KE=cp(()=>window.ScrollTimeline!==void 0);class $E{constructor(e){this.stop=()=>this.runAll("stop"),this.animations=e.filter(Boolean)}get finished(){return Promise.all(this.animations.map(e=>"finished"in e?e.finished:e))}getAll(e){return this.animations[0][e]}setAll(e,t){for(let r=0;r<this.animations.length;r++)this.animations[r][e]=t}attachTimeline(e,t){const r=this.animations.map(o=>{if(KE()&&o.attachTimeline)return o.attachTimeline(e);if(typeof t=="function")return t(o)});return()=>{r.forEach((o,l)=>{o&&o(),this.animations[l].stop()})}}get time(){return this.getAll("time")}set time(e){this.setAll("time",e)}get speed(){return this.getAll("speed")}set speed(e){this.setAll("speed",e)}get startTime(){return this.getAll("startTime")}get duration(){let e=0;for(let t=0;t<this.animations.length;t++)e=Math.max(e,this.animations[t].duration);return e}runAll(e){this.animations.forEach(t=>t[e]())}flatten(){this.runAll("flatten")}play(){this.runAll("play")}pause(){this.runAll("pause")}cancel(){this.runAll("cancel")}complete(){this.runAll("complete")}}class ZE extends $E{then(e,t){return Promise.all(this.animations).then(e).catch(t)}}const ur=n=>n*1e3,cr=n=>n/1e3;function fp(n){return typeof n=="function"}function Pv(n,e){n.timeline=e,n.onfinish=null}const hp=n=>Array.isArray(n)&&typeof n[0]=="number",QE={linearEasing:void 0};function JE(n,e){const t=cp(n);return()=>{var r;return(r=QE[e])!==null&&r!==void 0?r:t()}}const Xu=JE(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing"),Lo=(n,e,t)=>{const r=e-n;return r===0?1:(t-n)/r},vy=(n,e,t=10)=>{let r="";const o=Math.max(Math.round(e/t),2);for(let l=0;l<o;l++)r+=n(Lo(0,o-1,l))+", ";return`linear(${r.substring(0,r.length-2)})`};function _y(n){return!!(typeof n=="function"&&Xu()||!n||typeof n=="string"&&(n in Hh||Xu())||hp(n)||Array.isArray(n)&&n.every(_y))}const Pa=([n,e,t,r])=>`cubic-bezier(${n}, ${e}, ${t}, ${r})`,Hh={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:Pa([0,.65,.55,1]),circOut:Pa([.55,0,1,.45]),backIn:Pa([.31,.01,.66,-.59]),backOut:Pa([.33,1.53,.69,.99])};function yy(n,e){if(n)return typeof n=="function"&&Xu()?vy(n,e):hp(n)?Pa(n):Array.isArray(n)?n.map(t=>yy(t,e)||Hh.easeOut):Hh[n]}const xy=(n,e,t)=>(((1-3*t+3*e)*n+(3*t-6*e))*n+3*e)*n,eT=1e-7,tT=12;function nT(n,e,t,r,o){let l,u,c=0;do u=e+(t-e)/2,l=xy(u,r,o)-n,l>0?t=u:e=u;while(Math.abs(l)>eT&&++c<tT);return u}function $a(n,e,t,r){if(n===e&&t===r)return Qn;const o=l=>nT(l,0,1,n,t);return l=>l===0||l===1?l:xy(o(l),e,r)}const Sy=n=>e=>e<=.5?n(2*e)/2:(2-n(2*(1-e)))/2,My=n=>e=>1-n(1-e),Ey=$a(.33,1.53,.69,.99),dp=My(Ey),Ty=Sy(dp),wy=n=>(n*=2)<1?.5*dp(n):.5*(2-Math.pow(2,-10*(n-1))),pp=n=>1-Math.sin(Math.acos(n)),Ay=My(pp),Cy=Sy(pp),Ry=n=>/^0[^.\s]+$/u.test(n);function iT(n){return typeof n=="number"?n===0:n!==null?n==="none"||n==="0"||Ry(n):!0}const Na=n=>Math.round(n*1e5)/1e5,mp=/-?(?:\d+(?:\.\d+)?|\.\d+)/gu;function rT(n){return n==null}const sT=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,gp=(n,e)=>t=>!!(typeof t=="string"&&sT.test(t)&&t.startsWith(n)||e&&!rT(t)&&Object.prototype.hasOwnProperty.call(t,e)),Py=(n,e,t)=>r=>{if(typeof r!="string")return r;const[o,l,u,c]=r.match(mp);return{[n]:parseFloat(o),[e]:parseFloat(l),[t]:parseFloat(u),alpha:c!==void 0?parseFloat(c):1}},oT=n=>hr(0,255,n),Kf={...Vo,transform:n=>Math.round(oT(n))},Ts={test:gp("rgb","red"),parse:Py("red","green","blue"),transform:({red:n,green:e,blue:t,alpha:r=1})=>"rgba("+Kf.transform(n)+", "+Kf.transform(e)+", "+Kf.transform(t)+", "+Na(Va.transform(r))+")"};function aT(n){let e="",t="",r="",o="";return n.length>5?(e=n.substring(1,3),t=n.substring(3,5),r=n.substring(5,7),o=n.substring(7,9)):(e=n.substring(1,2),t=n.substring(2,3),r=n.substring(3,4),o=n.substring(4,5),e+=e,t+=t,r+=r,o+=o),{red:parseInt(e,16),green:parseInt(t,16),blue:parseInt(r,16),alpha:o?parseInt(o,16)/255:1}}const Gh={test:gp("#"),parse:aT,transform:Ts.transform},So={test:gp("hsl","hue"),parse:Py("hue","saturation","lightness"),transform:({hue:n,saturation:e,lightness:t,alpha:r=1})=>"hsla("+Math.round(n)+", "+Fi.transform(Na(e))+", "+Fi.transform(Na(t))+", "+Na(Va.transform(r))+")"},Mn={test:n=>Ts.test(n)||Gh.test(n)||So.test(n),parse:n=>Ts.test(n)?Ts.parse(n):So.test(n)?So.parse(n):Gh.parse(n),transform:n=>typeof n=="string"?n:n.hasOwnProperty("red")?Ts.transform(n):So.transform(n)},lT=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;function uT(n){var e,t;return isNaN(n)&&typeof n=="string"&&(((e=n.match(mp))===null||e===void 0?void 0:e.length)||0)+(((t=n.match(lT))===null||t===void 0?void 0:t.length)||0)>0}const by="number",Dy="color",cT="var",fT="var(",bv="${}",hT=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;function Ga(n){const e=n.toString(),t=[],r={color:[],number:[],var:[]},o=[];let l=0;const c=e.replace(hT,h=>(Mn.test(h)?(r.color.push(l),o.push(Dy),t.push(Mn.parse(h))):h.startsWith(fT)?(r.var.push(l),o.push(cT),t.push(h)):(r.number.push(l),o.push(by),t.push(parseFloat(h))),++l,bv)).split(bv);return{values:t,split:c,indexes:r,types:o}}function Ly(n){return Ga(n).values}function Iy(n){const{split:e,types:t}=Ga(n),r=e.length;return o=>{let l="";for(let u=0;u<r;u++)if(l+=e[u],o[u]!==void 0){const c=t[u];c===by?l+=Na(o[u]):c===Dy?l+=Mn.transform(o[u]):l+=o[u]}return l}}const dT=n=>typeof n=="number"?0:n;function pT(n){const e=Ly(n);return Iy(n)(e.map(dT))}const qr={test:uT,parse:Ly,createTransformer:Iy,getAnimatableNone:pT},mT=new Set(["brightness","contrast","saturate","opacity"]);function gT(n){const[e,t]=n.slice(0,-1).split("(");if(e==="drop-shadow")return n;const[r]=t.match(mp)||[];if(!r)return n;const o=t.replace(r,"");let l=mT.has(e)?1:0;return r!==t&&(l*=100),e+"("+l+o+")"}const vT=/\b([a-z-]*)\(.*?\)/gu,Wh={...qr,getAnimatableNone:n=>{const e=n.match(vT);return e?e.map(gT).join(" "):n}},_T={...ep,color:Mn,backgroundColor:Mn,outlineColor:Mn,fill:Mn,stroke:Mn,borderColor:Mn,borderTopColor:Mn,borderRightColor:Mn,borderBottomColor:Mn,borderLeftColor:Mn,filter:Wh,WebkitFilter:Wh},vp=n=>_T[n];function Ny(n,e){let t=vp(n);return t!==Wh&&(t=qr),t.getAnimatableNone?t.getAnimatableNone(e):void 0}const yT=new Set(["auto","none","0"]);function xT(n,e,t){let r=0,o;for(;r<n.length&&!o;){const l=n[r];typeof l=="string"&&!yT.has(l)&&Ga(l).values.length&&(o=n[r]),r++}if(o&&t)for(const l of e)n[l]=Ny(t,o)}const Dv=n=>n===Vo||n===tt,Lv=(n,e)=>parseFloat(n.split(", ")[e]),Iv=(n,e)=>(t,{transform:r})=>{if(r==="none"||!r)return 0;const o=r.match(/^matrix3d\((.+)\)$/u);if(o)return Lv(o[1],e);{const l=r.match(/^matrix\((.+)\)$/u);return l?Lv(l[1],n):0}},ST=new Set(["x","y","z"]),MT=zo.filter(n=>!ST.has(n));function ET(n){const e=[];return MT.forEach(t=>{const r=n.getValue(t);r!==void 0&&(e.push([t,r.get()]),r.set(t.startsWith("scale")?1:0))}),e}const Io={width:({x:n},{paddingLeft:e="0",paddingRight:t="0"})=>n.max-n.min-parseFloat(e)-parseFloat(t),height:({y:n},{paddingTop:e="0",paddingBottom:t="0"})=>n.max-n.min-parseFloat(e)-parseFloat(t),top:(n,{top:e})=>parseFloat(e),left:(n,{left:e})=>parseFloat(e),bottom:({y:n},{top:e})=>parseFloat(e)+(n.max-n.min),right:({x:n},{left:e})=>parseFloat(e)+(n.max-n.min),x:Iv(4,13),y:Iv(5,14)};Io.translateX=Io.x;Io.translateY=Io.y;const Rs=new Set;let jh=!1,Xh=!1;function Uy(){if(Xh){const n=Array.from(Rs).filter(r=>r.needsMeasurement),e=new Set(n.map(r=>r.element)),t=new Map;e.forEach(r=>{const o=ET(r);o.length&&(t.set(r,o),r.render())}),n.forEach(r=>r.measureInitialState()),e.forEach(r=>{r.render();const o=t.get(r);o&&o.forEach(([l,u])=>{var c;(c=r.getValue(l))===null||c===void 0||c.set(u)})}),n.forEach(r=>r.measureEndState()),n.forEach(r=>{r.suspendedScrollY!==void 0&&window.scrollTo(0,r.suspendedScrollY)})}Xh=!1,jh=!1,Rs.forEach(n=>n.complete()),Rs.clear()}function Fy(){Rs.forEach(n=>{n.readKeyframes(),n.needsMeasurement&&(Xh=!0)})}function TT(){Fy(),Uy()}class _p{constructor(e,t,r,o,l,u=!1){this.isComplete=!1,this.isAsync=!1,this.needsMeasurement=!1,this.isScheduled=!1,this.unresolvedKeyframes=[...e],this.onComplete=t,this.name=r,this.motionValue=o,this.element=l,this.isAsync=u}scheduleResolve(){this.isScheduled=!0,this.isAsync?(Rs.add(this),jh||(jh=!0,Bt.read(Fy),Bt.resolveKeyframes(Uy))):(this.readKeyframes(),this.complete())}readKeyframes(){const{unresolvedKeyframes:e,name:t,element:r,motionValue:o}=this;for(let l=0;l<e.length;l++)if(e[l]===null)if(l===0){const u=o==null?void 0:o.get(),c=e[e.length-1];if(u!==void 0)e[0]=u;else if(r&&t){const h=r.readValue(t,c);h!=null&&(e[0]=h)}e[0]===void 0&&(e[0]=c),o&&u===void 0&&o.set(e[0])}else e[l]=e[l-1]}setFinalKeyframe(){}measureInitialState(){}renderEndStyles(){}measureEndState(){}complete(){this.isComplete=!0,this.onComplete(this.unresolvedKeyframes,this.finalKeyframe),Rs.delete(this)}cancel(){this.isComplete||(this.isScheduled=!1,Rs.delete(this))}resume(){this.isComplete||this.scheduleResolve()}}const Oy=n=>/^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(n),wT=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function AT(n){const e=wT.exec(n);if(!e)return[,];const[,t,r,o]=e;return[`--${t??r}`,o]}function ky(n,e,t=1){const[r,o]=AT(n);if(!r)return;const l=window.getComputedStyle(e).getPropertyValue(r);if(l){const u=l.trim();return Oy(u)?parseFloat(u):u}return Jd(o)?ky(o,e,t+1):o}const By=n=>e=>e.test(n),CT={test:n=>n==="auto",parse:n=>n},zy=[Vo,tt,Fi,Vr,EE,ME,CT],Nv=n=>zy.find(By(n));class Vy extends _p{constructor(e,t,r,o,l){super(e,t,r,o,l,!0)}readKeyframes(){const{unresolvedKeyframes:e,element:t,name:r}=this;if(!t||!t.current)return;super.readKeyframes();for(let h=0;h<e.length;h++){let d=e[h];if(typeof d=="string"&&(d=d.trim(),Jd(d))){const m=ky(d,t.current);m!==void 0&&(e[h]=m),h===e.length-1&&(this.finalKeyframe=d)}}if(this.resolveNoneKeyframes(),!py.has(r)||e.length!==2)return;const[o,l]=e,u=Nv(o),c=Nv(l);if(u!==c)if(Dv(u)&&Dv(c))for(let h=0;h<e.length;h++){const d=e[h];typeof d=="string"&&(e[h]=parseFloat(d))}else this.needsMeasurement=!0}resolveNoneKeyframes(){const{unresolvedKeyframes:e,name:t}=this,r=[];for(let o=0;o<e.length;o++)iT(e[o])&&r.push(o);r.length&&xT(e,r,t)}measureInitialState(){const{element:e,unresolvedKeyframes:t,name:r}=this;if(!e||!e.current)return;r==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=Io[r](e.measureViewportBox(),window.getComputedStyle(e.current)),t[0]=this.measuredOrigin;const o=t[t.length-1];o!==void 0&&e.getValue(r,o).jump(o,!1)}measureEndState(){var e;const{element:t,name:r,unresolvedKeyframes:o}=this;if(!t||!t.current)return;const l=t.getValue(r);l&&l.jump(this.measuredOrigin,!1);const u=o.length-1,c=o[u];o[u]=Io[r](t.measureViewportBox(),window.getComputedStyle(t.current)),c!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=c),!((e=this.removedTransforms)===null||e===void 0)&&e.length&&this.removedTransforms.forEach(([h,d])=>{t.getValue(h).set(d)}),this.resolveNoneKeyframes()}}const Uv=(n,e)=>e==="zIndex"?!1:!!(typeof n=="number"||Array.isArray(n)||typeof n=="string"&&(qr.test(n)||n==="0")&&!n.startsWith("url("));function RT(n){const e=n[0];if(n.length===1)return!0;for(let t=0;t<n.length;t++)if(n[t]!==e)return!0}function PT(n,e,t,r){const o=n[0];if(o===null)return!1;if(e==="display"||e==="visibility")return!0;const l=n[n.length-1],u=Uv(o,e),c=Uv(l,e);return!u||!c?!1:RT(n)||(t==="spring"||fp(t))&&r}const bT=n=>n!==null;function oc(n,{repeat:e,repeatType:t="loop"},r){const o=n.filter(bT),l=e&&t!=="loop"&&e%2===1?0:o.length-1;return!l||r===void 0?o[l]:r}const DT=40;class Hy{constructor({autoplay:e=!0,delay:t=0,type:r="keyframes",repeat:o=0,repeatDelay:l=0,repeatType:u="loop",...c}){this.isStopped=!1,this.hasAttemptedResolve=!1,this.createdAt=Oi.now(),this.options={autoplay:e,delay:t,type:r,repeat:o,repeatDelay:l,repeatType:u,...c},this.updateFinishedPromise()}calcStartTime(){return this.resolvedAt?this.resolvedAt-this.createdAt>DT?this.resolvedAt:this.createdAt:this.createdAt}get resolved(){return!this._resolved&&!this.hasAttemptedResolve&&TT(),this._resolved}onKeyframesResolved(e,t){this.resolvedAt=Oi.now(),this.hasAttemptedResolve=!0;const{name:r,type:o,velocity:l,delay:u,onComplete:c,onUpdate:h,isGenerator:d}=this.options;if(!d&&!PT(e,r,o,l))if(u)this.options.duration=0;else{h&&h(oc(e,this.options,t)),c&&c(),this.resolveFinishedPromise();return}const m=this.initPlayback(e,t);m!==!1&&(this._resolved={keyframes:e,finalKeyframe:t,...m},this.onPostResolved())}onPostResolved(){}then(e,t){return this.currentFinishedPromise.then(e,t)}flatten(){this.options.type="keyframes",this.options.ease="linear"}updateFinishedPromise(){this.currentFinishedPromise=new Promise(e=>{this.resolveFinishedPromise=e})}}const Yh=2e4;function Gy(n){let e=0;const t=50;let r=n.next(e);for(;!r.done&&e<Yh;)e+=t,r=n.next(e);return e>=Yh?1/0:e}const Wt=(n,e,t)=>n+(e-n)*t;function $f(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*(2/3-t)*6:n}function LT({hue:n,saturation:e,lightness:t,alpha:r}){n/=360,e/=100,t/=100;let o=0,l=0,u=0;if(!e)o=l=u=t;else{const c=t<.5?t*(1+e):t+e-t*e,h=2*t-c;o=$f(h,c,n+1/3),l=$f(h,c,n),u=$f(h,c,n-1/3)}return{red:Math.round(o*255),green:Math.round(l*255),blue:Math.round(u*255),alpha:r}}function Yu(n,e){return t=>t>0?e:n}const Zf=(n,e,t)=>{const r=n*n,o=t*(e*e-r)+r;return o<0?0:Math.sqrt(o)},IT=[Gh,Ts,So],NT=n=>IT.find(e=>e.test(n));function Fv(n){const e=NT(n);if(!e)return!1;let t=e.parse(n);return e===So&&(t=LT(t)),t}const Ov=(n,e)=>{const t=Fv(n),r=Fv(e);if(!t||!r)return Yu(n,e);const o={...t};return l=>(o.red=Zf(t.red,r.red,l),o.green=Zf(t.green,r.green,l),o.blue=Zf(t.blue,r.blue,l),o.alpha=Wt(t.alpha,r.alpha,l),Ts.transform(o))},UT=(n,e)=>t=>e(n(t)),Za=(...n)=>n.reduce(UT),qh=new Set(["none","hidden"]);function FT(n,e){return qh.has(n)?t=>t<=0?n:e:t=>t>=1?e:n}function OT(n,e){return t=>Wt(n,e,t)}function yp(n){return typeof n=="number"?OT:typeof n=="string"?Jd(n)?Yu:Mn.test(n)?Ov:zT:Array.isArray(n)?Wy:typeof n=="object"?Mn.test(n)?Ov:kT:Yu}function Wy(n,e){const t=[...n],r=t.length,o=n.map((l,u)=>yp(l)(l,e[u]));return l=>{for(let u=0;u<r;u++)t[u]=o[u](l);return t}}function kT(n,e){const t={...n,...e},r={};for(const o in t)n[o]!==void 0&&e[o]!==void 0&&(r[o]=yp(n[o])(n[o],e[o]));return o=>{for(const l in r)t[l]=r[l](o);return t}}function BT(n,e){var t;const r=[],o={color:0,var:0,number:0};for(let l=0;l<e.values.length;l++){const u=e.types[l],c=n.indexes[u][o[u]],h=(t=n.values[c])!==null&&t!==void 0?t:0;r[l]=h,o[u]++}return r}const zT=(n,e)=>{const t=qr.createTransformer(e),r=Ga(n),o=Ga(e);return r.indexes.var.length===o.indexes.var.length&&r.indexes.color.length===o.indexes.color.length&&r.indexes.number.length>=o.indexes.number.length?qh.has(n)&&!o.values.length||qh.has(e)&&!r.values.length?FT(n,e):Za(Wy(BT(r,o),o.values),t):Yu(n,e)};function jy(n,e,t){return typeof n=="number"&&typeof e=="number"&&typeof t=="number"?Wt(n,e,t):yp(n)(n,e)}const VT=5;function Xy(n,e,t){const r=Math.max(e-VT,0);return my(t-n(r),e-r)}const Xt={stiffness:100,damping:10,mass:1,velocity:0,duration:800,bounce:.3,visualDuration:.3,restSpeed:{granular:.01,default:2},restDelta:{granular:.005,default:.5},minDuration:.01,maxDuration:10,minDamping:.05,maxDamping:1},Qf=.001;function HT({duration:n=Xt.duration,bounce:e=Xt.bounce,velocity:t=Xt.velocity,mass:r=Xt.mass}){let o,l,u=1-e;u=hr(Xt.minDamping,Xt.maxDamping,u),n=hr(Xt.minDuration,Xt.maxDuration,cr(n)),u<1?(o=d=>{const m=d*u,g=m*n,v=m-t,x=Kh(d,u),M=Math.exp(-g);return Qf-v/x*M},l=d=>{const g=d*u*n,v=g*t+t,x=Math.pow(u,2)*Math.pow(d,2)*n,M=Math.exp(-g),E=Kh(Math.pow(d,2),u);return(-o(d)+Qf>0?-1:1)*((v-x)*M)/E}):(o=d=>{const m=Math.exp(-d*n),g=(d-t)*n+1;return-Qf+m*g},l=d=>{const m=Math.exp(-d*n),g=(t-d)*(n*n);return m*g});const c=5/n,h=WT(o,l,c);if(n=ur(n),isNaN(h))return{stiffness:Xt.stiffness,damping:Xt.damping,duration:n};{const d=Math.pow(h,2)*r;return{stiffness:d,damping:u*2*Math.sqrt(r*d),duration:n}}}const GT=12;function WT(n,e,t){let r=t;for(let o=1;o<GT;o++)r=r-n(r)/e(r);return r}function Kh(n,e){return n*Math.sqrt(1-e*e)}const jT=["duration","bounce"],XT=["stiffness","damping","mass"];function kv(n,e){return e.some(t=>n[t]!==void 0)}function YT(n){let e={velocity:Xt.velocity,stiffness:Xt.stiffness,damping:Xt.damping,mass:Xt.mass,isResolvedFromDuration:!1,...n};if(!kv(n,XT)&&kv(n,jT))if(n.visualDuration){const t=n.visualDuration,r=2*Math.PI/(t*1.2),o=r*r,l=2*hr(.05,1,1-(n.bounce||0))*Math.sqrt(o);e={...e,mass:Xt.mass,stiffness:o,damping:l}}else{const t=HT(n);e={...e,...t,mass:Xt.mass},e.isResolvedFromDuration=!0}return e}function Yy(n=Xt.visualDuration,e=Xt.bounce){const t=typeof n!="object"?{visualDuration:n,keyframes:[0,1],bounce:e}:n;let{restSpeed:r,restDelta:o}=t;const l=t.keyframes[0],u=t.keyframes[t.keyframes.length-1],c={done:!1,value:l},{stiffness:h,damping:d,mass:m,duration:g,velocity:v,isResolvedFromDuration:x}=YT({...t,velocity:-cr(t.velocity||0)}),M=v||0,E=d/(2*Math.sqrt(h*m)),S=u-l,y=cr(Math.sqrt(h/m)),D=Math.abs(S)<5;r||(r=D?Xt.restSpeed.granular:Xt.restSpeed.default),o||(o=D?Xt.restDelta.granular:Xt.restDelta.default);let C;if(E<1){const B=Kh(y,E);C=F=>{const N=Math.exp(-E*y*F);return u-N*((M+E*y*S)/B*Math.sin(B*F)+S*Math.cos(B*F))}}else if(E===1)C=B=>u-Math.exp(-y*B)*(S+(M+y*S)*B);else{const B=y*Math.sqrt(E*E-1);C=F=>{const N=Math.exp(-E*y*F),O=Math.min(B*F,300);return u-N*((M+E*y*S)*Math.sinh(O)+B*S*Math.cosh(O))/B}}const w={calculatedDuration:x&&g||null,next:B=>{const F=C(B);if(x)c.done=B>=g;else{let N=0;E<1&&(N=B===0?ur(M):Xy(C,B,F));const O=Math.abs(N)<=r,b=Math.abs(u-F)<=o;c.done=O&&b}return c.value=c.done?u:F,c},toString:()=>{const B=Math.min(Gy(w),Yh),F=vy(N=>w.next(B*N).value,B,30);return B+"ms "+F}};return w}function Bv({keyframes:n,velocity:e=0,power:t=.8,timeConstant:r=325,bounceDamping:o=10,bounceStiffness:l=500,modifyTarget:u,min:c,max:h,restDelta:d=.5,restSpeed:m}){const g=n[0],v={done:!1,value:g},x=O=>c!==void 0&&O<c||h!==void 0&&O>h,M=O=>c===void 0?h:h===void 0||Math.abs(c-O)<Math.abs(h-O)?c:h;let E=t*e;const S=g+E,y=u===void 0?S:u(S);y!==S&&(E=y-g);const D=O=>-E*Math.exp(-O/r),C=O=>y+D(O),w=O=>{const b=D(O),R=C(O);v.done=Math.abs(b)<=d,v.value=v.done?y:R};let B,F;const N=O=>{x(v.value)&&(B=O,F=Yy({keyframes:[v.value,M(v.value)],velocity:Xy(C,O,v.value),damping:o,stiffness:l,restDelta:d,restSpeed:m}))};return N(0),{calculatedDuration:null,next:O=>{let b=!1;return!F&&B===void 0&&(b=!0,w(O),N(O)),B!==void 0&&O>=B?F.next(O-B):(!b&&w(O),v)}}}const qT=$a(.42,0,1,1),KT=$a(0,0,.58,1),qy=$a(.42,0,.58,1),$T=n=>Array.isArray(n)&&typeof n[0]!="number",ZT={linear:Qn,easeIn:qT,easeInOut:qy,easeOut:KT,circIn:pp,circInOut:Cy,circOut:Ay,backIn:dp,backInOut:Ty,backOut:Ey,anticipate:wy},zv=n=>{if(hp(n)){q_(n.length===4);const[e,t,r,o]=n;return $a(e,t,r,o)}else if(typeof n=="string")return ZT[n];return n};function QT(n,e,t){const r=[],o=t||jy,l=n.length-1;for(let u=0;u<l;u++){let c=o(n[u],n[u+1]);if(e){const h=Array.isArray(e)?e[u]||Qn:e;c=Za(h,c)}r.push(c)}return r}function JT(n,e,{clamp:t=!0,ease:r,mixer:o}={}){const l=n.length;if(q_(l===e.length),l===1)return()=>e[0];if(l===2&&e[0]===e[1])return()=>e[1];const u=n[0]===n[1];n[0]>n[l-1]&&(n=[...n].reverse(),e=[...e].reverse());const c=QT(e,r,o),h=c.length,d=m=>{if(u&&m<n[0])return e[0];let g=0;if(h>1)for(;g<n.length-2&&!(m<n[g+1]);g++);const v=Lo(n[g],n[g+1],m);return c[g](v)};return t?m=>d(hr(n[0],n[l-1],m)):d}function ew(n,e){const t=n[n.length-1];for(let r=1;r<=e;r++){const o=Lo(0,e,r);n.push(Wt(t,1,o))}}function tw(n){const e=[0];return ew(e,n.length-1),e}function nw(n,e){return n.map(t=>t*e)}function iw(n,e){return n.map(()=>e||qy).splice(0,n.length-1)}function qu({duration:n=300,keyframes:e,times:t,ease:r="easeInOut"}){const o=$T(r)?r.map(zv):zv(r),l={done:!1,value:e[0]},u=nw(t&&t.length===e.length?t:tw(e),n),c=JT(u,e,{ease:Array.isArray(o)?o:iw(e,o)});return{calculatedDuration:n,next:h=>(l.value=c(h),l.done=h>=n,l)}}const rw=n=>{const e=({timestamp:t})=>n(t);return{start:()=>Bt.update(e,!0),stop:()=>Yr(e),now:()=>dn.isProcessing?dn.timestamp:Oi.now()}},sw={decay:Bv,inertia:Bv,tween:qu,keyframes:qu,spring:Yy},ow=n=>n/100;class xp extends Hy{constructor(e){super(e),this.holdTime=null,this.cancelTime=null,this.currentTime=0,this.playbackSpeed=1,this.pendingPlayState="running",this.startTime=null,this.state="idle",this.stop=()=>{if(this.resolver.cancel(),this.isStopped=!0,this.state==="idle")return;this.teardown();const{onStop:h}=this.options;h&&h()};const{name:t,motionValue:r,element:o,keyframes:l}=this.options,u=(o==null?void 0:o.KeyframeResolver)||_p,c=(h,d)=>this.onKeyframesResolved(h,d);this.resolver=new u(l,c,t,r,o),this.resolver.scheduleResolve()}flatten(){super.flatten(),this._resolved&&Object.assign(this._resolved,this.initPlayback(this._resolved.keyframes))}initPlayback(e){const{type:t="keyframes",repeat:r=0,repeatDelay:o=0,repeatType:l,velocity:u=0}=this.options,c=fp(t)?t:sw[t]||qu;let h,d;c!==qu&&typeof e[0]!="number"&&(h=Za(ow,jy(e[0],e[1])),e=[0,100]);const m=c({...this.options,keyframes:e});l==="mirror"&&(d=c({...this.options,keyframes:[...e].reverse(),velocity:-u})),m.calculatedDuration===null&&(m.calculatedDuration=Gy(m));const{calculatedDuration:g}=m,v=g+o,x=v*(r+1)-o;return{generator:m,mirroredGenerator:d,mapPercentToKeyframes:h,calculatedDuration:g,resolvedDuration:v,totalDuration:x}}onPostResolved(){const{autoplay:e=!0}=this.options;this.play(),this.pendingPlayState==="paused"||!e?this.pause():this.state=this.pendingPlayState}tick(e,t=!1){const{resolved:r}=this;if(!r){const{keyframes:O}=this.options;return{done:!0,value:O[O.length-1]}}const{finalKeyframe:o,generator:l,mirroredGenerator:u,mapPercentToKeyframes:c,keyframes:h,calculatedDuration:d,totalDuration:m,resolvedDuration:g}=r;if(this.startTime===null)return l.next(0);const{delay:v,repeat:x,repeatType:M,repeatDelay:E,onUpdate:S}=this.options;this.speed>0?this.startTime=Math.min(this.startTime,e):this.speed<0&&(this.startTime=Math.min(e-m/this.speed,this.startTime)),t?this.currentTime=e:this.holdTime!==null?this.currentTime=this.holdTime:this.currentTime=Math.round(e-this.startTime)*this.speed;const y=this.currentTime-v*(this.speed>=0?1:-1),D=this.speed>=0?y<0:y>m;this.currentTime=Math.max(y,0),this.state==="finished"&&this.holdTime===null&&(this.currentTime=m);let C=this.currentTime,w=l;if(x){const O=Math.min(this.currentTime,m)/g;let b=Math.floor(O),R=O%1;!R&&O>=1&&(R=1),R===1&&b--,b=Math.min(b,x+1),!!(b%2)&&(M==="reverse"?(R=1-R,E&&(R-=E/g)):M==="mirror"&&(w=u)),C=hr(0,1,R)*g}const B=D?{done:!1,value:h[0]}:w.next(C);c&&(B.value=c(B.value));let{done:F}=B;!D&&d!==null&&(F=this.speed>=0?this.currentTime>=m:this.currentTime<=0);const N=this.holdTime===null&&(this.state==="finished"||this.state==="running"&&F);return N&&o!==void 0&&(B.value=oc(h,this.options,o)),S&&S(B.value),N&&this.finish(),B}get duration(){const{resolved:e}=this;return e?cr(e.calculatedDuration):0}get time(){return cr(this.currentTime)}set time(e){e=ur(e),this.currentTime=e,this.holdTime!==null||this.speed===0?this.holdTime=e:this.driver&&(this.startTime=this.driver.now()-e/this.speed)}get speed(){return this.playbackSpeed}set speed(e){const t=this.playbackSpeed!==e;this.playbackSpeed=e,t&&(this.time=cr(this.currentTime))}play(){if(this.resolver.isScheduled||this.resolver.resume(),!this._resolved){this.pendingPlayState="running";return}if(this.isStopped)return;const{driver:e=rw,onPlay:t,startTime:r}=this.options;this.driver||(this.driver=e(l=>this.tick(l))),t&&t();const o=this.driver.now();this.holdTime!==null?this.startTime=o-this.holdTime:this.startTime?this.state==="finished"&&(this.startTime=o):this.startTime=r??this.calcStartTime(),this.state==="finished"&&this.updateFinishedPromise(),this.cancelTime=this.startTime,this.holdTime=null,this.state="running",this.driver.start()}pause(){var e;if(!this._resolved){this.pendingPlayState="paused";return}this.state="paused",this.holdTime=(e=this.currentTime)!==null&&e!==void 0?e:0}complete(){this.state!=="running"&&this.play(),this.pendingPlayState=this.state="finished",this.holdTime=null}finish(){this.teardown(),this.state="finished";const{onComplete:e}=this.options;e&&e()}cancel(){this.cancelTime!==null&&this.tick(this.cancelTime),this.teardown(),this.updateFinishedPromise()}teardown(){this.state="idle",this.stopDriver(),this.resolveFinishedPromise(),this.updateFinishedPromise(),this.startTime=this.cancelTime=null,this.resolver.cancel()}stopDriver(){this.driver&&(this.driver.stop(),this.driver=void 0)}sample(e){return this.startTime=0,this.tick(e,!0)}}const aw=new Set(["opacity","clipPath","filter","transform"]);function lw(n,e,t,{delay:r=0,duration:o=300,repeat:l=0,repeatType:u="loop",ease:c="easeInOut",times:h}={}){const d={[e]:t};h&&(d.offset=h);const m=yy(c,o);return Array.isArray(m)&&(d.easing=m),n.animate(d,{delay:r,duration:o,easing:Array.isArray(m)?"linear":m,fill:"both",iterations:l+1,direction:u==="reverse"?"alternate":"normal"})}const uw=cp(()=>Object.hasOwnProperty.call(Element.prototype,"animate")),Ku=10,cw=2e4;function fw(n){return fp(n.type)||n.type==="spring"||!_y(n.ease)}function hw(n,e){const t=new xp({...e,keyframes:n,repeat:0,delay:0,isGenerator:!0});let r={done:!1,value:n[0]};const o=[];let l=0;for(;!r.done&&l<cw;)r=t.sample(l),o.push(r.value),l+=Ku;return{times:void 0,keyframes:o,duration:l-Ku,ease:"linear"}}const Ky={anticipate:wy,backInOut:Ty,circInOut:Cy};function dw(n){return n in Ky}class Vv extends Hy{constructor(e){super(e);const{name:t,motionValue:r,element:o,keyframes:l}=this.options;this.resolver=new Vy(l,(u,c)=>this.onKeyframesResolved(u,c),t,r,o),this.resolver.scheduleResolve()}initPlayback(e,t){let{duration:r=300,times:o,ease:l,type:u,motionValue:c,name:h,startTime:d}=this.options;if(!c.owner||!c.owner.current)return!1;if(typeof l=="string"&&Xu()&&dw(l)&&(l=Ky[l]),fw(this.options)){const{onComplete:g,onUpdate:v,motionValue:x,element:M,...E}=this.options,S=hw(e,E);e=S.keyframes,e.length===1&&(e[1]=e[0]),r=S.duration,o=S.times,l=S.ease,u="keyframes"}const m=lw(c.owner.current,h,e,{...this.options,duration:r,times:o,ease:l});return m.startTime=d??this.calcStartTime(),this.pendingTimeline?(Pv(m,this.pendingTimeline),this.pendingTimeline=void 0):m.onfinish=()=>{const{onComplete:g}=this.options;c.set(oc(e,this.options,t)),g&&g(),this.cancel(),this.resolveFinishedPromise()},{animation:m,duration:r,times:o,type:u,ease:l,keyframes:e}}get duration(){const{resolved:e}=this;if(!e)return 0;const{duration:t}=e;return cr(t)}get time(){const{resolved:e}=this;if(!e)return 0;const{animation:t}=e;return cr(t.currentTime||0)}set time(e){const{resolved:t}=this;if(!t)return;const{animation:r}=t;r.currentTime=ur(e)}get speed(){const{resolved:e}=this;if(!e)return 1;const{animation:t}=e;return t.playbackRate}set speed(e){const{resolved:t}=this;if(!t)return;const{animation:r}=t;r.playbackRate=e}get state(){const{resolved:e}=this;if(!e)return"idle";const{animation:t}=e;return t.playState}get startTime(){const{resolved:e}=this;if(!e)return null;const{animation:t}=e;return t.startTime}attachTimeline(e){if(!this._resolved)this.pendingTimeline=e;else{const{resolved:t}=this;if(!t)return Qn;const{animation:r}=t;Pv(r,e)}return Qn}play(){if(this.isStopped)return;const{resolved:e}=this;if(!e)return;const{animation:t}=e;t.playState==="finished"&&this.updateFinishedPromise(),t.play()}pause(){const{resolved:e}=this;if(!e)return;const{animation:t}=e;t.pause()}stop(){if(this.resolver.cancel(),this.isStopped=!0,this.state==="idle")return;this.resolveFinishedPromise(),this.updateFinishedPromise();const{resolved:e}=this;if(!e)return;const{animation:t,keyframes:r,duration:o,type:l,ease:u,times:c}=e;if(t.playState==="idle"||t.playState==="finished")return;if(this.time){const{motionValue:d,onUpdate:m,onComplete:g,element:v,...x}=this.options,M=new xp({...x,keyframes:r,duration:o,type:l,ease:u,times:c,isGenerator:!0}),E=ur(this.time);d.setWithVelocity(M.sample(E-Ku).value,M.sample(E).value,Ku)}const{onStop:h}=this.options;h&&h(),this.cancel()}complete(){const{resolved:e}=this;e&&e.animation.finish()}cancel(){const{resolved:e}=this;e&&e.animation.cancel()}static supports(e){const{motionValue:t,name:r,repeatDelay:o,repeatType:l,damping:u,type:c}=e;if(!t||!t.owner||!(t.owner.current instanceof HTMLElement))return!1;const{onUpdate:h,transformTemplate:d}=t.owner.getProps();return uw()&&r&&aw.has(r)&&!h&&!d&&!o&&l!=="mirror"&&u!==0&&c!=="inertia"}}const pw={type:"spring",stiffness:500,damping:25,restSpeed:10},mw=n=>({type:"spring",stiffness:550,damping:n===0?2*Math.sqrt(550):30,restSpeed:10}),gw={type:"keyframes",duration:.8},vw={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},_w=(n,{keyframes:e})=>e.length>2?gw:Ls.has(n)?n.startsWith("scale")?mw(e[1]):pw:vw;function yw({when:n,delay:e,delayChildren:t,staggerChildren:r,staggerDirection:o,repeat:l,repeatType:u,repeatDelay:c,from:h,elapsed:d,...m}){return!!Object.keys(m).length}const Sp=(n,e,t,r={},o,l)=>u=>{const c=op(r,n)||{},h=c.delay||r.delay||0;let{elapsed:d=0}=r;d=d-ur(h);let m={keyframes:Array.isArray(t)?t:[null,t],ease:"easeOut",velocity:e.getVelocity(),...c,delay:-d,onUpdate:v=>{e.set(v),c.onUpdate&&c.onUpdate(v)},onComplete:()=>{u(),c.onComplete&&c.onComplete()},name:n,motionValue:e,element:l?void 0:o};yw(c)||(m={...m,..._w(n,m)}),m.duration&&(m.duration=ur(m.duration)),m.repeatDelay&&(m.repeatDelay=ur(m.repeatDelay)),m.from!==void 0&&(m.keyframes[0]=m.from);let g=!1;if((m.type===!1||m.duration===0&&!m.repeatDelay)&&(m.duration=0,m.delay===0&&(g=!0)),g&&!l&&e.get()!==void 0){const v=oc(m.keyframes,c);if(v!==void 0)return Bt.update(()=>{m.onUpdate(v),m.onComplete()}),new ZE([])}return!l&&Vv.supports(m)?new Vv(m):new xp(m)};function xw({protectedKeys:n,needsAnimating:e},t){const r=n.hasOwnProperty(t)&&e[t]!==!0;return e[t]=!1,r}function $y(n,e,{delay:t=0,transitionOverride:r,type:o}={}){var l;let{transition:u=n.getDefaultTransition(),transitionEnd:c,...h}=e;r&&(u=r);const d=[],m=o&&n.animationState&&n.animationState.getState()[o];for(const g in h){const v=n.getValue(g,(l=n.latestValues[g])!==null&&l!==void 0?l:null),x=h[g];if(x===void 0||m&&xw(m,g))continue;const M={delay:t,...op(u||{},g)};let E=!1;if(window.MotionHandoffAnimation){const y=gy(n);if(y){const D=window.MotionHandoffAnimation(y,g,Bt);D!==null&&(M.startTime=D,E=!0)}}Vh(n,g),v.start(Sp(g,v,x,n.shouldReduceMotion&&py.has(g)?{type:!1}:M,n,E));const S=v.animation;S&&d.push(S)}return c&&Promise.all(d).then(()=>{Bt.update(()=>{c&&YE(n,c)})}),d}function $h(n,e,t={}){var r;const o=sc(n,e,t.type==="exit"?(r=n.presenceContext)===null||r===void 0?void 0:r.custom:void 0);let{transition:l=n.getDefaultTransition()||{}}=o||{};t.transitionOverride&&(l=t.transitionOverride);const u=o?()=>Promise.all($y(n,o,t)):()=>Promise.resolve(),c=n.variantChildren&&n.variantChildren.size?(d=0)=>{const{delayChildren:m=0,staggerChildren:g,staggerDirection:v}=l;return Sw(n,e,m+d,g,v,t)}:()=>Promise.resolve(),{when:h}=l;if(h){const[d,m]=h==="beforeChildren"?[u,c]:[c,u];return d().then(()=>m())}else return Promise.all([u(),c(t.delay)])}function Sw(n,e,t=0,r=0,o=1,l){const u=[],c=(n.variantChildren.size-1)*r,h=o===1?(d=0)=>d*r:(d=0)=>c-d*r;return Array.from(n.variantChildren).sort(Mw).forEach((d,m)=>{d.notify("AnimationStart",e),u.push($h(d,e,{...l,delay:t+h(m)}).then(()=>d.notify("AnimationComplete",e)))}),Promise.all(u)}function Mw(n,e){return n.sortNodePosition(e)}function Ew(n,e,t={}){n.notify("AnimationStart",e);let r;if(Array.isArray(e)){const o=e.map(l=>$h(n,l,t));r=Promise.all(o)}else if(typeof e=="string")r=$h(n,e,t);else{const o=typeof e=="function"?sc(n,e,t.custom):e;r=Promise.all($y(n,o,t))}return r.then(()=>{n.notify("AnimationComplete",e)})}const Tw=qd.length;function Zy(n){if(!n)return;if(!n.isControllingVariants){const t=n.parent?Zy(n.parent)||{}:{};return n.props.initial!==void 0&&(t.initial=n.props.initial),t}const e={};for(let t=0;t<Tw;t++){const r=qd[t],o=n.props[r];(za(o)||o===!1)&&(e[r]=o)}return e}const ww=[...Yd].reverse(),Aw=Yd.length;function Cw(n){return e=>Promise.all(e.map(({animation:t,options:r})=>Ew(n,t,r)))}function Rw(n){let e=Cw(n),t=Hv(),r=!0;const o=h=>(d,m)=>{var g;const v=sc(n,m,h==="exit"?(g=n.presenceContext)===null||g===void 0?void 0:g.custom:void 0);if(v){const{transition:x,transitionEnd:M,...E}=v;d={...d,...E,...M}}return d};function l(h){e=h(n)}function u(h){const{props:d}=n,m=Zy(n.parent)||{},g=[],v=new Set;let x={},M=1/0;for(let S=0;S<Aw;S++){const y=ww[S],D=t[y],C=d[y]!==void 0?d[y]:m[y],w=za(C),B=y===h?D.isActive:null;B===!1&&(M=S);let F=C===m[y]&&C!==d[y]&&w;if(F&&r&&n.manuallyAnimateOnMount&&(F=!1),D.protectedKeys={...x},!D.isActive&&B===null||!C&&!D.prevProp||ic(C)||typeof C=="boolean")continue;const N=Pw(D.prevProp,C);let O=N||y===h&&D.isActive&&!F&&w||S>M&&w,b=!1;const R=Array.isArray(C)?C:[C];let L=R.reduce(o(y),{});B===!1&&(L={});const{prevResolvedValues:K={}}=D,X={...K,...L},ae=se=>{O=!0,v.has(se)&&(b=!0,v.delete(se)),D.needsAnimating[se]=!0;const z=n.getValue(se);z&&(z.liveStyle=!1)};for(const se in X){const z=L[se],ue=K[se];if(x.hasOwnProperty(se))continue;let oe=!1;zh(z)&&zh(ue)?oe=!dy(z,ue):oe=z!==ue,oe?z!=null?ae(se):v.add(se):z!==void 0&&v.has(se)?ae(se):D.protectedKeys[se]=!0}D.prevProp=C,D.prevResolvedValues=L,D.isActive&&(x={...x,...L}),r&&n.blockInitialAnimation&&(O=!1),O&&(!(F&&N)||b)&&g.push(...R.map(se=>({animation:se,options:{type:y}})))}if(v.size){const S={};v.forEach(y=>{const D=n.getBaseTarget(y),C=n.getValue(y);C&&(C.liveStyle=!0),S[y]=D??null}),g.push({animation:S})}let E=!!g.length;return r&&(d.initial===!1||d.initial===d.animate)&&!n.manuallyAnimateOnMount&&(E=!1),r=!1,E?e(g):Promise.resolve()}function c(h,d){var m;if(t[h].isActive===d)return Promise.resolve();(m=n.variantChildren)===null||m===void 0||m.forEach(v=>{var x;return(x=v.animationState)===null||x===void 0?void 0:x.setActive(h,d)}),t[h].isActive=d;const g=u(h);for(const v in t)t[v].protectedKeys={};return g}return{animateChanges:u,setActive:c,setAnimateFunction:l,getState:()=>t,reset:()=>{t=Hv(),r=!0}}}function Pw(n,e){return typeof e=="string"?e!==n:Array.isArray(e)?!dy(e,n):!1}function hs(n=!1){return{isActive:n,protectedKeys:{},needsAnimating:{},prevResolvedValues:{}}}function Hv(){return{animate:hs(!0),whileInView:hs(),whileHover:hs(),whileTap:hs(),whileDrag:hs(),whileFocus:hs(),exit:hs()}}class Zr{constructor(e){this.isMounted=!1,this.node=e}update(){}}class bw extends Zr{constructor(e){super(e),e.animationState||(e.animationState=Rw(e))}updateAnimationControlsSubscription(){const{animate:e}=this.node.getProps();ic(e)&&(this.unmountControls=e.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){const{animate:e}=this.node.getProps(),{animate:t}=this.node.prevProps||{};e!==t&&this.updateAnimationControlsSubscription()}unmount(){var e;this.node.animationState.reset(),(e=this.unmountControls)===null||e===void 0||e.call(this)}}let Dw=0;class Lw extends Zr{constructor(){super(...arguments),this.id=Dw++}update(){if(!this.node.presenceContext)return;const{isPresent:e,onExitComplete:t}=this.node.presenceContext,{isPresent:r}=this.node.prevPresenceContext||{};if(!this.node.animationState||e===r)return;const o=this.node.animationState.setActive("exit",!e);t&&!e&&o.then(()=>t(this.id))}mount(){const{register:e}=this.node.presenceContext||{};e&&(this.unmount=e(this.id))}unmount(){}}const Iw={animation:{Feature:bw},exit:{Feature:Lw}},Mi={x:!1,y:!1};function Qy(){return Mi.x||Mi.y}function Nw(n){return n==="x"||n==="y"?Mi[n]?null:(Mi[n]=!0,()=>{Mi[n]=!1}):Mi.x||Mi.y?null:(Mi.x=Mi.y=!0,()=>{Mi.x=Mi.y=!1})}const Mp=n=>n.pointerType==="mouse"?typeof n.button!="number"||n.button<=0:n.isPrimary!==!1;function Wa(n,e,t,r={passive:!0}){return n.addEventListener(e,t,r),()=>n.removeEventListener(e,t)}function Qa(n){return{point:{x:n.pageX,y:n.pageY}}}const Uw=n=>e=>Mp(e)&&n(e,Qa(e));function Ua(n,e,t,r){return Wa(n,e,Uw(t),r)}const Gv=(n,e)=>Math.abs(n-e);function Fw(n,e){const t=Gv(n.x,e.x),r=Gv(n.y,e.y);return Math.sqrt(t**2+r**2)}class Jy{constructor(e,t,{transformPagePoint:r,contextWindow:o,dragSnapToOrigin:l=!1}={}){if(this.startEvent=null,this.lastMoveEvent=null,this.lastMoveEventInfo=null,this.handlers={},this.contextWindow=window,this.updatePoint=()=>{if(!(this.lastMoveEvent&&this.lastMoveEventInfo))return;const g=eh(this.lastMoveEventInfo,this.history),v=this.startEvent!==null,x=Fw(g.offset,{x:0,y:0})>=3;if(!v&&!x)return;const{point:M}=g,{timestamp:E}=dn;this.history.push({...M,timestamp:E});const{onStart:S,onMove:y}=this.handlers;v||(S&&S(this.lastMoveEvent,g),this.startEvent=this.lastMoveEvent),y&&y(this.lastMoveEvent,g)},this.handlePointerMove=(g,v)=>{this.lastMoveEvent=g,this.lastMoveEventInfo=Jf(v,this.transformPagePoint),Bt.update(this.updatePoint,!0)},this.handlePointerUp=(g,v)=>{this.end();const{onEnd:x,onSessionEnd:M,resumeAnimation:E}=this.handlers;if(this.dragSnapToOrigin&&E&&E(),!(this.lastMoveEvent&&this.lastMoveEventInfo))return;const S=eh(g.type==="pointercancel"?this.lastMoveEventInfo:Jf(v,this.transformPagePoint),this.history);this.startEvent&&x&&x(g,S),M&&M(g,S)},!Mp(e))return;this.dragSnapToOrigin=l,this.handlers=t,this.transformPagePoint=r,this.contextWindow=o||window;const u=Qa(e),c=Jf(u,this.transformPagePoint),{point:h}=c,{timestamp:d}=dn;this.history=[{...h,timestamp:d}];const{onSessionStart:m}=t;m&&m(e,eh(c,this.history)),this.removeListeners=Za(Ua(this.contextWindow,"pointermove",this.handlePointerMove),Ua(this.contextWindow,"pointerup",this.handlePointerUp),Ua(this.contextWindow,"pointercancel",this.handlePointerUp))}updateHandlers(e){this.handlers=e}end(){this.removeListeners&&this.removeListeners(),Yr(this.updatePoint)}}function Jf(n,e){return e?{point:e(n.point)}:n}function Wv(n,e){return{x:n.x-e.x,y:n.y-e.y}}function eh({point:n},e){return{point:n,delta:Wv(n,ex(e)),offset:Wv(n,Ow(e)),velocity:kw(e,.1)}}function Ow(n){return n[0]}function ex(n){return n[n.length-1]}function kw(n,e){if(n.length<2)return{x:0,y:0};let t=n.length-1,r=null;const o=ex(n);for(;t>=0&&(r=n[t],!(o.timestamp-r.timestamp>ur(e)));)t--;if(!r)return{x:0,y:0};const l=cr(o.timestamp-r.timestamp);if(l===0)return{x:0,y:0};const u={x:(o.x-r.x)/l,y:(o.y-r.y)/l};return u.x===1/0&&(u.x=0),u.y===1/0&&(u.y=0),u}const tx=1e-4,Bw=1-tx,zw=1+tx,nx=.01,Vw=0-nx,Hw=0+nx;function Jn(n){return n.max-n.min}function Gw(n,e,t){return Math.abs(n-e)<=t}function jv(n,e,t,r=.5){n.origin=r,n.originPoint=Wt(e.min,e.max,n.origin),n.scale=Jn(t)/Jn(e),n.translate=Wt(t.min,t.max,n.origin)-n.originPoint,(n.scale>=Bw&&n.scale<=zw||isNaN(n.scale))&&(n.scale=1),(n.translate>=Vw&&n.translate<=Hw||isNaN(n.translate))&&(n.translate=0)}function Fa(n,e,t,r){jv(n.x,e.x,t.x,r?r.originX:void 0),jv(n.y,e.y,t.y,r?r.originY:void 0)}function Xv(n,e,t){n.min=t.min+e.min,n.max=n.min+Jn(e)}function Ww(n,e,t){Xv(n.x,e.x,t.x),Xv(n.y,e.y,t.y)}function Yv(n,e,t){n.min=e.min-t.min,n.max=n.min+Jn(e)}function Oa(n,e,t){Yv(n.x,e.x,t.x),Yv(n.y,e.y,t.y)}function jw(n,{min:e,max:t},r){return e!==void 0&&n<e?n=r?Wt(e,n,r.min):Math.max(n,e):t!==void 0&&n>t&&(n=r?Wt(t,n,r.max):Math.min(n,t)),n}function qv(n,e,t){return{min:e!==void 0?n.min+e:void 0,max:t!==void 0?n.max+t-(n.max-n.min):void 0}}function Xw(n,{top:e,left:t,bottom:r,right:o}){return{x:qv(n.x,t,o),y:qv(n.y,e,r)}}function Kv(n,e){let t=e.min-n.min,r=e.max-n.max;return e.max-e.min<n.max-n.min&&([t,r]=[r,t]),{min:t,max:r}}function Yw(n,e){return{x:Kv(n.x,e.x),y:Kv(n.y,e.y)}}function qw(n,e){let t=.5;const r=Jn(n),o=Jn(e);return o>r?t=Lo(e.min,e.max-r,n.min):r>o&&(t=Lo(n.min,n.max-o,e.min)),hr(0,1,t)}function Kw(n,e){const t={};return e.min!==void 0&&(t.min=e.min-n.min),e.max!==void 0&&(t.max=e.max-n.min),t}const Zh=.35;function $w(n=Zh){return n===!1?n=0:n===!0&&(n=Zh),{x:$v(n,"left","right"),y:$v(n,"top","bottom")}}function $v(n,e,t){return{min:Zv(n,e),max:Zv(n,t)}}function Zv(n,e){return typeof n=="number"?n:n[e]||0}const Qv=()=>({translate:0,scale:1,origin:0,originPoint:0}),Mo=()=>({x:Qv(),y:Qv()}),Jv=()=>({min:0,max:0}),qt=()=>({x:Jv(),y:Jv()});function ci(n){return[n("x"),n("y")]}function ix({top:n,left:e,right:t,bottom:r}){return{x:{min:e,max:t},y:{min:n,max:r}}}function Zw({x:n,y:e}){return{top:e.min,right:n.max,bottom:e.max,left:n.min}}function Qw(n,e){if(!e)return n;const t=e({x:n.left,y:n.top}),r=e({x:n.right,y:n.bottom});return{top:t.y,left:t.x,bottom:r.y,right:r.x}}function th(n){return n===void 0||n===1}function Qh({scale:n,scaleX:e,scaleY:t}){return!th(n)||!th(e)||!th(t)}function ys(n){return Qh(n)||rx(n)||n.z||n.rotate||n.rotateX||n.rotateY||n.skewX||n.skewY}function rx(n){return e0(n.x)||e0(n.y)}function e0(n){return n&&n!=="0%"}function $u(n,e,t){const r=n-t,o=e*r;return t+o}function t0(n,e,t,r,o){return o!==void 0&&(n=$u(n,o,r)),$u(n,t,r)+e}function Jh(n,e=0,t=1,r,o){n.min=t0(n.min,e,t,r,o),n.max=t0(n.max,e,t,r,o)}function sx(n,{x:e,y:t}){Jh(n.x,e.translate,e.scale,e.originPoint),Jh(n.y,t.translate,t.scale,t.originPoint)}const n0=.999999999999,i0=1.0000000000001;function Jw(n,e,t,r=!1){const o=t.length;if(!o)return;e.x=e.y=1;let l,u;for(let c=0;c<o;c++){l=t[c],u=l.projectionDelta;const{visualElement:h}=l.options;h&&h.props.style&&h.props.style.display==="contents"||(r&&l.options.layoutScroll&&l.scroll&&l!==l.root&&To(n,{x:-l.scroll.offset.x,y:-l.scroll.offset.y}),u&&(e.x*=u.x.scale,e.y*=u.y.scale,sx(n,u)),r&&ys(l.latestValues)&&To(n,l.latestValues))}e.x<i0&&e.x>n0&&(e.x=1),e.y<i0&&e.y>n0&&(e.y=1)}function Eo(n,e){n.min=n.min+e,n.max=n.max+e}function r0(n,e,t,r,o=.5){const l=Wt(n.min,n.max,o);Jh(n,e,t,l,r)}function To(n,e){r0(n.x,e.x,e.scaleX,e.scale,e.originX),r0(n.y,e.y,e.scaleY,e.scale,e.originY)}function ox(n,e){return ix(Qw(n.getBoundingClientRect(),e))}function e1(n,e,t){const r=ox(n,t),{scroll:o}=e;return o&&(Eo(r.x,o.offset.x),Eo(r.y,o.offset.y)),r}const ax=({current:n})=>n?n.ownerDocument.defaultView:null,t1=new WeakMap;class n1{constructor(e){this.openDragLock=null,this.isDragging=!1,this.currentDirection=null,this.originPoint={x:0,y:0},this.constraints=!1,this.hasMutatedConstraints=!1,this.elastic=qt(),this.visualElement=e}start(e,{snapToCursor:t=!1}={}){const{presenceContext:r}=this.visualElement;if(r&&r.isPresent===!1)return;const o=m=>{const{dragSnapToOrigin:g}=this.getProps();g?this.pauseAnimation():this.stopAnimation(),t&&this.snapToCursor(Qa(m).point)},l=(m,g)=>{const{drag:v,dragPropagation:x,onDragStart:M}=this.getProps();if(v&&!x&&(this.openDragLock&&this.openDragLock(),this.openDragLock=Nw(v),!this.openDragLock))return;this.isDragging=!0,this.currentDirection=null,this.resolveConstraints(),this.visualElement.projection&&(this.visualElement.projection.isAnimationBlocked=!0,this.visualElement.projection.target=void 0),ci(S=>{let y=this.getAxisMotionValue(S).get()||0;if(Fi.test(y)){const{projection:D}=this.visualElement;if(D&&D.layout){const C=D.layout.layoutBox[S];C&&(y=Jn(C)*(parseFloat(y)/100))}}this.originPoint[S]=y}),M&&Bt.postRender(()=>M(m,g)),Vh(this.visualElement,"transform");const{animationState:E}=this.visualElement;E&&E.setActive("whileDrag",!0)},u=(m,g)=>{const{dragPropagation:v,dragDirectionLock:x,onDirectionLock:M,onDrag:E}=this.getProps();if(!v&&!this.openDragLock)return;const{offset:S}=g;if(x&&this.currentDirection===null){this.currentDirection=i1(S),this.currentDirection!==null&&M&&M(this.currentDirection);return}this.updateAxis("x",g.point,S),this.updateAxis("y",g.point,S),this.visualElement.render(),E&&E(m,g)},c=(m,g)=>this.stop(m,g),h=()=>ci(m=>{var g;return this.getAnimationState(m)==="paused"&&((g=this.getAxisMotionValue(m).animation)===null||g===void 0?void 0:g.play())}),{dragSnapToOrigin:d}=this.getProps();this.panSession=new Jy(e,{onSessionStart:o,onStart:l,onMove:u,onSessionEnd:c,resumeAnimation:h},{transformPagePoint:this.visualElement.getTransformPagePoint(),dragSnapToOrigin:d,contextWindow:ax(this.visualElement)})}stop(e,t){const r=this.isDragging;if(this.cancel(),!r)return;const{velocity:o}=t;this.startAnimation(o);const{onDragEnd:l}=this.getProps();l&&Bt.postRender(()=>l(e,t))}cancel(){this.isDragging=!1;const{projection:e,animationState:t}=this.visualElement;e&&(e.isAnimationBlocked=!1),this.panSession&&this.panSession.end(),this.panSession=void 0;const{dragPropagation:r}=this.getProps();!r&&this.openDragLock&&(this.openDragLock(),this.openDragLock=null),t&&t.setActive("whileDrag",!1)}updateAxis(e,t,r){const{drag:o}=this.getProps();if(!r||!hu(e,o,this.currentDirection))return;const l=this.getAxisMotionValue(e);let u=this.originPoint[e]+r[e];this.constraints&&this.constraints[e]&&(u=jw(u,this.constraints[e],this.elastic[e])),l.set(u)}resolveConstraints(){var e;const{dragConstraints:t,dragElastic:r}=this.getProps(),o=this.visualElement.projection&&!this.visualElement.projection.layout?this.visualElement.projection.measure(!1):(e=this.visualElement.projection)===null||e===void 0?void 0:e.layout,l=this.constraints;t&&xo(t)?this.constraints||(this.constraints=this.resolveRefConstraints()):t&&o?this.constraints=Xw(o.layoutBox,t):this.constraints=!1,this.elastic=$w(r),l!==this.constraints&&o&&this.constraints&&!this.hasMutatedConstraints&&ci(u=>{this.constraints!==!1&&this.getAxisMotionValue(u)&&(this.constraints[u]=Kw(o.layoutBox[u],this.constraints[u]))})}resolveRefConstraints(){const{dragConstraints:e,onMeasureDragConstraints:t}=this.getProps();if(!e||!xo(e))return!1;const r=e.current,{projection:o}=this.visualElement;if(!o||!o.layout)return!1;const l=e1(r,o.root,this.visualElement.getTransformPagePoint());let u=Yw(o.layout.layoutBox,l);if(t){const c=t(Zw(u));this.hasMutatedConstraints=!!c,c&&(u=ix(c))}return u}startAnimation(e){const{drag:t,dragMomentum:r,dragElastic:o,dragTransition:l,dragSnapToOrigin:u,onDragTransitionEnd:c}=this.getProps(),h=this.constraints||{},d=ci(m=>{if(!hu(m,t,this.currentDirection))return;let g=h&&h[m]||{};u&&(g={min:0,max:0});const v=o?200:1e6,x=o?40:1e7,M={type:"inertia",velocity:r?e[m]:0,bounceStiffness:v,bounceDamping:x,timeConstant:750,restDelta:1,restSpeed:10,...l,...g};return this.startAxisValueAnimation(m,M)});return Promise.all(d).then(c)}startAxisValueAnimation(e,t){const r=this.getAxisMotionValue(e);return Vh(this.visualElement,e),r.start(Sp(e,r,0,t,this.visualElement,!1))}stopAnimation(){ci(e=>this.getAxisMotionValue(e).stop())}pauseAnimation(){ci(e=>{var t;return(t=this.getAxisMotionValue(e).animation)===null||t===void 0?void 0:t.pause()})}getAnimationState(e){var t;return(t=this.getAxisMotionValue(e).animation)===null||t===void 0?void 0:t.state}getAxisMotionValue(e){const t=`_drag${e.toUpperCase()}`,r=this.visualElement.getProps(),o=r[t];return o||this.visualElement.getValue(e,(r.initial?r.initial[e]:void 0)||0)}snapToCursor(e){ci(t=>{const{drag:r}=this.getProps();if(!hu(t,r,this.currentDirection))return;const{projection:o}=this.visualElement,l=this.getAxisMotionValue(t);if(o&&o.layout){const{min:u,max:c}=o.layout.layoutBox[t];l.set(e[t]-Wt(u,c,.5))}})}scalePositionWithinConstraints(){if(!this.visualElement.current)return;const{drag:e,dragConstraints:t}=this.getProps(),{projection:r}=this.visualElement;if(!xo(t)||!r||!this.constraints)return;this.stopAnimation();const o={x:0,y:0};ci(u=>{const c=this.getAxisMotionValue(u);if(c&&this.constraints!==!1){const h=c.get();o[u]=qw({min:h,max:h},this.constraints[u])}});const{transformTemplate:l}=this.visualElement.getProps();this.visualElement.current.style.transform=l?l({},""):"none",r.root&&r.root.updateScroll(),r.updateLayout(),this.resolveConstraints(),ci(u=>{if(!hu(u,e,null))return;const c=this.getAxisMotionValue(u),{min:h,max:d}=this.constraints[u];c.set(Wt(h,d,o[u]))})}addListeners(){if(!this.visualElement.current)return;t1.set(this.visualElement,this);const e=this.visualElement.current,t=Ua(e,"pointerdown",h=>{const{drag:d,dragListener:m=!0}=this.getProps();d&&m&&this.start(h)}),r=()=>{const{dragConstraints:h}=this.getProps();xo(h)&&h.current&&(this.constraints=this.resolveRefConstraints())},{projection:o}=this.visualElement,l=o.addEventListener("measure",r);o&&!o.layout&&(o.root&&o.root.updateScroll(),o.updateLayout()),Bt.read(r);const u=Wa(window,"resize",()=>this.scalePositionWithinConstraints()),c=o.addEventListener("didUpdate",(({delta:h,hasLayoutChanged:d})=>{this.isDragging&&d&&(ci(m=>{const g=this.getAxisMotionValue(m);g&&(this.originPoint[m]+=h[m].translate,g.set(g.get()+h[m].translate))}),this.visualElement.render())}));return()=>{u(),t(),l(),c&&c()}}getProps(){const e=this.visualElement.getProps(),{drag:t=!1,dragDirectionLock:r=!1,dragPropagation:o=!1,dragConstraints:l=!1,dragElastic:u=Zh,dragMomentum:c=!0}=e;return{...e,drag:t,dragDirectionLock:r,dragPropagation:o,dragConstraints:l,dragElastic:u,dragMomentum:c}}}function hu(n,e,t){return(e===!0||e===n)&&(t===null||t===n)}function i1(n,e=10){let t=null;return Math.abs(n.y)>e?t="y":Math.abs(n.x)>e&&(t="x"),t}class r1 extends Zr{constructor(e){super(e),this.removeGroupControls=Qn,this.removeListeners=Qn,this.controls=new n1(e)}mount(){const{dragControls:e}=this.node.getProps();e&&(this.removeGroupControls=e.subscribe(this.controls)),this.removeListeners=this.controls.addListeners()||Qn}unmount(){this.removeGroupControls(),this.removeListeners()}}const s0=n=>(e,t)=>{n&&Bt.postRender(()=>n(e,t))};class s1 extends Zr{constructor(){super(...arguments),this.removePointerDownListener=Qn}onPointerDown(e){this.session=new Jy(e,this.createPanHandlers(),{transformPagePoint:this.node.getTransformPagePoint(),contextWindow:ax(this.node)})}createPanHandlers(){const{onPanSessionStart:e,onPanStart:t,onPan:r,onPanEnd:o}=this.node.getProps();return{onSessionStart:s0(e),onStart:s0(t),onMove:r,onEnd:(l,u)=>{delete this.session,o&&Bt.postRender(()=>o(l,u))}}}mount(){this.removePointerDownListener=Ua(this.node.current,"pointerdown",e=>this.onPointerDown(e))}update(){this.session&&this.session.updateHandlers(this.createPanHandlers())}unmount(){this.removePointerDownListener(),this.session&&this.session.end()}}const Ou={hasAnimatedSinceResize:!0,hasEverUpdated:!1};function o0(n,e){return e.max===e.min?0:n/(e.max-e.min)*100}const Ea={correct:(n,e)=>{if(!e.target)return n;if(typeof n=="string")if(tt.test(n))n=parseFloat(n);else return n;const t=o0(n,e.target.x),r=o0(n,e.target.y);return`${t}% ${r}%`}},o1={correct:(n,{treeScale:e,projectionDelta:t})=>{const r=n,o=qr.parse(n);if(o.length>5)return r;const l=qr.createTransformer(n),u=typeof o[0]!="number"?1:0,c=t.x.scale*e.x,h=t.y.scale*e.y;o[0+u]/=c,o[1+u]/=h;const d=Wt(c,h,.5);return typeof o[2+u]=="number"&&(o[2+u]/=d),typeof o[3+u]=="number"&&(o[3+u]/=d),l(o)}};class a1 extends Me.Component{componentDidMount(){const{visualElement:e,layoutGroup:t,switchLayoutGroup:r,layoutId:o}=this.props,{projection:l}=e;IE(l1),l&&(t.group&&t.group.add(l),r&&r.register&&o&&r.register(l),l.root.didUpdate(),l.addEventListener("animationComplete",()=>{this.safeToRemove()}),l.setOptions({...l.options,onExitComplete:()=>this.safeToRemove()})),Ou.hasEverUpdated=!0}getSnapshotBeforeUpdate(e){const{layoutDependency:t,visualElement:r,drag:o,isPresent:l}=this.props,u=r.projection;return u&&(u.isPresent=l,o||e.layoutDependency!==t||t===void 0?u.willUpdate():this.safeToRemove(),e.isPresent!==l&&(l?u.promote():u.relegate()||Bt.postRender(()=>{const c=u.getStack();(!c||!c.members.length)&&this.safeToRemove()}))),null}componentDidUpdate(){const{projection:e}=this.props.visualElement;e&&(e.root.didUpdate(),$d.postRender(()=>{!e.currentAnimation&&e.isLead()&&this.safeToRemove()}))}componentWillUnmount(){const{visualElement:e,layoutGroup:t,switchLayoutGroup:r}=this.props,{projection:o}=e;o&&(o.scheduleCheckAfterUnmount(),t&&t.group&&t.group.remove(o),r&&r.deregister&&r.deregister(o))}safeToRemove(){const{safeToRemove:e}=this.props;e&&e()}render(){return null}}function lx(n){const[e,t]=j_(),r=Me.useContext(Gd);return Ee.jsx(a1,{...n,layoutGroup:r,switchLayoutGroup:Me.useContext(ey),isPresent:e,safeToRemove:t})}const l1={borderRadius:{...Ea,applyTo:["borderTopLeftRadius","borderTopRightRadius","borderBottomLeftRadius","borderBottomRightRadius"]},borderTopLeftRadius:Ea,borderTopRightRadius:Ea,borderBottomLeftRadius:Ea,borderBottomRightRadius:Ea,boxShadow:o1};function u1(n,e,t){const r=Tn(n)?n:Ha(n);return r.start(Sp("",r,e,t)),r.animation}function c1(n){return n instanceof SVGElement&&n.tagName!=="svg"}const f1=(n,e)=>n.depth-e.depth;class h1{constructor(){this.children=[],this.isDirty=!1}add(e){ap(this.children,e),this.isDirty=!0}remove(e){lp(this.children,e),this.isDirty=!0}forEach(e){this.isDirty&&this.children.sort(f1),this.isDirty=!1,this.children.forEach(e)}}function d1(n,e){const t=Oi.now(),r=({timestamp:o})=>{const l=o-t;l>=e&&(Yr(r),n(l-e))};return Bt.read(r,!0),()=>Yr(r)}const ux=["TopLeft","TopRight","BottomLeft","BottomRight"],p1=ux.length,a0=n=>typeof n=="string"?parseFloat(n):n,l0=n=>typeof n=="number"||tt.test(n);function m1(n,e,t,r,o,l){o?(n.opacity=Wt(0,t.opacity!==void 0?t.opacity:1,g1(r)),n.opacityExit=Wt(e.opacity!==void 0?e.opacity:1,0,v1(r))):l&&(n.opacity=Wt(e.opacity!==void 0?e.opacity:1,t.opacity!==void 0?t.opacity:1,r));for(let u=0;u<p1;u++){const c=`border${ux[u]}Radius`;let h=u0(e,c),d=u0(t,c);if(h===void 0&&d===void 0)continue;h||(h=0),d||(d=0),h===0||d===0||l0(h)===l0(d)?(n[c]=Math.max(Wt(a0(h),a0(d),r),0),(Fi.test(d)||Fi.test(h))&&(n[c]+="%")):n[c]=d}(e.rotate||t.rotate)&&(n.rotate=Wt(e.rotate||0,t.rotate||0,r))}function u0(n,e){return n[e]!==void 0?n[e]:n.borderRadius}const g1=cx(0,.5,Ay),v1=cx(.5,.95,Qn);function cx(n,e,t){return r=>r<n?0:r>e?1:t(Lo(n,e,r))}function c0(n,e){n.min=e.min,n.max=e.max}function li(n,e){c0(n.x,e.x),c0(n.y,e.y)}function f0(n,e){n.translate=e.translate,n.scale=e.scale,n.originPoint=e.originPoint,n.origin=e.origin}function h0(n,e,t,r,o){return n-=e,n=$u(n,1/t,r),o!==void 0&&(n=$u(n,1/o,r)),n}function _1(n,e=0,t=1,r=.5,o,l=n,u=n){if(Fi.test(e)&&(e=parseFloat(e),e=Wt(u.min,u.max,e/100)-u.min),typeof e!="number")return;let c=Wt(l.min,l.max,r);n===l&&(c-=e),n.min=h0(n.min,e,t,c,o),n.max=h0(n.max,e,t,c,o)}function d0(n,e,[t,r,o],l,u){_1(n,e[t],e[r],e[o],e.scale,l,u)}const y1=["x","scaleX","originX"],x1=["y","scaleY","originY"];function p0(n,e,t,r){d0(n.x,e,y1,t?t.x:void 0,r?r.x:void 0),d0(n.y,e,x1,t?t.y:void 0,r?r.y:void 0)}function m0(n){return n.translate===0&&n.scale===1}function fx(n){return m0(n.x)&&m0(n.y)}function g0(n,e){return n.min===e.min&&n.max===e.max}function S1(n,e){return g0(n.x,e.x)&&g0(n.y,e.y)}function v0(n,e){return Math.round(n.min)===Math.round(e.min)&&Math.round(n.max)===Math.round(e.max)}function hx(n,e){return v0(n.x,e.x)&&v0(n.y,e.y)}function _0(n){return Jn(n.x)/Jn(n.y)}function y0(n,e){return n.translate===e.translate&&n.scale===e.scale&&n.originPoint===e.originPoint}class M1{constructor(){this.members=[]}add(e){ap(this.members,e),e.scheduleRender()}remove(e){if(lp(this.members,e),e===this.prevLead&&(this.prevLead=void 0),e===this.lead){const t=this.members[this.members.length-1];t&&this.promote(t)}}relegate(e){const t=this.members.findIndex(o=>e===o);if(t===0)return!1;let r;for(let o=t;o>=0;o--){const l=this.members[o];if(l.isPresent!==!1){r=l;break}}return r?(this.promote(r),!0):!1}promote(e,t){const r=this.lead;if(e!==r&&(this.prevLead=r,this.lead=e,e.show(),r)){r.instance&&r.scheduleRender(),e.scheduleRender(),e.resumeFrom=r,t&&(e.resumeFrom.preserveOpacity=!0),r.snapshot&&(e.snapshot=r.snapshot,e.snapshot.latestValues=r.animationValues||r.latestValues),e.root&&e.root.isUpdating&&(e.isLayoutDirty=!0);const{crossfade:o}=e.options;o===!1&&r.hide()}}exitAnimationComplete(){this.members.forEach(e=>{const{options:t,resumingFrom:r}=e;t.onExitComplete&&t.onExitComplete(),r&&r.options.onExitComplete&&r.options.onExitComplete()})}scheduleRender(){this.members.forEach(e=>{e.instance&&e.scheduleRender(!1)})}removeLeadSnapshot(){this.lead&&this.lead.snapshot&&(this.lead.snapshot=void 0)}}function E1(n,e,t){let r="";const o=n.x.translate/e.x,l=n.y.translate/e.y,u=(t==null?void 0:t.z)||0;if((o||l||u)&&(r=`translate3d(${o}px, ${l}px, ${u}px) `),(e.x!==1||e.y!==1)&&(r+=`scale(${1/e.x}, ${1/e.y}) `),t){const{transformPerspective:d,rotate:m,rotateX:g,rotateY:v,skewX:x,skewY:M}=t;d&&(r=`perspective(${d}px) ${r}`),m&&(r+=`rotate(${m}deg) `),g&&(r+=`rotateX(${g}deg) `),v&&(r+=`rotateY(${v}deg) `),x&&(r+=`skewX(${x}deg) `),M&&(r+=`skewY(${M}deg) `)}const c=n.x.scale*e.x,h=n.y.scale*e.y;return(c!==1||h!==1)&&(r+=`scale(${c}, ${h})`),r||"none"}const xs={type:"projectionFrame",totalNodes:0,resolvedTargetDeltas:0,recalculatedProjection:0},ba=typeof window<"u"&&window.MotionDebug!==void 0,nh=["","X","Y","Z"],T1={visibility:"hidden"},x0=1e3;let w1=0;function ih(n,e,t,r){const{latestValues:o}=e;o[n]&&(t[n]=o[n],e.setStaticValue(n,0),r&&(r[n]=0))}function dx(n){if(n.hasCheckedOptimisedAppear=!0,n.root===n)return;const{visualElement:e}=n.options;if(!e)return;const t=gy(e);if(window.MotionHasOptimisedAnimation(t,"transform")){const{layout:o,layoutId:l}=n.options;window.MotionCancelOptimisedAnimation(t,"transform",Bt,!(o||l))}const{parent:r}=n;r&&!r.hasCheckedOptimisedAppear&&dx(r)}function px({attachResizeListener:n,defaultParent:e,measureScroll:t,checkIsScrollRoot:r,resetTransform:o}){return class{constructor(u={},c=e==null?void 0:e()){this.id=w1++,this.animationId=0,this.children=new Set,this.options={},this.isTreeAnimating=!1,this.isAnimationBlocked=!1,this.isLayoutDirty=!1,this.isProjectionDirty=!1,this.isSharedProjectionDirty=!1,this.isTransformDirty=!1,this.updateManuallyBlocked=!1,this.updateBlockedByResize=!1,this.isUpdating=!1,this.isSVG=!1,this.needsReset=!1,this.shouldResetTransform=!1,this.hasCheckedOptimisedAppear=!1,this.treeScale={x:1,y:1},this.eventHandlers=new Map,this.hasTreeAnimated=!1,this.updateScheduled=!1,this.scheduleUpdate=()=>this.update(),this.projectionUpdateScheduled=!1,this.checkUpdateFailed=()=>{this.isUpdating&&(this.isUpdating=!1,this.clearAllSnapshots())},this.updateProjection=()=>{this.projectionUpdateScheduled=!1,ba&&(xs.totalNodes=xs.resolvedTargetDeltas=xs.recalculatedProjection=0),this.nodes.forEach(R1),this.nodes.forEach(I1),this.nodes.forEach(N1),this.nodes.forEach(P1),ba&&window.MotionDebug.record(xs)},this.resolvedRelativeTargetAt=0,this.hasProjected=!1,this.isVisible=!0,this.animationProgress=0,this.sharedNodes=new Map,this.latestValues=u,this.root=c?c.root||c:this,this.path=c?[...c.path,c]:[],this.parent=c,this.depth=c?c.depth+1:0;for(let h=0;h<this.path.length;h++)this.path[h].shouldResetTransform=!0;this.root===this&&(this.nodes=new h1)}addEventListener(u,c){return this.eventHandlers.has(u)||this.eventHandlers.set(u,new up),this.eventHandlers.get(u).add(c)}notifyListeners(u,...c){const h=this.eventHandlers.get(u);h&&h.notify(...c)}hasListeners(u){return this.eventHandlers.has(u)}mount(u,c=this.root.hasTreeAnimated){if(this.instance)return;this.isSVG=c1(u),this.instance=u;const{layoutId:h,layout:d,visualElement:m}=this.options;if(m&&!m.current&&m.mount(u),this.root.nodes.add(this),this.parent&&this.parent.children.add(this),c&&(d||h)&&(this.isLayoutDirty=!0),n){let g;const v=()=>this.root.updateBlockedByResize=!1;n(u,()=>{this.root.updateBlockedByResize=!0,g&&g(),g=d1(v,250),Ou.hasAnimatedSinceResize&&(Ou.hasAnimatedSinceResize=!1,this.nodes.forEach(M0))})}h&&this.root.registerSharedNode(h,this),this.options.animate!==!1&&m&&(h||d)&&this.addEventListener("didUpdate",({delta:g,hasLayoutChanged:v,hasRelativeTargetChanged:x,layout:M})=>{if(this.isTreeAnimationBlocked()){this.target=void 0,this.relativeTarget=void 0;return}const E=this.options.transition||m.getDefaultTransition()||B1,{onLayoutAnimationStart:S,onLayoutAnimationComplete:y}=m.getProps(),D=!this.targetLayout||!hx(this.targetLayout,M)||x,C=!v&&x;if(this.options.layoutRoot||this.resumeFrom&&this.resumeFrom.instance||C||v&&(D||!this.currentAnimation)){this.resumeFrom&&(this.resumingFrom=this.resumeFrom,this.resumingFrom.resumingFrom=void 0),this.setAnimationOrigin(g,C);const w={...op(E,"layout"),onPlay:S,onComplete:y};(m.shouldReduceMotion||this.options.layoutRoot)&&(w.delay=0,w.type=!1),this.startAnimation(w)}else v||M0(this),this.isLead()&&this.options.onExitComplete&&this.options.onExitComplete();this.targetLayout=M})}unmount(){this.options.layoutId&&this.willUpdate(),this.root.nodes.remove(this);const u=this.getStack();u&&u.remove(this),this.parent&&this.parent.children.delete(this),this.instance=void 0,Yr(this.updateProjection)}blockUpdate(){this.updateManuallyBlocked=!0}unblockUpdate(){this.updateManuallyBlocked=!1}isUpdateBlocked(){return this.updateManuallyBlocked||this.updateBlockedByResize}isTreeAnimationBlocked(){return this.isAnimationBlocked||this.parent&&this.parent.isTreeAnimationBlocked()||!1}startUpdate(){this.isUpdateBlocked()||(this.isUpdating=!0,this.nodes&&this.nodes.forEach(U1),this.animationId++)}getTransformTemplate(){const{visualElement:u}=this.options;return u&&u.getProps().transformTemplate}willUpdate(u=!0){if(this.root.hasTreeAnimated=!0,this.root.isUpdateBlocked()){this.options.onExitComplete&&this.options.onExitComplete();return}if(window.MotionCancelOptimisedAnimation&&!this.hasCheckedOptimisedAppear&&dx(this),!this.root.isUpdating&&this.root.startUpdate(),this.isLayoutDirty)return;this.isLayoutDirty=!0;for(let m=0;m<this.path.length;m++){const g=this.path[m];g.shouldResetTransform=!0,g.updateScroll("snapshot"),g.options.layoutRoot&&g.willUpdate(!1)}const{layoutId:c,layout:h}=this.options;if(c===void 0&&!h)return;const d=this.getTransformTemplate();this.prevTransformTemplateValue=d?d(this.latestValues,""):void 0,this.updateSnapshot(),u&&this.notifyListeners("willUpdate")}update(){if(this.updateScheduled=!1,this.isUpdateBlocked()){this.unblockUpdate(),this.clearAllSnapshots(),this.nodes.forEach(S0);return}this.isUpdating||this.nodes.forEach(D1),this.isUpdating=!1,this.nodes.forEach(L1),this.nodes.forEach(A1),this.nodes.forEach(C1),this.clearAllSnapshots();const c=Oi.now();dn.delta=hr(0,1e3/60,c-dn.timestamp),dn.timestamp=c,dn.isProcessing=!0,qf.update.process(dn),qf.preRender.process(dn),qf.render.process(dn),dn.isProcessing=!1}didUpdate(){this.updateScheduled||(this.updateScheduled=!0,$d.read(this.scheduleUpdate))}clearAllSnapshots(){this.nodes.forEach(b1),this.sharedNodes.forEach(F1)}scheduleUpdateProjection(){this.projectionUpdateScheduled||(this.projectionUpdateScheduled=!0,Bt.preRender(this.updateProjection,!1,!0))}scheduleCheckAfterUnmount(){Bt.postRender(()=>{this.isLayoutDirty?this.root.didUpdate():this.root.checkUpdateFailed()})}updateSnapshot(){this.snapshot||!this.instance||(this.snapshot=this.measure())}updateLayout(){if(!this.instance||(this.updateScroll(),!(this.options.alwaysMeasureLayout&&this.isLead())&&!this.isLayoutDirty))return;if(this.resumeFrom&&!this.resumeFrom.instance)for(let h=0;h<this.path.length;h++)this.path[h].updateScroll();const u=this.layout;this.layout=this.measure(!1),this.layoutCorrected=qt(),this.isLayoutDirty=!1,this.projectionDelta=void 0,this.notifyListeners("measure",this.layout.layoutBox);const{visualElement:c}=this.options;c&&c.notify("LayoutMeasure",this.layout.layoutBox,u?u.layoutBox:void 0)}updateScroll(u="measure"){let c=!!(this.options.layoutScroll&&this.instance);if(this.scroll&&this.scroll.animationId===this.root.animationId&&this.scroll.phase===u&&(c=!1),c){const h=r(this.instance);this.scroll={animationId:this.root.animationId,phase:u,isRoot:h,offset:t(this.instance),wasRoot:this.scroll?this.scroll.isRoot:h}}}resetTransform(){if(!o)return;const u=this.isLayoutDirty||this.shouldResetTransform||this.options.alwaysMeasureLayout,c=this.projectionDelta&&!fx(this.projectionDelta),h=this.getTransformTemplate(),d=h?h(this.latestValues,""):void 0,m=d!==this.prevTransformTemplateValue;u&&(c||ys(this.latestValues)||m)&&(o(this.instance,d),this.shouldResetTransform=!1,this.scheduleRender())}measure(u=!0){const c=this.measurePageBox();let h=this.removeElementScroll(c);return u&&(h=this.removeTransform(h)),z1(h),{animationId:this.root.animationId,measuredBox:c,layoutBox:h,latestValues:{},source:this.id}}measurePageBox(){var u;const{visualElement:c}=this.options;if(!c)return qt();const h=c.measureViewportBox();if(!(((u=this.scroll)===null||u===void 0?void 0:u.wasRoot)||this.path.some(V1))){const{scroll:m}=this.root;m&&(Eo(h.x,m.offset.x),Eo(h.y,m.offset.y))}return h}removeElementScroll(u){var c;const h=qt();if(li(h,u),!((c=this.scroll)===null||c===void 0)&&c.wasRoot)return h;for(let d=0;d<this.path.length;d++){const m=this.path[d],{scroll:g,options:v}=m;m!==this.root&&g&&v.layoutScroll&&(g.wasRoot&&li(h,u),Eo(h.x,g.offset.x),Eo(h.y,g.offset.y))}return h}applyTransform(u,c=!1){const h=qt();li(h,u);for(let d=0;d<this.path.length;d++){const m=this.path[d];!c&&m.options.layoutScroll&&m.scroll&&m!==m.root&&To(h,{x:-m.scroll.offset.x,y:-m.scroll.offset.y}),ys(m.latestValues)&&To(h,m.latestValues)}return ys(this.latestValues)&&To(h,this.latestValues),h}removeTransform(u){const c=qt();li(c,u);for(let h=0;h<this.path.length;h++){const d=this.path[h];if(!d.instance||!ys(d.latestValues))continue;Qh(d.latestValues)&&d.updateSnapshot();const m=qt(),g=d.measurePageBox();li(m,g),p0(c,d.latestValues,d.snapshot?d.snapshot.layoutBox:void 0,m)}return ys(this.latestValues)&&p0(c,this.latestValues),c}setTargetDelta(u){this.targetDelta=u,this.root.scheduleUpdateProjection(),this.isProjectionDirty=!0}setOptions(u){this.options={...this.options,...u,crossfade:u.crossfade!==void 0?u.crossfade:!0}}clearMeasurements(){this.scroll=void 0,this.layout=void 0,this.snapshot=void 0,this.prevTransformTemplateValue=void 0,this.targetDelta=void 0,this.target=void 0,this.isLayoutDirty=!1}forceRelativeParentToResolveTarget(){this.relativeParent&&this.relativeParent.resolvedRelativeTargetAt!==dn.timestamp&&this.relativeParent.resolveTargetDelta(!0)}resolveTargetDelta(u=!1){var c;const h=this.getLead();this.isProjectionDirty||(this.isProjectionDirty=h.isProjectionDirty),this.isTransformDirty||(this.isTransformDirty=h.isTransformDirty),this.isSharedProjectionDirty||(this.isSharedProjectionDirty=h.isSharedProjectionDirty);const d=!!this.resumingFrom||this!==h;if(!(u||d&&this.isSharedProjectionDirty||this.isProjectionDirty||!((c=this.parent)===null||c===void 0)&&c.isProjectionDirty||this.attemptToResolveRelativeTarget||this.root.updateBlockedByResize))return;const{layout:g,layoutId:v}=this.options;if(!(!this.layout||!(g||v))){if(this.resolvedRelativeTargetAt=dn.timestamp,!this.targetDelta&&!this.relativeTarget){const x=this.getClosestProjectingParent();x&&x.layout&&this.animationProgress!==1?(this.relativeParent=x,this.forceRelativeParentToResolveTarget(),this.relativeTarget=qt(),this.relativeTargetOrigin=qt(),Oa(this.relativeTargetOrigin,this.layout.layoutBox,x.layout.layoutBox),li(this.relativeTarget,this.relativeTargetOrigin)):this.relativeParent=this.relativeTarget=void 0}if(!(!this.relativeTarget&&!this.targetDelta)){if(this.target||(this.target=qt(),this.targetWithTransforms=qt()),this.relativeTarget&&this.relativeTargetOrigin&&this.relativeParent&&this.relativeParent.target?(this.forceRelativeParentToResolveTarget(),Ww(this.target,this.relativeTarget,this.relativeParent.target)):this.targetDelta?(this.resumingFrom?this.target=this.applyTransform(this.layout.layoutBox):li(this.target,this.layout.layoutBox),sx(this.target,this.targetDelta)):li(this.target,this.layout.layoutBox),this.attemptToResolveRelativeTarget){this.attemptToResolveRelativeTarget=!1;const x=this.getClosestProjectingParent();x&&!!x.resumingFrom==!!this.resumingFrom&&!x.options.layoutScroll&&x.target&&this.animationProgress!==1?(this.relativeParent=x,this.forceRelativeParentToResolveTarget(),this.relativeTarget=qt(),this.relativeTargetOrigin=qt(),Oa(this.relativeTargetOrigin,this.target,x.target),li(this.relativeTarget,this.relativeTargetOrigin)):this.relativeParent=this.relativeTarget=void 0}ba&&xs.resolvedTargetDeltas++}}}getClosestProjectingParent(){if(!(!this.parent||Qh(this.parent.latestValues)||rx(this.parent.latestValues)))return this.parent.isProjecting()?this.parent:this.parent.getClosestProjectingParent()}isProjecting(){return!!((this.relativeTarget||this.targetDelta||this.options.layoutRoot)&&this.layout)}calcProjection(){var u;const c=this.getLead(),h=!!this.resumingFrom||this!==c;let d=!0;if((this.isProjectionDirty||!((u=this.parent)===null||u===void 0)&&u.isProjectionDirty)&&(d=!1),h&&(this.isSharedProjectionDirty||this.isTransformDirty)&&(d=!1),this.resolvedRelativeTargetAt===dn.timestamp&&(d=!1),d)return;const{layout:m,layoutId:g}=this.options;if(this.isTreeAnimating=!!(this.parent&&this.parent.isTreeAnimating||this.currentAnimation||this.pendingAnimation),this.isTreeAnimating||(this.targetDelta=this.relativeTarget=void 0),!this.layout||!(m||g))return;li(this.layoutCorrected,this.layout.layoutBox);const v=this.treeScale.x,x=this.treeScale.y;Jw(this.layoutCorrected,this.treeScale,this.path,h),c.layout&&!c.target&&(this.treeScale.x!==1||this.treeScale.y!==1)&&(c.target=c.layout.layoutBox,c.targetWithTransforms=qt());const{target:M}=c;if(!M){this.prevProjectionDelta&&(this.createProjectionDeltas(),this.scheduleRender());return}!this.projectionDelta||!this.prevProjectionDelta?this.createProjectionDeltas():(f0(this.prevProjectionDelta.x,this.projectionDelta.x),f0(this.prevProjectionDelta.y,this.projectionDelta.y)),Fa(this.projectionDelta,this.layoutCorrected,M,this.latestValues),(this.treeScale.x!==v||this.treeScale.y!==x||!y0(this.projectionDelta.x,this.prevProjectionDelta.x)||!y0(this.projectionDelta.y,this.prevProjectionDelta.y))&&(this.hasProjected=!0,this.scheduleRender(),this.notifyListeners("projectionUpdate",M)),ba&&xs.recalculatedProjection++}hide(){this.isVisible=!1}show(){this.isVisible=!0}scheduleRender(u=!0){var c;if((c=this.options.visualElement)===null||c===void 0||c.scheduleRender(),u){const h=this.getStack();h&&h.scheduleRender()}this.resumingFrom&&!this.resumingFrom.instance&&(this.resumingFrom=void 0)}createProjectionDeltas(){this.prevProjectionDelta=Mo(),this.projectionDelta=Mo(),this.projectionDeltaWithTransform=Mo()}setAnimationOrigin(u,c=!1){const h=this.snapshot,d=h?h.latestValues:{},m={...this.latestValues},g=Mo();(!this.relativeParent||!this.relativeParent.options.layoutRoot)&&(this.relativeTarget=this.relativeTargetOrigin=void 0),this.attemptToResolveRelativeTarget=!c;const v=qt(),x=h?h.source:void 0,M=this.layout?this.layout.source:void 0,E=x!==M,S=this.getStack(),y=!S||S.members.length<=1,D=!!(E&&!y&&this.options.crossfade===!0&&!this.path.some(k1));this.animationProgress=0;let C;this.mixTargetDelta=w=>{const B=w/1e3;E0(g.x,u.x,B),E0(g.y,u.y,B),this.setTargetDelta(g),this.relativeTarget&&this.relativeTargetOrigin&&this.layout&&this.relativeParent&&this.relativeParent.layout&&(Oa(v,this.layout.layoutBox,this.relativeParent.layout.layoutBox),O1(this.relativeTarget,this.relativeTargetOrigin,v,B),C&&S1(this.relativeTarget,C)&&(this.isProjectionDirty=!1),C||(C=qt()),li(C,this.relativeTarget)),E&&(this.animationValues=m,m1(m,d,this.latestValues,B,D,y)),this.root.scheduleUpdateProjection(),this.scheduleRender(),this.animationProgress=B},this.mixTargetDelta(this.options.layoutRoot?1e3:0)}startAnimation(u){this.notifyListeners("animationStart"),this.currentAnimation&&this.currentAnimation.stop(),this.resumingFrom&&this.resumingFrom.currentAnimation&&this.resumingFrom.currentAnimation.stop(),this.pendingAnimation&&(Yr(this.pendingAnimation),this.pendingAnimation=void 0),this.pendingAnimation=Bt.update(()=>{Ou.hasAnimatedSinceResize=!0,this.currentAnimation=u1(0,x0,{...u,onUpdate:c=>{this.mixTargetDelta(c),u.onUpdate&&u.onUpdate(c)},onComplete:()=>{u.onComplete&&u.onComplete(),this.completeAnimation()}}),this.resumingFrom&&(this.resumingFrom.currentAnimation=this.currentAnimation),this.pendingAnimation=void 0})}completeAnimation(){this.resumingFrom&&(this.resumingFrom.currentAnimation=void 0,this.resumingFrom.preserveOpacity=void 0);const u=this.getStack();u&&u.exitAnimationComplete(),this.resumingFrom=this.currentAnimation=this.animationValues=void 0,this.notifyListeners("animationComplete")}finishAnimation(){this.currentAnimation&&(this.mixTargetDelta&&this.mixTargetDelta(x0),this.currentAnimation.stop()),this.completeAnimation()}applyTransformsToTarget(){const u=this.getLead();let{targetWithTransforms:c,target:h,layout:d,latestValues:m}=u;if(!(!c||!h||!d)){if(this!==u&&this.layout&&d&&mx(this.options.animationType,this.layout.layoutBox,d.layoutBox)){h=this.target||qt();const g=Jn(this.layout.layoutBox.x);h.x.min=u.target.x.min,h.x.max=h.x.min+g;const v=Jn(this.layout.layoutBox.y);h.y.min=u.target.y.min,h.y.max=h.y.min+v}li(c,h),To(c,m),Fa(this.projectionDeltaWithTransform,this.layoutCorrected,c,m)}}registerSharedNode(u,c){this.sharedNodes.has(u)||this.sharedNodes.set(u,new M1),this.sharedNodes.get(u).add(c);const d=c.options.initialPromotionConfig;c.promote({transition:d?d.transition:void 0,preserveFollowOpacity:d&&d.shouldPreserveFollowOpacity?d.shouldPreserveFollowOpacity(c):void 0})}isLead(){const u=this.getStack();return u?u.lead===this:!0}getLead(){var u;const{layoutId:c}=this.options;return c?((u=this.getStack())===null||u===void 0?void 0:u.lead)||this:this}getPrevLead(){var u;const{layoutId:c}=this.options;return c?(u=this.getStack())===null||u===void 0?void 0:u.prevLead:void 0}getStack(){const{layoutId:u}=this.options;if(u)return this.root.sharedNodes.get(u)}promote({needsReset:u,transition:c,preserveFollowOpacity:h}={}){const d=this.getStack();d&&d.promote(this,h),u&&(this.projectionDelta=void 0,this.needsReset=!0),c&&this.setOptions({transition:c})}relegate(){const u=this.getStack();return u?u.relegate(this):!1}resetSkewAndRotation(){const{visualElement:u}=this.options;if(!u)return;let c=!1;const{latestValues:h}=u;if((h.z||h.rotate||h.rotateX||h.rotateY||h.rotateZ||h.skewX||h.skewY)&&(c=!0),!c)return;const d={};h.z&&ih("z",u,d,this.animationValues);for(let m=0;m<nh.length;m++)ih(`rotate${nh[m]}`,u,d,this.animationValues),ih(`skew${nh[m]}`,u,d,this.animationValues);u.render();for(const m in d)u.setStaticValue(m,d[m]),this.animationValues&&(this.animationValues[m]=d[m]);u.scheduleRender()}getProjectionStyles(u){var c,h;if(!this.instance||this.isSVG)return;if(!this.isVisible)return T1;const d={visibility:""},m=this.getTransformTemplate();if(this.needsReset)return this.needsReset=!1,d.opacity="",d.pointerEvents=Uu(u==null?void 0:u.pointerEvents)||"",d.transform=m?m(this.latestValues,""):"none",d;const g=this.getLead();if(!this.projectionDelta||!this.layout||!g.target){const E={};return this.options.layoutId&&(E.opacity=this.latestValues.opacity!==void 0?this.latestValues.opacity:1,E.pointerEvents=Uu(u==null?void 0:u.pointerEvents)||""),this.hasProjected&&!ys(this.latestValues)&&(E.transform=m?m({},""):"none",this.hasProjected=!1),E}const v=g.animationValues||g.latestValues;this.applyTransformsToTarget(),d.transform=E1(this.projectionDeltaWithTransform,this.treeScale,v),m&&(d.transform=m(v,d.transform));const{x,y:M}=this.projectionDelta;d.transformOrigin=`${x.origin*100}% ${M.origin*100}% 0`,g.animationValues?d.opacity=g===this?(h=(c=v.opacity)!==null&&c!==void 0?c:this.latestValues.opacity)!==null&&h!==void 0?h:1:this.preserveOpacity?this.latestValues.opacity:v.opacityExit:d.opacity=g===this?v.opacity!==void 0?v.opacity:"":v.opacityExit!==void 0?v.opacityExit:0;for(const E in ju){if(v[E]===void 0)continue;const{correct:S,applyTo:y}=ju[E],D=d.transform==="none"?v[E]:S(v[E],g);if(y){const C=y.length;for(let w=0;w<C;w++)d[y[w]]=D}else d[E]=D}return this.options.layoutId&&(d.pointerEvents=g===this?Uu(u==null?void 0:u.pointerEvents)||"":"none"),d}clearSnapshot(){this.resumeFrom=this.snapshot=void 0}resetTree(){this.root.nodes.forEach(u=>{var c;return(c=u.currentAnimation)===null||c===void 0?void 0:c.stop()}),this.root.nodes.forEach(S0),this.root.sharedNodes.clear()}}}function A1(n){n.updateLayout()}function C1(n){var e;const t=((e=n.resumeFrom)===null||e===void 0?void 0:e.snapshot)||n.snapshot;if(n.isLead()&&n.layout&&t&&n.hasListeners("didUpdate")){const{layoutBox:r,measuredBox:o}=n.layout,{animationType:l}=n.options,u=t.source!==n.layout.source;l==="size"?ci(g=>{const v=u?t.measuredBox[g]:t.layoutBox[g],x=Jn(v);v.min=r[g].min,v.max=v.min+x}):mx(l,t.layoutBox,r)&&ci(g=>{const v=u?t.measuredBox[g]:t.layoutBox[g],x=Jn(r[g]);v.max=v.min+x,n.relativeTarget&&!n.currentAnimation&&(n.isProjectionDirty=!0,n.relativeTarget[g].max=n.relativeTarget[g].min+x)});const c=Mo();Fa(c,r,t.layoutBox);const h=Mo();u?Fa(h,n.applyTransform(o,!0),t.measuredBox):Fa(h,r,t.layoutBox);const d=!fx(c);let m=!1;if(!n.resumeFrom){const g=n.getClosestProjectingParent();if(g&&!g.resumeFrom){const{snapshot:v,layout:x}=g;if(v&&x){const M=qt();Oa(M,t.layoutBox,v.layoutBox);const E=qt();Oa(E,r,x.layoutBox),hx(M,E)||(m=!0),g.options.layoutRoot&&(n.relativeTarget=E,n.relativeTargetOrigin=M,n.relativeParent=g)}}}n.notifyListeners("didUpdate",{layout:r,snapshot:t,delta:h,layoutDelta:c,hasLayoutChanged:d,hasRelativeTargetChanged:m})}else if(n.isLead()){const{onExitComplete:r}=n.options;r&&r()}n.options.transition=void 0}function R1(n){ba&&xs.totalNodes++,n.parent&&(n.isProjecting()||(n.isProjectionDirty=n.parent.isProjectionDirty),n.isSharedProjectionDirty||(n.isSharedProjectionDirty=!!(n.isProjectionDirty||n.parent.isProjectionDirty||n.parent.isSharedProjectionDirty)),n.isTransformDirty||(n.isTransformDirty=n.parent.isTransformDirty))}function P1(n){n.isProjectionDirty=n.isSharedProjectionDirty=n.isTransformDirty=!1}function b1(n){n.clearSnapshot()}function S0(n){n.clearMeasurements()}function D1(n){n.isLayoutDirty=!1}function L1(n){const{visualElement:e}=n.options;e&&e.getProps().onBeforeLayoutMeasure&&e.notify("BeforeLayoutMeasure"),n.resetTransform()}function M0(n){n.finishAnimation(),n.targetDelta=n.relativeTarget=n.target=void 0,n.isProjectionDirty=!0}function I1(n){n.resolveTargetDelta()}function N1(n){n.calcProjection()}function U1(n){n.resetSkewAndRotation()}function F1(n){n.removeLeadSnapshot()}function E0(n,e,t){n.translate=Wt(e.translate,0,t),n.scale=Wt(e.scale,1,t),n.origin=e.origin,n.originPoint=e.originPoint}function T0(n,e,t,r){n.min=Wt(e.min,t.min,r),n.max=Wt(e.max,t.max,r)}function O1(n,e,t,r){T0(n.x,e.x,t.x,r),T0(n.y,e.y,t.y,r)}function k1(n){return n.animationValues&&n.animationValues.opacityExit!==void 0}const B1={duration:.45,ease:[.4,0,.1,1]},w0=n=>typeof navigator<"u"&&navigator.userAgent&&navigator.userAgent.toLowerCase().includes(n),A0=w0("applewebkit/")&&!w0("chrome/")?Math.round:Qn;function C0(n){n.min=A0(n.min),n.max=A0(n.max)}function z1(n){C0(n.x),C0(n.y)}function mx(n,e,t){return n==="position"||n==="preserve-aspect"&&!Gw(_0(e),_0(t),.2)}function V1(n){var e;return n!==n.root&&((e=n.scroll)===null||e===void 0?void 0:e.wasRoot)}const H1=px({attachResizeListener:(n,e)=>Wa(n,"resize",e),measureScroll:()=>({x:document.documentElement.scrollLeft||document.body.scrollLeft,y:document.documentElement.scrollTop||document.body.scrollTop}),checkIsScrollRoot:()=>!0}),rh={current:void 0},gx=px({measureScroll:n=>({x:n.scrollLeft,y:n.scrollTop}),defaultParent:()=>{if(!rh.current){const n=new H1({});n.mount(window),n.setOptions({layoutScroll:!0}),rh.current=n}return rh.current},resetTransform:(n,e)=>{n.style.transform=e!==void 0?e:"none"},checkIsScrollRoot:n=>window.getComputedStyle(n).position==="fixed"}),G1={pan:{Feature:s1},drag:{Feature:r1,ProjectionNode:gx,MeasureLayout:lx}};function W1(n,e,t){var r;if(n instanceof Element)return[n];if(typeof n=="string"){let o=document;const l=(r=void 0)!==null&&r!==void 0?r:o.querySelectorAll(n);return l?Array.from(l):[]}return Array.from(n)}function vx(n,e){const t=W1(n),r=new AbortController,o={passive:!0,...e,signal:r.signal};return[t,o,()=>r.abort()]}function R0(n){return e=>{e.pointerType==="touch"||Qy()||n(e)}}function j1(n,e,t={}){const[r,o,l]=vx(n,t),u=R0(c=>{const{target:h}=c,d=e(c);if(typeof d!="function"||!h)return;const m=R0(g=>{d(g),h.removeEventListener("pointerleave",m)});h.addEventListener("pointerleave",m,o)});return r.forEach(c=>{c.addEventListener("pointerenter",u,o)}),l}function P0(n,e,t){const{props:r}=n;n.animationState&&r.whileHover&&n.animationState.setActive("whileHover",t==="Start");const o="onHover"+t,l=r[o];l&&Bt.postRender(()=>l(e,Qa(e)))}class X1 extends Zr{mount(){const{current:e}=this.node;e&&(this.unmount=j1(e,t=>(P0(this.node,t,"Start"),r=>P0(this.node,r,"End"))))}unmount(){}}class Y1 extends Zr{constructor(){super(...arguments),this.isActive=!1}onFocus(){let e=!1;try{e=this.node.current.matches(":focus-visible")}catch{e=!0}!e||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!0),this.isActive=!0)}onBlur(){!this.isActive||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!1),this.isActive=!1)}mount(){this.unmount=Za(Wa(this.node.current,"focus",()=>this.onFocus()),Wa(this.node.current,"blur",()=>this.onBlur()))}unmount(){}}const _x=(n,e)=>e?n===e?!0:_x(n,e.parentElement):!1,q1=new Set(["BUTTON","INPUT","SELECT","TEXTAREA","A"]);function K1(n){return q1.has(n.tagName)||n.tabIndex!==-1}const Da=new WeakSet;function b0(n){return e=>{e.key==="Enter"&&n(e)}}function sh(n,e){n.dispatchEvent(new PointerEvent("pointer"+e,{isPrimary:!0,bubbles:!0}))}const $1=(n,e)=>{const t=n.currentTarget;if(!t)return;const r=b0(()=>{if(Da.has(t))return;sh(t,"down");const o=b0(()=>{sh(t,"up")}),l=()=>sh(t,"cancel");t.addEventListener("keyup",o,e),t.addEventListener("blur",l,e)});t.addEventListener("keydown",r,e),t.addEventListener("blur",()=>t.removeEventListener("keydown",r),e)};function D0(n){return Mp(n)&&!Qy()}function Z1(n,e,t={}){const[r,o,l]=vx(n,t),u=c=>{const h=c.currentTarget;if(!D0(c)||Da.has(h))return;Da.add(h);const d=e(c),m=(x,M)=>{window.removeEventListener("pointerup",g),window.removeEventListener("pointercancel",v),!(!D0(x)||!Da.has(h))&&(Da.delete(h),typeof d=="function"&&d(x,{success:M}))},g=x=>{m(x,t.useGlobalTarget||_x(h,x.target))},v=x=>{m(x,!1)};window.addEventListener("pointerup",g,o),window.addEventListener("pointercancel",v,o)};return r.forEach(c=>{!K1(c)&&c.getAttribute("tabindex")===null&&(c.tabIndex=0),(t.useGlobalTarget?window:c).addEventListener("pointerdown",u,o),c.addEventListener("focus",d=>$1(d,o),o)}),l}function L0(n,e,t){const{props:r}=n;n.animationState&&r.whileTap&&n.animationState.setActive("whileTap",t==="Start");const o="onTap"+(t==="End"?"":t),l=r[o];l&&Bt.postRender(()=>l(e,Qa(e)))}class Q1 extends Zr{mount(){const{current:e}=this.node;e&&(this.unmount=Z1(e,t=>(L0(this.node,t,"Start"),(r,{success:o})=>L0(this.node,r,o?"End":"Cancel")),{useGlobalTarget:this.node.props.globalTapTarget}))}unmount(){}}const ed=new WeakMap,oh=new WeakMap,J1=n=>{const e=ed.get(n.target);e&&e(n)},eA=n=>{n.forEach(J1)};function tA({root:n,...e}){const t=n||document;oh.has(t)||oh.set(t,{});const r=oh.get(t),o=JSON.stringify(e);return r[o]||(r[o]=new IntersectionObserver(eA,{root:n,...e})),r[o]}function nA(n,e,t){const r=tA(e);return ed.set(n,t),r.observe(n),()=>{ed.delete(n),r.unobserve(n)}}const iA={some:0,all:1};class rA extends Zr{constructor(){super(...arguments),this.hasEnteredView=!1,this.isInView=!1}startObserver(){this.unmount();const{viewport:e={}}=this.node.getProps(),{root:t,margin:r,amount:o="some",once:l}=e,u={root:t?t.current:void 0,rootMargin:r,threshold:typeof o=="number"?o:iA[o]},c=h=>{const{isIntersecting:d}=h;if(this.isInView===d||(this.isInView=d,l&&!d&&this.hasEnteredView))return;d&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive("whileInView",d);const{onViewportEnter:m,onViewportLeave:g}=this.node.getProps(),v=d?m:g;v&&v(h)};return nA(this.node.current,u,c)}mount(){this.startObserver()}update(){if(typeof IntersectionObserver>"u")return;const{props:e,prevProps:t}=this.node;["amount","margin","root"].some(sA(e,t))&&this.startObserver()}unmount(){}}function sA({viewport:n={}},{viewport:e={}}={}){return t=>n[t]!==e[t]}const oA={inView:{Feature:rA},tap:{Feature:Q1},focus:{Feature:Y1},hover:{Feature:X1}},aA={layout:{ProjectionNode:gx,MeasureLayout:lx}},td={current:null},yx={current:!1};function lA(){if(yx.current=!0,!!Xd)if(window.matchMedia){const n=window.matchMedia("(prefers-reduced-motion)"),e=()=>td.current=n.matches;n.addListener(e),e()}else td.current=!1}const uA=[...zy,Mn,qr],cA=n=>uA.find(By(n)),I0=new WeakMap;function fA(n,e,t){for(const r in e){const o=e[r],l=t[r];if(Tn(o))n.addValue(r,o);else if(Tn(l))n.addValue(r,Ha(o,{owner:n}));else if(l!==o)if(n.hasValue(r)){const u=n.getValue(r);u.liveStyle===!0?u.jump(o):u.hasAnimated||u.set(o)}else{const u=n.getStaticValue(r);n.addValue(r,Ha(u!==void 0?u:o,{owner:n}))}}for(const r in t)e[r]===void 0&&n.removeValue(r);return e}const N0=["AnimationStart","AnimationComplete","Update","BeforeLayoutMeasure","LayoutMeasure","LayoutAnimationStart","LayoutAnimationComplete"];class hA{scrapeMotionValuesFromProps(e,t,r){return{}}constructor({parent:e,props:t,presenceContext:r,reducedMotionConfig:o,blockInitialAnimation:l,visualState:u},c={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.values=new Map,this.KeyframeResolver=_p,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify("Update",this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.renderScheduledAt=0,this.scheduleRender=()=>{const x=Oi.now();this.renderScheduledAt<x&&(this.renderScheduledAt=x,Bt.render(this.render,!1,!0))};const{latestValues:h,renderState:d,onUpdate:m}=u;this.onUpdate=m,this.latestValues=h,this.baseTarget={...h},this.initialValues=t.initial?{...h}:{},this.renderState=d,this.parent=e,this.props=t,this.presenceContext=r,this.depth=e?e.depth+1:0,this.reducedMotionConfig=o,this.options=c,this.blockInitialAnimation=!!l,this.isControllingVariants=rc(t),this.isVariantNode=Q_(t),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(e&&e.current);const{willChange:g,...v}=this.scrapeMotionValuesFromProps(t,{},this);for(const x in v){const M=v[x];h[x]!==void 0&&Tn(M)&&M.set(h[x],!1)}}mount(e){this.current=e,I0.set(e,this),this.projection&&!this.projection.instance&&this.projection.mount(e),this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),this.values.forEach((t,r)=>this.bindToMotionValue(r,t)),yx.current||lA(),this.shouldReduceMotion=this.reducedMotionConfig==="never"?!1:this.reducedMotionConfig==="always"?!0:td.current,this.parent&&this.parent.children.add(this),this.update(this.props,this.presenceContext)}unmount(){I0.delete(this.current),this.projection&&this.projection.unmount(),Yr(this.notifyUpdate),Yr(this.render),this.valueSubscriptions.forEach(e=>e()),this.valueSubscriptions.clear(),this.removeFromVariantTree&&this.removeFromVariantTree(),this.parent&&this.parent.children.delete(this);for(const e in this.events)this.events[e].clear();for(const e in this.features){const t=this.features[e];t&&(t.unmount(),t.isMounted=!1)}this.current=null}bindToMotionValue(e,t){this.valueSubscriptions.has(e)&&this.valueSubscriptions.get(e)();const r=Ls.has(e),o=t.on("change",c=>{this.latestValues[e]=c,this.props.onUpdate&&Bt.preRender(this.notifyUpdate),r&&this.projection&&(this.projection.isTransformDirty=!0)}),l=t.on("renderRequest",this.scheduleRender);let u;window.MotionCheckAppearSync&&(u=window.MotionCheckAppearSync(this,e,t)),this.valueSubscriptions.set(e,()=>{o(),l(),u&&u(),t.owner&&t.stop()})}sortNodePosition(e){return!this.current||!this.sortInstanceNodePosition||this.type!==e.type?0:this.sortInstanceNodePosition(this.current,e.current)}updateFeatures(){let e="animation";for(e in Do){const t=Do[e];if(!t)continue;const{isEnabled:r,Feature:o}=t;if(!this.features[e]&&o&&r(this.props)&&(this.features[e]=new o(this)),this.features[e]){const l=this.features[e];l.isMounted?l.update():(l.mount(),l.isMounted=!0)}}}triggerBuild(){this.build(this.renderState,this.latestValues,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):qt()}getStaticValue(e){return this.latestValues[e]}setStaticValue(e,t){this.latestValues[e]=t}update(e,t){(e.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.prevProps=this.props,this.props=e,this.prevPresenceContext=this.presenceContext,this.presenceContext=t;for(let r=0;r<N0.length;r++){const o=N0[r];this.propEventSubscriptions[o]&&(this.propEventSubscriptions[o](),delete this.propEventSubscriptions[o]);const l="on"+o,u=e[l];u&&(this.propEventSubscriptions[o]=this.on(o,u))}this.prevMotionValues=fA(this,this.scrapeMotionValuesFromProps(e,this.prevProps,this),this.prevMotionValues),this.handleChildMotionValue&&this.handleChildMotionValue(),this.onUpdate&&this.onUpdate(this)}getProps(){return this.props}getVariant(e){return this.props.variants?this.props.variants[e]:void 0}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getClosestVariantNode(){return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0}addVariantChild(e){const t=this.getClosestVariantNode();if(t)return t.variantChildren&&t.variantChildren.add(e),()=>t.variantChildren.delete(e)}addValue(e,t){const r=this.values.get(e);t!==r&&(r&&this.removeValue(e),this.bindToMotionValue(e,t),this.values.set(e,t),this.latestValues[e]=t.get())}removeValue(e){this.values.delete(e);const t=this.valueSubscriptions.get(e);t&&(t(),this.valueSubscriptions.delete(e)),delete this.latestValues[e],this.removeValueFromRenderState(e,this.renderState)}hasValue(e){return this.values.has(e)}getValue(e,t){if(this.props.values&&this.props.values[e])return this.props.values[e];let r=this.values.get(e);return r===void 0&&t!==void 0&&(r=Ha(t===null?void 0:t,{owner:this}),this.addValue(e,r)),r}readValue(e,t){var r;let o=this.latestValues[e]!==void 0||!this.current?this.latestValues[e]:(r=this.getBaseTargetFromProps(this.props,e))!==null&&r!==void 0?r:this.readValueFromInstance(this.current,e,this.options);return o!=null&&(typeof o=="string"&&(Oy(o)||Ry(o))?o=parseFloat(o):!cA(o)&&qr.test(t)&&(o=Ny(e,t)),this.setBaseTarget(e,Tn(o)?o.get():o)),Tn(o)?o.get():o}setBaseTarget(e,t){this.baseTarget[e]=t}getBaseTarget(e){var t;const{initial:r}=this.props;let o;if(typeof r=="string"||typeof r=="object"){const u=Qd(this.props,r,(t=this.presenceContext)===null||t===void 0?void 0:t.custom);u&&(o=u[e])}if(r&&o!==void 0)return o;const l=this.getBaseTargetFromProps(this.props,e);return l!==void 0&&!Tn(l)?l:this.initialValues[e]!==void 0&&o===void 0?void 0:this.baseTarget[e]}on(e,t){return this.events[e]||(this.events[e]=new up),this.events[e].add(t)}notify(e,...t){this.events[e]&&this.events[e].notify(...t)}}class xx extends hA{constructor(){super(...arguments),this.KeyframeResolver=Vy}sortInstanceNodePosition(e,t){return e.compareDocumentPosition(t)&2?1:-1}getBaseTargetFromProps(e,t){return e.style?e.style[t]:void 0}removeValueFromRenderState(e,{vars:t,style:r}){delete t[e],delete r[e]}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);const{children:e}=this.props;Tn(e)&&(this.childSubscription=e.on("change",t=>{this.current&&(this.current.textContent=`${t}`)}))}}function dA(n){return window.getComputedStyle(n)}class pA extends xx{constructor(){super(...arguments),this.type="html",this.renderInstance=ay}readValueFromInstance(e,t){if(Ls.has(t)){const r=vp(t);return r&&r.default||0}else{const r=dA(e),o=(ry(t)?r.getPropertyValue(t):r[t])||0;return typeof o=="string"?o.trim():o}}measureInstanceViewportBox(e,{transformPagePoint:t}){return ox(e,t)}build(e,t,r){tp(e,t,r.transformTemplate)}scrapeMotionValuesFromProps(e,t,r){return sp(e,t,r)}}class mA extends xx{constructor(){super(...arguments),this.type="svg",this.isSVGTag=!1,this.measureInstanceViewportBox=qt}getBaseTargetFromProps(e,t){return e[t]}readValueFromInstance(e,t){if(Ls.has(t)){const r=vp(t);return r&&r.default||0}return t=ly.has(t)?t:Kd(t),e.getAttribute(t)}scrapeMotionValuesFromProps(e,t,r){return fy(e,t,r)}build(e,t,r){np(e,t,this.isSVGTag,r.transformTemplate)}renderInstance(e,t,r,o){uy(e,t,r,o)}mount(e){this.isSVGTag=rp(e.tagName),super.mount(e)}}const gA=(n,e)=>Zd(n)?new mA(e):new pA(e,{allowProjection:n!==Me.Fragment}),vA=HE({...Iw,...oA,...G1,...aA},gA),ja=iE(vA);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _A=n=>n.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Sx=(...n)=>n.filter((e,t,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var yA={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xA=Me.forwardRef(({color:n="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:o="",children:l,iconNode:u,...c},h)=>Me.createElement("svg",{ref:h,...yA,width:e,height:e,stroke:n,strokeWidth:r?Number(t)*24/Number(e):t,className:Sx("lucide",o),...c},[...u.map(([d,m])=>Me.createElement(d,m)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ai=(n,e)=>{const t=Me.forwardRef(({className:r,...o},l)=>Me.createElement(xA,{ref:l,iconNode:e,className:Sx(`lucide-${_A(n)}`,r),...o}));return t.displayName=`${n}`,t};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SA=Ai("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MA=Ai("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ep=Ai("Disc3",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M6 12c0-1.7.7-3.2 1.8-4.2",key:"oqkarx"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}],["path",{d:"M18 12c0 1.7-.7 3.2-1.8 4.2",key:"1eah9h"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mx=Ai("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ex=Ai("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const EA=Ai("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TA=Ai("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wA=Ai("Square",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AA=Ai("Star",[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CA=Ai("Volume2",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RA=Ai("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),PA=["All","Electronic","Indie / Alt","Jazz / Soul","City Pop"],Qi=[{id:"speak-now-taylor-swift",title:"Speak Now",artist:"Taylor Swift",year:2010,genre:"City Pop",rating:4.34,favoriteTrack:"Enchanted",duration:"66:55",accentColor:"#9333ea",secondaryColor:"#e9d5ff",backgroundColor:"#17111c",pattern:"prism",notes:"Album self-written penuh emosi yang memadukan country pop, arena rock, dan power ballad megah. Lagu seperti Enchanted terdengar sangat sinematik dengan dinamika gitar akustik menuju chorus yang dramatis.",itunesQuery:"Taylor Swift Enchanted"},{id:"you-seem-pretty-sad-olivia-rodrigo",title:"you seem pretty sad for a girl so in love",artist:"Olivia Rodrigo",year:2026,genre:"City Pop",rating:3.66,favoriteTrack:"drop dead",duration:"51:02",accentColor:"#f472b6",secondaryColor:"#bae6fd",backgroundColor:"#181116",pattern:"prism",notes:'Album konsep dua babak yang memadukan synth-pop berkilau, dream pop, dan pop rock bernuansa 80-an. Lagu pembuka "drop dead" menangkap euforia dan rasa gugup kencan pertama dengan iringan synth serta gesekan biola yang dramatis.',itunesQuery:"Olivia Rodrigo drop dead"},{id:"dont-smile-at-me-billie-eilish",title:"dont smile at me",artist:"Billie Eilish",year:2017,genre:"City Pop",rating:3.83,favoriteTrack:"ocean eyes",duration:"25:55",accentColor:"#38bdf8",secondaryColor:"#bae6fd",backgroundColor:"#0f172a",pattern:"prism",notes:'EP debut ikonik yang memadukan alt-pop minimalis, dream pop, dan sentuhan R&B atmosferik. Lagu "ocean eyes" menonjol lewat vokal soprano lembut Billie Eilish di atas synth yang menghanyutkan.',itunesQuery:"Billie Eilish ocean eyes"},{id:"nicole-niki",title:"Nicole",artist:"NIKI",year:2022,genre:"Indie / Alt",rating:3.55,favoriteTrack:"Take a Chance with Me",duration:"46:48",accentColor:"#fb7185",secondaryColor:"#fde047",backgroundColor:"#191314",pattern:"prism",notes:'Album coming-of-age intim yang menghidupkan kembali lagu-lagu arsip masa remaja NIKI dengan balutan indie pop dan folk hangat. Trek penutup "Take a Chance with Me" memuncak megah lewat petikan mandolin serta tiupan terompet yang emosional.',itunesQuery:"NIKI Take a Chance with Me"},{id:"breach-twenty-one-pilots",title:"Breach: Digital Remains",artist:"Twenty One Pilots",year:2025,genre:"Electronic",rating:3.82,favoriteTrack:"Drag Path",duration:"52:33",accentColor:"#ef4444",secondaryColor:"#fca5a5",backgroundColor:"#171111",pattern:"prism",notes:'Penutup saga panjang Dema yang memadukan alternative rock, indietronica, dan atmosfer post-rock yang gelap. Trek bonus penutup "Drag Path" hadir sebagai epilog emosional dengan ketukan drumline yang perlahan membangun ketegangan.',itunesQuery:"Twenty One Pilots Drag Path"},{id:"how-to-save-a-life-the-fray",title:"How to Save a Life",artist:"The Fray",year:2005,genre:"Electronic",rating:2.82,favoriteTrack:"How to Save a Life",duration:"45:56",accentColor:"#38bdf8",secondaryColor:"#e2e8f0",backgroundColor:"#11161d",pattern:"prism",notes:'Album debut piano rock dan pop rock emosional khas pertengahan 2000-an dengan dinamika vokal penuh penghayatan. Lagu utamanya "How to Save a Life" memadukan dentingan piano ikonik dan ledakan gitar rock yang menyayat hati.',itunesQuery:"The Fray How to Save a Life"},{id:"at-the-beach-in-every-life-gigi-perez",title:"At the Beach, In Every Life",artist:"Gigi Perez",year:2025,genre:"Indie / Alt",rating:3.57,favoriteTrack:"Sailor Song",duration:"46:41",accentColor:"#0284c7",secondaryColor:"#bae6fd",backgroundColor:"#0c151c",pattern:"prism",notes:'Album debut bernuansa pantai yang memadukan indie folk, chamber pop, dan balada akustik yang intim. Lagu pembuka "Sailor Song" tampil memikat lewat vokal serak Gigi Perez di atas petikan gitar akustik yang hangat dan menghanyutkan.',itunesQuery:"Gigi Perez Sailor Song"},{id:"the-neighbourhood-the-neighbourhood",title:"The Neighbourhood",artist:"The Neighbourhood",year:2018,genre:"Electronic",rating:2.67,favoriteTrack:"Softcore",duration:"42:53",accentColor:"#a1a1aa",secondaryColor:"#f4f4f5",backgroundColor:"#121214",pattern:"prism",notes:'Album self-titled bernuansa gelap yang memadukan electropop, synthwave 80-an, dan alternative R&B atmosferik. Trek "Softcore" tampil memikat lewat hentakan beat elektronik, synth berdenyut, dan vokal emosional Jesse Rutherford.',itunesQuery:"The Neighbourhood Softcore"}],U0=new Map;async function bA(n,e){var r;const t=U0.get(n);if(t)return t;try{const o=`https://itunes.apple.com/search?term=${encodeURIComponent(n)}&entity=song&limit=1`,l=await fetch(o,{signal:e});if(!l.ok)throw new Error(`iTunes API responded with ${l.status}`);const c=(r=(await l.json()).results)==null?void 0:r[0],h={artworkUrl:c!=null&&c.artworkUrl100?c.artworkUrl100.replace("100x100bb","600x600bb"):null,previewUrl:(c==null?void 0:c.previewUrl)??null,trackName:(c==null?void 0:c.trackName)??null};return U0.set(n,h),h}catch{return{artworkUrl:null,previewUrl:null,trackName:null}}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Tp="170",Co={ROTATE:0,DOLLY:1,PAN:2},wo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},DA=0,F0=1,LA=2,Tx=1,wx=2,sr=3,Kr=0,Wn=1,Ni=2,jr=0,Ro=1,O0=2,k0=3,B0=4,IA=5,Ms=100,NA=101,UA=102,FA=103,OA=104,kA=200,BA=201,zA=202,VA=203,nd=204,id=205,HA=206,GA=207,WA=208,jA=209,XA=210,YA=211,qA=212,KA=213,$A=214,rd=0,sd=1,od=2,No=3,ad=4,ld=5,ud=6,cd=7,Ax=0,ZA=1,QA=2,Xr=0,JA=1,eC=2,tC=3,Cx=4,nC=5,iC=6,rC=7,Rx=300,Uo=301,Fo=302,fd=303,hd=304,ac=306,Xa=1e3,ws=1001,dd=1002,wi=1003,sC=1004,du=1005,Ui=1006,ah=1007,As=1008,dr=1009,Px=1010,bx=1011,Ya=1012,wp=1013,Ps=1014,or=1015,Ja=1016,Ap=1017,Cp=1018,Oo=1020,Dx=35902,Lx=1021,Ix=1022,Ti=1023,Nx=1024,Ux=1025,Po=1026,ko=1027,Fx=1028,Rp=1029,Ox=1030,Pp=1031,bp=1033,ku=33776,Bu=33777,zu=33778,Vu=33779,pd=35840,md=35841,gd=35842,vd=35843,_d=36196,yd=37492,xd=37496,Sd=37808,Md=37809,Ed=37810,Td=37811,wd=37812,Ad=37813,Cd=37814,Rd=37815,Pd=37816,bd=37817,Dd=37818,Ld=37819,Id=37820,Nd=37821,Hu=36492,Ud=36494,Fd=36495,kx=36283,Od=36284,kd=36285,Bd=36286,oC=3200,aC=3201,Bx=0,lC=1,Wr="",In="srgb",Ho="srgb-linear",lc="linear",Dt="srgb",ro=7680,z0=519,uC=512,cC=513,fC=514,zx=515,hC=516,dC=517,pC=518,mC=519,V0=35044,H0="300 es",ar=2e3,Zu=2001;class Is{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const o=this._listeners[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let l=0,u=o.length;l<u;l++)o[l].call(this,e);e.target=null}}}const xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let G0=1234567;const ka=Math.PI/180,qa=180/Math.PI;function Go(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[r&255]+xn[r>>8&255]+xn[r>>16&255]+xn[r>>24&255]).toLowerCase()}function En(n,e,t){return Math.max(e,Math.min(t,n))}function Dp(n,e){return(n%e+e)%e}function gC(n,e,t,r,o){return r+(n-e)*(o-r)/(t-e)}function vC(n,e,t){return n!==e?(t-n)/(e-n):0}function Ba(n,e,t){return(1-t)*n+t*e}function _C(n,e,t,r){return Ba(n,e,1-Math.exp(-t*r))}function yC(n,e=1){return e-Math.abs(Dp(n,e*2)-e)}function xC(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function SC(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function MC(n,e){return n+Math.floor(Math.random()*(e-n+1))}function EC(n,e){return n+Math.random()*(e-n)}function TC(n){return n*(.5-Math.random())}function wC(n){n!==void 0&&(G0=n);let e=G0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function AC(n){return n*ka}function CC(n){return n*qa}function RC(n){return(n&n-1)===0&&n!==0}function PC(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function bC(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function DC(n,e,t,r,o){const l=Math.cos,u=Math.sin,c=l(t/2),h=u(t/2),d=l((e+r)/2),m=u((e+r)/2),g=l((e-r)/2),v=u((e-r)/2),x=l((r-e)/2),M=u((r-e)/2);switch(o){case"XYX":n.set(c*m,h*g,h*v,c*d);break;case"YZY":n.set(h*v,c*m,h*g,c*d);break;case"ZXZ":n.set(h*g,h*v,c*m,c*d);break;case"XZX":n.set(c*m,h*M,h*x,c*d);break;case"YXY":n.set(h*x,c*m,h*M,c*d);break;case"ZYZ":n.set(h*M,h*x,c*m,c*d);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function yo(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Dn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Hr={DEG2RAD:ka,RAD2DEG:qa,generateUUID:Go,clamp:En,euclideanModulo:Dp,mapLinear:gC,inverseLerp:vC,lerp:Ba,damp:_C,pingpong:yC,smoothstep:xC,smootherstep:SC,randInt:MC,randFloat:EC,randFloatSpread:TC,seededRandom:wC,degToRad:AC,radToDeg:CC,isPowerOfTwo:RC,ceilPowerOfTwo:PC,floorPowerOfTwo:bC,setQuaternionFromProperEuler:DC,normalize:Dn,denormalize:yo};class lt{constructor(e=0,t=0){lt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(En(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),o=Math.sin(t),l=this.x-e.x,u=this.y-e.y;return this.x=l*r-u*o+e.x,this.y=l*o+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class dt{constructor(e,t,r,o,l,u,c,h,d){dt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,c,h,d)}set(e,t,r,o,l,u,c,h,d){const m=this.elements;return m[0]=e,m[1]=o,m[2]=c,m[3]=t,m[4]=l,m[5]=h,m[6]=r,m[7]=u,m[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],c=r[3],h=r[6],d=r[1],m=r[4],g=r[7],v=r[2],x=r[5],M=r[8],E=o[0],S=o[3],y=o[6],D=o[1],C=o[4],w=o[7],B=o[2],F=o[5],N=o[8];return l[0]=u*E+c*D+h*B,l[3]=u*S+c*C+h*F,l[6]=u*y+c*w+h*N,l[1]=d*E+m*D+g*B,l[4]=d*S+m*C+g*F,l[7]=d*y+m*w+g*N,l[2]=v*E+x*D+M*B,l[5]=v*S+x*C+M*F,l[8]=v*y+x*w+M*N,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],c=e[5],h=e[6],d=e[7],m=e[8];return t*u*m-t*c*d-r*l*m+r*c*h+o*l*d-o*u*h}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],c=e[5],h=e[6],d=e[7],m=e[8],g=m*u-c*d,v=c*h-m*l,x=d*l-u*h,M=t*g+r*v+o*x;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const E=1/M;return e[0]=g*E,e[1]=(o*d-m*r)*E,e[2]=(c*r-o*u)*E,e[3]=v*E,e[4]=(m*t-o*h)*E,e[5]=(o*l-c*t)*E,e[6]=x*E,e[7]=(r*h-d*t)*E,e[8]=(u*t-r*l)*E,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,l,u,c){const h=Math.cos(l),d=Math.sin(l);return this.set(r*h,r*d,-r*(h*u+d*c)+u+e,-o*d,o*h,-o*(-d*u+h*c)+c+t,0,0,1),this}scale(e,t){return this.premultiply(lh.makeScale(e,t)),this}rotate(e){return this.premultiply(lh.makeRotation(-e)),this}translate(e,t){return this.premultiply(lh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const lh=new dt;function Vx(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Qu(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function LC(){const n=Qu("canvas");return n.style.display="block",n}const W0={};function La(n){n in W0||(W0[n]=!0,console.warn(n))}function IC(n,e,t){return new Promise(function(r,o){function l(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:o();break;case n.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}function NC(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function UC(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Et={enabled:!0,workingColorSpace:Ho,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Dt&&(n.r=fr(n.r),n.g=fr(n.g),n.b=fr(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Dt&&(n.r=bo(n.r),n.g=bo(n.g),n.b=bo(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Wr?lc:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function fr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function bo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const j0=[.64,.33,.3,.6,.15,.06],X0=[.2126,.7152,.0722],Y0=[.3127,.329],q0=new dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),K0=new dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Et.define({[Ho]:{primaries:j0,whitePoint:Y0,transfer:lc,toXYZ:q0,fromXYZ:K0,luminanceCoefficients:X0,workingColorSpaceConfig:{unpackColorSpace:In},outputColorSpaceConfig:{drawingBufferColorSpace:In}},[In]:{primaries:j0,whitePoint:Y0,transfer:Dt,toXYZ:q0,fromXYZ:K0,luminanceCoefficients:X0,outputColorSpaceConfig:{drawingBufferColorSpace:In}}});let so;class FC{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{so===void 0&&(so=Qu("canvas")),so.width=e.width,so.height=e.height;const r=so.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),t=so}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Qu("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),l=o.data;for(let u=0;u<l.length;u++)l[u]=fr(l[u]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(fr(t[r]/255)*255):t[r]=fr(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let OC=0;class Hx{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:OC++}),this.uuid=Go(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let u=0,c=o.length;u<c;u++)o[u].isDataTexture?l.push(uh(o[u].image)):l.push(uh(o[u]))}else l=uh(o);r.url=l}return t||(e.images[this.uuid]=r),r}}function uh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?FC.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let kC=0;class Nn extends Is{constructor(e=Nn.DEFAULT_IMAGE,t=Nn.DEFAULT_MAPPING,r=ws,o=ws,l=Ui,u=As,c=Ti,h=dr,d=Nn.DEFAULT_ANISOTROPY,m=Wr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kC++}),this.uuid=Go(),this.name="",this.source=new Hx(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=l,this.minFilter=u,this.anisotropy=d,this.format=c,this.internalFormat=null,this.type=h,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xa:e.x=e.x-Math.floor(e.x);break;case ws:e.x=e.x<0?0:1;break;case dd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xa:e.y=e.y-Math.floor(e.y);break;case ws:e.y=e.y<0?0:1;break;case dd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Nn.DEFAULT_IMAGE=null;Nn.DEFAULT_MAPPING=Rx;Nn.DEFAULT_ANISOTROPY=1;class It{constructor(e=0,t=0,r=0,o=1){It.prototype.isVector4=!0,this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=this.w,u=e.elements;return this.x=u[0]*t+u[4]*r+u[8]*o+u[12]*l,this.y=u[1]*t+u[5]*r+u[9]*o+u[13]*l,this.z=u[2]*t+u[6]*r+u[10]*o+u[14]*l,this.w=u[3]*t+u[7]*r+u[11]*o+u[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,o,l;const h=e.elements,d=h[0],m=h[4],g=h[8],v=h[1],x=h[5],M=h[9],E=h[2],S=h[6],y=h[10];if(Math.abs(m-v)<.01&&Math.abs(g-E)<.01&&Math.abs(M-S)<.01){if(Math.abs(m+v)<.1&&Math.abs(g+E)<.1&&Math.abs(M+S)<.1&&Math.abs(d+x+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const C=(d+1)/2,w=(x+1)/2,B=(y+1)/2,F=(m+v)/4,N=(g+E)/4,O=(M+S)/4;return C>w&&C>B?C<.01?(r=0,o=.707106781,l=.707106781):(r=Math.sqrt(C),o=F/r,l=N/r):w>B?w<.01?(r=.707106781,o=0,l=.707106781):(o=Math.sqrt(w),r=F/o,l=O/o):B<.01?(r=.707106781,o=.707106781,l=0):(l=Math.sqrt(B),r=N/l,o=O/l),this.set(r,o,l,t),this}let D=Math.sqrt((S-M)*(S-M)+(g-E)*(g-E)+(v-m)*(v-m));return Math.abs(D)<.001&&(D=1),this.x=(S-M)/D,this.y=(g-E)/D,this.z=(v-m)/D,this.w=Math.acos((d+x+y-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class BC extends Is{constructor(e=1,t=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new It(0,0,e,t),this.scissorTest=!1,this.viewport=new It(0,0,e,t);const o={width:e,height:t,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ui,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const l=new Nn(o,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);l.flipY=!1,l.generateMipmaps=r.generateMipmaps,l.internalFormat=r.internalFormat,this.textures=[];const u=r.count;for(let c=0;c<u;c++)this.textures[c]=l.clone(),this.textures[c].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let o=0,l=this.textures.length;o<l;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=r;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,o=e.textures.length;r<o;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Hx(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bs extends BC{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class Gx extends Nn{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=wi,this.minFilter=wi,this.wrapR=ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class zC extends Nn{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=wi,this.minFilter=wi,this.wrapR=ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ds{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,l,u,c){let h=r[o+0],d=r[o+1],m=r[o+2],g=r[o+3];const v=l[u+0],x=l[u+1],M=l[u+2],E=l[u+3];if(c===0){e[t+0]=h,e[t+1]=d,e[t+2]=m,e[t+3]=g;return}if(c===1){e[t+0]=v,e[t+1]=x,e[t+2]=M,e[t+3]=E;return}if(g!==E||h!==v||d!==x||m!==M){let S=1-c;const y=h*v+d*x+m*M+g*E,D=y>=0?1:-1,C=1-y*y;if(C>Number.EPSILON){const B=Math.sqrt(C),F=Math.atan2(B,y*D);S=Math.sin(S*F)/B,c=Math.sin(c*F)/B}const w=c*D;if(h=h*S+v*w,d=d*S+x*w,m=m*S+M*w,g=g*S+E*w,S===1-c){const B=1/Math.sqrt(h*h+d*d+m*m+g*g);h*=B,d*=B,m*=B,g*=B}}e[t]=h,e[t+1]=d,e[t+2]=m,e[t+3]=g}static multiplyQuaternionsFlat(e,t,r,o,l,u){const c=r[o],h=r[o+1],d=r[o+2],m=r[o+3],g=l[u],v=l[u+1],x=l[u+2],M=l[u+3];return e[t]=c*M+m*g+h*x-d*v,e[t+1]=h*M+m*v+d*g-c*x,e[t+2]=d*M+m*x+c*v-h*g,e[t+3]=m*M-c*g-h*v-d*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,o=e._y,l=e._z,u=e._order,c=Math.cos,h=Math.sin,d=c(r/2),m=c(o/2),g=c(l/2),v=h(r/2),x=h(o/2),M=h(l/2);switch(u){case"XYZ":this._x=v*m*g+d*x*M,this._y=d*x*g-v*m*M,this._z=d*m*M+v*x*g,this._w=d*m*g-v*x*M;break;case"YXZ":this._x=v*m*g+d*x*M,this._y=d*x*g-v*m*M,this._z=d*m*M-v*x*g,this._w=d*m*g+v*x*M;break;case"ZXY":this._x=v*m*g-d*x*M,this._y=d*x*g+v*m*M,this._z=d*m*M+v*x*g,this._w=d*m*g-v*x*M;break;case"ZYX":this._x=v*m*g-d*x*M,this._y=d*x*g+v*m*M,this._z=d*m*M-v*x*g,this._w=d*m*g+v*x*M;break;case"YZX":this._x=v*m*g+d*x*M,this._y=d*x*g+v*m*M,this._z=d*m*M-v*x*g,this._w=d*m*g-v*x*M;break;case"XZY":this._x=v*m*g-d*x*M,this._y=d*x*g-v*m*M,this._z=d*m*M+v*x*g,this._w=d*m*g+v*x*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],o=t[4],l=t[8],u=t[1],c=t[5],h=t[9],d=t[2],m=t[6],g=t[10],v=r+c+g;if(v>0){const x=.5/Math.sqrt(v+1);this._w=.25/x,this._x=(m-h)*x,this._y=(l-d)*x,this._z=(u-o)*x}else if(r>c&&r>g){const x=2*Math.sqrt(1+r-c-g);this._w=(m-h)/x,this._x=.25*x,this._y=(o+u)/x,this._z=(l+d)/x}else if(c>g){const x=2*Math.sqrt(1+c-r-g);this._w=(l-d)/x,this._x=(o+u)/x,this._y=.25*x,this._z=(h+m)/x}else{const x=2*Math.sqrt(1+g-r-c);this._w=(u-o)/x,this._x=(l+d)/x,this._y=(h+m)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(En(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,o=e._y,l=e._z,u=e._w,c=t._x,h=t._y,d=t._z,m=t._w;return this._x=r*m+u*c+o*d-l*h,this._y=o*m+u*h+l*c-r*d,this._z=l*m+u*d+r*h-o*c,this._w=u*m-r*c-o*h-l*d,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const r=this._x,o=this._y,l=this._z,u=this._w;let c=u*e._w+r*e._x+o*e._y+l*e._z;if(c<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,c=-c):this.copy(e),c>=1)return this._w=u,this._x=r,this._y=o,this._z=l,this;const h=1-c*c;if(h<=Number.EPSILON){const x=1-t;return this._w=x*u+t*this._w,this._x=x*r+t*this._x,this._y=x*o+t*this._y,this._z=x*l+t*this._z,this.normalize(),this}const d=Math.sqrt(h),m=Math.atan2(d,c),g=Math.sin((1-t)*m)/d,v=Math.sin(t*m)/d;return this._w=u*g+this._w*v,this._x=r*g+this._x*v,this._y=o*g+this._y*v,this._z=l*g+this._z*v,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class q{constructor(e=0,t=0,r=0){q.prototype.isVector3=!0,this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($0.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*o,this.y=l[1]*t+l[4]*r+l[7]*o,this.z=l[2]*t+l[5]*r+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=e.elements,u=1/(l[3]*t+l[7]*r+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*o+l[12])*u,this.y=(l[1]*t+l[5]*r+l[9]*o+l[13])*u,this.z=(l[2]*t+l[6]*r+l[10]*o+l[14])*u,this}applyQuaternion(e){const t=this.x,r=this.y,o=this.z,l=e.x,u=e.y,c=e.z,h=e.w,d=2*(u*o-c*r),m=2*(c*t-l*o),g=2*(l*r-u*t);return this.x=t+h*d+u*g-c*m,this.y=r+h*m+c*d-l*g,this.z=o+h*g+l*m-u*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*o,this.y=l[1]*t+l[5]*r+l[9]*o,this.z=l[2]*t+l[6]*r+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,o=e.y,l=e.z,u=t.x,c=t.y,h=t.z;return this.x=o*h-l*c,this.y=l*u-r*h,this.z=r*c-o*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return ch.copy(this).projectOnVector(e),this.sub(ch)}reflect(e){return this.sub(ch.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(En(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ch=new q,$0=new Ds;class el{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(yi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(yi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=yi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let u=0,c=l.count;u<c;u++)e.isMesh===!0?e.getVertexPosition(u,yi):yi.fromBufferAttribute(l,u),yi.applyMatrix4(e.matrixWorld),this.expandByPoint(yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pu.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),pu.copy(r.boundingBox)),pu.applyMatrix4(e.matrixWorld),this.union(pu)}const o=e.children;for(let l=0,u=o.length;l<u;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yi),yi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ta),mu.subVectors(this.max,Ta),oo.subVectors(e.a,Ta),ao.subVectors(e.b,Ta),lo.subVectors(e.c,Ta),Ur.subVectors(ao,oo),Fr.subVectors(lo,ao),ds.subVectors(oo,lo);let t=[0,-Ur.z,Ur.y,0,-Fr.z,Fr.y,0,-ds.z,ds.y,Ur.z,0,-Ur.x,Fr.z,0,-Fr.x,ds.z,0,-ds.x,-Ur.y,Ur.x,0,-Fr.y,Fr.x,0,-ds.y,ds.x,0];return!fh(t,oo,ao,lo,mu)||(t=[1,0,0,0,1,0,0,0,1],!fh(t,oo,ao,lo,mu))?!1:(gu.crossVectors(Ur,Fr),t=[gu.x,gu.y,gu.z],fh(t,oo,ao,lo,mu))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ji=[new q,new q,new q,new q,new q,new q,new q,new q],yi=new q,pu=new el,oo=new q,ao=new q,lo=new q,Ur=new q,Fr=new q,ds=new q,Ta=new q,mu=new q,gu=new q,ps=new q;function fh(n,e,t,r,o){for(let l=0,u=n.length-3;l<=u;l+=3){ps.fromArray(n,l);const c=o.x*Math.abs(ps.x)+o.y*Math.abs(ps.y)+o.z*Math.abs(ps.z),h=e.dot(ps),d=t.dot(ps),m=r.dot(ps);if(Math.max(-Math.max(h,d,m),Math.min(h,d,m))>c)return!1}return!0}const VC=new el,wa=new q,hh=new q;class Lp{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):VC.setFromPoints(e).getCenter(r);let o=0;for(let l=0,u=e.length;l<u;l++)o=Math.max(o,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wa.subVectors(e,this.center);const t=wa.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(wa,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wa.copy(e.center).add(hh)),this.expandByPoint(wa.copy(e.center).sub(hh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const er=new q,dh=new q,vu=new q,Or=new q,ph=new q,_u=new q,mh=new q;class Ip{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,er)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=er.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(er.copy(this.origin).addScaledVector(this.direction,t),er.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){dh.copy(e).add(t).multiplyScalar(.5),vu.copy(t).sub(e).normalize(),Or.copy(this.origin).sub(dh);const l=e.distanceTo(t)*.5,u=-this.direction.dot(vu),c=Or.dot(this.direction),h=-Or.dot(vu),d=Or.lengthSq(),m=Math.abs(1-u*u);let g,v,x,M;if(m>0)if(g=u*h-c,v=u*c-h,M=l*m,g>=0)if(v>=-M)if(v<=M){const E=1/m;g*=E,v*=E,x=g*(g+u*v+2*c)+v*(u*g+v+2*h)+d}else v=l,g=Math.max(0,-(u*v+c)),x=-g*g+v*(v+2*h)+d;else v=-l,g=Math.max(0,-(u*v+c)),x=-g*g+v*(v+2*h)+d;else v<=-M?(g=Math.max(0,-(-u*l+c)),v=g>0?-l:Math.min(Math.max(-l,-h),l),x=-g*g+v*(v+2*h)+d):v<=M?(g=0,v=Math.min(Math.max(-l,-h),l),x=v*(v+2*h)+d):(g=Math.max(0,-(u*l+c)),v=g>0?l:Math.min(Math.max(-l,-h),l),x=-g*g+v*(v+2*h)+d);else v=u>0?-l:l,g=Math.max(0,-(u*v+c)),x=-g*g+v*(v+2*h)+d;return r&&r.copy(this.origin).addScaledVector(this.direction,g),o&&o.copy(dh).addScaledVector(vu,v),x}intersectSphere(e,t){er.subVectors(e.center,this.origin);const r=er.dot(this.direction),o=er.dot(er)-r*r,l=e.radius*e.radius;if(o>l)return null;const u=Math.sqrt(l-o),c=r-u,h=r+u;return h<0?null:c<0?this.at(h,t):this.at(c,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,l,u,c,h;const d=1/this.direction.x,m=1/this.direction.y,g=1/this.direction.z,v=this.origin;return d>=0?(r=(e.min.x-v.x)*d,o=(e.max.x-v.x)*d):(r=(e.max.x-v.x)*d,o=(e.min.x-v.x)*d),m>=0?(l=(e.min.y-v.y)*m,u=(e.max.y-v.y)*m):(l=(e.max.y-v.y)*m,u=(e.min.y-v.y)*m),r>u||l>o||((l>r||isNaN(r))&&(r=l),(u<o||isNaN(o))&&(o=u),g>=0?(c=(e.min.z-v.z)*g,h=(e.max.z-v.z)*g):(c=(e.max.z-v.z)*g,h=(e.min.z-v.z)*g),r>h||c>o)||((c>r||r!==r)&&(r=c),(h<o||o!==o)&&(o=h),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,er)!==null}intersectTriangle(e,t,r,o,l){ph.subVectors(t,e),_u.subVectors(r,e),mh.crossVectors(ph,_u);let u=this.direction.dot(mh),c;if(u>0){if(o)return null;c=1}else if(u<0)c=-1,u=-u;else return null;Or.subVectors(this.origin,e);const h=c*this.direction.dot(_u.crossVectors(Or,_u));if(h<0)return null;const d=c*this.direction.dot(ph.cross(Or));if(d<0||h+d>u)return null;const m=-c*Or.dot(mh);return m<0?null:this.at(m/u,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Vt{constructor(e,t,r,o,l,u,c,h,d,m,g,v,x,M,E,S){Vt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,c,h,d,m,g,v,x,M,E,S)}set(e,t,r,o,l,u,c,h,d,m,g,v,x,M,E,S){const y=this.elements;return y[0]=e,y[4]=t,y[8]=r,y[12]=o,y[1]=l,y[5]=u,y[9]=c,y[13]=h,y[2]=d,y[6]=m,y[10]=g,y[14]=v,y[3]=x,y[7]=M,y[11]=E,y[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Vt().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,r=e.elements,o=1/uo.setFromMatrixColumn(e,0).length(),l=1/uo.setFromMatrixColumn(e,1).length(),u=1/uo.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*u,t[9]=r[9]*u,t[10]=r[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,o=e.y,l=e.z,u=Math.cos(r),c=Math.sin(r),h=Math.cos(o),d=Math.sin(o),m=Math.cos(l),g=Math.sin(l);if(e.order==="XYZ"){const v=u*m,x=u*g,M=c*m,E=c*g;t[0]=h*m,t[4]=-h*g,t[8]=d,t[1]=x+M*d,t[5]=v-E*d,t[9]=-c*h,t[2]=E-v*d,t[6]=M+x*d,t[10]=u*h}else if(e.order==="YXZ"){const v=h*m,x=h*g,M=d*m,E=d*g;t[0]=v+E*c,t[4]=M*c-x,t[8]=u*d,t[1]=u*g,t[5]=u*m,t[9]=-c,t[2]=x*c-M,t[6]=E+v*c,t[10]=u*h}else if(e.order==="ZXY"){const v=h*m,x=h*g,M=d*m,E=d*g;t[0]=v-E*c,t[4]=-u*g,t[8]=M+x*c,t[1]=x+M*c,t[5]=u*m,t[9]=E-v*c,t[2]=-u*d,t[6]=c,t[10]=u*h}else if(e.order==="ZYX"){const v=u*m,x=u*g,M=c*m,E=c*g;t[0]=h*m,t[4]=M*d-x,t[8]=v*d+E,t[1]=h*g,t[5]=E*d+v,t[9]=x*d-M,t[2]=-d,t[6]=c*h,t[10]=u*h}else if(e.order==="YZX"){const v=u*h,x=u*d,M=c*h,E=c*d;t[0]=h*m,t[4]=E-v*g,t[8]=M*g+x,t[1]=g,t[5]=u*m,t[9]=-c*m,t[2]=-d*m,t[6]=x*g+M,t[10]=v-E*g}else if(e.order==="XZY"){const v=u*h,x=u*d,M=c*h,E=c*d;t[0]=h*m,t[4]=-g,t[8]=d*m,t[1]=v*g+E,t[5]=u*m,t[9]=x*g-M,t[2]=M*g-x,t[6]=c*m,t[10]=E*g+v}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(HC,e,GC)}lookAt(e,t,r){const o=this.elements;return Kn.subVectors(e,t),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),kr.crossVectors(r,Kn),kr.lengthSq()===0&&(Math.abs(r.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),kr.crossVectors(r,Kn)),kr.normalize(),yu.crossVectors(Kn,kr),o[0]=kr.x,o[4]=yu.x,o[8]=Kn.x,o[1]=kr.y,o[5]=yu.y,o[9]=Kn.y,o[2]=kr.z,o[6]=yu.z,o[10]=Kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],c=r[4],h=r[8],d=r[12],m=r[1],g=r[5],v=r[9],x=r[13],M=r[2],E=r[6],S=r[10],y=r[14],D=r[3],C=r[7],w=r[11],B=r[15],F=o[0],N=o[4],O=o[8],b=o[12],R=o[1],L=o[5],K=o[9],X=o[13],ae=o[2],ce=o[6],le=o[10],se=o[14],z=o[3],ue=o[7],oe=o[11],k=o[15];return l[0]=u*F+c*R+h*ae+d*z,l[4]=u*N+c*L+h*ce+d*ue,l[8]=u*O+c*K+h*le+d*oe,l[12]=u*b+c*X+h*se+d*k,l[1]=m*F+g*R+v*ae+x*z,l[5]=m*N+g*L+v*ce+x*ue,l[9]=m*O+g*K+v*le+x*oe,l[13]=m*b+g*X+v*se+x*k,l[2]=M*F+E*R+S*ae+y*z,l[6]=M*N+E*L+S*ce+y*ue,l[10]=M*O+E*K+S*le+y*oe,l[14]=M*b+E*X+S*se+y*k,l[3]=D*F+C*R+w*ae+B*z,l[7]=D*N+C*L+w*ce+B*ue,l[11]=D*O+C*K+w*le+B*oe,l[15]=D*b+C*X+w*se+B*k,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[12],u=e[1],c=e[5],h=e[9],d=e[13],m=e[2],g=e[6],v=e[10],x=e[14],M=e[3],E=e[7],S=e[11],y=e[15];return M*(+l*h*g-o*d*g-l*c*v+r*d*v+o*c*x-r*h*x)+E*(+t*h*x-t*d*v+l*u*v-o*u*x+o*d*m-l*h*m)+S*(+t*d*g-t*c*x-l*u*g+r*u*x+l*c*m-r*d*m)+y*(-o*c*m-t*h*g+t*c*v+o*u*g-r*u*v+r*h*m)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],c=e[5],h=e[6],d=e[7],m=e[8],g=e[9],v=e[10],x=e[11],M=e[12],E=e[13],S=e[14],y=e[15],D=g*S*d-E*v*d+E*h*x-c*S*x-g*h*y+c*v*y,C=M*v*d-m*S*d-M*h*x+u*S*x+m*h*y-u*v*y,w=m*E*d-M*g*d+M*c*x-u*E*x-m*c*y+u*g*y,B=M*g*h-m*E*h-M*c*v+u*E*v+m*c*S-u*g*S,F=t*D+r*C+o*w+l*B;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const N=1/F;return e[0]=D*N,e[1]=(E*v*l-g*S*l-E*o*x+r*S*x+g*o*y-r*v*y)*N,e[2]=(c*S*l-E*h*l+E*o*d-r*S*d-c*o*y+r*h*y)*N,e[3]=(g*h*l-c*v*l-g*o*d+r*v*d+c*o*x-r*h*x)*N,e[4]=C*N,e[5]=(m*S*l-M*v*l+M*o*x-t*S*x-m*o*y+t*v*y)*N,e[6]=(M*h*l-u*S*l-M*o*d+t*S*d+u*o*y-t*h*y)*N,e[7]=(u*v*l-m*h*l+m*o*d-t*v*d-u*o*x+t*h*x)*N,e[8]=w*N,e[9]=(M*g*l-m*E*l-M*r*x+t*E*x+m*r*y-t*g*y)*N,e[10]=(u*E*l-M*c*l+M*r*d-t*E*d-u*r*y+t*c*y)*N,e[11]=(m*c*l-u*g*l-m*r*d+t*g*d+u*r*x-t*c*x)*N,e[12]=B*N,e[13]=(m*E*o-M*g*o+M*r*v-t*E*v-m*r*S+t*g*S)*N,e[14]=(M*c*o-u*E*o-M*r*h+t*E*h+u*r*S-t*c*S)*N,e[15]=(u*g*o-m*c*o+m*r*h-t*g*h-u*r*v+t*c*v)*N,this}scale(e){const t=this.elements,r=e.x,o=e.y,l=e.z;return t[0]*=r,t[4]*=o,t[8]*=l,t[1]*=r,t[5]*=o,t[9]*=l,t[2]*=r,t[6]*=o,t[10]*=l,t[3]*=r,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),o=Math.sin(t),l=1-r,u=e.x,c=e.y,h=e.z,d=l*u,m=l*c;return this.set(d*u+r,d*c-o*h,d*h+o*c,0,d*c+o*h,m*c+r,m*h-o*u,0,d*h-o*c,m*h+o*u,l*h*h+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,l,u){return this.set(1,r,l,0,e,1,u,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){const o=this.elements,l=t._x,u=t._y,c=t._z,h=t._w,d=l+l,m=u+u,g=c+c,v=l*d,x=l*m,M=l*g,E=u*m,S=u*g,y=c*g,D=h*d,C=h*m,w=h*g,B=r.x,F=r.y,N=r.z;return o[0]=(1-(E+y))*B,o[1]=(x+w)*B,o[2]=(M-C)*B,o[3]=0,o[4]=(x-w)*F,o[5]=(1-(v+y))*F,o[6]=(S+D)*F,o[7]=0,o[8]=(M+C)*N,o[9]=(S-D)*N,o[10]=(1-(v+E))*N,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){const o=this.elements;let l=uo.set(o[0],o[1],o[2]).length();const u=uo.set(o[4],o[5],o[6]).length(),c=uo.set(o[8],o[9],o[10]).length();this.determinant()<0&&(l=-l),e.x=o[12],e.y=o[13],e.z=o[14],xi.copy(this);const d=1/l,m=1/u,g=1/c;return xi.elements[0]*=d,xi.elements[1]*=d,xi.elements[2]*=d,xi.elements[4]*=m,xi.elements[5]*=m,xi.elements[6]*=m,xi.elements[8]*=g,xi.elements[9]*=g,xi.elements[10]*=g,t.setFromRotationMatrix(xi),r.x=l,r.y=u,r.z=c,this}makePerspective(e,t,r,o,l,u,c=ar){const h=this.elements,d=2*l/(t-e),m=2*l/(r-o),g=(t+e)/(t-e),v=(r+o)/(r-o);let x,M;if(c===ar)x=-(u+l)/(u-l),M=-2*u*l/(u-l);else if(c===Zu)x=-u/(u-l),M=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return h[0]=d,h[4]=0,h[8]=g,h[12]=0,h[1]=0,h[5]=m,h[9]=v,h[13]=0,h[2]=0,h[6]=0,h[10]=x,h[14]=M,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,r,o,l,u,c=ar){const h=this.elements,d=1/(t-e),m=1/(r-o),g=1/(u-l),v=(t+e)*d,x=(r+o)*m;let M,E;if(c===ar)M=(u+l)*g,E=-2*g;else if(c===Zu)M=l*g,E=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return h[0]=2*d,h[4]=0,h[8]=0,h[12]=-v,h[1]=0,h[5]=2*m,h[9]=0,h[13]=-x,h[2]=0,h[6]=0,h[10]=E,h[14]=-M,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}}const uo=new q,xi=new Vt,HC=new q(0,0,0),GC=new q(1,1,1),kr=new q,yu=new q,Kn=new q,Z0=new Vt,Q0=new Ds;class Bi{constructor(e=0,t=0,r=0,o=Bi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const o=e.elements,l=o[0],u=o[4],c=o[8],h=o[1],d=o[5],m=o[9],g=o[2],v=o[6],x=o[10];switch(t){case"XYZ":this._y=Math.asin(En(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-m,x),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(v,d),this._z=0);break;case"YXZ":this._x=Math.asin(-En(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(c,x),this._z=Math.atan2(h,d)):(this._y=Math.atan2(-g,l),this._z=0);break;case"ZXY":this._x=Math.asin(En(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-g,x),this._z=Math.atan2(-u,d)):(this._y=0,this._z=Math.atan2(h,l));break;case"ZYX":this._y=Math.asin(-En(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(v,x),this._z=Math.atan2(h,l)):(this._x=0,this._z=Math.atan2(-u,d));break;case"YZX":this._z=Math.asin(En(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-m,d),this._y=Math.atan2(-g,l)):(this._x=0,this._y=Math.atan2(c,x));break;case"XZY":this._z=Math.asin(-En(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(v,d),this._y=Math.atan2(c,l)):(this._x=Math.atan2(-m,x),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return Z0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Z0,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Q0.setFromEuler(this),this.setFromQuaternion(Q0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Bi.DEFAULT_ORDER="XYZ";class Np{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let WC=0;const J0=new q,co=new Ds,tr=new Vt,xu=new q,Aa=new q,jC=new q,XC=new Ds,e_=new q(1,0,0),t_=new q(0,1,0),n_=new q(0,0,1),i_={type:"added"},YC={type:"removed"},fo={type:"childadded",child:null},gh={type:"childremoved",child:null};class wn extends Is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:WC++}),this.uuid=Go(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=wn.DEFAULT_UP.clone();const e=new q,t=new Bi,r=new Ds,o=new q(1,1,1);function l(){r.setFromEuler(t,!1)}function u(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Vt},normalMatrix:{value:new dt}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=wn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Np,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return co.setFromAxisAngle(e,t),this.quaternion.multiply(co),this}rotateOnWorldAxis(e,t){return co.setFromAxisAngle(e,t),this.quaternion.premultiply(co),this}rotateX(e){return this.rotateOnAxis(e_,e)}rotateY(e){return this.rotateOnAxis(t_,e)}rotateZ(e){return this.rotateOnAxis(n_,e)}translateOnAxis(e,t){return J0.copy(e).applyQuaternion(this.quaternion),this.position.add(J0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(e_,e)}translateY(e){return this.translateOnAxis(t_,e)}translateZ(e){return this.translateOnAxis(n_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(tr.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?xu.copy(e):xu.set(e,t,r);const o=this.parent;this.updateWorldMatrix(!0,!1),Aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?tr.lookAt(Aa,xu,this.up):tr.lookAt(xu,Aa,this.up),this.quaternion.setFromRotationMatrix(tr),o&&(tr.extractRotation(o.matrixWorld),co.setFromRotationMatrix(tr),this.quaternion.premultiply(co.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(i_),fo.child=e,this.dispatchEvent(fo),fo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(YC),gh.child=e,this.dispatchEvent(gh),gh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),tr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),tr.multiply(e.parent.matrixWorld)),e.applyMatrix4(tr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(i_),fo.child=e,this.dispatchEvent(fo),fo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){const u=this.children[r].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Aa,e,jC),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Aa,XC,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(c=>({boxInitialized:c.boxInitialized,boxMin:c.box.min.toArray(),boxMax:c.box.max.toArray(),sphereInitialized:c.sphereInitialized,sphereRadius:c.sphere.radius,sphereCenter:c.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function l(c,h){return c[h.uuid]===void 0&&(c[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){const h=c.shapes;if(Array.isArray(h))for(let d=0,m=h.length;d<m;d++){const g=h[d];l(e.shapes,g)}else l(e.shapes,h)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const c=[];for(let h=0,d=this.material.length;h<d;h++)c.push(l(e.materials,this.material[h]));o.material=c}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let c=0;c<this.children.length;c++)o.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let c=0;c<this.animations.length;c++){const h=this.animations[c];o.animations.push(l(e.animations,h))}}if(t){const c=u(e.geometries),h=u(e.materials),d=u(e.textures),m=u(e.images),g=u(e.shapes),v=u(e.skeletons),x=u(e.animations),M=u(e.nodes);c.length>0&&(r.geometries=c),h.length>0&&(r.materials=h),d.length>0&&(r.textures=d),m.length>0&&(r.images=m),g.length>0&&(r.shapes=g),v.length>0&&(r.skeletons=v),x.length>0&&(r.animations=x),M.length>0&&(r.nodes=M)}return r.object=o,r;function u(c){const h=[];for(const d in c){const m=c[d];delete m.metadata,h.push(m)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}}wn.DEFAULT_UP=new q(0,1,0);wn.DEFAULT_MATRIX_AUTO_UPDATE=!0;wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Si=new q,nr=new q,vh=new q,ir=new q,ho=new q,po=new q,r_=new q,_h=new q,yh=new q,xh=new q,Sh=new It,Mh=new It,Eh=new It;class Ei{constructor(e=new q,t=new q,r=new q){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),Si.subVectors(e,t),o.cross(Si);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,r,o,l){Si.subVectors(o,t),nr.subVectors(r,t),vh.subVectors(e,t);const u=Si.dot(Si),c=Si.dot(nr),h=Si.dot(vh),d=nr.dot(nr),m=nr.dot(vh),g=u*d-c*c;if(g===0)return l.set(0,0,0),null;const v=1/g,x=(d*h-c*m)*v,M=(u*m-c*h)*v;return l.set(1-x-M,M,x)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,ir)===null?!1:ir.x>=0&&ir.y>=0&&ir.x+ir.y<=1}static getInterpolation(e,t,r,o,l,u,c,h){return this.getBarycoord(e,t,r,o,ir)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(l,ir.x),h.addScaledVector(u,ir.y),h.addScaledVector(c,ir.z),h)}static getInterpolatedAttribute(e,t,r,o,l,u){return Sh.setScalar(0),Mh.setScalar(0),Eh.setScalar(0),Sh.fromBufferAttribute(e,t),Mh.fromBufferAttribute(e,r),Eh.fromBufferAttribute(e,o),u.setScalar(0),u.addScaledVector(Sh,l.x),u.addScaledVector(Mh,l.y),u.addScaledVector(Eh,l.z),u}static isFrontFacing(e,t,r,o){return Si.subVectors(r,t),nr.subVectors(e,t),Si.cross(nr).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),nr.subVectors(this.a,this.b),Si.cross(nr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ei.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ei.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,o,l){return Ei.getInterpolation(e,this.a,this.b,this.c,t,r,o,l)}containsPoint(e){return Ei.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ei.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,o=this.b,l=this.c;let u,c;ho.subVectors(o,r),po.subVectors(l,r),_h.subVectors(e,r);const h=ho.dot(_h),d=po.dot(_h);if(h<=0&&d<=0)return t.copy(r);yh.subVectors(e,o);const m=ho.dot(yh),g=po.dot(yh);if(m>=0&&g<=m)return t.copy(o);const v=h*g-m*d;if(v<=0&&h>=0&&m<=0)return u=h/(h-m),t.copy(r).addScaledVector(ho,u);xh.subVectors(e,l);const x=ho.dot(xh),M=po.dot(xh);if(M>=0&&x<=M)return t.copy(l);const E=x*d-h*M;if(E<=0&&d>=0&&M<=0)return c=d/(d-M),t.copy(r).addScaledVector(po,c);const S=m*M-x*g;if(S<=0&&g-m>=0&&x-M>=0)return r_.subVectors(l,o),c=(g-m)/(g-m+(x-M)),t.copy(o).addScaledVector(r_,c);const y=1/(S+E+v);return u=E*y,c=v*y,t.copy(r).addScaledVector(ho,u).addScaledVector(po,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Wx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Br={h:0,s:0,l:0},Su={h:0,s:0,l:0};function Th(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Tt{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=In){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.toWorkingColorSpace(this,t),this}setRGB(e,t,r,o=Et.workingColorSpace){return this.r=e,this.g=t,this.b=r,Et.toWorkingColorSpace(this,o),this}setHSL(e,t,r,o=Et.workingColorSpace){if(e=Dp(e,1),t=En(t,0,1),r=En(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,u=2*r-l;this.r=Th(u,l,e+1/3),this.g=Th(u,l,e),this.b=Th(u,l,e-1/3)}return Et.toWorkingColorSpace(this,o),this}setStyle(e,t=In){function r(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=o[1],c=o[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return r(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=In){const r=Wx[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}copyLinearToSRGB(e){return this.r=bo(e.r),this.g=bo(e.g),this.b=bo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=In){return Et.fromWorkingColorSpace(Sn.copy(this),e),Math.round(En(Sn.r*255,0,255))*65536+Math.round(En(Sn.g*255,0,255))*256+Math.round(En(Sn.b*255,0,255))}getHexString(e=In){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Et.workingColorSpace){Et.fromWorkingColorSpace(Sn.copy(this),t);const r=Sn.r,o=Sn.g,l=Sn.b,u=Math.max(r,o,l),c=Math.min(r,o,l);let h,d;const m=(c+u)/2;if(c===u)h=0,d=0;else{const g=u-c;switch(d=m<=.5?g/(u+c):g/(2-u-c),u){case r:h=(o-l)/g+(o<l?6:0);break;case o:h=(l-r)/g+2;break;case l:h=(r-o)/g+4;break}h/=6}return e.h=h,e.s=d,e.l=m,e}getRGB(e,t=Et.workingColorSpace){return Et.fromWorkingColorSpace(Sn.copy(this),t),e.r=Sn.r,e.g=Sn.g,e.b=Sn.b,e}getStyle(e=In){Et.fromWorkingColorSpace(Sn.copy(this),e);const t=Sn.r,r=Sn.g,o=Sn.b;return e!==In?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(Br),this.setHSL(Br.h+e,Br.s+t,Br.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Br),e.getHSL(Su);const r=Ba(Br.h,Su.h,t),o=Ba(Br.s,Su.s,t),l=Ba(Br.l,Su.l,t);return this.setHSL(r,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*o,this.g=l[1]*t+l[4]*r+l[7]*o,this.b=l[2]*t+l[5]*r+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Sn=new Tt;Tt.NAMES=Wx;let qC=0;class tl extends Is{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qC++}),this.uuid=Go(),this.name="",this.blending=Ro,this.side=Kr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nd,this.blendDst=id,this.blendEquation=Ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=No,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=z0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ro,this.stencilZFail=ro,this.stencilZPass=ro,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==Ro&&(r.blending=this.blending),this.side!==Kr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==nd&&(r.blendSrc=this.blendSrc),this.blendDst!==id&&(r.blendDst=this.blendDst),this.blendEquation!==Ms&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==No&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==z0&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ro&&(r.stencilFail=this.stencilFail),this.stencilZFail!==ro&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==ro&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(l){const u=[];for(const c in l){const h=l[c];delete h.metadata,u.push(h)}return u}if(t){const l=o(e.textures),u=o(e.images);l.length>0&&(r.textures=l),u.length>0&&(r.images=u)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const o=t.length;r=new Array(o);for(let l=0;l!==o;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Up extends tl{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=Ax,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Zt=new q,Mu=new lt;class ki{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=V0,this.updateRanges=[],this.gpuType=or,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)Mu.fromBufferAttribute(this,t),Mu.applyMatrix3(e),this.setXY(t,Mu.x,Mu.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=yo(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Dn(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=yo(t,this.array)),t}setX(e,t){return this.normalized&&(t=Dn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=yo(t,this.array)),t}setY(e,t){return this.normalized&&(t=Dn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=yo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Dn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=yo(t,this.array)),t}setW(e,t){return this.normalized&&(t=Dn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=Dn(t,this.array),r=Dn(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=Dn(t,this.array),r=Dn(r,this.array),o=Dn(o,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e*=this.itemSize,this.normalized&&(t=Dn(t,this.array),r=Dn(r,this.array),o=Dn(o,this.array),l=Dn(l,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==V0&&(e.usage=this.usage),e}}class jx extends ki{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class Xx extends ki{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class An extends ki{constructor(e,t,r){super(new Float32Array(e),t,r)}}let KC=0;const ui=new Vt,wh=new wn,mo=new q,$n=new el,Ca=new el,un=new q;class zi extends Is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:KC++}),this.uuid=Go(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vx(e)?Xx:jx)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new dt().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,t,r){return ui.makeTranslation(e,t,r),this.applyMatrix4(ui),this}scale(e,t,r){return ui.makeScale(e,t,r),this.applyMatrix4(ui),this}lookAt(e){return wh.lookAt(e),wh.updateMatrix(),this.applyMatrix4(wh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mo).negate(),this.translate(mo.x,mo.y,mo.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let o=0,l=e.length;o<l;o++){const u=e[o];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new An(r,3))}else{for(let r=0,o=t.count;r<o;r++){const l=e[r];t.setXYZ(r,l.x,l.y,l.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new el);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const l=t[r];$n.setFromBufferAttribute(l),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Lp);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){const r=this.boundingSphere.center;if($n.setFromBufferAttribute(e),t)for(let l=0,u=t.length;l<u;l++){const c=t[l];Ca.setFromBufferAttribute(c),this.morphTargetsRelative?(un.addVectors($n.min,Ca.min),$n.expandByPoint(un),un.addVectors($n.max,Ca.max),$n.expandByPoint(un)):($n.expandByPoint(Ca.min),$n.expandByPoint(Ca.max))}$n.getCenter(r);let o=0;for(let l=0,u=e.count;l<u;l++)un.fromBufferAttribute(e,l),o=Math.max(o,r.distanceToSquared(un));if(t)for(let l=0,u=t.length;l<u;l++){const c=t[l],h=this.morphTargetsRelative;for(let d=0,m=c.count;d<m;d++)un.fromBufferAttribute(c,d),h&&(mo.fromBufferAttribute(e,d),un.add(mo)),o=Math.max(o,r.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,o=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ki(new Float32Array(4*r.count),4));const u=this.getAttribute("tangent"),c=[],h=[];for(let O=0;O<r.count;O++)c[O]=new q,h[O]=new q;const d=new q,m=new q,g=new q,v=new lt,x=new lt,M=new lt,E=new q,S=new q;function y(O,b,R){d.fromBufferAttribute(r,O),m.fromBufferAttribute(r,b),g.fromBufferAttribute(r,R),v.fromBufferAttribute(l,O),x.fromBufferAttribute(l,b),M.fromBufferAttribute(l,R),m.sub(d),g.sub(d),x.sub(v),M.sub(v);const L=1/(x.x*M.y-M.x*x.y);isFinite(L)&&(E.copy(m).multiplyScalar(M.y).addScaledVector(g,-x.y).multiplyScalar(L),S.copy(g).multiplyScalar(x.x).addScaledVector(m,-M.x).multiplyScalar(L),c[O].add(E),c[b].add(E),c[R].add(E),h[O].add(S),h[b].add(S),h[R].add(S))}let D=this.groups;D.length===0&&(D=[{start:0,count:e.count}]);for(let O=0,b=D.length;O<b;++O){const R=D[O],L=R.start,K=R.count;for(let X=L,ae=L+K;X<ae;X+=3)y(e.getX(X+0),e.getX(X+1),e.getX(X+2))}const C=new q,w=new q,B=new q,F=new q;function N(O){B.fromBufferAttribute(o,O),F.copy(B);const b=c[O];C.copy(b),C.sub(B.multiplyScalar(B.dot(b))).normalize(),w.crossVectors(F,b);const L=w.dot(h[O])<0?-1:1;u.setXYZW(O,C.x,C.y,C.z,L)}for(let O=0,b=D.length;O<b;++O){const R=D[O],L=R.start,K=R.count;for(let X=L,ae=L+K;X<ae;X+=3)N(e.getX(X+0)),N(e.getX(X+1)),N(e.getX(X+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new ki(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let v=0,x=r.count;v<x;v++)r.setXYZ(v,0,0,0);const o=new q,l=new q,u=new q,c=new q,h=new q,d=new q,m=new q,g=new q;if(e)for(let v=0,x=e.count;v<x;v+=3){const M=e.getX(v+0),E=e.getX(v+1),S=e.getX(v+2);o.fromBufferAttribute(t,M),l.fromBufferAttribute(t,E),u.fromBufferAttribute(t,S),m.subVectors(u,l),g.subVectors(o,l),m.cross(g),c.fromBufferAttribute(r,M),h.fromBufferAttribute(r,E),d.fromBufferAttribute(r,S),c.add(m),h.add(m),d.add(m),r.setXYZ(M,c.x,c.y,c.z),r.setXYZ(E,h.x,h.y,h.z),r.setXYZ(S,d.x,d.y,d.z)}else for(let v=0,x=t.count;v<x;v+=3)o.fromBufferAttribute(t,v+0),l.fromBufferAttribute(t,v+1),u.fromBufferAttribute(t,v+2),m.subVectors(u,l),g.subVectors(o,l),m.cross(g),r.setXYZ(v+0,m.x,m.y,m.z),r.setXYZ(v+1,m.x,m.y,m.z),r.setXYZ(v+2,m.x,m.y,m.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)un.fromBufferAttribute(e,t),un.normalize(),e.setXYZ(t,un.x,un.y,un.z)}toNonIndexed(){function e(c,h){const d=c.array,m=c.itemSize,g=c.normalized,v=new d.constructor(h.length*m);let x=0,M=0;for(let E=0,S=h.length;E<S;E++){c.isInterleavedBufferAttribute?x=h[E]*c.data.stride+c.offset:x=h[E]*m;for(let y=0;y<m;y++)v[M++]=d[x++]}return new ki(v,m,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new zi,r=this.index.array,o=this.attributes;for(const c in o){const h=o[c],d=e(h,r);t.setAttribute(c,d)}const l=this.morphAttributes;for(const c in l){const h=[],d=l[c];for(let m=0,g=d.length;m<g;m++){const v=d[m],x=e(v,r);h.push(x)}t.morphAttributes[c]=h}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let c=0,h=u.length;c<h;c++){const d=u[c];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const d in h)h[d]!==void 0&&(e[d]=h[d]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const h in r){const d=r[h];e.data.attributes[h]=d.toJSON(e.data)}const o={};let l=!1;for(const h in this.morphAttributes){const d=this.morphAttributes[h],m=[];for(let g=0,v=d.length;g<v;g++){const x=d[g];m.push(x.toJSON(e.data))}m.length>0&&(o[h]=m,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const c=this.boundingSphere;return c!==null&&(e.data.boundingSphere={center:c.center.toArray(),radius:c.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(t));const o=e.attributes;for(const d in o){const m=o[d];this.setAttribute(d,m.clone(t))}const l=e.morphAttributes;for(const d in l){const m=[],g=l[d];for(let v=0,x=g.length;v<x;v++)m.push(g[v].clone(t));this.morphAttributes[d]=m}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let d=0,m=u.length;d<m;d++){const g=u[d];this.addGroup(g.start,g.count,g.materialIndex)}const c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const s_=new Vt,ms=new Ip,Eu=new Lp,o_=new q,Tu=new q,wu=new q,Au=new q,Ah=new q,Cu=new q,a_=new q,Ru=new q;class cn extends wn{constructor(e=new zi,t=new Up){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const c=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=l}}}}getVertexPosition(e,t){const r=this.geometry,o=r.attributes.position,l=r.morphAttributes.position,u=r.morphTargetsRelative;t.fromBufferAttribute(o,e);const c=this.morphTargetInfluences;if(l&&c){Cu.set(0,0,0);for(let h=0,d=l.length;h<d;h++){const m=c[h],g=l[h];m!==0&&(Ah.fromBufferAttribute(g,e),u?Cu.addScaledVector(Ah,m):Cu.addScaledVector(Ah.sub(t),m))}t.add(Cu)}return t}raycast(e,t){const r=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Eu.copy(r.boundingSphere),Eu.applyMatrix4(l),ms.copy(e.ray).recast(e.near),!(Eu.containsPoint(ms.origin)===!1&&(ms.intersectSphere(Eu,o_)===null||ms.origin.distanceToSquared(o_)>(e.far-e.near)**2))&&(s_.copy(l).invert(),ms.copy(e.ray).applyMatrix4(s_),!(r.boundingBox!==null&&ms.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,ms)))}_computeIntersections(e,t,r){let o;const l=this.geometry,u=this.material,c=l.index,h=l.attributes.position,d=l.attributes.uv,m=l.attributes.uv1,g=l.attributes.normal,v=l.groups,x=l.drawRange;if(c!==null)if(Array.isArray(u))for(let M=0,E=v.length;M<E;M++){const S=v[M],y=u[S.materialIndex],D=Math.max(S.start,x.start),C=Math.min(c.count,Math.min(S.start+S.count,x.start+x.count));for(let w=D,B=C;w<B;w+=3){const F=c.getX(w),N=c.getX(w+1),O=c.getX(w+2);o=Pu(this,y,e,r,d,m,g,F,N,O),o&&(o.faceIndex=Math.floor(w/3),o.face.materialIndex=S.materialIndex,t.push(o))}}else{const M=Math.max(0,x.start),E=Math.min(c.count,x.start+x.count);for(let S=M,y=E;S<y;S+=3){const D=c.getX(S),C=c.getX(S+1),w=c.getX(S+2);o=Pu(this,u,e,r,d,m,g,D,C,w),o&&(o.faceIndex=Math.floor(S/3),t.push(o))}}else if(h!==void 0)if(Array.isArray(u))for(let M=0,E=v.length;M<E;M++){const S=v[M],y=u[S.materialIndex],D=Math.max(S.start,x.start),C=Math.min(h.count,Math.min(S.start+S.count,x.start+x.count));for(let w=D,B=C;w<B;w+=3){const F=w,N=w+1,O=w+2;o=Pu(this,y,e,r,d,m,g,F,N,O),o&&(o.faceIndex=Math.floor(w/3),o.face.materialIndex=S.materialIndex,t.push(o))}}else{const M=Math.max(0,x.start),E=Math.min(h.count,x.start+x.count);for(let S=M,y=E;S<y;S+=3){const D=S,C=S+1,w=S+2;o=Pu(this,u,e,r,d,m,g,D,C,w),o&&(o.faceIndex=Math.floor(S/3),t.push(o))}}}}function $C(n,e,t,r,o,l,u,c){let h;if(e.side===Wn?h=r.intersectTriangle(u,l,o,!0,c):h=r.intersectTriangle(o,l,u,e.side===Kr,c),h===null)return null;Ru.copy(c),Ru.applyMatrix4(n.matrixWorld);const d=t.ray.origin.distanceTo(Ru);return d<t.near||d>t.far?null:{distance:d,point:Ru.clone(),object:n}}function Pu(n,e,t,r,o,l,u,c,h,d){n.getVertexPosition(c,Tu),n.getVertexPosition(h,wu),n.getVertexPosition(d,Au);const m=$C(n,e,t,r,Tu,wu,Au,a_);if(m){const g=new q;Ei.getBarycoord(a_,Tu,wu,Au,g),o&&(m.uv=Ei.getInterpolatedAttribute(o,c,h,d,g,new lt)),l&&(m.uv1=Ei.getInterpolatedAttribute(l,c,h,d,g,new lt)),u&&(m.normal=Ei.getInterpolatedAttribute(u,c,h,d,g,new q),m.normal.dot(r.direction)>0&&m.normal.multiplyScalar(-1));const v={a:c,b:h,c:d,normal:new q,materialIndex:0};Ei.getNormal(Tu,wu,Au,v.normal),m.face=v,m.barycoord=g}return m}class lr extends zi{constructor(e=1,t=1,r=1,o=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:l,depthSegments:u};const c=this;o=Math.floor(o),l=Math.floor(l),u=Math.floor(u);const h=[],d=[],m=[],g=[];let v=0,x=0;M("z","y","x",-1,-1,r,t,e,u,l,0),M("z","y","x",1,-1,r,t,-e,u,l,1),M("x","z","y",1,1,e,r,t,o,u,2),M("x","z","y",1,-1,e,r,-t,o,u,3),M("x","y","z",1,-1,e,t,r,o,l,4),M("x","y","z",-1,-1,e,t,-r,o,l,5),this.setIndex(h),this.setAttribute("position",new An(d,3)),this.setAttribute("normal",new An(m,3)),this.setAttribute("uv",new An(g,2));function M(E,S,y,D,C,w,B,F,N,O,b){const R=w/N,L=B/O,K=w/2,X=B/2,ae=F/2,ce=N+1,le=O+1;let se=0,z=0;const ue=new q;for(let oe=0;oe<le;oe++){const k=oe*L-X;for(let re=0;re<ce;re++){const Be=re*R-K;ue[E]=Be*D,ue[S]=k*C,ue[y]=ae,d.push(ue.x,ue.y,ue.z),ue[E]=0,ue[S]=0,ue[y]=F>0?1:-1,m.push(ue.x,ue.y,ue.z),g.push(re/N),g.push(1-oe/O),se+=1}}for(let oe=0;oe<O;oe++)for(let k=0;k<N;k++){const re=v+k+ce*oe,Be=v+k+ce*(oe+1),J=v+(k+1)+ce*(oe+1),fe=v+(k+1)+ce*oe;h.push(re,Be,fe),h.push(Be,J,fe),z+=6}c.addGroup(x,z,b),x+=z,v+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Bo(n){const e={};for(const t in n){e[t]={};for(const r in n[t]){const o=n[t][r];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone():Array.isArray(o)?e[t][r]=o.slice():e[t][r]=o}}return e}function Ln(n){const e={};for(let t=0;t<n.length;t++){const r=Bo(n[t]);for(const o in r)e[o]=r[o]}return e}function ZC(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Yx(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Et.workingColorSpace}const QC={clone:Bo,merge:Ln};var JC=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,eR=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class $r extends tl{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=JC,this.fragmentShader=eR,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Bo(e.uniforms),this.uniformsGroups=ZC(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?t.uniforms[o]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[o]={type:"m4",value:u.toArray()}:t.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}}class qx extends wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=ar}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const zr=new q,l_=new lt,u_=new lt;class Zn extends qx{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=qa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ka*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qa*2*Math.atan(Math.tan(ka*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){zr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zr.x,zr.y).multiplyScalar(-e/zr.z),zr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(zr.x,zr.y).multiplyScalar(-e/zr.z)}getViewSize(e,t){return this.getViewBounds(e,l_,u_),t.subVectors(u_,l_)}setViewOffset(e,t,r,o,l,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ka*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,l=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const h=u.fullWidth,d=u.fullHeight;l+=u.offsetX*o/h,t-=u.offsetY*r/d,o*=u.width/h,r*=u.height/d}const c=this.filmOffset;c!==0&&(l+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const go=-90,vo=1;class tR extends wn{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Zn(go,vo,e,t);o.layers=this.layers,this.add(o);const l=new Zn(go,vo,e,t);l.layers=this.layers,this.add(l);const u=new Zn(go,vo,e,t);u.layers=this.layers,this.add(u);const c=new Zn(go,vo,e,t);c.layers=this.layers,this.add(c);const h=new Zn(go,vo,e,t);h.layers=this.layers,this.add(h);const d=new Zn(go,vo,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,o,l,u,c,h]=t;for(const d of t)this.remove(d);if(e===ar)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===Zu)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,u,c,h,d,m]=this.children,g=e.getRenderTarget(),v=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;const E=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,o),e.render(t,l),e.setRenderTarget(r,1,o),e.render(t,u),e.setRenderTarget(r,2,o),e.render(t,c),e.setRenderTarget(r,3,o),e.render(t,h),e.setRenderTarget(r,4,o),e.render(t,d),r.texture.generateMipmaps=E,e.setRenderTarget(r,5,o),e.render(t,m),e.setRenderTarget(g,v,x),e.xr.enabled=M,r.texture.needsPMREMUpdate=!0}}class Kx extends Nn{constructor(e,t,r,o,l,u,c,h,d,m){e=e!==void 0?e:[],t=t!==void 0?t:Uo,super(e,t,r,o,l,u,c,h,d,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class nR extends bs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new Kx(o,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ui}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new lr(5,5,5),l=new $r({name:"CubemapFromEquirect",uniforms:Bo(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Wn,blending:jr});l.uniforms.tEquirect.value=t;const u=new cn(o,l),c=t.minFilter;return t.minFilter===As&&(t.minFilter=Ui),new tR(1,10,this).update(e,u),t.minFilter=c,u.geometry.dispose(),u.material.dispose(),this}clear(e,t,r,o){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,r,o);e.setRenderTarget(l)}}const Ch=new q,iR=new q,rR=new dt;class Gr{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const o=Ch.subVectors(r,t).cross(iR.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const r=e.delta(Ch),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/o;return l<0||l>1?null:t.copy(e.start).addScaledVector(r,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||rR.getNormalMatrix(e),o=this.coplanarPoint(Ch).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const gs=new Lp,bu=new q;class Fp{constructor(e=new Gr,t=new Gr,r=new Gr,o=new Gr,l=new Gr,u=new Gr){this.planes=[e,t,r,o,l,u]}set(e,t,r,o,l,u){const c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(r),c[3].copy(o),c[4].copy(l),c[5].copy(u),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=ar){const r=this.planes,o=e.elements,l=o[0],u=o[1],c=o[2],h=o[3],d=o[4],m=o[5],g=o[6],v=o[7],x=o[8],M=o[9],E=o[10],S=o[11],y=o[12],D=o[13],C=o[14],w=o[15];if(r[0].setComponents(h-l,v-d,S-x,w-y).normalize(),r[1].setComponents(h+l,v+d,S+x,w+y).normalize(),r[2].setComponents(h+u,v+m,S+M,w+D).normalize(),r[3].setComponents(h-u,v-m,S-M,w-D).normalize(),r[4].setComponents(h-c,v-g,S-E,w-C).normalize(),t===ar)r[5].setComponents(h+c,v+g,S+E,w+C).normalize();else if(t===Zu)r[5].setComponents(c,g,E,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(e){return gs.center.set(0,0,0),gs.radius=.7071067811865476,gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(e){const t=this.planes,r=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const o=t[r];if(bu.x=o.normal.x>0?e.max.x:e.min.x,bu.y=o.normal.y>0?e.max.y:e.min.y,bu.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(bu)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function $x(){let n=null,e=!1,t=null,r=null;function o(l,u){t(l,u),r=n.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(r=n.requestAnimationFrame(o),e=!0)},stop:function(){n.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){n=l}}}function sR(n){const e=new WeakMap;function t(c,h){const d=c.array,m=c.usage,g=d.byteLength,v=n.createBuffer();n.bindBuffer(h,v),n.bufferData(h,d,m),c.onUploadCallback();let x;if(d instanceof Float32Array)x=n.FLOAT;else if(d instanceof Uint16Array)c.isFloat16BufferAttribute?x=n.HALF_FLOAT:x=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=n.SHORT;else if(d instanceof Uint32Array)x=n.UNSIGNED_INT;else if(d instanceof Int32Array)x=n.INT;else if(d instanceof Int8Array)x=n.BYTE;else if(d instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:v,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:g}}function r(c,h,d){const m=h.array,g=h.updateRanges;if(n.bindBuffer(d,c),g.length===0)n.bufferSubData(d,0,m);else{g.sort((x,M)=>x.start-M.start);let v=0;for(let x=1;x<g.length;x++){const M=g[v],E=g[x];E.start<=M.start+M.count+1?M.count=Math.max(M.count,E.start+E.count-M.start):(++v,g[v]=E)}g.length=v+1;for(let x=0,M=g.length;x<M;x++){const E=g[x];n.bufferSubData(d,E.start*m.BYTES_PER_ELEMENT,m,E.start,E.count)}h.clearUpdateRanges()}h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function l(c){c.isInterleavedBufferAttribute&&(c=c.data);const h=e.get(c);h&&(n.deleteBuffer(h.buffer),e.delete(c))}function u(c,h){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const m=e.get(c);(!m||m.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const d=e.get(c);if(d===void 0)e.set(c,t(c,h));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,c,h),d.version=c.version}}return{get:o,remove:l,update:u}}class nl extends zi{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};const l=e/2,u=t/2,c=Math.floor(r),h=Math.floor(o),d=c+1,m=h+1,g=e/c,v=t/h,x=[],M=[],E=[],S=[];for(let y=0;y<m;y++){const D=y*v-u;for(let C=0;C<d;C++){const w=C*g-l;M.push(w,-D,0),E.push(0,0,1),S.push(C/c),S.push(1-y/h)}}for(let y=0;y<h;y++)for(let D=0;D<c;D++){const C=D+d*y,w=D+d*(y+1),B=D+1+d*(y+1),F=D+1+d*y;x.push(C,w,F),x.push(w,B,F)}this.setIndex(x),this.setAttribute("position",new An(M,3)),this.setAttribute("normal",new An(E,3)),this.setAttribute("uv",new An(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nl(e.width,e.height,e.widthSegments,e.heightSegments)}}var oR=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,aR=`#ifdef USE_ALPHAHASH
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
#endif`,lR=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,uR=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cR=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fR=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hR=`#ifdef USE_AOMAP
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
#endif`,dR=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pR=`#ifdef USE_BATCHING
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
#endif`,mR=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gR=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vR=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_R=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yR=`#ifdef USE_IRIDESCENCE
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
#endif`,xR=`#ifdef USE_BUMPMAP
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
#endif`,SR=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,MR=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ER=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,TR=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wR=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,AR=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,CR=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,RR=`#if defined( USE_COLOR_ALPHA )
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
#endif`,PR=`#define PI 3.141592653589793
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
} // validated`,bR=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,DR=`vec3 transformedNormal = objectNormal;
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
#endif`,LR=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,IR=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,NR=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,UR=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,FR="gl_FragColor = linearToOutputTexel( gl_FragColor );",OR=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kR=`#ifdef USE_ENVMAP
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
#endif`,BR=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zR=`#ifdef USE_ENVMAP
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
#endif`,VR=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,HR=`#ifdef USE_ENVMAP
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
#endif`,GR=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,WR=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jR=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,XR=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,YR=`#ifdef USE_GRADIENTMAP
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
}`,qR=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,KR=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$R=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ZR=`uniform bool receiveShadow;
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
#endif`,QR=`#ifdef USE_ENVMAP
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
#endif`,JR=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,eP=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tP=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nP=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,iP=`PhysicalMaterial material;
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
#endif`,rP=`struct PhysicalMaterial {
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
}`,sP=`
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
#endif`,oP=`#if defined( RE_IndirectDiffuse )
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
#endif`,aP=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lP=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,uP=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cP=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fP=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hP=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dP=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pP=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mP=`#if defined( USE_POINTS_UV )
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
#endif`,gP=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vP=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_P=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yP=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xP=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,SP=`#ifdef USE_MORPHTARGETS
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
#endif`,MP=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,EP=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,TP=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wP=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,AP=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,CP=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,RP=`#ifdef USE_NORMALMAP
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
#endif`,PP=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bP=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,DP=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,LP=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,IP=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,NP=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,UP=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,FP=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,OP=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kP=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,BP=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zP=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,VP=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,HP=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,GP=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,WP=`float getShadowMask() {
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
}`,jP=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,XP=`#ifdef USE_SKINNING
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
#endif`,YP=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qP=`#ifdef USE_SKINNING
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
#endif`,KP=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$P=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ZP=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,QP=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,JP=`#ifdef USE_TRANSMISSION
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
#endif`,eb=`#ifdef USE_TRANSMISSION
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
#endif`,tb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ib=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const sb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ob=`uniform sampler2D t2D;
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
}`,ab=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ub=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fb=`#include <common>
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
}`,hb=`#if DEPTH_PACKING == 3200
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
}`,db=`#define DISTANCE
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
}`,pb=`#define DISTANCE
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
}`,mb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vb=`uniform float scale;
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
}`,_b=`uniform vec3 diffuse;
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
}`,yb=`#include <common>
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
}`,xb=`uniform vec3 diffuse;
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
}`,Sb=`#define LAMBERT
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
}`,Mb=`#define LAMBERT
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
}`,Eb=`#define MATCAP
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
}`,Tb=`#define MATCAP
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
}`,wb=`#define NORMAL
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
}`,Ab=`#define NORMAL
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
}`,Cb=`#define PHONG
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
}`,Rb=`#define PHONG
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
}`,Pb=`#define STANDARD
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
}`,bb=`#define STANDARD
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
}`,Db=`#define TOON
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
}`,Lb=`#define TOON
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
}`,Ib=`uniform float size;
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
}`,Nb=`uniform vec3 diffuse;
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
}`,Ub=`#include <common>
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
}`,Fb=`uniform vec3 color;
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
}`,Ob=`uniform float rotation;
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
}`,kb=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:oR,alphahash_pars_fragment:aR,alphamap_fragment:lR,alphamap_pars_fragment:uR,alphatest_fragment:cR,alphatest_pars_fragment:fR,aomap_fragment:hR,aomap_pars_fragment:dR,batching_pars_vertex:pR,batching_vertex:mR,begin_vertex:gR,beginnormal_vertex:vR,bsdfs:_R,iridescence_fragment:yR,bumpmap_pars_fragment:xR,clipping_planes_fragment:SR,clipping_planes_pars_fragment:MR,clipping_planes_pars_vertex:ER,clipping_planes_vertex:TR,color_fragment:wR,color_pars_fragment:AR,color_pars_vertex:CR,color_vertex:RR,common:PR,cube_uv_reflection_fragment:bR,defaultnormal_vertex:DR,displacementmap_pars_vertex:LR,displacementmap_vertex:IR,emissivemap_fragment:NR,emissivemap_pars_fragment:UR,colorspace_fragment:FR,colorspace_pars_fragment:OR,envmap_fragment:kR,envmap_common_pars_fragment:BR,envmap_pars_fragment:zR,envmap_pars_vertex:VR,envmap_physical_pars_fragment:QR,envmap_vertex:HR,fog_vertex:GR,fog_pars_vertex:WR,fog_fragment:jR,fog_pars_fragment:XR,gradientmap_pars_fragment:YR,lightmap_pars_fragment:qR,lights_lambert_fragment:KR,lights_lambert_pars_fragment:$R,lights_pars_begin:ZR,lights_toon_fragment:JR,lights_toon_pars_fragment:eP,lights_phong_fragment:tP,lights_phong_pars_fragment:nP,lights_physical_fragment:iP,lights_physical_pars_fragment:rP,lights_fragment_begin:sP,lights_fragment_maps:oP,lights_fragment_end:aP,logdepthbuf_fragment:lP,logdepthbuf_pars_fragment:uP,logdepthbuf_pars_vertex:cP,logdepthbuf_vertex:fP,map_fragment:hP,map_pars_fragment:dP,map_particle_fragment:pP,map_particle_pars_fragment:mP,metalnessmap_fragment:gP,metalnessmap_pars_fragment:vP,morphinstance_vertex:_P,morphcolor_vertex:yP,morphnormal_vertex:xP,morphtarget_pars_vertex:SP,morphtarget_vertex:MP,normal_fragment_begin:EP,normal_fragment_maps:TP,normal_pars_fragment:wP,normal_pars_vertex:AP,normal_vertex:CP,normalmap_pars_fragment:RP,clearcoat_normal_fragment_begin:PP,clearcoat_normal_fragment_maps:bP,clearcoat_pars_fragment:DP,iridescence_pars_fragment:LP,opaque_fragment:IP,packing:NP,premultiplied_alpha_fragment:UP,project_vertex:FP,dithering_fragment:OP,dithering_pars_fragment:kP,roughnessmap_fragment:BP,roughnessmap_pars_fragment:zP,shadowmap_pars_fragment:VP,shadowmap_pars_vertex:HP,shadowmap_vertex:GP,shadowmask_pars_fragment:WP,skinbase_vertex:jP,skinning_pars_vertex:XP,skinning_vertex:YP,skinnormal_vertex:qP,specularmap_fragment:KP,specularmap_pars_fragment:$P,tonemapping_fragment:ZP,tonemapping_pars_fragment:QP,transmission_fragment:JP,transmission_pars_fragment:eb,uv_pars_fragment:tb,uv_pars_vertex:nb,uv_vertex:ib,worldpos_vertex:rb,background_vert:sb,background_frag:ob,backgroundCube_vert:ab,backgroundCube_frag:lb,cube_vert:ub,cube_frag:cb,depth_vert:fb,depth_frag:hb,distanceRGBA_vert:db,distanceRGBA_frag:pb,equirect_vert:mb,equirect_frag:gb,linedashed_vert:vb,linedashed_frag:_b,meshbasic_vert:yb,meshbasic_frag:xb,meshlambert_vert:Sb,meshlambert_frag:Mb,meshmatcap_vert:Eb,meshmatcap_frag:Tb,meshnormal_vert:wb,meshnormal_frag:Ab,meshphong_vert:Cb,meshphong_frag:Rb,meshphysical_vert:Pb,meshphysical_frag:bb,meshtoon_vert:Db,meshtoon_frag:Lb,points_vert:Ib,points_frag:Nb,shadow_vert:Ub,shadow_frag:Fb,sprite_vert:Ob,sprite_frag:kb},Ne={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},Ii={basic:{uniforms:Ln([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:Ln([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Tt(0)}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:Ln([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:Ln([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:Ln([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new Tt(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:Ln([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:Ln([Ne.points,Ne.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:Ln([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:Ln([Ne.common,Ne.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:Ln([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:Ln([Ne.sprite,Ne.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distanceRGBA:{uniforms:Ln([Ne.common,Ne.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distanceRGBA_vert,fragmentShader:pt.distanceRGBA_frag},shadow:{uniforms:Ln([Ne.lights,Ne.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};Ii.physical={uniforms:Ln([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};const Du={r:0,b:0,g:0},vs=new Bi,Bb=new Vt;function zb(n,e,t,r,o,l,u){const c=new Tt(0);let h=l===!0?0:1,d,m,g=null,v=0,x=null;function M(D){let C=D.isScene===!0?D.background:null;return C&&C.isTexture&&(C=(D.backgroundBlurriness>0?t:e).get(C)),C}function E(D){let C=!1;const w=M(D);w===null?y(c,h):w&&w.isColor&&(y(w,1),C=!0);const B=n.xr.getEnvironmentBlendMode();B==="additive"?r.buffers.color.setClear(0,0,0,1,u):B==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,u),(n.autoClear||C)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(D,C){const w=M(C);w&&(w.isCubeTexture||w.mapping===ac)?(m===void 0&&(m=new cn(new lr(1,1,1),new $r({name:"BackgroundCubeMaterial",uniforms:Bo(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(B,F,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(m)),vs.copy(C.backgroundRotation),vs.x*=-1,vs.y*=-1,vs.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),m.material.uniforms.envMap.value=w,m.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(Bb.makeRotationFromEuler(vs)),m.material.toneMapped=Et.getTransfer(w.colorSpace)!==Dt,(g!==w||v!==w.version||x!==n.toneMapping)&&(m.material.needsUpdate=!0,g=w,v=w.version,x=n.toneMapping),m.layers.enableAll(),D.unshift(m,m.geometry,m.material,0,0,null)):w&&w.isTexture&&(d===void 0&&(d=new cn(new nl(2,2),new $r({name:"BackgroundMaterial",uniforms:Bo(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:Kr,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(d)),d.material.uniforms.t2D.value=w,d.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,d.material.toneMapped=Et.getTransfer(w.colorSpace)!==Dt,w.matrixAutoUpdate===!0&&w.updateMatrix(),d.material.uniforms.uvTransform.value.copy(w.matrix),(g!==w||v!==w.version||x!==n.toneMapping)&&(d.material.needsUpdate=!0,g=w,v=w.version,x=n.toneMapping),d.layers.enableAll(),D.unshift(d,d.geometry,d.material,0,0,null))}function y(D,C){D.getRGB(Du,Yx(n)),r.buffers.color.setClear(Du.r,Du.g,Du.b,C,u)}return{getClearColor:function(){return c},setClearColor:function(D,C=1){c.set(D),h=C,y(c,h)},getClearAlpha:function(){return h},setClearAlpha:function(D){h=D,y(c,h)},render:E,addToRenderList:S}}function Vb(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),r={},o=v(null);let l=o,u=!1;function c(R,L,K,X,ae){let ce=!1;const le=g(X,K,L);l!==le&&(l=le,d(l.object)),ce=x(R,X,K,ae),ce&&M(R,X,K,ae),ae!==null&&e.update(ae,n.ELEMENT_ARRAY_BUFFER),(ce||u)&&(u=!1,w(R,L,K,X),ae!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(ae).buffer))}function h(){return n.createVertexArray()}function d(R){return n.bindVertexArray(R)}function m(R){return n.deleteVertexArray(R)}function g(R,L,K){const X=K.wireframe===!0;let ae=r[R.id];ae===void 0&&(ae={},r[R.id]=ae);let ce=ae[L.id];ce===void 0&&(ce={},ae[L.id]=ce);let le=ce[X];return le===void 0&&(le=v(h()),ce[X]=le),le}function v(R){const L=[],K=[],X=[];for(let ae=0;ae<t;ae++)L[ae]=0,K[ae]=0,X[ae]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:K,attributeDivisors:X,object:R,attributes:{},index:null}}function x(R,L,K,X){const ae=l.attributes,ce=L.attributes;let le=0;const se=K.getAttributes();for(const z in se)if(se[z].location>=0){const oe=ae[z];let k=ce[z];if(k===void 0&&(z==="instanceMatrix"&&R.instanceMatrix&&(k=R.instanceMatrix),z==="instanceColor"&&R.instanceColor&&(k=R.instanceColor)),oe===void 0||oe.attribute!==k||k&&oe.data!==k.data)return!0;le++}return l.attributesNum!==le||l.index!==X}function M(R,L,K,X){const ae={},ce=L.attributes;let le=0;const se=K.getAttributes();for(const z in se)if(se[z].location>=0){let oe=ce[z];oe===void 0&&(z==="instanceMatrix"&&R.instanceMatrix&&(oe=R.instanceMatrix),z==="instanceColor"&&R.instanceColor&&(oe=R.instanceColor));const k={};k.attribute=oe,oe&&oe.data&&(k.data=oe.data),ae[z]=k,le++}l.attributes=ae,l.attributesNum=le,l.index=X}function E(){const R=l.newAttributes;for(let L=0,K=R.length;L<K;L++)R[L]=0}function S(R){y(R,0)}function y(R,L){const K=l.newAttributes,X=l.enabledAttributes,ae=l.attributeDivisors;K[R]=1,X[R]===0&&(n.enableVertexAttribArray(R),X[R]=1),ae[R]!==L&&(n.vertexAttribDivisor(R,L),ae[R]=L)}function D(){const R=l.newAttributes,L=l.enabledAttributes;for(let K=0,X=L.length;K<X;K++)L[K]!==R[K]&&(n.disableVertexAttribArray(K),L[K]=0)}function C(R,L,K,X,ae,ce,le){le===!0?n.vertexAttribIPointer(R,L,K,ae,ce):n.vertexAttribPointer(R,L,K,X,ae,ce)}function w(R,L,K,X){E();const ae=X.attributes,ce=K.getAttributes(),le=L.defaultAttributeValues;for(const se in ce){const z=ce[se];if(z.location>=0){let ue=ae[se];if(ue===void 0&&(se==="instanceMatrix"&&R.instanceMatrix&&(ue=R.instanceMatrix),se==="instanceColor"&&R.instanceColor&&(ue=R.instanceColor)),ue!==void 0){const oe=ue.normalized,k=ue.itemSize,re=e.get(ue);if(re===void 0)continue;const Be=re.buffer,J=re.type,fe=re.bytesPerElement,we=J===n.INT||J===n.UNSIGNED_INT||ue.gpuType===wp;if(ue.isInterleavedBufferAttribute){const xe=ue.data,De=xe.stride,Oe=ue.offset;if(xe.isInstancedInterleavedBuffer){for(let Qe=0;Qe<z.locationSize;Qe++)y(z.location+Qe,xe.meshPerAttribute);R.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Qe=0;Qe<z.locationSize;Qe++)S(z.location+Qe);n.bindBuffer(n.ARRAY_BUFFER,Be);for(let Qe=0;Qe<z.locationSize;Qe++)C(z.location+Qe,k/z.locationSize,J,oe,De*fe,(Oe+k/z.locationSize*Qe)*fe,we)}else{if(ue.isInstancedBufferAttribute){for(let xe=0;xe<z.locationSize;xe++)y(z.location+xe,ue.meshPerAttribute);R.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let xe=0;xe<z.locationSize;xe++)S(z.location+xe);n.bindBuffer(n.ARRAY_BUFFER,Be);for(let xe=0;xe<z.locationSize;xe++)C(z.location+xe,k/z.locationSize,J,oe,k*fe,k/z.locationSize*xe*fe,we)}}else if(le!==void 0){const oe=le[se];if(oe!==void 0)switch(oe.length){case 2:n.vertexAttrib2fv(z.location,oe);break;case 3:n.vertexAttrib3fv(z.location,oe);break;case 4:n.vertexAttrib4fv(z.location,oe);break;default:n.vertexAttrib1fv(z.location,oe)}}}}D()}function B(){O();for(const R in r){const L=r[R];for(const K in L){const X=L[K];for(const ae in X)m(X[ae].object),delete X[ae];delete L[K]}delete r[R]}}function F(R){if(r[R.id]===void 0)return;const L=r[R.id];for(const K in L){const X=L[K];for(const ae in X)m(X[ae].object),delete X[ae];delete L[K]}delete r[R.id]}function N(R){for(const L in r){const K=r[L];if(K[R.id]===void 0)continue;const X=K[R.id];for(const ae in X)m(X[ae].object),delete X[ae];delete K[R.id]}}function O(){b(),u=!0,l!==o&&(l=o,d(l.object))}function b(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:c,reset:O,resetDefaultState:b,dispose:B,releaseStatesOfGeometry:F,releaseStatesOfProgram:N,initAttributes:E,enableAttribute:S,disableUnusedAttributes:D}}function Hb(n,e,t){let r;function o(d){r=d}function l(d,m){n.drawArrays(r,d,m),t.update(m,r,1)}function u(d,m,g){g!==0&&(n.drawArraysInstanced(r,d,m,g),t.update(m,r,g))}function c(d,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,d,0,m,0,g);let x=0;for(let M=0;M<g;M++)x+=m[M];t.update(x,r,1)}function h(d,m,g,v){if(g===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let M=0;M<d.length;M++)u(d[M],m[M],v[M]);else{x.multiDrawArraysInstancedWEBGL(r,d,0,m,0,v,0,g);let M=0;for(let E=0;E<g;E++)M+=m[E]*v[E];t.update(M,r,1)}}this.setMode=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=c,this.renderMultiDrawInstances=h}function Gb(n,e,t,r){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const N=e.get("EXT_texture_filter_anisotropic");o=n.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(N){return!(N!==Ti&&r.convert(N)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(N){const O=N===Ja&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(N!==dr&&r.convert(N)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==or&&!O)}function h(N){if(N==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp";const m=h(d);m!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",m,"instead."),d=m);const g=t.logarithmicDepthBuffer===!0,v=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),x=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=n.getParameter(n.MAX_TEXTURE_SIZE),S=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),y=n.getParameter(n.MAX_VERTEX_ATTRIBS),D=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),B=M>0,F=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:h,textureFormatReadable:u,textureTypeReadable:c,precision:d,logarithmicDepthBuffer:g,reverseDepthBuffer:v,maxTextures:x,maxVertexTextures:M,maxTextureSize:E,maxCubemapSize:S,maxAttributes:y,maxVertexUniforms:D,maxVaryings:C,maxFragmentUniforms:w,vertexTextures:B,maxSamples:F}}function Wb(n){const e=this;let t=null,r=0,o=!1,l=!1;const u=new Gr,c=new dt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(g,v){const x=g.length!==0||v||r!==0||o;return o=v,r=g.length,x},this.beginShadows=function(){l=!0,m(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(g,v){t=m(g,v,0)},this.setState=function(g,v,x){const M=g.clippingPlanes,E=g.clipIntersection,S=g.clipShadows,y=n.get(g);if(!o||M===null||M.length===0||l&&!S)l?m(null):d();else{const D=l?0:r,C=D*4;let w=y.clippingState||null;h.value=w,w=m(M,v,C,x);for(let B=0;B!==C;++B)w[B]=t[B];y.clippingState=w,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=D}};function d(){h.value!==t&&(h.value=t,h.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function m(g,v,x,M){const E=g!==null?g.length:0;let S=null;if(E!==0){if(S=h.value,M!==!0||S===null){const y=x+E*4,D=v.matrixWorldInverse;c.getNormalMatrix(D),(S===null||S.length<y)&&(S=new Float32Array(y));for(let C=0,w=x;C!==E;++C,w+=4)u.copy(g[C]).applyMatrix4(D,c),u.normal.toArray(S,w),S[w+3]=u.constant}h.value=S,h.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,S}}function jb(n){let e=new WeakMap;function t(u,c){return c===fd?u.mapping=Uo:c===hd&&(u.mapping=Fo),u}function r(u){if(u&&u.isTexture){const c=u.mapping;if(c===fd||c===hd)if(e.has(u)){const h=e.get(u).texture;return t(h,u.mapping)}else{const h=u.image;if(h&&h.height>0){const d=new nR(h.height);return d.fromEquirectangularTexture(n,u),e.set(u,d),u.addEventListener("dispose",o),t(d.texture,u.mapping)}else return null}}return u}function o(u){const c=u.target;c.removeEventListener("dispose",o);const h=e.get(c);h!==void 0&&(e.delete(c),h.dispose())}function l(){e=new WeakMap}return{get:r,dispose:l}}class Zx extends qx{constructor(e=-1,t=1,r=1,o=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=r-e,u=r+e,c=o+t,h=o-t;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=d*this.view.offsetX,u=l+d*this.view.width,c-=m*this.view.offsetY,h=c-m*this.view.height}this.projectionMatrix.makeOrthographic(l,u,c,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Ao=4,c_=[.125,.215,.35,.446,.526,.582],Es=20,Rh=new Zx,f_=new Tt;let Ph=null,bh=0,Dh=0,Lh=!1;const Ss=(1+Math.sqrt(5))/2,_o=1/Ss,h_=[new q(-Ss,_o,0),new q(Ss,_o,0),new q(-_o,0,Ss),new q(_o,0,Ss),new q(0,Ss,-_o),new q(0,Ss,_o),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)];class d_{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,o=100){Ph=this._renderer.getRenderTarget(),bh=this._renderer.getActiveCubeFace(),Dh=this._renderer.getActiveMipmapLevel(),Lh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,r,o,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=g_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=m_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ph,bh,Dh),this._renderer.xr.enabled=Lh,e.scissorTest=!1,Lu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Uo||e.mapping===Fo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ph=this._renderer.getRenderTarget(),bh=this._renderer.getActiveCubeFace(),Dh=this._renderer.getActiveMipmapLevel(),Lh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:Ui,minFilter:Ui,generateMipmaps:!1,type:Ja,format:Ti,colorSpace:Ho,depthBuffer:!1},o=p_(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=p_(e,t,r);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Xb(l)),this._blurMaterial=Yb(l,e,t)}return o}_compileMaterial(e){const t=new cn(this._lodPlanes[0],e);this._renderer.compile(t,Rh)}_sceneToCubeUV(e,t,r,o){const c=new Zn(90,1,t,r),h=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],m=this._renderer,g=m.autoClear,v=m.toneMapping;m.getClearColor(f_),m.toneMapping=Xr,m.autoClear=!1;const x=new Up({name:"PMREM.Background",side:Wn,depthWrite:!1,depthTest:!1}),M=new cn(new lr,x);let E=!1;const S=e.background;S?S.isColor&&(x.color.copy(S),e.background=null,E=!0):(x.color.copy(f_),E=!0);for(let y=0;y<6;y++){const D=y%3;D===0?(c.up.set(0,h[y],0),c.lookAt(d[y],0,0)):D===1?(c.up.set(0,0,h[y]),c.lookAt(0,d[y],0)):(c.up.set(0,h[y],0),c.lookAt(0,0,d[y]));const C=this._cubeSize;Lu(o,D*C,y>2?C:0,C,C),m.setRenderTarget(o),E&&m.render(M,c),m.render(e,c)}M.geometry.dispose(),M.material.dispose(),m.toneMapping=v,m.autoClear=g,e.background=S}_textureToCubeUV(e,t){const r=this._renderer,o=e.mapping===Uo||e.mapping===Fo;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=g_()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=m_());const l=o?this._cubemapMaterial:this._equirectMaterial,u=new cn(this._lodPlanes[0],l),c=l.uniforms;c.envMap.value=e;const h=this._cubeSize;Lu(t,0,0,3*h,2*h),r.setRenderTarget(t),r.render(u,Rh)}_applyPMREM(e){const t=this._renderer,r=t.autoClear;t.autoClear=!1;const o=this._lodPlanes.length;for(let l=1;l<o;l++){const u=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),c=h_[(o-l-1)%h_.length];this._blur(e,l-1,l,u,c)}t.autoClear=r}_blur(e,t,r,o,l){const u=this._pingPongRenderTarget;this._halfBlur(e,u,t,r,o,"latitudinal",l),this._halfBlur(u,e,r,r,o,"longitudinal",l)}_halfBlur(e,t,r,o,l,u,c){const h=this._renderer,d=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const m=3,g=new cn(this._lodPlanes[o],d),v=d.uniforms,x=this._sizeLods[r]-1,M=isFinite(l)?Math.PI/(2*x):2*Math.PI/(2*Es-1),E=l/M,S=isFinite(l)?1+Math.floor(m*E):Es;S>Es&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${Es}`);const y=[];let D=0;for(let N=0;N<Es;++N){const O=N/E,b=Math.exp(-O*O/2);y.push(b),N===0?D+=b:N<S&&(D+=2*b)}for(let N=0;N<y.length;N++)y[N]=y[N]/D;v.envMap.value=e.texture,v.samples.value=S,v.weights.value=y,v.latitudinal.value=u==="latitudinal",c&&(v.poleAxis.value=c);const{_lodMax:C}=this;v.dTheta.value=M,v.mipInt.value=C-r;const w=this._sizeLods[o],B=3*w*(o>C-Ao?o-C+Ao:0),F=4*(this._cubeSize-w);Lu(t,B,F,3*w,2*w),h.setRenderTarget(t),h.render(g,Rh)}}function Xb(n){const e=[],t=[],r=[];let o=n;const l=n-Ao+1+c_.length;for(let u=0;u<l;u++){const c=Math.pow(2,o);t.push(c);let h=1/c;u>n-Ao?h=c_[u-n+Ao-1]:u===0&&(h=0),r.push(h);const d=1/(c-2),m=-d,g=1+d,v=[m,m,g,m,g,g,m,m,g,g,m,g],x=6,M=6,E=3,S=2,y=1,D=new Float32Array(E*M*x),C=new Float32Array(S*M*x),w=new Float32Array(y*M*x);for(let F=0;F<x;F++){const N=F%3*2/3-1,O=F>2?0:-1,b=[N,O,0,N+2/3,O,0,N+2/3,O+1,0,N,O,0,N+2/3,O+1,0,N,O+1,0];D.set(b,E*M*F),C.set(v,S*M*F);const R=[F,F,F,F,F,F];w.set(R,y*M*F)}const B=new zi;B.setAttribute("position",new ki(D,E)),B.setAttribute("uv",new ki(C,S)),B.setAttribute("faceIndex",new ki(w,y)),e.push(B),o>Ao&&o--}return{lodPlanes:e,sizeLods:t,sigmas:r}}function p_(n,e,t){const r=new bs(n,e,t);return r.texture.mapping=ac,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Lu(n,e,t,r,o){n.viewport.set(e,t,r,o),n.scissor.set(e,t,r,o)}function Yb(n,e,t){const r=new Float32Array(Es),o=new q(0,1,0);return new $r({name:"SphericalGaussianBlur",defines:{n:Es,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Op(),fragmentShader:`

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
		`,blending:jr,depthTest:!1,depthWrite:!1})}function m_(){return new $r({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Op(),fragmentShader:`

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
		`,blending:jr,depthTest:!1,depthWrite:!1})}function g_(){return new $r({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Op(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jr,depthTest:!1,depthWrite:!1})}function Op(){return`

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
	`}function qb(n){let e=new WeakMap,t=null;function r(c){if(c&&c.isTexture){const h=c.mapping,d=h===fd||h===hd,m=h===Uo||h===Fo;if(d||m){let g=e.get(c);const v=g!==void 0?g.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==v)return t===null&&(t=new d_(n)),g=d?t.fromEquirectangular(c,g):t.fromCubemap(c,g),g.texture.pmremVersion=c.pmremVersion,e.set(c,g),g.texture;if(g!==void 0)return g.texture;{const x=c.image;return d&&x&&x.height>0||m&&x&&o(x)?(t===null&&(t=new d_(n)),g=d?t.fromEquirectangular(c):t.fromCubemap(c),g.texture.pmremVersion=c.pmremVersion,e.set(c,g),c.addEventListener("dispose",l),g.texture):null}}}return c}function o(c){let h=0;const d=6;for(let m=0;m<d;m++)c[m]!==void 0&&h++;return h===d}function l(c){const h=c.target;h.removeEventListener("dispose",l);const d=e.get(h);d!==void 0&&(e.delete(h),d.dispose())}function u(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:r,dispose:u}}function Kb(n){const e={};function t(r){if(e[r]!==void 0)return e[r];let o;switch(r){case"WEBGL_depth_texture":o=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=n.getExtension(r)}return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const o=t(r);return o===null&&La("THREE.WebGLRenderer: "+r+" extension not supported."),o}}}function $b(n,e,t,r){const o={},l=new WeakMap;function u(g){const v=g.target;v.index!==null&&e.remove(v.index);for(const M in v.attributes)e.remove(v.attributes[M]);for(const M in v.morphAttributes){const E=v.morphAttributes[M];for(let S=0,y=E.length;S<y;S++)e.remove(E[S])}v.removeEventListener("dispose",u),delete o[v.id];const x=l.get(v);x&&(e.remove(x),l.delete(v)),r.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function c(g,v){return o[v.id]===!0||(v.addEventListener("dispose",u),o[v.id]=!0,t.memory.geometries++),v}function h(g){const v=g.attributes;for(const M in v)e.update(v[M],n.ARRAY_BUFFER);const x=g.morphAttributes;for(const M in x){const E=x[M];for(let S=0,y=E.length;S<y;S++)e.update(E[S],n.ARRAY_BUFFER)}}function d(g){const v=[],x=g.index,M=g.attributes.position;let E=0;if(x!==null){const D=x.array;E=x.version;for(let C=0,w=D.length;C<w;C+=3){const B=D[C+0],F=D[C+1],N=D[C+2];v.push(B,F,F,N,N,B)}}else if(M!==void 0){const D=M.array;E=M.version;for(let C=0,w=D.length/3-1;C<w;C+=3){const B=C+0,F=C+1,N=C+2;v.push(B,F,F,N,N,B)}}else return;const S=new(Vx(v)?Xx:jx)(v,1);S.version=E;const y=l.get(g);y&&e.remove(y),l.set(g,S)}function m(g){const v=l.get(g);if(v){const x=g.index;x!==null&&v.version<x.version&&d(g)}else d(g);return l.get(g)}return{get:c,update:h,getWireframeAttribute:m}}function Zb(n,e,t){let r;function o(v){r=v}let l,u;function c(v){l=v.type,u=v.bytesPerElement}function h(v,x){n.drawElements(r,x,l,v*u),t.update(x,r,1)}function d(v,x,M){M!==0&&(n.drawElementsInstanced(r,x,l,v*u,M),t.update(x,r,M))}function m(v,x,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,x,0,l,v,0,M);let S=0;for(let y=0;y<M;y++)S+=x[y];t.update(S,r,1)}function g(v,x,M,E){if(M===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let y=0;y<v.length;y++)d(v[y]/u,x[y],E[y]);else{S.multiDrawElementsInstancedWEBGL(r,x,0,l,v,0,E,0,M);let y=0;for(let D=0;D<M;D++)y+=x[D]*E[D];t.update(y,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=d,this.renderMultiDraw=m,this.renderMultiDrawInstances=g}function Qb(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,u,c){switch(t.calls++,u){case n.TRIANGLES:t.triangles+=c*(l/3);break;case n.LINES:t.lines+=c*(l/2);break;case n.LINE_STRIP:t.lines+=c*(l-1);break;case n.LINE_LOOP:t.lines+=c*l;break;case n.POINTS:t.points+=c*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",u);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function Jb(n,e,t){const r=new WeakMap,o=new It;function l(u,c,h){const d=u.morphTargetInfluences,m=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,g=m!==void 0?m.length:0;let v=r.get(c);if(v===void 0||v.count!==g){let R=function(){O.dispose(),r.delete(c),c.removeEventListener("dispose",R)};var x=R;v!==void 0&&v.texture.dispose();const M=c.morphAttributes.position!==void 0,E=c.morphAttributes.normal!==void 0,S=c.morphAttributes.color!==void 0,y=c.morphAttributes.position||[],D=c.morphAttributes.normal||[],C=c.morphAttributes.color||[];let w=0;M===!0&&(w=1),E===!0&&(w=2),S===!0&&(w=3);let B=c.attributes.position.count*w,F=1;B>e.maxTextureSize&&(F=Math.ceil(B/e.maxTextureSize),B=e.maxTextureSize);const N=new Float32Array(B*F*4*g),O=new Gx(N,B,F,g);O.type=or,O.needsUpdate=!0;const b=w*4;for(let L=0;L<g;L++){const K=y[L],X=D[L],ae=C[L],ce=B*F*4*L;for(let le=0;le<K.count;le++){const se=le*b;M===!0&&(o.fromBufferAttribute(K,le),N[ce+se+0]=o.x,N[ce+se+1]=o.y,N[ce+se+2]=o.z,N[ce+se+3]=0),E===!0&&(o.fromBufferAttribute(X,le),N[ce+se+4]=o.x,N[ce+se+5]=o.y,N[ce+se+6]=o.z,N[ce+se+7]=0),S===!0&&(o.fromBufferAttribute(ae,le),N[ce+se+8]=o.x,N[ce+se+9]=o.y,N[ce+se+10]=o.z,N[ce+se+11]=ae.itemSize===4?o.w:1)}}v={count:g,texture:O,size:new lt(B,F)},r.set(c,v),c.addEventListener("dispose",R)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)h.getUniforms().setValue(n,"morphTexture",u.morphTexture,t);else{let M=0;for(let S=0;S<d.length;S++)M+=d[S];const E=c.morphTargetsRelative?1:1-M;h.getUniforms().setValue(n,"morphTargetBaseInfluence",E),h.getUniforms().setValue(n,"morphTargetInfluences",d)}h.getUniforms().setValue(n,"morphTargetsTexture",v.texture,t),h.getUniforms().setValue(n,"morphTargetsTextureSize",v.size)}return{update:l}}function e2(n,e,t,r){let o=new WeakMap;function l(h){const d=r.render.frame,m=h.geometry,g=e.get(h,m);if(o.get(g)!==d&&(e.update(g),o.set(g,d)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),o.get(h)!==d&&(t.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,n.ARRAY_BUFFER),o.set(h,d))),h.isSkinnedMesh){const v=h.skeleton;o.get(v)!==d&&(v.update(),o.set(v,d))}return g}function u(){o=new WeakMap}function c(h){const d=h.target;d.removeEventListener("dispose",c),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:l,dispose:u}}class Qx extends Nn{constructor(e,t,r,o,l,u,c,h,d,m=Po){if(m!==Po&&m!==ko)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&m===Po&&(r=Ps),r===void 0&&m===ko&&(r=Oo),super(null,o,l,u,c,h,m,r,d),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=c!==void 0?c:wi,this.minFilter=h!==void 0?h:wi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Jx=new Nn,v_=new Qx(1,1),eS=new Gx,tS=new zC,nS=new Kx,__=[],y_=[],x_=new Float32Array(16),S_=new Float32Array(9),M_=new Float32Array(4);function Wo(n,e,t){const r=n[0];if(r<=0||r>0)return n;const o=e*t;let l=__[o];if(l===void 0&&(l=new Float32Array(o),__[o]=l),e!==0){r.toArray(l,0);for(let u=1,c=0;u!==e;++u)c+=t,n[u].toArray(l,c)}return l}function rn(n,e){if(n.length!==e.length)return!1;for(let t=0,r=n.length;t<r;t++)if(n[t]!==e[t])return!1;return!0}function sn(n,e){for(let t=0,r=e.length;t<r;t++)n[t]=e[t]}function uc(n,e){let t=y_[e];t===void 0&&(t=new Int32Array(e),y_[e]=t);for(let r=0;r!==e;++r)t[r]=n.allocateTextureUnit();return t}function t2(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function n2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;n.uniform2fv(this.addr,e),sn(t,e)}}function i2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(rn(t,e))return;n.uniform3fv(this.addr,e),sn(t,e)}}function r2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;n.uniform4fv(this.addr,e),sn(t,e)}}function s2(n,e){const t=this.cache,r=e.elements;if(r===void 0){if(rn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,r))return;M_.set(r),n.uniformMatrix2fv(this.addr,!1,M_),sn(t,r)}}function o2(n,e){const t=this.cache,r=e.elements;if(r===void 0){if(rn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,r))return;S_.set(r),n.uniformMatrix3fv(this.addr,!1,S_),sn(t,r)}}function a2(n,e){const t=this.cache,r=e.elements;if(r===void 0){if(rn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,r))return;x_.set(r),n.uniformMatrix4fv(this.addr,!1,x_),sn(t,r)}}function l2(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function u2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;n.uniform2iv(this.addr,e),sn(t,e)}}function c2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;n.uniform3iv(this.addr,e),sn(t,e)}}function f2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;n.uniform4iv(this.addr,e),sn(t,e)}}function h2(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function d2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;n.uniform2uiv(this.addr,e),sn(t,e)}}function p2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;n.uniform3uiv(this.addr,e),sn(t,e)}}function m2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;n.uniform4uiv(this.addr,e),sn(t,e)}}function g2(n,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(n.uniform1i(this.addr,o),r[0]=o);let l;this.type===n.SAMPLER_2D_SHADOW?(v_.compareFunction=zx,l=v_):l=Jx,t.setTexture2D(e||l,o)}function v2(n,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(n.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||tS,o)}function _2(n,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(n.uniform1i(this.addr,o),r[0]=o),t.setTextureCube(e||nS,o)}function y2(n,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(n.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||eS,o)}function x2(n){switch(n){case 5126:return t2;case 35664:return n2;case 35665:return i2;case 35666:return r2;case 35674:return s2;case 35675:return o2;case 35676:return a2;case 5124:case 35670:return l2;case 35667:case 35671:return u2;case 35668:case 35672:return c2;case 35669:case 35673:return f2;case 5125:return h2;case 36294:return d2;case 36295:return p2;case 36296:return m2;case 35678:case 36198:case 36298:case 36306:case 35682:return g2;case 35679:case 36299:case 36307:return v2;case 35680:case 36300:case 36308:case 36293:return _2;case 36289:case 36303:case 36311:case 36292:return y2}}function S2(n,e){n.uniform1fv(this.addr,e)}function M2(n,e){const t=Wo(e,this.size,2);n.uniform2fv(this.addr,t)}function E2(n,e){const t=Wo(e,this.size,3);n.uniform3fv(this.addr,t)}function T2(n,e){const t=Wo(e,this.size,4);n.uniform4fv(this.addr,t)}function w2(n,e){const t=Wo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function A2(n,e){const t=Wo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function C2(n,e){const t=Wo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function R2(n,e){n.uniform1iv(this.addr,e)}function P2(n,e){n.uniform2iv(this.addr,e)}function b2(n,e){n.uniform3iv(this.addr,e)}function D2(n,e){n.uniform4iv(this.addr,e)}function L2(n,e){n.uniform1uiv(this.addr,e)}function I2(n,e){n.uniform2uiv(this.addr,e)}function N2(n,e){n.uniform3uiv(this.addr,e)}function U2(n,e){n.uniform4uiv(this.addr,e)}function F2(n,e,t){const r=this.cache,o=e.length,l=uc(t,o);rn(r,l)||(n.uniform1iv(this.addr,l),sn(r,l));for(let u=0;u!==o;++u)t.setTexture2D(e[u]||Jx,l[u])}function O2(n,e,t){const r=this.cache,o=e.length,l=uc(t,o);rn(r,l)||(n.uniform1iv(this.addr,l),sn(r,l));for(let u=0;u!==o;++u)t.setTexture3D(e[u]||tS,l[u])}function k2(n,e,t){const r=this.cache,o=e.length,l=uc(t,o);rn(r,l)||(n.uniform1iv(this.addr,l),sn(r,l));for(let u=0;u!==o;++u)t.setTextureCube(e[u]||nS,l[u])}function B2(n,e,t){const r=this.cache,o=e.length,l=uc(t,o);rn(r,l)||(n.uniform1iv(this.addr,l),sn(r,l));for(let u=0;u!==o;++u)t.setTexture2DArray(e[u]||eS,l[u])}function z2(n){switch(n){case 5126:return S2;case 35664:return M2;case 35665:return E2;case 35666:return T2;case 35674:return w2;case 35675:return A2;case 35676:return C2;case 5124:case 35670:return R2;case 35667:case 35671:return P2;case 35668:case 35672:return b2;case 35669:case 35673:return D2;case 5125:return L2;case 36294:return I2;case 36295:return N2;case 36296:return U2;case 35678:case 36198:case 36298:case 36306:case 35682:return F2;case 35679:case 36299:case 36307:return O2;case 35680:case 36300:case 36308:case 36293:return k2;case 36289:case 36303:case 36311:case 36292:return B2}}class V2{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=x2(t.type)}}class H2{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=z2(t.type)}}class G2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const o=this.seq;for(let l=0,u=o.length;l!==u;++l){const c=o[l];c.setValue(e,t[c.id],r)}}}const Ih=/(\w+)(\])?(\[|\.)?/g;function E_(n,e){n.seq.push(e),n.map[e.id]=e}function W2(n,e,t){const r=n.name,o=r.length;for(Ih.lastIndex=0;;){const l=Ih.exec(r),u=Ih.lastIndex;let c=l[1];const h=l[2]==="]",d=l[3];if(h&&(c=c|0),d===void 0||d==="["&&u+2===o){E_(t,d===void 0?new V2(c,n,e):new H2(c,n,e));break}else{let g=t.map[c];g===void 0&&(g=new G2(c),E_(t,g)),t=g}}}class Gu{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<r;++o){const l=e.getActiveUniform(t,o),u=e.getUniformLocation(t,l.name);W2(l,u,this)}}setValue(e,t,r,o){const l=this.map[t];l!==void 0&&l.setValue(e,r,o)}setOptional(e,t,r){const o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let l=0,u=t.length;l!==u;++l){const c=t[l],h=r[c.id];h.needsUpdate!==!1&&c.setValue(e,h.value,o)}}static seqWithValue(e,t){const r=[];for(let o=0,l=e.length;o!==l;++o){const u=e[o];u.id in t&&r.push(u)}return r}}function T_(n,e,t){const r=n.createShader(e);return n.shaderSource(r,t),n.compileShader(r),r}const j2=37297;let X2=0;function Y2(n,e){const t=n.split(`
`),r=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let u=o;u<l;u++){const c=u+1;r.push(`${c===e?">":" "} ${c}: ${t[u]}`)}return r.join(`
`)}const w_=new dt;function q2(n){Et._getMatrix(w_,Et.workingColorSpace,n);const e=`mat3( ${w_.elements.map(t=>t.toFixed(4))} )`;switch(Et.getTransfer(n)){case lc:return[e,"LinearTransferOETF"];case Dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function A_(n,e,t){const r=n.getShaderParameter(e,n.COMPILE_STATUS),o=n.getShaderInfoLog(e).trim();if(r&&o==="")return"";const l=/ERROR: 0:(\d+)/.exec(o);if(l){const u=parseInt(l[1]);return t.toUpperCase()+`

`+o+`

`+Y2(n.getShaderSource(e),u)}else return o}function K2(n,e){const t=q2(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function $2(n,e){let t;switch(e){case JA:t="Linear";break;case eC:t="Reinhard";break;case tC:t="Cineon";break;case Cx:t="ACESFilmic";break;case iC:t="AgX";break;case rC:t="Neutral";break;case nC:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Iu=new q;function Z2(){Et.getLuminanceCoefficients(Iu);const n=Iu.x.toFixed(4),e=Iu.y.toFixed(4),t=Iu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Q2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ia).join(`
`)}function J2(n){const e=[];for(const t in n){const r=n[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function eD(n,e){const t={},r=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const l=n.getActiveAttrib(e,o),u=l.name;let c=1;l.type===n.FLOAT_MAT2&&(c=2),l.type===n.FLOAT_MAT3&&(c=3),l.type===n.FLOAT_MAT4&&(c=4),t[u]={type:l.type,location:n.getAttribLocation(e,u),locationSize:c}}return t}function Ia(n){return n!==""}function C_(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function R_(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const tD=/^[ \t]*#include +<([\w\d./]+)>/gm;function zd(n){return n.replace(tD,iD)}const nD=new Map;function iD(n,e){let t=pt[e];if(t===void 0){const r=nD.get(e);if(r!==void 0)t=pt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return zd(t)}const rD=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function P_(n){return n.replace(rD,sD)}function sD(n,e,t,r){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function b_(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function oD(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Tx?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===wx?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===sr&&(e="SHADOWMAP_TYPE_VSM"),e}function aD(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Uo:case Fo:e="ENVMAP_TYPE_CUBE";break;case ac:e="ENVMAP_TYPE_CUBE_UV";break}return e}function lD(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Fo:e="ENVMAP_MODE_REFRACTION";break}return e}function uD(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ax:e="ENVMAP_BLENDING_MULTIPLY";break;case ZA:e="ENVMAP_BLENDING_MIX";break;case QA:e="ENVMAP_BLENDING_ADD";break}return e}function cD(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function fD(n,e,t,r){const o=n.getContext(),l=t.defines;let u=t.vertexShader,c=t.fragmentShader;const h=oD(t),d=aD(t),m=lD(t),g=uD(t),v=cD(t),x=Q2(t),M=J2(l),E=o.createProgram();let S,y,D=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Ia).join(`
`),S.length>0&&(S+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Ia).join(`
`),y.length>0&&(y+=`
`)):(S=[b_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ia).join(`
`),y=[b_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+m:"",t.envMap?"#define "+g:"",v?"#define CUBEUV_TEXEL_WIDTH "+v.texelWidth:"",v?"#define CUBEUV_TEXEL_HEIGHT "+v.texelHeight:"",v?"#define CUBEUV_MAX_MIP "+v.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xr?"#define TONE_MAPPING":"",t.toneMapping!==Xr?pt.tonemapping_pars_fragment:"",t.toneMapping!==Xr?$2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,K2("linearToOutputTexel",t.outputColorSpace),Z2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ia).join(`
`)),u=zd(u),u=C_(u,t),u=R_(u,t),c=zd(c),c=C_(c,t),c=R_(c,t),u=P_(u),c=P_(c),t.isRawShaderMaterial!==!0&&(D=`#version 300 es
`,S=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,y=["#define varying in",t.glslVersion===H0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===H0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const C=D+S+u,w=D+y+c,B=T_(o,o.VERTEX_SHADER,C),F=T_(o,o.FRAGMENT_SHADER,w);o.attachShader(E,B),o.attachShader(E,F),t.index0AttributeName!==void 0?o.bindAttribLocation(E,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(E,0,"position"),o.linkProgram(E);function N(L){if(n.debug.checkShaderErrors){const K=o.getProgramInfoLog(E).trim(),X=o.getShaderInfoLog(B).trim(),ae=o.getShaderInfoLog(F).trim();let ce=!0,le=!0;if(o.getProgramParameter(E,o.LINK_STATUS)===!1)if(ce=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(o,E,B,F);else{const se=A_(o,B,"vertex"),z=A_(o,F,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(E,o.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+K+`
`+se+`
`+z)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(X===""||ae==="")&&(le=!1);le&&(L.diagnostics={runnable:ce,programLog:K,vertexShader:{log:X,prefix:S},fragmentShader:{log:ae,prefix:y}})}o.deleteShader(B),o.deleteShader(F),O=new Gu(o,E),b=eD(o,E)}let O;this.getUniforms=function(){return O===void 0&&N(this),O};let b;this.getAttributes=function(){return b===void 0&&N(this),b};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=o.getProgramParameter(E,j2)),R},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=X2++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=B,this.fragmentShader=F,this}let hD=0;class dD{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,r=e.fragmentShader,o=this._getShaderStage(t),l=this._getShaderStage(r),u=this._getShaderCacheForMaterial(e);return u.has(o)===!1&&(u.add(o),o.usedTimes++),u.has(l)===!1&&(u.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new pD(e),t.set(e,r)),r}}class pD{constructor(e){this.id=hD++,this.code=e,this.usedTimes=0}}function mD(n,e,t,r,o,l,u){const c=new Np,h=new dD,d=new Set,m=[],g=o.logarithmicDepthBuffer,v=o.vertexTextures;let x=o.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(b){return d.add(b),b===0?"uv":`uv${b}`}function S(b,R,L,K,X){const ae=K.fog,ce=X.geometry,le=b.isMeshStandardMaterial?K.environment:null,se=(b.isMeshStandardMaterial?t:e).get(b.envMap||le),z=se&&se.mapping===ac?se.image.height:null,ue=M[b.type];b.precision!==null&&(x=o.getMaxPrecision(b.precision),x!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",x,"instead."));const oe=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,k=oe!==void 0?oe.length:0;let re=0;ce.morphAttributes.position!==void 0&&(re=1),ce.morphAttributes.normal!==void 0&&(re=2),ce.morphAttributes.color!==void 0&&(re=3);let Be,J,fe,we;if(ue){const St=Ii[ue];Be=St.vertexShader,J=St.fragmentShader}else Be=b.vertexShader,J=b.fragmentShader,h.update(b),fe=h.getVertexShaderID(b),we=h.getFragmentShaderID(b);const xe=n.getRenderTarget(),De=n.state.buffers.depth.getReversed(),Oe=X.isInstancedMesh===!0,Qe=X.isBatchedMesh===!0,xt=!!b.map,mt=!!b.matcap,Pt=!!se,W=!!b.aoMap,Kt=!!b.lightMap,ft=!!b.bumpMap,ut=!!b.normalMap,Ze=!!b.displacementMap,wt=!!b.emissiveMap,Ke=!!b.metalnessMap,I=!!b.roughnessMap,A=b.anisotropy>0,Q=b.clearcoat>0,me=b.dispersion>0,ve=b.iridescence>0,de=b.sheen>0,He=b.transmission>0,pe=A&&!!b.anisotropyMap,ge=Q&&!!b.clearcoatMap,nt=Q&&!!b.clearcoatNormalMap,ye=Q&&!!b.clearcoatRoughnessMap,Ue=ve&&!!b.iridescenceMap,be=ve&&!!b.iridescenceThicknessMap,je=de&&!!b.sheenColorMap,Fe=de&&!!b.sheenRoughnessMap,ct=!!b.specularMap,it=!!b.specularColorMap,_t=!!b.specularIntensityMap,G=He&&!!b.transmissionMap,Pe=He&&!!b.thicknessMap,ie=!!b.gradientMap,he=!!b.alphaMap,Le=b.alphaTest>0,Ie=!!b.alphaHash,rt=!!b.extensions;let Ft=Xr;b.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(Ft=n.toneMapping);const Qt={shaderID:ue,shaderType:b.type,shaderName:b.name,vertexShader:Be,fragmentShader:J,defines:b.defines,customVertexShaderID:fe,customFragmentShaderID:we,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:x,batching:Qe,batchingColor:Qe&&X._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&X.instanceColor!==null,instancingMorph:Oe&&X.morphTexture!==null,supportsVertexTextures:v,outputColorSpace:xe===null?n.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:Ho,alphaToCoverage:!!b.alphaToCoverage,map:xt,matcap:mt,envMap:Pt,envMapMode:Pt&&se.mapping,envMapCubeUVHeight:z,aoMap:W,lightMap:Kt,bumpMap:ft,normalMap:ut,displacementMap:v&&Ze,emissiveMap:wt,normalMapObjectSpace:ut&&b.normalMapType===lC,normalMapTangentSpace:ut&&b.normalMapType===Bx,metalnessMap:Ke,roughnessMap:I,anisotropy:A,anisotropyMap:pe,clearcoat:Q,clearcoatMap:ge,clearcoatNormalMap:nt,clearcoatRoughnessMap:ye,dispersion:me,iridescence:ve,iridescenceMap:Ue,iridescenceThicknessMap:be,sheen:de,sheenColorMap:je,sheenRoughnessMap:Fe,specularMap:ct,specularColorMap:it,specularIntensityMap:_t,transmission:He,transmissionMap:G,thicknessMap:Pe,gradientMap:ie,opaque:b.transparent===!1&&b.blending===Ro&&b.alphaToCoverage===!1,alphaMap:he,alphaTest:Le,alphaHash:Ie,combine:b.combine,mapUv:xt&&E(b.map.channel),aoMapUv:W&&E(b.aoMap.channel),lightMapUv:Kt&&E(b.lightMap.channel),bumpMapUv:ft&&E(b.bumpMap.channel),normalMapUv:ut&&E(b.normalMap.channel),displacementMapUv:Ze&&E(b.displacementMap.channel),emissiveMapUv:wt&&E(b.emissiveMap.channel),metalnessMapUv:Ke&&E(b.metalnessMap.channel),roughnessMapUv:I&&E(b.roughnessMap.channel),anisotropyMapUv:pe&&E(b.anisotropyMap.channel),clearcoatMapUv:ge&&E(b.clearcoatMap.channel),clearcoatNormalMapUv:nt&&E(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&E(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ue&&E(b.iridescenceMap.channel),iridescenceThicknessMapUv:be&&E(b.iridescenceThicknessMap.channel),sheenColorMapUv:je&&E(b.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&E(b.sheenRoughnessMap.channel),specularMapUv:ct&&E(b.specularMap.channel),specularColorMapUv:it&&E(b.specularColorMap.channel),specularIntensityMapUv:_t&&E(b.specularIntensityMap.channel),transmissionMapUv:G&&E(b.transmissionMap.channel),thicknessMapUv:Pe&&E(b.thicknessMap.channel),alphaMapUv:he&&E(b.alphaMap.channel),vertexTangents:!!ce.attributes.tangent&&(ut||A),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!ce.attributes.uv&&(xt||he),fog:!!ae,useFog:b.fog===!0,fogExp2:!!ae&&ae.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:g,reverseDepthBuffer:De,skinning:X.isSkinnedMesh===!0,morphTargets:ce.morphAttributes.position!==void 0,morphNormals:ce.morphAttributes.normal!==void 0,morphColors:ce.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:re,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ft,decodeVideoTexture:xt&&b.map.isVideoTexture===!0&&Et.getTransfer(b.map.colorSpace)===Dt,decodeVideoTextureEmissive:wt&&b.emissiveMap.isVideoTexture===!0&&Et.getTransfer(b.emissiveMap.colorSpace)===Dt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ni,flipSided:b.side===Wn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:rt&&b.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rt&&b.extensions.multiDraw===!0||Qe)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Qt.vertexUv1s=d.has(1),Qt.vertexUv2s=d.has(2),Qt.vertexUv3s=d.has(3),d.clear(),Qt}function y(b){const R=[];if(b.shaderID?R.push(b.shaderID):(R.push(b.customVertexShaderID),R.push(b.customFragmentShaderID)),b.defines!==void 0)for(const L in b.defines)R.push(L),R.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(D(R,b),C(R,b),R.push(n.outputColorSpace)),R.push(b.customProgramCacheKey),R.join()}function D(b,R){b.push(R.precision),b.push(R.outputColorSpace),b.push(R.envMapMode),b.push(R.envMapCubeUVHeight),b.push(R.mapUv),b.push(R.alphaMapUv),b.push(R.lightMapUv),b.push(R.aoMapUv),b.push(R.bumpMapUv),b.push(R.normalMapUv),b.push(R.displacementMapUv),b.push(R.emissiveMapUv),b.push(R.metalnessMapUv),b.push(R.roughnessMapUv),b.push(R.anisotropyMapUv),b.push(R.clearcoatMapUv),b.push(R.clearcoatNormalMapUv),b.push(R.clearcoatRoughnessMapUv),b.push(R.iridescenceMapUv),b.push(R.iridescenceThicknessMapUv),b.push(R.sheenColorMapUv),b.push(R.sheenRoughnessMapUv),b.push(R.specularMapUv),b.push(R.specularColorMapUv),b.push(R.specularIntensityMapUv),b.push(R.transmissionMapUv),b.push(R.thicknessMapUv),b.push(R.combine),b.push(R.fogExp2),b.push(R.sizeAttenuation),b.push(R.morphTargetsCount),b.push(R.morphAttributeCount),b.push(R.numDirLights),b.push(R.numPointLights),b.push(R.numSpotLights),b.push(R.numSpotLightMaps),b.push(R.numHemiLights),b.push(R.numRectAreaLights),b.push(R.numDirLightShadows),b.push(R.numPointLightShadows),b.push(R.numSpotLightShadows),b.push(R.numSpotLightShadowsWithMaps),b.push(R.numLightProbes),b.push(R.shadowMapType),b.push(R.toneMapping),b.push(R.numClippingPlanes),b.push(R.numClipIntersection),b.push(R.depthPacking)}function C(b,R){c.disableAll(),R.supportsVertexTextures&&c.enable(0),R.instancing&&c.enable(1),R.instancingColor&&c.enable(2),R.instancingMorph&&c.enable(3),R.matcap&&c.enable(4),R.envMap&&c.enable(5),R.normalMapObjectSpace&&c.enable(6),R.normalMapTangentSpace&&c.enable(7),R.clearcoat&&c.enable(8),R.iridescence&&c.enable(9),R.alphaTest&&c.enable(10),R.vertexColors&&c.enable(11),R.vertexAlphas&&c.enable(12),R.vertexUv1s&&c.enable(13),R.vertexUv2s&&c.enable(14),R.vertexUv3s&&c.enable(15),R.vertexTangents&&c.enable(16),R.anisotropy&&c.enable(17),R.alphaHash&&c.enable(18),R.batching&&c.enable(19),R.dispersion&&c.enable(20),R.batchingColor&&c.enable(21),b.push(c.mask),c.disableAll(),R.fog&&c.enable(0),R.useFog&&c.enable(1),R.flatShading&&c.enable(2),R.logarithmicDepthBuffer&&c.enable(3),R.reverseDepthBuffer&&c.enable(4),R.skinning&&c.enable(5),R.morphTargets&&c.enable(6),R.morphNormals&&c.enable(7),R.morphColors&&c.enable(8),R.premultipliedAlpha&&c.enable(9),R.shadowMapEnabled&&c.enable(10),R.doubleSided&&c.enable(11),R.flipSided&&c.enable(12),R.useDepthPacking&&c.enable(13),R.dithering&&c.enable(14),R.transmission&&c.enable(15),R.sheen&&c.enable(16),R.opaque&&c.enable(17),R.pointsUvs&&c.enable(18),R.decodeVideoTexture&&c.enable(19),R.decodeVideoTextureEmissive&&c.enable(20),R.alphaToCoverage&&c.enable(21),b.push(c.mask)}function w(b){const R=M[b.type];let L;if(R){const K=Ii[R];L=QC.clone(K.uniforms)}else L=b.uniforms;return L}function B(b,R){let L;for(let K=0,X=m.length;K<X;K++){const ae=m[K];if(ae.cacheKey===R){L=ae,++L.usedTimes;break}}return L===void 0&&(L=new fD(n,R,b,l),m.push(L)),L}function F(b){if(--b.usedTimes===0){const R=m.indexOf(b);m[R]=m[m.length-1],m.pop(),b.destroy()}}function N(b){h.remove(b)}function O(){h.dispose()}return{getParameters:S,getProgramCacheKey:y,getUniforms:w,acquireProgram:B,releaseProgram:F,releaseShaderCache:N,programs:m,dispose:O}}function gD(){let n=new WeakMap;function e(u){return n.has(u)}function t(u){let c=n.get(u);return c===void 0&&(c={},n.set(u,c)),c}function r(u){n.delete(u)}function o(u,c,h){n.get(u)[c]=h}function l(){n=new WeakMap}return{has:e,get:t,remove:r,update:o,dispose:l}}function vD(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function D_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function L_(){const n=[];let e=0;const t=[],r=[],o=[];function l(){e=0,t.length=0,r.length=0,o.length=0}function u(g,v,x,M,E,S){let y=n[e];return y===void 0?(y={id:g.id,object:g,geometry:v,material:x,groupOrder:M,renderOrder:g.renderOrder,z:E,group:S},n[e]=y):(y.id=g.id,y.object=g,y.geometry=v,y.material=x,y.groupOrder=M,y.renderOrder=g.renderOrder,y.z=E,y.group=S),e++,y}function c(g,v,x,M,E,S){const y=u(g,v,x,M,E,S);x.transmission>0?r.push(y):x.transparent===!0?o.push(y):t.push(y)}function h(g,v,x,M,E,S){const y=u(g,v,x,M,E,S);x.transmission>0?r.unshift(y):x.transparent===!0?o.unshift(y):t.unshift(y)}function d(g,v){t.length>1&&t.sort(g||vD),r.length>1&&r.sort(v||D_),o.length>1&&o.sort(v||D_)}function m(){for(let g=e,v=n.length;g<v;g++){const x=n[g];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:r,transparent:o,init:l,push:c,unshift:h,finish:m,sort:d}}function _D(){let n=new WeakMap;function e(r,o){const l=n.get(r);let u;return l===void 0?(u=new L_,n.set(r,[u])):o>=l.length?(u=new L_,l.push(u)):u=l[o],u}function t(){n=new WeakMap}return{get:e,dispose:t}}function yD(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new q,color:new Tt};break;case"SpotLight":t={position:new q,direction:new q,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":t={color:new Tt,position:new q,halfWidth:new q,halfHeight:new q};break}return n[e.id]=t,t}}}function xD(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let SD=0;function MD(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function ED(n){const e=new yD,t=xD(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)r.probe.push(new q);const o=new q,l=new Vt,u=new Vt;function c(d){let m=0,g=0,v=0;for(let b=0;b<9;b++)r.probe[b].set(0,0,0);let x=0,M=0,E=0,S=0,y=0,D=0,C=0,w=0,B=0,F=0,N=0;d.sort(MD);for(let b=0,R=d.length;b<R;b++){const L=d[b],K=L.color,X=L.intensity,ae=L.distance,ce=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)m+=K.r*X,g+=K.g*X,v+=K.b*X;else if(L.isLightProbe){for(let le=0;le<9;le++)r.probe[le].addScaledVector(L.sh.coefficients[le],X);N++}else if(L.isDirectionalLight){const le=e.get(L);if(le.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const se=L.shadow,z=t.get(L);z.shadowIntensity=se.intensity,z.shadowBias=se.bias,z.shadowNormalBias=se.normalBias,z.shadowRadius=se.radius,z.shadowMapSize=se.mapSize,r.directionalShadow[x]=z,r.directionalShadowMap[x]=ce,r.directionalShadowMatrix[x]=L.shadow.matrix,D++}r.directional[x]=le,x++}else if(L.isSpotLight){const le=e.get(L);le.position.setFromMatrixPosition(L.matrixWorld),le.color.copy(K).multiplyScalar(X),le.distance=ae,le.coneCos=Math.cos(L.angle),le.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),le.decay=L.decay,r.spot[E]=le;const se=L.shadow;if(L.map&&(r.spotLightMap[B]=L.map,B++,se.updateMatrices(L),L.castShadow&&F++),r.spotLightMatrix[E]=se.matrix,L.castShadow){const z=t.get(L);z.shadowIntensity=se.intensity,z.shadowBias=se.bias,z.shadowNormalBias=se.normalBias,z.shadowRadius=se.radius,z.shadowMapSize=se.mapSize,r.spotShadow[E]=z,r.spotShadowMap[E]=ce,w++}E++}else if(L.isRectAreaLight){const le=e.get(L);le.color.copy(K).multiplyScalar(X),le.halfWidth.set(L.width*.5,0,0),le.halfHeight.set(0,L.height*.5,0),r.rectArea[S]=le,S++}else if(L.isPointLight){const le=e.get(L);if(le.color.copy(L.color).multiplyScalar(L.intensity),le.distance=L.distance,le.decay=L.decay,L.castShadow){const se=L.shadow,z=t.get(L);z.shadowIntensity=se.intensity,z.shadowBias=se.bias,z.shadowNormalBias=se.normalBias,z.shadowRadius=se.radius,z.shadowMapSize=se.mapSize,z.shadowCameraNear=se.camera.near,z.shadowCameraFar=se.camera.far,r.pointShadow[M]=z,r.pointShadowMap[M]=ce,r.pointShadowMatrix[M]=L.shadow.matrix,C++}r.point[M]=le,M++}else if(L.isHemisphereLight){const le=e.get(L);le.skyColor.copy(L.color).multiplyScalar(X),le.groundColor.copy(L.groundColor).multiplyScalar(X),r.hemi[y]=le,y++}}S>0&&(n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ne.LTC_FLOAT_1,r.rectAreaLTC2=Ne.LTC_FLOAT_2):(r.rectAreaLTC1=Ne.LTC_HALF_1,r.rectAreaLTC2=Ne.LTC_HALF_2)),r.ambient[0]=m,r.ambient[1]=g,r.ambient[2]=v;const O=r.hash;(O.directionalLength!==x||O.pointLength!==M||O.spotLength!==E||O.rectAreaLength!==S||O.hemiLength!==y||O.numDirectionalShadows!==D||O.numPointShadows!==C||O.numSpotShadows!==w||O.numSpotMaps!==B||O.numLightProbes!==N)&&(r.directional.length=x,r.spot.length=E,r.rectArea.length=S,r.point.length=M,r.hemi.length=y,r.directionalShadow.length=D,r.directionalShadowMap.length=D,r.pointShadow.length=C,r.pointShadowMap.length=C,r.spotShadow.length=w,r.spotShadowMap.length=w,r.directionalShadowMatrix.length=D,r.pointShadowMatrix.length=C,r.spotLightMatrix.length=w+B-F,r.spotLightMap.length=B,r.numSpotLightShadowsWithMaps=F,r.numLightProbes=N,O.directionalLength=x,O.pointLength=M,O.spotLength=E,O.rectAreaLength=S,O.hemiLength=y,O.numDirectionalShadows=D,O.numPointShadows=C,O.numSpotShadows=w,O.numSpotMaps=B,O.numLightProbes=N,r.version=SD++)}function h(d,m){let g=0,v=0,x=0,M=0,E=0;const S=m.matrixWorldInverse;for(let y=0,D=d.length;y<D;y++){const C=d[y];if(C.isDirectionalLight){const w=r.directional[g];w.direction.setFromMatrixPosition(C.matrixWorld),o.setFromMatrixPosition(C.target.matrixWorld),w.direction.sub(o),w.direction.transformDirection(S),g++}else if(C.isSpotLight){const w=r.spot[x];w.position.setFromMatrixPosition(C.matrixWorld),w.position.applyMatrix4(S),w.direction.setFromMatrixPosition(C.matrixWorld),o.setFromMatrixPosition(C.target.matrixWorld),w.direction.sub(o),w.direction.transformDirection(S),x++}else if(C.isRectAreaLight){const w=r.rectArea[M];w.position.setFromMatrixPosition(C.matrixWorld),w.position.applyMatrix4(S),u.identity(),l.copy(C.matrixWorld),l.premultiply(S),u.extractRotation(l),w.halfWidth.set(C.width*.5,0,0),w.halfHeight.set(0,C.height*.5,0),w.halfWidth.applyMatrix4(u),w.halfHeight.applyMatrix4(u),M++}else if(C.isPointLight){const w=r.point[v];w.position.setFromMatrixPosition(C.matrixWorld),w.position.applyMatrix4(S),v++}else if(C.isHemisphereLight){const w=r.hemi[E];w.direction.setFromMatrixPosition(C.matrixWorld),w.direction.transformDirection(S),E++}}}return{setup:c,setupView:h,state:r}}function I_(n){const e=new ED(n),t=[],r=[];function o(m){d.camera=m,t.length=0,r.length=0}function l(m){t.push(m)}function u(m){r.push(m)}function c(){e.setup(t)}function h(m){e.setupView(t,m)}const d={lightsArray:t,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:d,setupLights:c,setupLightsView:h,pushLight:l,pushShadow:u}}function TD(n){let e=new WeakMap;function t(o,l=0){const u=e.get(o);let c;return u===void 0?(c=new I_(n),e.set(o,[c])):l>=u.length?(c=new I_(n),u.push(c)):c=u[l],c}function r(){e=new WeakMap}return{get:t,dispose:r}}class wD extends tl{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=oC,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class AD extends tl{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const CD=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,RD=`uniform sampler2D shadow_pass;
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
}`;function PD(n,e,t){let r=new Fp;const o=new lt,l=new lt,u=new It,c=new wD({depthPacking:aC}),h=new AD,d={},m=t.maxTextureSize,g={[Kr]:Wn,[Wn]:Kr,[Ni]:Ni},v=new $r({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:CD,fragmentShader:RD}),x=v.clone();x.defines.HORIZONTAL_PASS=1;const M=new zi;M.setAttribute("position",new ki(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new cn(M,v),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tx;let y=this.type;this.render=function(F,N,O){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||F.length===0)return;const b=n.getRenderTarget(),R=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),K=n.state;K.setBlending(jr),K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);const X=y!==sr&&this.type===sr,ae=y===sr&&this.type!==sr;for(let ce=0,le=F.length;ce<le;ce++){const se=F[ce],z=se.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;o.copy(z.mapSize);const ue=z.getFrameExtents();if(o.multiply(ue),l.copy(z.mapSize),(o.x>m||o.y>m)&&(o.x>m&&(l.x=Math.floor(m/ue.x),o.x=l.x*ue.x,z.mapSize.x=l.x),o.y>m&&(l.y=Math.floor(m/ue.y),o.y=l.y*ue.y,z.mapSize.y=l.y)),z.map===null||X===!0||ae===!0){const k=this.type!==sr?{minFilter:wi,magFilter:wi}:{};z.map!==null&&z.map.dispose(),z.map=new bs(o.x,o.y,k),z.map.texture.name=se.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();const oe=z.getViewportCount();for(let k=0;k<oe;k++){const re=z.getViewport(k);u.set(l.x*re.x,l.y*re.y,l.x*re.z,l.y*re.w),K.viewport(u),z.updateMatrices(se,k),r=z.getFrustum(),w(N,O,z.camera,se,this.type)}z.isPointLightShadow!==!0&&this.type===sr&&D(z,O),z.needsUpdate=!1}y=this.type,S.needsUpdate=!1,n.setRenderTarget(b,R,L)};function D(F,N){const O=e.update(E);v.defines.VSM_SAMPLES!==F.blurSamples&&(v.defines.VSM_SAMPLES=F.blurSamples,x.defines.VSM_SAMPLES=F.blurSamples,v.needsUpdate=!0,x.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new bs(o.x,o.y)),v.uniforms.shadow_pass.value=F.map.texture,v.uniforms.resolution.value=F.mapSize,v.uniforms.radius.value=F.radius,n.setRenderTarget(F.mapPass),n.clear(),n.renderBufferDirect(N,null,O,v,E,null),x.uniforms.shadow_pass.value=F.mapPass.texture,x.uniforms.resolution.value=F.mapSize,x.uniforms.radius.value=F.radius,n.setRenderTarget(F.map),n.clear(),n.renderBufferDirect(N,null,O,x,E,null)}function C(F,N,O,b){let R=null;const L=O.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(L!==void 0)R=L;else if(R=O.isPointLight===!0?h:c,n.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0){const K=R.uuid,X=N.uuid;let ae=d[K];ae===void 0&&(ae={},d[K]=ae);let ce=ae[X];ce===void 0&&(ce=R.clone(),ae[X]=ce,N.addEventListener("dispose",B)),R=ce}if(R.visible=N.visible,R.wireframe=N.wireframe,b===sr?R.side=N.shadowSide!==null?N.shadowSide:N.side:R.side=N.shadowSide!==null?N.shadowSide:g[N.side],R.alphaMap=N.alphaMap,R.alphaTest=N.alphaTest,R.map=N.map,R.clipShadows=N.clipShadows,R.clippingPlanes=N.clippingPlanes,R.clipIntersection=N.clipIntersection,R.displacementMap=N.displacementMap,R.displacementScale=N.displacementScale,R.displacementBias=N.displacementBias,R.wireframeLinewidth=N.wireframeLinewidth,R.linewidth=N.linewidth,O.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const K=n.properties.get(R);K.light=O}return R}function w(F,N,O,b,R){if(F.visible===!1)return;if(F.layers.test(N.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&R===sr)&&(!F.frustumCulled||r.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,F.matrixWorld);const X=e.update(F),ae=F.material;if(Array.isArray(ae)){const ce=X.groups;for(let le=0,se=ce.length;le<se;le++){const z=ce[le],ue=ae[z.materialIndex];if(ue&&ue.visible){const oe=C(F,ue,b,R);F.onBeforeShadow(n,F,N,O,X,oe,z),n.renderBufferDirect(O,null,X,oe,F,z),F.onAfterShadow(n,F,N,O,X,oe,z)}}}else if(ae.visible){const ce=C(F,ae,b,R);F.onBeforeShadow(n,F,N,O,X,ce,null),n.renderBufferDirect(O,null,X,ce,F,null),F.onAfterShadow(n,F,N,O,X,ce,null)}}const K=F.children;for(let X=0,ae=K.length;X<ae;X++)w(K[X],N,O,b,R)}function B(F){F.target.removeEventListener("dispose",B);for(const O in d){const b=d[O],R=F.target.uuid;R in b&&(b[R].dispose(),delete b[R])}}}const bD={[rd]:sd,[od]:ud,[ad]:cd,[No]:ld,[sd]:rd,[ud]:od,[cd]:ad,[ld]:No};function DD(n,e){function t(){let G=!1;const Pe=new It;let ie=null;const he=new It(0,0,0,0);return{setMask:function(Le){ie!==Le&&!G&&(n.colorMask(Le,Le,Le,Le),ie=Le)},setLocked:function(Le){G=Le},setClear:function(Le,Ie,rt,Ft,Qt){Qt===!0&&(Le*=Ft,Ie*=Ft,rt*=Ft),Pe.set(Le,Ie,rt,Ft),he.equals(Pe)===!1&&(n.clearColor(Le,Ie,rt,Ft),he.copy(Pe))},reset:function(){G=!1,ie=null,he.set(-1,0,0,0)}}}function r(){let G=!1,Pe=!1,ie=null,he=null,Le=null;return{setReversed:function(Ie){if(Pe!==Ie){const rt=e.get("EXT_clip_control");Pe?rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.ZERO_TO_ONE_EXT):rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.NEGATIVE_ONE_TO_ONE_EXT);const Ft=Le;Le=null,this.setClear(Ft)}Pe=Ie},getReversed:function(){return Pe},setTest:function(Ie){Ie?xe(n.DEPTH_TEST):De(n.DEPTH_TEST)},setMask:function(Ie){ie!==Ie&&!G&&(n.depthMask(Ie),ie=Ie)},setFunc:function(Ie){if(Pe&&(Ie=bD[Ie]),he!==Ie){switch(Ie){case rd:n.depthFunc(n.NEVER);break;case sd:n.depthFunc(n.ALWAYS);break;case od:n.depthFunc(n.LESS);break;case No:n.depthFunc(n.LEQUAL);break;case ad:n.depthFunc(n.EQUAL);break;case ld:n.depthFunc(n.GEQUAL);break;case ud:n.depthFunc(n.GREATER);break;case cd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}he=Ie}},setLocked:function(Ie){G=Ie},setClear:function(Ie){Le!==Ie&&(Pe&&(Ie=1-Ie),n.clearDepth(Ie),Le=Ie)},reset:function(){G=!1,ie=null,he=null,Le=null,Pe=!1}}}function o(){let G=!1,Pe=null,ie=null,he=null,Le=null,Ie=null,rt=null,Ft=null,Qt=null;return{setTest:function(St){G||(St?xe(n.STENCIL_TEST):De(n.STENCIL_TEST))},setMask:function(St){Pe!==St&&!G&&(n.stencilMask(St),Pe=St)},setFunc:function(St,Un,Cn){(ie!==St||he!==Un||Le!==Cn)&&(n.stencilFunc(St,Un,Cn),ie=St,he=Un,Le=Cn)},setOp:function(St,Un,Cn){(Ie!==St||rt!==Un||Ft!==Cn)&&(n.stencilOp(St,Un,Cn),Ie=St,rt=Un,Ft=Cn)},setLocked:function(St){G=St},setClear:function(St){Qt!==St&&(n.clearStencil(St),Qt=St)},reset:function(){G=!1,Pe=null,ie=null,he=null,Le=null,Ie=null,rt=null,Ft=null,Qt=null}}}const l=new t,u=new r,c=new o,h=new WeakMap,d=new WeakMap;let m={},g={},v=new WeakMap,x=[],M=null,E=!1,S=null,y=null,D=null,C=null,w=null,B=null,F=null,N=new Tt(0,0,0),O=0,b=!1,R=null,L=null,K=null,X=null,ae=null;const ce=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let le=!1,se=0;const z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(z)[1]),le=se>=1):z.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),le=se>=2);let ue=null,oe={};const k=n.getParameter(n.SCISSOR_BOX),re=n.getParameter(n.VIEWPORT),Be=new It().fromArray(k),J=new It().fromArray(re);function fe(G,Pe,ie,he){const Le=new Uint8Array(4),Ie=n.createTexture();n.bindTexture(G,Ie),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let rt=0;rt<ie;rt++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(Pe,0,n.RGBA,1,1,he,0,n.RGBA,n.UNSIGNED_BYTE,Le):n.texImage2D(Pe+rt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Le);return Ie}const we={};we[n.TEXTURE_2D]=fe(n.TEXTURE_2D,n.TEXTURE_2D,1),we[n.TEXTURE_CUBE_MAP]=fe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[n.TEXTURE_2D_ARRAY]=fe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),we[n.TEXTURE_3D]=fe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),l.setClear(0,0,0,1),u.setClear(1),c.setClear(0),xe(n.DEPTH_TEST),u.setFunc(No),ft(!1),ut(F0),xe(n.CULL_FACE),W(jr);function xe(G){m[G]!==!0&&(n.enable(G),m[G]=!0)}function De(G){m[G]!==!1&&(n.disable(G),m[G]=!1)}function Oe(G,Pe){return g[G]!==Pe?(n.bindFramebuffer(G,Pe),g[G]=Pe,G===n.DRAW_FRAMEBUFFER&&(g[n.FRAMEBUFFER]=Pe),G===n.FRAMEBUFFER&&(g[n.DRAW_FRAMEBUFFER]=Pe),!0):!1}function Qe(G,Pe){let ie=x,he=!1;if(G){ie=v.get(Pe),ie===void 0&&(ie=[],v.set(Pe,ie));const Le=G.textures;if(ie.length!==Le.length||ie[0]!==n.COLOR_ATTACHMENT0){for(let Ie=0,rt=Le.length;Ie<rt;Ie++)ie[Ie]=n.COLOR_ATTACHMENT0+Ie;ie.length=Le.length,he=!0}}else ie[0]!==n.BACK&&(ie[0]=n.BACK,he=!0);he&&n.drawBuffers(ie)}function xt(G){return M!==G?(n.useProgram(G),M=G,!0):!1}const mt={[Ms]:n.FUNC_ADD,[NA]:n.FUNC_SUBTRACT,[UA]:n.FUNC_REVERSE_SUBTRACT};mt[FA]=n.MIN,mt[OA]=n.MAX;const Pt={[kA]:n.ZERO,[BA]:n.ONE,[zA]:n.SRC_COLOR,[nd]:n.SRC_ALPHA,[XA]:n.SRC_ALPHA_SATURATE,[WA]:n.DST_COLOR,[HA]:n.DST_ALPHA,[VA]:n.ONE_MINUS_SRC_COLOR,[id]:n.ONE_MINUS_SRC_ALPHA,[jA]:n.ONE_MINUS_DST_COLOR,[GA]:n.ONE_MINUS_DST_ALPHA,[YA]:n.CONSTANT_COLOR,[qA]:n.ONE_MINUS_CONSTANT_COLOR,[KA]:n.CONSTANT_ALPHA,[$A]:n.ONE_MINUS_CONSTANT_ALPHA};function W(G,Pe,ie,he,Le,Ie,rt,Ft,Qt,St){if(G===jr){E===!0&&(De(n.BLEND),E=!1);return}if(E===!1&&(xe(n.BLEND),E=!0),G!==IA){if(G!==S||St!==b){if((y!==Ms||w!==Ms)&&(n.blendEquation(n.FUNC_ADD),y=Ms,w=Ms),St)switch(G){case Ro:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case O0:n.blendFunc(n.ONE,n.ONE);break;case k0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case B0:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Ro:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case O0:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case k0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case B0:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}D=null,C=null,B=null,F=null,N.set(0,0,0),O=0,S=G,b=St}return}Le=Le||Pe,Ie=Ie||ie,rt=rt||he,(Pe!==y||Le!==w)&&(n.blendEquationSeparate(mt[Pe],mt[Le]),y=Pe,w=Le),(ie!==D||he!==C||Ie!==B||rt!==F)&&(n.blendFuncSeparate(Pt[ie],Pt[he],Pt[Ie],Pt[rt]),D=ie,C=he,B=Ie,F=rt),(Ft.equals(N)===!1||Qt!==O)&&(n.blendColor(Ft.r,Ft.g,Ft.b,Qt),N.copy(Ft),O=Qt),S=G,b=!1}function Kt(G,Pe){G.side===Ni?De(n.CULL_FACE):xe(n.CULL_FACE);let ie=G.side===Wn;Pe&&(ie=!ie),ft(ie),G.blending===Ro&&G.transparent===!1?W(jr):W(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),u.setFunc(G.depthFunc),u.setTest(G.depthTest),u.setMask(G.depthWrite),l.setMask(G.colorWrite);const he=G.stencilWrite;c.setTest(he),he&&(c.setMask(G.stencilWriteMask),c.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),c.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),wt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?xe(n.SAMPLE_ALPHA_TO_COVERAGE):De(n.SAMPLE_ALPHA_TO_COVERAGE)}function ft(G){R!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),R=G)}function ut(G){G!==DA?(xe(n.CULL_FACE),G!==L&&(G===F0?n.cullFace(n.BACK):G===LA?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):De(n.CULL_FACE),L=G}function Ze(G){G!==K&&(le&&n.lineWidth(G),K=G)}function wt(G,Pe,ie){G?(xe(n.POLYGON_OFFSET_FILL),(X!==Pe||ae!==ie)&&(n.polygonOffset(Pe,ie),X=Pe,ae=ie)):De(n.POLYGON_OFFSET_FILL)}function Ke(G){G?xe(n.SCISSOR_TEST):De(n.SCISSOR_TEST)}function I(G){G===void 0&&(G=n.TEXTURE0+ce-1),ue!==G&&(n.activeTexture(G),ue=G)}function A(G,Pe,ie){ie===void 0&&(ue===null?ie=n.TEXTURE0+ce-1:ie=ue);let he=oe[ie];he===void 0&&(he={type:void 0,texture:void 0},oe[ie]=he),(he.type!==G||he.texture!==Pe)&&(ue!==ie&&(n.activeTexture(ie),ue=ie),n.bindTexture(G,Pe||we[G]),he.type=G,he.texture=Pe)}function Q(){const G=oe[ue];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function me(){try{n.compressedTexImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ve(){try{n.compressedTexImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function de(){try{n.texSubImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function He(){try{n.texSubImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function pe(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ge(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function nt(){try{n.texStorage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ye(){try{n.texStorage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ue(){try{n.texImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function be(){try{n.texImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function je(G){Be.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),Be.copy(G))}function Fe(G){J.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),J.copy(G))}function ct(G,Pe){let ie=d.get(Pe);ie===void 0&&(ie=new WeakMap,d.set(Pe,ie));let he=ie.get(G);he===void 0&&(he=n.getUniformBlockIndex(Pe,G.name),ie.set(G,he))}function it(G,Pe){const he=d.get(Pe).get(G);h.get(Pe)!==he&&(n.uniformBlockBinding(Pe,he,G.__bindingPointIndex),h.set(Pe,he))}function _t(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),u.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),m={},ue=null,oe={},g={},v=new WeakMap,x=[],M=null,E=!1,S=null,y=null,D=null,C=null,w=null,B=null,F=null,N=new Tt(0,0,0),O=0,b=!1,R=null,L=null,K=null,X=null,ae=null,Be.set(0,0,n.canvas.width,n.canvas.height),J.set(0,0,n.canvas.width,n.canvas.height),l.reset(),u.reset(),c.reset()}return{buffers:{color:l,depth:u,stencil:c},enable:xe,disable:De,bindFramebuffer:Oe,drawBuffers:Qe,useProgram:xt,setBlending:W,setMaterial:Kt,setFlipSided:ft,setCullFace:ut,setLineWidth:Ze,setPolygonOffset:wt,setScissorTest:Ke,activeTexture:I,bindTexture:A,unbindTexture:Q,compressedTexImage2D:me,compressedTexImage3D:ve,texImage2D:Ue,texImage3D:be,updateUBOMapping:ct,uniformBlockBinding:it,texStorage2D:nt,texStorage3D:ye,texSubImage2D:de,texSubImage3D:He,compressedTexSubImage2D:pe,compressedTexSubImage3D:ge,scissor:je,viewport:Fe,reset:_t}}function N_(n,e,t,r){const o=LD(r);switch(t){case Lx:return n*e;case Nx:return n*e;case Ux:return n*e*2;case Fx:return n*e/o.components*o.byteLength;case Rp:return n*e/o.components*o.byteLength;case Ox:return n*e*2/o.components*o.byteLength;case Pp:return n*e*2/o.components*o.byteLength;case Ix:return n*e*3/o.components*o.byteLength;case Ti:return n*e*4/o.components*o.byteLength;case bp:return n*e*4/o.components*o.byteLength;case ku:case Bu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case zu:case Vu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case md:case vd:return Math.max(n,16)*Math.max(e,8)/4;case pd:case gd:return Math.max(n,8)*Math.max(e,8)/2;case _d:case yd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case xd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Sd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Md:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ed:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Td:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case wd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ad:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Cd:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Rd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Pd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case bd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Dd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ld:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Id:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Nd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Hu:case Ud:case Fd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case kx:case Od:return Math.ceil(n/4)*Math.ceil(e/4)*8;case kd:case Bd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function LD(n){switch(n){case dr:case Px:return{byteLength:1,components:1};case Ya:case bx:case Ja:return{byteLength:2,components:1};case Ap:case Cp:return{byteLength:2,components:4};case Ps:case wp:case or:return{byteLength:4,components:1};case Dx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function ID(n,e,t,r,o,l,u){const c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new lt,m=new WeakMap;let g;const v=new WeakMap;let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(I,A){return x?new OffscreenCanvas(I,A):Qu("canvas")}function E(I,A,Q){let me=1;const ve=Ke(I);if((ve.width>Q||ve.height>Q)&&(me=Q/Math.max(ve.width,ve.height)),me<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const de=Math.floor(me*ve.width),He=Math.floor(me*ve.height);g===void 0&&(g=M(de,He));const pe=A?M(de,He):g;return pe.width=de,pe.height=He,pe.getContext("2d").drawImage(I,0,0,de,He),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ve.width+"x"+ve.height+") to ("+de+"x"+He+")."),pe}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ve.width+"x"+ve.height+")."),I;return I}function S(I){return I.generateMipmaps}function y(I){n.generateMipmap(I)}function D(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function C(I,A,Q,me,ve=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let de=A;if(A===n.RED&&(Q===n.FLOAT&&(de=n.R32F),Q===n.HALF_FLOAT&&(de=n.R16F),Q===n.UNSIGNED_BYTE&&(de=n.R8)),A===n.RED_INTEGER&&(Q===n.UNSIGNED_BYTE&&(de=n.R8UI),Q===n.UNSIGNED_SHORT&&(de=n.R16UI),Q===n.UNSIGNED_INT&&(de=n.R32UI),Q===n.BYTE&&(de=n.R8I),Q===n.SHORT&&(de=n.R16I),Q===n.INT&&(de=n.R32I)),A===n.RG&&(Q===n.FLOAT&&(de=n.RG32F),Q===n.HALF_FLOAT&&(de=n.RG16F),Q===n.UNSIGNED_BYTE&&(de=n.RG8)),A===n.RG_INTEGER&&(Q===n.UNSIGNED_BYTE&&(de=n.RG8UI),Q===n.UNSIGNED_SHORT&&(de=n.RG16UI),Q===n.UNSIGNED_INT&&(de=n.RG32UI),Q===n.BYTE&&(de=n.RG8I),Q===n.SHORT&&(de=n.RG16I),Q===n.INT&&(de=n.RG32I)),A===n.RGB_INTEGER&&(Q===n.UNSIGNED_BYTE&&(de=n.RGB8UI),Q===n.UNSIGNED_SHORT&&(de=n.RGB16UI),Q===n.UNSIGNED_INT&&(de=n.RGB32UI),Q===n.BYTE&&(de=n.RGB8I),Q===n.SHORT&&(de=n.RGB16I),Q===n.INT&&(de=n.RGB32I)),A===n.RGBA_INTEGER&&(Q===n.UNSIGNED_BYTE&&(de=n.RGBA8UI),Q===n.UNSIGNED_SHORT&&(de=n.RGBA16UI),Q===n.UNSIGNED_INT&&(de=n.RGBA32UI),Q===n.BYTE&&(de=n.RGBA8I),Q===n.SHORT&&(de=n.RGBA16I),Q===n.INT&&(de=n.RGBA32I)),A===n.RGB&&Q===n.UNSIGNED_INT_5_9_9_9_REV&&(de=n.RGB9_E5),A===n.RGBA){const He=ve?lc:Et.getTransfer(me);Q===n.FLOAT&&(de=n.RGBA32F),Q===n.HALF_FLOAT&&(de=n.RGBA16F),Q===n.UNSIGNED_BYTE&&(de=He===Dt?n.SRGB8_ALPHA8:n.RGBA8),Q===n.UNSIGNED_SHORT_4_4_4_4&&(de=n.RGBA4),Q===n.UNSIGNED_SHORT_5_5_5_1&&(de=n.RGB5_A1)}return(de===n.R16F||de===n.R32F||de===n.RG16F||de===n.RG32F||de===n.RGBA16F||de===n.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function w(I,A){let Q;return I?A===null||A===Ps||A===Oo?Q=n.DEPTH24_STENCIL8:A===or?Q=n.DEPTH32F_STENCIL8:A===Ya&&(Q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ps||A===Oo?Q=n.DEPTH_COMPONENT24:A===or?Q=n.DEPTH_COMPONENT32F:A===Ya&&(Q=n.DEPTH_COMPONENT16),Q}function B(I,A){return S(I)===!0||I.isFramebufferTexture&&I.minFilter!==wi&&I.minFilter!==Ui?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function F(I){const A=I.target;A.removeEventListener("dispose",F),O(A),A.isVideoTexture&&m.delete(A)}function N(I){const A=I.target;A.removeEventListener("dispose",N),R(A)}function O(I){const A=r.get(I);if(A.__webglInit===void 0)return;const Q=I.source,me=v.get(Q);if(me){const ve=me[A.__cacheKey];ve.usedTimes--,ve.usedTimes===0&&b(I),Object.keys(me).length===0&&v.delete(Q)}r.remove(I)}function b(I){const A=r.get(I);n.deleteTexture(A.__webglTexture);const Q=I.source,me=v.get(Q);delete me[A.__cacheKey],u.memory.textures--}function R(I){const A=r.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),r.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(A.__webglFramebuffer[me]))for(let ve=0;ve<A.__webglFramebuffer[me].length;ve++)n.deleteFramebuffer(A.__webglFramebuffer[me][ve]);else n.deleteFramebuffer(A.__webglFramebuffer[me]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[me])}else{if(Array.isArray(A.__webglFramebuffer))for(let me=0;me<A.__webglFramebuffer.length;me++)n.deleteFramebuffer(A.__webglFramebuffer[me]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let me=0;me<A.__webglColorRenderbuffer.length;me++)A.__webglColorRenderbuffer[me]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[me]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const Q=I.textures;for(let me=0,ve=Q.length;me<ve;me++){const de=r.get(Q[me]);de.__webglTexture&&(n.deleteTexture(de.__webglTexture),u.memory.textures--),r.remove(Q[me])}r.remove(I)}let L=0;function K(){L=0}function X(){const I=L;return I>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+o.maxTextures),L+=1,I}function ae(I){const A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function ce(I,A){const Q=r.get(I);if(I.isVideoTexture&&Ze(I),I.isRenderTargetTexture===!1&&I.version>0&&Q.__version!==I.version){const me=I.image;if(me===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(Q,I,A);return}}t.bindTexture(n.TEXTURE_2D,Q.__webglTexture,n.TEXTURE0+A)}function le(I,A){const Q=r.get(I);if(I.version>0&&Q.__version!==I.version){J(Q,I,A);return}t.bindTexture(n.TEXTURE_2D_ARRAY,Q.__webglTexture,n.TEXTURE0+A)}function se(I,A){const Q=r.get(I);if(I.version>0&&Q.__version!==I.version){J(Q,I,A);return}t.bindTexture(n.TEXTURE_3D,Q.__webglTexture,n.TEXTURE0+A)}function z(I,A){const Q=r.get(I);if(I.version>0&&Q.__version!==I.version){fe(Q,I,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture,n.TEXTURE0+A)}const ue={[Xa]:n.REPEAT,[ws]:n.CLAMP_TO_EDGE,[dd]:n.MIRRORED_REPEAT},oe={[wi]:n.NEAREST,[sC]:n.NEAREST_MIPMAP_NEAREST,[du]:n.NEAREST_MIPMAP_LINEAR,[Ui]:n.LINEAR,[ah]:n.LINEAR_MIPMAP_NEAREST,[As]:n.LINEAR_MIPMAP_LINEAR},k={[uC]:n.NEVER,[mC]:n.ALWAYS,[cC]:n.LESS,[zx]:n.LEQUAL,[fC]:n.EQUAL,[pC]:n.GEQUAL,[hC]:n.GREATER,[dC]:n.NOTEQUAL};function re(I,A){if(A.type===or&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Ui||A.magFilter===ah||A.magFilter===du||A.magFilter===As||A.minFilter===Ui||A.minFilter===ah||A.minFilter===du||A.minFilter===As)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,ue[A.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,ue[A.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,ue[A.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,oe[A.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,oe[A.minFilter]),A.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,k[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===wi||A.minFilter!==du&&A.minFilter!==As||A.type===or&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||r.get(A).__currentAnisotropy){const Q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,o.getMaxAnisotropy())),r.get(A).__currentAnisotropy=A.anisotropy}}}function Be(I,A){let Q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",F));const me=A.source;let ve=v.get(me);ve===void 0&&(ve={},v.set(me,ve));const de=ae(A);if(de!==I.__cacheKey){ve[de]===void 0&&(ve[de]={texture:n.createTexture(),usedTimes:0},u.memory.textures++,Q=!0),ve[de].usedTimes++;const He=ve[I.__cacheKey];He!==void 0&&(ve[I.__cacheKey].usedTimes--,He.usedTimes===0&&b(A)),I.__cacheKey=de,I.__webglTexture=ve[de].texture}return Q}function J(I,A,Q){let me=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(me=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(me=n.TEXTURE_3D);const ve=Be(I,A),de=A.source;t.bindTexture(me,I.__webglTexture,n.TEXTURE0+Q);const He=r.get(de);if(de.version!==He.__version||ve===!0){t.activeTexture(n.TEXTURE0+Q);const pe=Et.getPrimaries(Et.workingColorSpace),ge=A.colorSpace===Wr?null:Et.getPrimaries(A.colorSpace),nt=A.colorSpace===Wr||pe===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let ye=E(A.image,!1,o.maxTextureSize);ye=wt(A,ye);const Ue=l.convert(A.format,A.colorSpace),be=l.convert(A.type);let je=C(A.internalFormat,Ue,be,A.colorSpace,A.isVideoTexture);re(me,A);let Fe;const ct=A.mipmaps,it=A.isVideoTexture!==!0,_t=He.__version===void 0||ve===!0,G=de.dataReady,Pe=B(A,ye);if(A.isDepthTexture)je=w(A.format===ko,A.type),_t&&(it?t.texStorage2D(n.TEXTURE_2D,1,je,ye.width,ye.height):t.texImage2D(n.TEXTURE_2D,0,je,ye.width,ye.height,0,Ue,be,null));else if(A.isDataTexture)if(ct.length>0){it&&_t&&t.texStorage2D(n.TEXTURE_2D,Pe,je,ct[0].width,ct[0].height);for(let ie=0,he=ct.length;ie<he;ie++)Fe=ct[ie],it?G&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,Fe.width,Fe.height,Ue,be,Fe.data):t.texImage2D(n.TEXTURE_2D,ie,je,Fe.width,Fe.height,0,Ue,be,Fe.data);A.generateMipmaps=!1}else it?(_t&&t.texStorage2D(n.TEXTURE_2D,Pe,je,ye.width,ye.height),G&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ye.width,ye.height,Ue,be,ye.data)):t.texImage2D(n.TEXTURE_2D,0,je,ye.width,ye.height,0,Ue,be,ye.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){it&&_t&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Pe,je,ct[0].width,ct[0].height,ye.depth);for(let ie=0,he=ct.length;ie<he;ie++)if(Fe=ct[ie],A.format!==Ti)if(Ue!==null)if(it){if(G)if(A.layerUpdates.size>0){const Le=N_(Fe.width,Fe.height,A.format,A.type);for(const Ie of A.layerUpdates){const rt=Fe.data.subarray(Ie*Le/Fe.data.BYTES_PER_ELEMENT,(Ie+1)*Le/Fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,Ie,Fe.width,Fe.height,1,Ue,rt)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,Fe.width,Fe.height,ye.depth,Ue,Fe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ie,je,Fe.width,Fe.height,ye.depth,0,Fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?G&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,Fe.width,Fe.height,ye.depth,Ue,be,Fe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ie,je,Fe.width,Fe.height,ye.depth,0,Ue,be,Fe.data)}else{it&&_t&&t.texStorage2D(n.TEXTURE_2D,Pe,je,ct[0].width,ct[0].height);for(let ie=0,he=ct.length;ie<he;ie++)Fe=ct[ie],A.format!==Ti?Ue!==null?it?G&&t.compressedTexSubImage2D(n.TEXTURE_2D,ie,0,0,Fe.width,Fe.height,Ue,Fe.data):t.compressedTexImage2D(n.TEXTURE_2D,ie,je,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?G&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,Fe.width,Fe.height,Ue,be,Fe.data):t.texImage2D(n.TEXTURE_2D,ie,je,Fe.width,Fe.height,0,Ue,be,Fe.data)}else if(A.isDataArrayTexture)if(it){if(_t&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Pe,je,ye.width,ye.height,ye.depth),G)if(A.layerUpdates.size>0){const ie=N_(ye.width,ye.height,A.format,A.type);for(const he of A.layerUpdates){const Le=ye.data.subarray(he*ie/ye.data.BYTES_PER_ELEMENT,(he+1)*ie/ye.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,he,ye.width,ye.height,1,Ue,be,Le)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ye.width,ye.height,ye.depth,Ue,be,ye.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,je,ye.width,ye.height,ye.depth,0,Ue,be,ye.data);else if(A.isData3DTexture)it?(_t&&t.texStorage3D(n.TEXTURE_3D,Pe,je,ye.width,ye.height,ye.depth),G&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ye.width,ye.height,ye.depth,Ue,be,ye.data)):t.texImage3D(n.TEXTURE_3D,0,je,ye.width,ye.height,ye.depth,0,Ue,be,ye.data);else if(A.isFramebufferTexture){if(_t)if(it)t.texStorage2D(n.TEXTURE_2D,Pe,je,ye.width,ye.height);else{let ie=ye.width,he=ye.height;for(let Le=0;Le<Pe;Le++)t.texImage2D(n.TEXTURE_2D,Le,je,ie,he,0,Ue,be,null),ie>>=1,he>>=1}}else if(ct.length>0){if(it&&_t){const ie=Ke(ct[0]);t.texStorage2D(n.TEXTURE_2D,Pe,je,ie.width,ie.height)}for(let ie=0,he=ct.length;ie<he;ie++)Fe=ct[ie],it?G&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,Ue,be,Fe):t.texImage2D(n.TEXTURE_2D,ie,je,Ue,be,Fe);A.generateMipmaps=!1}else if(it){if(_t){const ie=Ke(ye);t.texStorage2D(n.TEXTURE_2D,Pe,je,ie.width,ie.height)}G&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ue,be,ye)}else t.texImage2D(n.TEXTURE_2D,0,je,Ue,be,ye);S(A)&&y(me),He.__version=de.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function fe(I,A,Q){if(A.image.length!==6)return;const me=Be(I,A),ve=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+Q);const de=r.get(ve);if(ve.version!==de.__version||me===!0){t.activeTexture(n.TEXTURE0+Q);const He=Et.getPrimaries(Et.workingColorSpace),pe=A.colorSpace===Wr?null:Et.getPrimaries(A.colorSpace),ge=A.colorSpace===Wr||He===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);const nt=A.isCompressedTexture||A.image[0].isCompressedTexture,ye=A.image[0]&&A.image[0].isDataTexture,Ue=[];for(let he=0;he<6;he++)!nt&&!ye?Ue[he]=E(A.image[he],!0,o.maxCubemapSize):Ue[he]=ye?A.image[he].image:A.image[he],Ue[he]=wt(A,Ue[he]);const be=Ue[0],je=l.convert(A.format,A.colorSpace),Fe=l.convert(A.type),ct=C(A.internalFormat,je,Fe,A.colorSpace),it=A.isVideoTexture!==!0,_t=de.__version===void 0||me===!0,G=ve.dataReady;let Pe=B(A,be);re(n.TEXTURE_CUBE_MAP,A);let ie;if(nt){it&&_t&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Pe,ct,be.width,be.height);for(let he=0;he<6;he++){ie=Ue[he].mipmaps;for(let Le=0;Le<ie.length;Le++){const Ie=ie[Le];A.format!==Ti?je!==null?it?G&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Le,0,0,Ie.width,Ie.height,je,Ie.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Le,ct,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):it?G&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Le,0,0,Ie.width,Ie.height,je,Fe,Ie.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Le,ct,Ie.width,Ie.height,0,je,Fe,Ie.data)}}}else{if(ie=A.mipmaps,it&&_t){ie.length>0&&Pe++;const he=Ke(Ue[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Pe,ct,he.width,he.height)}for(let he=0;he<6;he++)if(ye){it?G&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Ue[he].width,Ue[he].height,je,Fe,Ue[he].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,ct,Ue[he].width,Ue[he].height,0,je,Fe,Ue[he].data);for(let Le=0;Le<ie.length;Le++){const rt=ie[Le].image[he].image;it?G&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Le+1,0,0,rt.width,rt.height,je,Fe,rt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Le+1,ct,rt.width,rt.height,0,je,Fe,rt.data)}}else{it?G&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,je,Fe,Ue[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,ct,je,Fe,Ue[he]);for(let Le=0;Le<ie.length;Le++){const Ie=ie[Le];it?G&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Le+1,0,0,je,Fe,Ie.image[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Le+1,ct,je,Fe,Ie.image[he])}}}S(A)&&y(n.TEXTURE_CUBE_MAP),de.__version=ve.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function we(I,A,Q,me,ve,de){const He=l.convert(Q.format,Q.colorSpace),pe=l.convert(Q.type),ge=C(Q.internalFormat,He,pe,Q.colorSpace),nt=r.get(A),ye=r.get(Q);if(ye.__renderTarget=A,!nt.__hasExternalTextures){const Ue=Math.max(1,A.width>>de),be=Math.max(1,A.height>>de);ve===n.TEXTURE_3D||ve===n.TEXTURE_2D_ARRAY?t.texImage3D(ve,de,ge,Ue,be,A.depth,0,He,pe,null):t.texImage2D(ve,de,ge,Ue,be,0,He,pe,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),ut(A)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,ve,ye.__webglTexture,0,ft(A)):(ve===n.TEXTURE_2D||ve>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ve<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,me,ve,ye.__webglTexture,de),t.bindFramebuffer(n.FRAMEBUFFER,null)}function xe(I,A,Q){if(n.bindRenderbuffer(n.RENDERBUFFER,I),A.depthBuffer){const me=A.depthTexture,ve=me&&me.isDepthTexture?me.type:null,de=w(A.stencilBuffer,ve),He=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=ft(A);ut(A)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pe,de,A.width,A.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,pe,de,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,de,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,He,n.RENDERBUFFER,I)}else{const me=A.textures;for(let ve=0;ve<me.length;ve++){const de=me[ve],He=l.convert(de.format,de.colorSpace),pe=l.convert(de.type),ge=C(de.internalFormat,He,pe,de.colorSpace),nt=ft(A);Q&&ut(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,nt,ge,A.width,A.height):ut(A)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,nt,ge,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,ge,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function De(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const me=r.get(A.depthTexture);me.__renderTarget=A,(!me.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),ce(A.depthTexture,0);const ve=me.__webglTexture,de=ft(A);if(A.depthTexture.format===Po)ut(A)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ve,0,de):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ve,0);else if(A.depthTexture.format===ko)ut(A)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ve,0,de):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ve,0);else throw new Error("Unknown depthTexture format")}function Oe(I){const A=r.get(I),Q=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){const me=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),me){const ve=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,me.removeEventListener("dispose",ve)};me.addEventListener("dispose",ve),A.__depthDisposeCallback=ve}A.__boundDepthTexture=me}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");De(A.__webglFramebuffer,I)}else if(Q){A.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[me]),A.__webglDepthbuffer[me]===void 0)A.__webglDepthbuffer[me]=n.createRenderbuffer(),xe(A.__webglDepthbuffer[me],I,!1);else{const ve=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=A.__webglDepthbuffer[me];n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,de)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),xe(A.__webglDepthbuffer,I,!1);else{const me=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ve),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,ve)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Qe(I,A,Q){const me=r.get(I);A!==void 0&&we(me.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Q!==void 0&&Oe(I)}function xt(I){const A=I.texture,Q=r.get(I),me=r.get(A);I.addEventListener("dispose",N);const ve=I.textures,de=I.isWebGLCubeRenderTarget===!0,He=ve.length>1;if(He||(me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture()),me.__version=A.version,u.memory.textures++),de){Q.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(A.mipmaps&&A.mipmaps.length>0){Q.__webglFramebuffer[pe]=[];for(let ge=0;ge<A.mipmaps.length;ge++)Q.__webglFramebuffer[pe][ge]=n.createFramebuffer()}else Q.__webglFramebuffer[pe]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){Q.__webglFramebuffer=[];for(let pe=0;pe<A.mipmaps.length;pe++)Q.__webglFramebuffer[pe]=n.createFramebuffer()}else Q.__webglFramebuffer=n.createFramebuffer();if(He)for(let pe=0,ge=ve.length;pe<ge;pe++){const nt=r.get(ve[pe]);nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture(),u.memory.textures++)}if(I.samples>0&&ut(I)===!1){Q.__webglMultisampledFramebuffer=n.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let pe=0;pe<ve.length;pe++){const ge=ve[pe];Q.__webglColorRenderbuffer[pe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Q.__webglColorRenderbuffer[pe]);const nt=l.convert(ge.format,ge.colorSpace),ye=l.convert(ge.type),Ue=C(ge.internalFormat,nt,ye,ge.colorSpace,I.isXRRenderTarget===!0),be=ft(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,be,Ue,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,Q.__webglColorRenderbuffer[pe])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(Q.__webglDepthRenderbuffer=n.createRenderbuffer(),xe(Q.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(de){t.bindTexture(n.TEXTURE_CUBE_MAP,me.__webglTexture),re(n.TEXTURE_CUBE_MAP,A);for(let pe=0;pe<6;pe++)if(A.mipmaps&&A.mipmaps.length>0)for(let ge=0;ge<A.mipmaps.length;ge++)we(Q.__webglFramebuffer[pe][ge],I,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ge);else we(Q.__webglFramebuffer[pe],I,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);S(A)&&y(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(He){for(let pe=0,ge=ve.length;pe<ge;pe++){const nt=ve[pe],ye=r.get(nt);t.bindTexture(n.TEXTURE_2D,ye.__webglTexture),re(n.TEXTURE_2D,nt),we(Q.__webglFramebuffer,I,nt,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,0),S(nt)&&y(n.TEXTURE_2D)}t.unbindTexture()}else{let pe=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(pe=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(pe,me.__webglTexture),re(pe,A),A.mipmaps&&A.mipmaps.length>0)for(let ge=0;ge<A.mipmaps.length;ge++)we(Q.__webglFramebuffer[ge],I,A,n.COLOR_ATTACHMENT0,pe,ge);else we(Q.__webglFramebuffer,I,A,n.COLOR_ATTACHMENT0,pe,0);S(A)&&y(pe),t.unbindTexture()}I.depthBuffer&&Oe(I)}function mt(I){const A=I.textures;for(let Q=0,me=A.length;Q<me;Q++){const ve=A[Q];if(S(ve)){const de=D(I),He=r.get(ve).__webglTexture;t.bindTexture(de,He),y(de),t.unbindTexture()}}}const Pt=[],W=[];function Kt(I){if(I.samples>0){if(ut(I)===!1){const A=I.textures,Q=I.width,me=I.height;let ve=n.COLOR_BUFFER_BIT;const de=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,He=r.get(I),pe=A.length>1;if(pe)for(let ge=0;ge<A.length;ge++)t.bindFramebuffer(n.FRAMEBUFFER,He.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,He.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,He.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let ge=0;ge<A.length;ge++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ve|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ve|=n.STENCIL_BUFFER_BIT)),pe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,He.__webglColorRenderbuffer[ge]);const nt=r.get(A[ge]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,nt,0)}n.blitFramebuffer(0,0,Q,me,0,0,Q,me,ve,n.NEAREST),h===!0&&(Pt.length=0,W.length=0,Pt.push(n.COLOR_ATTACHMENT0+ge),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Pt.push(de),W.push(de),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,W)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Pt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pe)for(let ge=0;ge<A.length;ge++){t.bindFramebuffer(n.FRAMEBUFFER,He.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,He.__webglColorRenderbuffer[ge]);const nt=r.get(A[ge]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,He.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,nt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,He.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&h){const A=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function ft(I){return Math.min(o.maxSamples,I.samples)}function ut(I){const A=r.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ze(I){const A=u.render.frame;m.get(I)!==A&&(m.set(I,A),I.update())}function wt(I,A){const Q=I.colorSpace,me=I.format,ve=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Q!==Ho&&Q!==Wr&&(Et.getTransfer(Q)===Dt?(me!==Ti||ve!==dr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),A}function Ke(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(d.width=I.naturalWidth||I.width,d.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(d.width=I.displayWidth,d.height=I.displayHeight):(d.width=I.width,d.height=I.height),d}this.allocateTextureUnit=X,this.resetTextureUnits=K,this.setTexture2D=ce,this.setTexture2DArray=le,this.setTexture3D=se,this.setTextureCube=z,this.rebindTextures=Qe,this.setupRenderTarget=xt,this.updateRenderTargetMipmap=mt,this.updateMultisampleRenderTarget=Kt,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=we,this.useMultisampledRTT=ut}function ND(n,e){function t(r,o=Wr){let l;const u=Et.getTransfer(o);if(r===dr)return n.UNSIGNED_BYTE;if(r===Ap)return n.UNSIGNED_SHORT_4_4_4_4;if(r===Cp)return n.UNSIGNED_SHORT_5_5_5_1;if(r===Dx)return n.UNSIGNED_INT_5_9_9_9_REV;if(r===Px)return n.BYTE;if(r===bx)return n.SHORT;if(r===Ya)return n.UNSIGNED_SHORT;if(r===wp)return n.INT;if(r===Ps)return n.UNSIGNED_INT;if(r===or)return n.FLOAT;if(r===Ja)return n.HALF_FLOAT;if(r===Lx)return n.ALPHA;if(r===Ix)return n.RGB;if(r===Ti)return n.RGBA;if(r===Nx)return n.LUMINANCE;if(r===Ux)return n.LUMINANCE_ALPHA;if(r===Po)return n.DEPTH_COMPONENT;if(r===ko)return n.DEPTH_STENCIL;if(r===Fx)return n.RED;if(r===Rp)return n.RED_INTEGER;if(r===Ox)return n.RG;if(r===Pp)return n.RG_INTEGER;if(r===bp)return n.RGBA_INTEGER;if(r===ku||r===Bu||r===zu||r===Vu)if(u===Dt)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===ku)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Bu)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===zu)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Vu)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===ku)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Bu)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===zu)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Vu)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===pd||r===md||r===gd||r===vd)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===pd)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===md)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===gd)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===vd)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===_d||r===yd||r===xd)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===_d||r===yd)return u===Dt?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===xd)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Sd||r===Md||r===Ed||r===Td||r===wd||r===Ad||r===Cd||r===Rd||r===Pd||r===bd||r===Dd||r===Ld||r===Id||r===Nd)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===Sd)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Md)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Ed)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Td)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===wd)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Ad)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Cd)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Rd)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Pd)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===bd)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Dd)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Ld)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Id)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Nd)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Hu||r===Ud||r===Fd)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===Hu)return u===Dt?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Ud)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Fd)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===kx||r===Od||r===kd||r===Bd)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===Hu)return l.COMPRESSED_RED_RGTC1_EXT;if(r===Od)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===kd)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Bd)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Oo?n.UNSIGNED_INT_24_8:n[r]!==void 0?n[r]:null}return{convert:t}}class UD extends Zn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Cs extends wn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const FD={type:"move"};class Nh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,l=null,u=null;const c=this._targetRay,h=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){u=!0;for(const E of e.hand.values()){const S=t.getJointPose(E,r),y=this._getHandJoint(d,E);S!==null&&(y.matrix.fromArray(S.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=S.radius),y.visible=S!==null}const m=d.joints["index-finger-tip"],g=d.joints["thumb-tip"],v=m.position.distanceTo(g.position),x=.02,M=.005;d.inputState.pinching&&v>x+M?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&v<=x-M&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1));c!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&l!==null&&(o=l),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(FD)))}return c!==null&&(c.visible=o!==null),h!==null&&(h.visible=l!==null),d!==null&&(d.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new Cs;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const OD=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kD=`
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

}`;class BD{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,r){if(this.texture===null){const o=new Nn,l=e.properties.get(o);l.__webglTexture=t.texture,(t.depthNear!=r.depthNear||t.depthFar!=r.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=o}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new $r({vertexShader:OD,fragmentShader:kD,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new cn(new nl(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class zD extends Is{constructor(e,t){super();const r=this;let o=null,l=1,u=null,c="local-floor",h=1,d=null,m=null,g=null,v=null,x=null,M=null;const E=new BD,S=t.getContextAttributes();let y=null,D=null;const C=[],w=[],B=new lt;let F=null;const N=new Zn;N.viewport=new It;const O=new Zn;O.viewport=new It;const b=[N,O],R=new UD;let L=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let fe=C[J];return fe===void 0&&(fe=new Nh,C[J]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(J){let fe=C[J];return fe===void 0&&(fe=new Nh,C[J]=fe),fe.getGripSpace()},this.getHand=function(J){let fe=C[J];return fe===void 0&&(fe=new Nh,C[J]=fe),fe.getHandSpace()};function X(J){const fe=w.indexOf(J.inputSource);if(fe===-1)return;const we=C[fe];we!==void 0&&(we.update(J.inputSource,J.frame,d||u),we.dispatchEvent({type:J.type,data:J.inputSource}))}function ae(){o.removeEventListener("select",X),o.removeEventListener("selectstart",X),o.removeEventListener("selectend",X),o.removeEventListener("squeeze",X),o.removeEventListener("squeezestart",X),o.removeEventListener("squeezeend",X),o.removeEventListener("end",ae),o.removeEventListener("inputsourceschange",ce);for(let J=0;J<C.length;J++){const fe=w[J];fe!==null&&(w[J]=null,C[J].disconnect(fe))}L=null,K=null,E.reset(),e.setRenderTarget(y),x=null,v=null,g=null,o=null,D=null,Be.stop(),r.isPresenting=!1,e.setPixelRatio(F),e.setSize(B.width,B.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){l=J,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){c=J,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||u},this.setReferenceSpace=function(J){d=J},this.getBaseLayer=function(){return v!==null?v:x},this.getBinding=function(){return g},this.getFrame=function(){return M},this.getSession=function(){return o},this.setSession=async function(J){if(o=J,o!==null){if(y=e.getRenderTarget(),o.addEventListener("select",X),o.addEventListener("selectstart",X),o.addEventListener("selectend",X),o.addEventListener("squeeze",X),o.addEventListener("squeezestart",X),o.addEventListener("squeezeend",X),o.addEventListener("end",ae),o.addEventListener("inputsourceschange",ce),S.xrCompatible!==!0&&await t.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(B),o.renderState.layers===void 0){const fe={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:l};x=new XRWebGLLayer(o,t,fe),o.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),D=new bs(x.framebufferWidth,x.framebufferHeight,{format:Ti,type:dr,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil})}else{let fe=null,we=null,xe=null;S.depth&&(xe=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=S.stencil?ko:Po,we=S.stencil?Oo:Ps);const De={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:l};g=new XRWebGLBinding(o,t),v=g.createProjectionLayer(De),o.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),D=new bs(v.textureWidth,v.textureHeight,{format:Ti,type:dr,depthTexture:new Qx(v.textureWidth,v.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(h),d=null,u=await o.requestReferenceSpace(c),Be.setContext(o),Be.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return E.getDepthTexture()};function ce(J){for(let fe=0;fe<J.removed.length;fe++){const we=J.removed[fe],xe=w.indexOf(we);xe>=0&&(w[xe]=null,C[xe].disconnect(we))}for(let fe=0;fe<J.added.length;fe++){const we=J.added[fe];let xe=w.indexOf(we);if(xe===-1){for(let Oe=0;Oe<C.length;Oe++)if(Oe>=w.length){w.push(we),xe=Oe;break}else if(w[Oe]===null){w[Oe]=we,xe=Oe;break}if(xe===-1)break}const De=C[xe];De&&De.connect(we)}}const le=new q,se=new q;function z(J,fe,we){le.setFromMatrixPosition(fe.matrixWorld),se.setFromMatrixPosition(we.matrixWorld);const xe=le.distanceTo(se),De=fe.projectionMatrix.elements,Oe=we.projectionMatrix.elements,Qe=De[14]/(De[10]-1),xt=De[14]/(De[10]+1),mt=(De[9]+1)/De[5],Pt=(De[9]-1)/De[5],W=(De[8]-1)/De[0],Kt=(Oe[8]+1)/Oe[0],ft=Qe*W,ut=Qe*Kt,Ze=xe/(-W+Kt),wt=Ze*-W;if(fe.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(wt),J.translateZ(Ze),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),De[10]===-1)J.projectionMatrix.copy(fe.projectionMatrix),J.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{const Ke=Qe+Ze,I=xt+Ze,A=ft-wt,Q=ut+(xe-wt),me=mt*xt/I*Ke,ve=Pt*xt/I*Ke;J.projectionMatrix.makePerspective(A,Q,me,ve,Ke,I),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function ue(J,fe){fe===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(fe.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(o===null)return;let fe=J.near,we=J.far;E.texture!==null&&(E.depthNear>0&&(fe=E.depthNear),E.depthFar>0&&(we=E.depthFar)),R.near=O.near=N.near=fe,R.far=O.far=N.far=we,(L!==R.near||K!==R.far)&&(o.updateRenderState({depthNear:R.near,depthFar:R.far}),L=R.near,K=R.far),N.layers.mask=J.layers.mask|2,O.layers.mask=J.layers.mask|4,R.layers.mask=N.layers.mask|O.layers.mask;const xe=J.parent,De=R.cameras;ue(R,xe);for(let Oe=0;Oe<De.length;Oe++)ue(De[Oe],xe);De.length===2?z(R,N,O):R.projectionMatrix.copy(N.projectionMatrix),oe(J,R,xe)};function oe(J,fe,we){we===null?J.matrix.copy(fe.matrixWorld):(J.matrix.copy(we.matrixWorld),J.matrix.invert(),J.matrix.multiply(fe.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(fe.projectionMatrix),J.projectionMatrixInverse.copy(fe.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=qa*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(v===null&&x===null))return h},this.setFoveation=function(J){h=J,v!==null&&(v.fixedFoveation=J),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=J)},this.hasDepthSensing=function(){return E.texture!==null},this.getDepthSensingMesh=function(){return E.getMesh(R)};let k=null;function re(J,fe){if(m=fe.getViewerPose(d||u),M=fe,m!==null){const we=m.views;x!==null&&(e.setRenderTargetFramebuffer(D,x.framebuffer),e.setRenderTarget(D));let xe=!1;we.length!==R.cameras.length&&(R.cameras.length=0,xe=!0);for(let Oe=0;Oe<we.length;Oe++){const Qe=we[Oe];let xt=null;if(x!==null)xt=x.getViewport(Qe);else{const Pt=g.getViewSubImage(v,Qe);xt=Pt.viewport,Oe===0&&(e.setRenderTargetTextures(D,Pt.colorTexture,v.ignoreDepthValues?void 0:Pt.depthStencilTexture),e.setRenderTarget(D))}let mt=b[Oe];mt===void 0&&(mt=new Zn,mt.layers.enable(Oe),mt.viewport=new It,b[Oe]=mt),mt.matrix.fromArray(Qe.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(Qe.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(xt.x,xt.y,xt.width,xt.height),Oe===0&&(R.matrix.copy(mt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),xe===!0&&R.cameras.push(mt)}const De=o.enabledFeatures;if(De&&De.includes("depth-sensing")){const Oe=g.getDepthInformation(we[0]);Oe&&Oe.isValid&&Oe.texture&&E.init(e,Oe,o.renderState)}}for(let we=0;we<C.length;we++){const xe=w[we],De=C[we];xe!==null&&De!==void 0&&De.update(xe,fe,d||u)}k&&k(J,fe),fe.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:fe}),M=null}const Be=new $x;Be.setAnimationLoop(re),this.setAnimationLoop=function(J){k=J},this.dispose=function(){}}}const _s=new Bi,VD=new Vt;function HD(n,e){function t(S,y){S.matrixAutoUpdate===!0&&S.updateMatrix(),y.value.copy(S.matrix)}function r(S,y){y.color.getRGB(S.fogColor.value,Yx(n)),y.isFog?(S.fogNear.value=y.near,S.fogFar.value=y.far):y.isFogExp2&&(S.fogDensity.value=y.density)}function o(S,y,D,C,w){y.isMeshBasicMaterial||y.isMeshLambertMaterial?l(S,y):y.isMeshToonMaterial?(l(S,y),g(S,y)):y.isMeshPhongMaterial?(l(S,y),m(S,y)):y.isMeshStandardMaterial?(l(S,y),v(S,y),y.isMeshPhysicalMaterial&&x(S,y,w)):y.isMeshMatcapMaterial?(l(S,y),M(S,y)):y.isMeshDepthMaterial?l(S,y):y.isMeshDistanceMaterial?(l(S,y),E(S,y)):y.isMeshNormalMaterial?l(S,y):y.isLineBasicMaterial?(u(S,y),y.isLineDashedMaterial&&c(S,y)):y.isPointsMaterial?h(S,y,D,C):y.isSpriteMaterial?d(S,y):y.isShadowMaterial?(S.color.value.copy(y.color),S.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function l(S,y){S.opacity.value=y.opacity,y.color&&S.diffuse.value.copy(y.color),y.emissive&&S.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(S.map.value=y.map,t(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,t(y.alphaMap,S.alphaMapTransform)),y.bumpMap&&(S.bumpMap.value=y.bumpMap,t(y.bumpMap,S.bumpMapTransform),S.bumpScale.value=y.bumpScale,y.side===Wn&&(S.bumpScale.value*=-1)),y.normalMap&&(S.normalMap.value=y.normalMap,t(y.normalMap,S.normalMapTransform),S.normalScale.value.copy(y.normalScale),y.side===Wn&&S.normalScale.value.negate()),y.displacementMap&&(S.displacementMap.value=y.displacementMap,t(y.displacementMap,S.displacementMapTransform),S.displacementScale.value=y.displacementScale,S.displacementBias.value=y.displacementBias),y.emissiveMap&&(S.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,S.emissiveMapTransform)),y.specularMap&&(S.specularMap.value=y.specularMap,t(y.specularMap,S.specularMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest);const D=e.get(y),C=D.envMap,w=D.envMapRotation;C&&(S.envMap.value=C,_s.copy(w),_s.x*=-1,_s.y*=-1,_s.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(_s.y*=-1,_s.z*=-1),S.envMapRotation.value.setFromMatrix4(VD.makeRotationFromEuler(_s)),S.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=y.reflectivity,S.ior.value=y.ior,S.refractionRatio.value=y.refractionRatio),y.lightMap&&(S.lightMap.value=y.lightMap,S.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,S.lightMapTransform)),y.aoMap&&(S.aoMap.value=y.aoMap,S.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,S.aoMapTransform))}function u(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,y.map&&(S.map.value=y.map,t(y.map,S.mapTransform))}function c(S,y){S.dashSize.value=y.dashSize,S.totalSize.value=y.dashSize+y.gapSize,S.scale.value=y.scale}function h(S,y,D,C){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.size.value=y.size*D,S.scale.value=C*.5,y.map&&(S.map.value=y.map,t(y.map,S.uvTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,t(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function d(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.rotation.value=y.rotation,y.map&&(S.map.value=y.map,t(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,t(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function m(S,y){S.specular.value.copy(y.specular),S.shininess.value=Math.max(y.shininess,1e-4)}function g(S,y){y.gradientMap&&(S.gradientMap.value=y.gradientMap)}function v(S,y){S.metalness.value=y.metalness,y.metalnessMap&&(S.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,S.metalnessMapTransform)),S.roughness.value=y.roughness,y.roughnessMap&&(S.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,S.roughnessMapTransform)),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)}function x(S,y,D){S.ior.value=y.ior,y.sheen>0&&(S.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),S.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(S.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,S.sheenColorMapTransform)),y.sheenRoughnessMap&&(S.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,S.sheenRoughnessMapTransform))),y.clearcoat>0&&(S.clearcoat.value=y.clearcoat,S.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(S.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,S.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(S.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Wn&&S.clearcoatNormalScale.value.negate())),y.dispersion>0&&(S.dispersion.value=y.dispersion),y.iridescence>0&&(S.iridescence.value=y.iridescence,S.iridescenceIOR.value=y.iridescenceIOR,S.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(S.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,S.iridescenceMapTransform)),y.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),y.transmission>0&&(S.transmission.value=y.transmission,S.transmissionSamplerMap.value=D.texture,S.transmissionSamplerSize.value.set(D.width,D.height),y.transmissionMap&&(S.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,S.transmissionMapTransform)),S.thickness.value=y.thickness,y.thicknessMap&&(S.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=y.attenuationDistance,S.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(S.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(S.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=y.specularIntensity,S.specularColor.value.copy(y.specularColor),y.specularColorMap&&(S.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,S.specularColorMapTransform)),y.specularIntensityMap&&(S.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,S.specularIntensityMapTransform))}function M(S,y){y.matcap&&(S.matcap.value=y.matcap)}function E(S,y){const D=e.get(y).light;S.referencePosition.value.setFromMatrixPosition(D.matrixWorld),S.nearDistance.value=D.shadow.camera.near,S.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function GD(n,e,t,r){let o={},l={},u=[];const c=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function h(D,C){const w=C.program;r.uniformBlockBinding(D,w)}function d(D,C){let w=o[D.id];w===void 0&&(M(D),w=m(D),o[D.id]=w,D.addEventListener("dispose",S));const B=C.program;r.updateUBOMapping(D,B);const F=e.render.frame;l[D.id]!==F&&(v(D),l[D.id]=F)}function m(D){const C=g();D.__bindingPointIndex=C;const w=n.createBuffer(),B=D.__size,F=D.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,B,F),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,C,w),w}function g(){for(let D=0;D<c;D++)if(u.indexOf(D)===-1)return u.push(D),D;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function v(D){const C=o[D.id],w=D.uniforms,B=D.__cache;n.bindBuffer(n.UNIFORM_BUFFER,C);for(let F=0,N=w.length;F<N;F++){const O=Array.isArray(w[F])?w[F]:[w[F]];for(let b=0,R=O.length;b<R;b++){const L=O[b];if(x(L,F,b,B)===!0){const K=L.__offset,X=Array.isArray(L.value)?L.value:[L.value];let ae=0;for(let ce=0;ce<X.length;ce++){const le=X[ce],se=E(le);typeof le=="number"||typeof le=="boolean"?(L.__data[0]=le,n.bufferSubData(n.UNIFORM_BUFFER,K+ae,L.__data)):le.isMatrix3?(L.__data[0]=le.elements[0],L.__data[1]=le.elements[1],L.__data[2]=le.elements[2],L.__data[3]=0,L.__data[4]=le.elements[3],L.__data[5]=le.elements[4],L.__data[6]=le.elements[5],L.__data[7]=0,L.__data[8]=le.elements[6],L.__data[9]=le.elements[7],L.__data[10]=le.elements[8],L.__data[11]=0):(le.toArray(L.__data,ae),ae+=se.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,K,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function x(D,C,w,B){const F=D.value,N=C+"_"+w;if(B[N]===void 0)return typeof F=="number"||typeof F=="boolean"?B[N]=F:B[N]=F.clone(),!0;{const O=B[N];if(typeof F=="number"||typeof F=="boolean"){if(O!==F)return B[N]=F,!0}else if(O.equals(F)===!1)return O.copy(F),!0}return!1}function M(D){const C=D.uniforms;let w=0;const B=16;for(let N=0,O=C.length;N<O;N++){const b=Array.isArray(C[N])?C[N]:[C[N]];for(let R=0,L=b.length;R<L;R++){const K=b[R],X=Array.isArray(K.value)?K.value:[K.value];for(let ae=0,ce=X.length;ae<ce;ae++){const le=X[ae],se=E(le),z=w%B,ue=z%se.boundary,oe=z+ue;w+=ue,oe!==0&&B-oe<se.storage&&(w+=B-oe),K.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),K.__offset=w,w+=se.storage}}}const F=w%B;return F>0&&(w+=B-F),D.__size=w,D.__cache={},this}function E(D){const C={boundary:0,storage:0};return typeof D=="number"||typeof D=="boolean"?(C.boundary=4,C.storage=4):D.isVector2?(C.boundary=8,C.storage=8):D.isVector3||D.isColor?(C.boundary=16,C.storage=12):D.isVector4?(C.boundary=16,C.storage=16):D.isMatrix3?(C.boundary=48,C.storage=48):D.isMatrix4?(C.boundary=64,C.storage=64):D.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",D),C}function S(D){const C=D.target;C.removeEventListener("dispose",S);const w=u.indexOf(C.__bindingPointIndex);u.splice(w,1),n.deleteBuffer(o[C.id]),delete o[C.id],delete l[C.id]}function y(){for(const D in o)n.deleteBuffer(o[D]);u=[],o={},l={}}return{bind:h,update:d,dispose:y}}class WD{constructor(e={}){const{canvas:t=LC(),context:r=null,depth:o=!0,stencil:l=!1,alpha:u=!1,antialias:c=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:d=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:g=!1,reverseDepthBuffer:v=!1}=e;this.isWebGLRenderer=!0;let x;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=r.getContextAttributes().alpha}else x=u;const M=new Uint32Array(4),E=new Int32Array(4);let S=null,y=null;const D=[],C=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=In,this.toneMapping=Xr,this.toneMappingExposure=1;const w=this;let B=!1,F=0,N=0,O=null,b=-1,R=null;const L=new It,K=new It;let X=null;const ae=new Tt(0);let ce=0,le=t.width,se=t.height,z=1,ue=null,oe=null;const k=new It(0,0,le,se),re=new It(0,0,le,se);let Be=!1;const J=new Fp;let fe=!1,we=!1;const xe=new Vt,De=new Vt,Oe=new q,Qe=new It,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let mt=!1;function Pt(){return O===null?z:1}let W=r;function Kt(P,j){return t.getContext(P,j)}try{const P={alpha:!0,depth:o,stencil:l,antialias:c,premultipliedAlpha:h,preserveDrawingBuffer:d,powerPreference:m,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Tp}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),W===null){const j="webgl2";if(W=Kt(j,P),W===null)throw Kt(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let ft,ut,Ze,wt,Ke,I,A,Q,me,ve,de,He,pe,ge,nt,ye,Ue,be,je,Fe,ct,it,_t,G;function Pe(){ft=new Kb(W),ft.init(),it=new ND(W,ft),ut=new Gb(W,ft,e,it),Ze=new DD(W,ft),ut.reverseDepthBuffer&&v&&Ze.buffers.depth.setReversed(!0),wt=new Qb(W),Ke=new gD,I=new ID(W,ft,Ze,Ke,ut,it,wt),A=new jb(w),Q=new qb(w),me=new sR(W),_t=new Vb(W,me),ve=new $b(W,me,wt,_t),de=new e2(W,ve,me,wt),je=new Jb(W,ut,I),ye=new Wb(Ke),He=new mD(w,A,Q,ft,ut,_t,ye),pe=new HD(w,Ke),ge=new _D,nt=new TD(ft),be=new zb(w,A,Q,Ze,de,x,h),Ue=new PD(w,de,ut),G=new GD(W,wt,ut,Ze),Fe=new Hb(W,ft,wt),ct=new Zb(W,ft,wt),wt.programs=He.programs,w.capabilities=ut,w.extensions=ft,w.properties=Ke,w.renderLists=ge,w.shadowMap=Ue,w.state=Ze,w.info=wt}Pe();const ie=new zD(w,W);this.xr=ie,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const P=ft.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=ft.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(P){P!==void 0&&(z=P,this.setSize(le,se,!1))},this.getSize=function(P){return P.set(le,se)},this.setSize=function(P,j,te=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}le=P,se=j,t.width=Math.floor(P*z),t.height=Math.floor(j*z),te===!0&&(t.style.width=P+"px",t.style.height=j+"px"),this.setViewport(0,0,P,j)},this.getDrawingBufferSize=function(P){return P.set(le*z,se*z).floor()},this.setDrawingBufferSize=function(P,j,te){le=P,se=j,z=te,t.width=Math.floor(P*te),t.height=Math.floor(j*te),this.setViewport(0,0,P,j)},this.getCurrentViewport=function(P){return P.copy(L)},this.getViewport=function(P){return P.copy(k)},this.setViewport=function(P,j,te,ne){P.isVector4?k.set(P.x,P.y,P.z,P.w):k.set(P,j,te,ne),Ze.viewport(L.copy(k).multiplyScalar(z).round())},this.getScissor=function(P){return P.copy(re)},this.setScissor=function(P,j,te,ne){P.isVector4?re.set(P.x,P.y,P.z,P.w):re.set(P,j,te,ne),Ze.scissor(K.copy(re).multiplyScalar(z).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(P){Ze.setScissorTest(Be=P)},this.setOpaqueSort=function(P){ue=P},this.setTransparentSort=function(P){oe=P},this.getClearColor=function(P){return P.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor.apply(be,arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha.apply(be,arguments)},this.clear=function(P=!0,j=!0,te=!0){let ne=0;if(P){let Y=!1;if(O!==null){const Re=O.texture.format;Y=Re===bp||Re===Pp||Re===Rp}if(Y){const Re=O.texture.type,Ae=Re===dr||Re===Ps||Re===Ya||Re===Oo||Re===Ap||Re===Cp,Xe=be.getClearColor(),Ge=be.getClearAlpha(),st=Xe.r,at=Xe.g,Ye=Xe.b;Ae?(M[0]=st,M[1]=at,M[2]=Ye,M[3]=Ge,W.clearBufferuiv(W.COLOR,0,M)):(E[0]=st,E[1]=at,E[2]=Ye,E[3]=Ge,W.clearBufferiv(W.COLOR,0,E))}else ne|=W.COLOR_BUFFER_BIT}j&&(ne|=W.DEPTH_BUFFER_BIT),te&&(ne|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),ge.dispose(),nt.dispose(),Ke.dispose(),A.dispose(),Q.dispose(),de.dispose(),_t.dispose(),G.dispose(),He.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Ns),ie.removeEventListener("sessionend",pr),Vi.stop()};function he(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function Le(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;const P=wt.autoReset,j=Ue.enabled,te=Ue.autoUpdate,ne=Ue.needsUpdate,Y=Ue.type;Pe(),wt.autoReset=P,Ue.enabled=j,Ue.autoUpdate=te,Ue.needsUpdate=ne,Ue.type=Y}function Ie(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function rt(P){const j=P.target;j.removeEventListener("dispose",rt),Ft(j)}function Ft(P){Qt(P),Ke.remove(P)}function Qt(P){const j=Ke.get(P).programs;j!==void 0&&(j.forEach(function(te){He.releaseProgram(te)}),P.isShaderMaterial&&He.releaseShaderCache(P))}this.renderBufferDirect=function(P,j,te,ne,Y,Re){j===null&&(j=xt);const Ae=Y.isMesh&&Y.matrixWorld.determinant()<0,Xe=sl(P,j,te,ne,Y);Ze.setMaterial(ne,Ae);let Ge=te.index,st=1;if(ne.wireframe===!0){if(Ge=ve.getWireframeAttribute(te),Ge===void 0)return;st=2}const at=te.drawRange,Ye=te.attributes.position;let yt=at.start*st,Rt=(at.start+at.count)*st;Re!==null&&(yt=Math.max(yt,Re.start*st),Rt=Math.min(Rt,(Re.start+Re.count)*st)),Ge!==null?(yt=Math.max(yt,0),Rt=Math.min(Rt,Ge.count)):Ye!=null&&(yt=Math.max(yt,0),Rt=Math.min(Rt,Ye.count));const vt=Rt-yt;if(vt<0||vt===1/0)return;_t.setup(Y,ne,Xe,te,Ge);let pn,ht=Fe;if(Ge!==null&&(pn=me.get(Ge),ht=ct,ht.setIndex(pn)),Y.isMesh)ne.wireframe===!0?(Ze.setLineWidth(ne.wireframeLinewidth*Pt()),ht.setMode(W.LINES)):ht.setMode(W.TRIANGLES);else if(Y.isLine){let $e=ne.linewidth;$e===void 0&&($e=1),Ze.setLineWidth($e*Pt()),Y.isLineSegments?ht.setMode(W.LINES):Y.isLineLoop?ht.setMode(W.LINE_LOOP):ht.setMode(W.LINE_STRIP)}else Y.isPoints?ht.setMode(W.POINTS):Y.isSprite&&ht.setMode(W.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)ht.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(ft.get("WEBGL_multi_draw"))ht.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const $e=Y._multiDrawStarts,fi=Y._multiDrawCounts,At=Y._multiDrawCount,mn=Ge?me.get(Ge).bytesPerElement:1,hi=Ke.get(ne).currentProgram.getUniforms();for(let Jt=0;Jt<At;Jt++)hi.setValue(W,"_gl_DrawID",Jt),ht.render($e[Jt]/mn,fi[Jt])}else if(Y.isInstancedMesh)ht.renderInstances(yt,vt,Y.count);else if(te.isInstancedBufferGeometry){const $e=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,fi=Math.min(te.instanceCount,$e);ht.renderInstances(yt,vt,fi)}else ht.render(yt,vt)};function St(P,j,te){P.transparent===!0&&P.side===Ni&&P.forceSinglePass===!1?(P.side=Wn,P.needsUpdate=!0,Us(P,j,te),P.side=Kr,P.needsUpdate=!0,Us(P,j,te),P.side=Ni):Us(P,j,te)}this.compile=function(P,j,te=null){te===null&&(te=P),y=nt.get(te),y.init(j),C.push(y),te.traverseVisible(function(Y){Y.isLight&&Y.layers.test(j.layers)&&(y.pushLight(Y),Y.castShadow&&y.pushShadow(Y))}),P!==te&&P.traverseVisible(function(Y){Y.isLight&&Y.layers.test(j.layers)&&(y.pushLight(Y),Y.castShadow&&y.pushShadow(Y))}),y.setupLights();const ne=new Set;return P.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const Re=Y.material;if(Re)if(Array.isArray(Re))for(let Ae=0;Ae<Re.length;Ae++){const Xe=Re[Ae];St(Xe,te,Y),ne.add(Xe)}else St(Re,te,Y),ne.add(Re)}),C.pop(),y=null,ne},this.compileAsync=function(P,j,te=null){const ne=this.compile(P,j,te);return new Promise(Y=>{function Re(){if(ne.forEach(function(Ae){Ke.get(Ae).currentProgram.isReady()&&ne.delete(Ae)}),ne.size===0){Y(P);return}setTimeout(Re,10)}ft.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let Un=null;function Cn(P){Un&&Un(P)}function Ns(){Vi.stop()}function pr(){Vi.start()}const Vi=new $x;Vi.setAnimationLoop(Cn),typeof self<"u"&&Vi.setContext(self),this.setAnimationLoop=function(P){Un=P,ie.setAnimationLoop(P),P===null?Vi.stop():Vi.start()},ie.addEventListener("sessionstart",Ns),ie.addEventListener("sessionend",pr),this.render=function(P,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(j),j=ie.getCamera()),P.isScene===!0&&P.onBeforeRender(w,P,j,O),y=nt.get(P,C.length),y.init(j),C.push(y),De.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),J.setFromProjectionMatrix(De),we=this.localClippingEnabled,fe=ye.init(this.clippingPlanes,we),S=ge.get(P,D.length),S.init(),D.push(S),ie.enabled===!0&&ie.isPresenting===!0){const Re=w.xr.getDepthSensingMesh();Re!==null&&Hi(Re,j,-1/0,w.sortObjects)}Hi(P,j,0,w.sortObjects),S.finish(),w.sortObjects===!0&&S.sort(ue,oe),mt=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,mt&&be.addToRenderList(S,P),this.info.render.frame++,fe===!0&&ye.beginShadows();const te=y.state.shadowsArray;Ue.render(te,P,j),fe===!0&&ye.endShadows(),this.info.autoReset===!0&&this.info.reset();const ne=S.opaque,Y=S.transmissive;if(y.setupLights(),j.isArrayCamera){const Re=j.cameras;if(Y.length>0)for(let Ae=0,Xe=Re.length;Ae<Xe;Ae++){const Ge=Re[Ae];Jr(ne,Y,P,Ge)}mt&&be.render(P);for(let Ae=0,Xe=Re.length;Ae<Xe;Ae++){const Ge=Re[Ae];Qr(S,P,Ge,Ge.viewport)}}else Y.length>0&&Jr(ne,Y,P,j),mt&&be.render(P),Qr(S,P,j);O!==null&&(I.updateMultisampleRenderTarget(O),I.updateRenderTargetMipmap(O)),P.isScene===!0&&P.onAfterRender(w,P,j),_t.resetDefaultState(),b=-1,R=null,C.pop(),C.length>0?(y=C[C.length-1],fe===!0&&ye.setGlobalState(w.clippingPlanes,y.state.camera)):y=null,D.pop(),D.length>0?S=D[D.length-1]:S=null};function Hi(P,j,te,ne){if(P.visible===!1)return;if(P.layers.test(j.layers)){if(P.isGroup)te=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(j);else if(P.isLight)y.pushLight(P),P.castShadow&&y.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||J.intersectsSprite(P)){ne&&Qe.setFromMatrixPosition(P.matrixWorld).applyMatrix4(De);const Ae=de.update(P),Xe=P.material;Xe.visible&&S.push(P,Ae,Xe,te,Qe.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||J.intersectsObject(P))){const Ae=de.update(P),Xe=P.material;if(ne&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Qe.copy(P.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),Qe.copy(Ae.boundingSphere.center)),Qe.applyMatrix4(P.matrixWorld).applyMatrix4(De)),Array.isArray(Xe)){const Ge=Ae.groups;for(let st=0,at=Ge.length;st<at;st++){const Ye=Ge[st],yt=Xe[Ye.materialIndex];yt&&yt.visible&&S.push(P,Ae,yt,te,Qe.z,Ye)}}else Xe.visible&&S.push(P,Ae,Xe,te,Qe.z,null)}}const Re=P.children;for(let Ae=0,Xe=Re.length;Ae<Xe;Ae++)Hi(Re[Ae],j,te,ne)}function Qr(P,j,te,ne){const Y=P.opaque,Re=P.transmissive,Ae=P.transparent;y.setupLightsView(te),fe===!0&&ye.setGlobalState(w.clippingPlanes,te),ne&&Ze.viewport(L.copy(ne)),Y.length>0&&mr(Y,j,te),Re.length>0&&mr(Re,j,te),Ae.length>0&&mr(Ae,j,te),Ze.buffers.depth.setTest(!0),Ze.buffers.depth.setMask(!0),Ze.buffers.color.setMask(!0),Ze.setPolygonOffset(!1)}function Jr(P,j,te,ne){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[ne.id]===void 0&&(y.state.transmissionRenderTarget[ne.id]=new bs(1,1,{generateMipmaps:!0,type:ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float")?Ja:dr,minFilter:As,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Et.workingColorSpace}));const Re=y.state.transmissionRenderTarget[ne.id],Ae=ne.viewport||L;Re.setSize(Ae.z,Ae.w);const Xe=w.getRenderTarget();w.setRenderTarget(Re),w.getClearColor(ae),ce=w.getClearAlpha(),ce<1&&w.setClearColor(16777215,.5),w.clear(),mt&&be.render(te);const Ge=w.toneMapping;w.toneMapping=Xr;const st=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),y.setupLightsView(ne),fe===!0&&ye.setGlobalState(w.clippingPlanes,ne),mr(P,te,ne),I.updateMultisampleRenderTarget(Re),I.updateRenderTargetMipmap(Re),ft.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let Ye=0,yt=j.length;Ye<yt;Ye++){const Rt=j[Ye],vt=Rt.object,pn=Rt.geometry,ht=Rt.material,$e=Rt.group;if(ht.side===Ni&&vt.layers.test(ne.layers)){const fi=ht.side;ht.side=Wn,ht.needsUpdate=!0,il(vt,te,ne,pn,ht,$e),ht.side=fi,ht.needsUpdate=!0,at=!0}}at===!0&&(I.updateMultisampleRenderTarget(Re),I.updateRenderTargetMipmap(Re))}w.setRenderTarget(Xe),w.setClearColor(ae,ce),st!==void 0&&(ne.viewport=st),w.toneMapping=Ge}function mr(P,j,te){const ne=j.isScene===!0?j.overrideMaterial:null;for(let Y=0,Re=P.length;Y<Re;Y++){const Ae=P[Y],Xe=Ae.object,Ge=Ae.geometry,st=ne===null?Ae.material:ne,at=Ae.group;Xe.layers.test(te.layers)&&il(Xe,j,te,Ge,st,at)}}function il(P,j,te,ne,Y,Re){P.onBeforeRender(w,j,te,ne,Y,Re),P.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),Y.onBeforeRender(w,j,te,ne,P,Re),Y.transparent===!0&&Y.side===Ni&&Y.forceSinglePass===!1?(Y.side=Wn,Y.needsUpdate=!0,w.renderBufferDirect(te,j,ne,Y,P,Re),Y.side=Kr,Y.needsUpdate=!0,w.renderBufferDirect(te,j,ne,Y,P,Re),Y.side=Ni):w.renderBufferDirect(te,j,ne,Y,P,Re),P.onAfterRender(w,j,te,ne,Y,Re)}function Us(P,j,te){j.isScene!==!0&&(j=xt);const ne=Ke.get(P),Y=y.state.lights,Re=y.state.shadowsArray,Ae=Y.state.version,Xe=He.getParameters(P,Y.state,Re,j,te),Ge=He.getProgramCacheKey(Xe);let st=ne.programs;ne.environment=P.isMeshStandardMaterial?j.environment:null,ne.fog=j.fog,ne.envMap=(P.isMeshStandardMaterial?Q:A).get(P.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&P.envMap===null?j.environmentRotation:P.envMapRotation,st===void 0&&(P.addEventListener("dispose",rt),st=new Map,ne.programs=st);let at=st.get(Ge);if(at!==void 0){if(ne.currentProgram===at&&ne.lightsStateVersion===Ae)return Ci(P,Xe),at}else Xe.uniforms=He.getUniforms(P),P.onBeforeCompile(Xe,w),at=He.acquireProgram(Xe,Ge),st.set(Ge,at),ne.uniforms=Xe.uniforms;const Ye=ne.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ye.clippingPlanes=ye.uniform),Ci(P,Xe),ne.needsLights=cc(P),ne.lightsStateVersion=Ae,ne.needsLights&&(Ye.ambientLightColor.value=Y.state.ambient,Ye.lightProbe.value=Y.state.probe,Ye.directionalLights.value=Y.state.directional,Ye.directionalLightShadows.value=Y.state.directionalShadow,Ye.spotLights.value=Y.state.spot,Ye.spotLightShadows.value=Y.state.spotShadow,Ye.rectAreaLights.value=Y.state.rectArea,Ye.ltc_1.value=Y.state.rectAreaLTC1,Ye.ltc_2.value=Y.state.rectAreaLTC2,Ye.pointLights.value=Y.state.point,Ye.pointLightShadows.value=Y.state.pointShadow,Ye.hemisphereLights.value=Y.state.hemi,Ye.directionalShadowMap.value=Y.state.directionalShadowMap,Ye.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ye.spotShadowMap.value=Y.state.spotShadowMap,Ye.spotLightMatrix.value=Y.state.spotLightMatrix,Ye.spotLightMap.value=Y.state.spotLightMap,Ye.pointShadowMap.value=Y.state.pointShadowMap,Ye.pointShadowMatrix.value=Y.state.pointShadowMatrix),ne.currentProgram=at,ne.uniformsList=null,at}function rl(P){if(P.uniformsList===null){const j=P.currentProgram.getUniforms();P.uniformsList=Gu.seqWithValue(j.seq,P.uniforms)}return P.uniformsList}function Ci(P,j){const te=Ke.get(P);te.outputColorSpace=j.outputColorSpace,te.batching=j.batching,te.batchingColor=j.batchingColor,te.instancing=j.instancing,te.instancingColor=j.instancingColor,te.instancingMorph=j.instancingMorph,te.skinning=j.skinning,te.morphTargets=j.morphTargets,te.morphNormals=j.morphNormals,te.morphColors=j.morphColors,te.morphTargetsCount=j.morphTargetsCount,te.numClippingPlanes=j.numClippingPlanes,te.numIntersection=j.numClipIntersection,te.vertexAlphas=j.vertexAlphas,te.vertexTangents=j.vertexTangents,te.toneMapping=j.toneMapping}function sl(P,j,te,ne,Y){j.isScene!==!0&&(j=xt),I.resetTextureUnits();const Re=j.fog,Ae=ne.isMeshStandardMaterial?j.environment:null,Xe=O===null?w.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Ho,Ge=(ne.isMeshStandardMaterial?Q:A).get(ne.envMap||Ae),st=ne.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,at=!!te.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Ye=!!te.morphAttributes.position,yt=!!te.morphAttributes.normal,Rt=!!te.morphAttributes.color;let vt=Xr;ne.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(vt=w.toneMapping);const pn=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,ht=pn!==void 0?pn.length:0,$e=Ke.get(ne),fi=y.state.lights;if(fe===!0&&(we===!0||P!==R)){const Rn=P===R&&ne.id===b;ye.setState(ne,P,Rn)}let At=!1;ne.version===$e.__version?($e.needsLights&&$e.lightsStateVersion!==fi.state.version||$e.outputColorSpace!==Xe||Y.isBatchedMesh&&$e.batching===!1||!Y.isBatchedMesh&&$e.batching===!0||Y.isBatchedMesh&&$e.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&$e.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&$e.instancing===!1||!Y.isInstancedMesh&&$e.instancing===!0||Y.isSkinnedMesh&&$e.skinning===!1||!Y.isSkinnedMesh&&$e.skinning===!0||Y.isInstancedMesh&&$e.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&$e.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&$e.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&$e.instancingMorph===!1&&Y.morphTexture!==null||$e.envMap!==Ge||ne.fog===!0&&$e.fog!==Re||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==ye.numPlanes||$e.numIntersection!==ye.numIntersection)||$e.vertexAlphas!==st||$e.vertexTangents!==at||$e.morphTargets!==Ye||$e.morphNormals!==yt||$e.morphColors!==Rt||$e.toneMapping!==vt||$e.morphTargetsCount!==ht)&&(At=!0):(At=!0,$e.__version=ne.version);let mn=$e.currentProgram;At===!0&&(mn=Us(ne,j,Y));let hi=!1,Jt=!1,Ri=!1;const Nt=mn.getUniforms(),ei=$e.uniforms;if(Ze.useProgram(mn.program)&&(hi=!0,Jt=!0,Ri=!0),ne.id!==b&&(b=ne.id,Jt=!0),hi||R!==P){Ze.buffers.depth.getReversed()?(xe.copy(P.projectionMatrix),NC(xe),UC(xe),Nt.setValue(W,"projectionMatrix",xe)):Nt.setValue(W,"projectionMatrix",P.projectionMatrix),Nt.setValue(W,"viewMatrix",P.matrixWorldInverse);const ti=Nt.map.cameraPosition;ti!==void 0&&ti.setValue(W,Oe.setFromMatrixPosition(P.matrixWorld)),ut.logarithmicDepthBuffer&&Nt.setValue(W,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&Nt.setValue(W,"isOrthographic",P.isOrthographicCamera===!0),R!==P&&(R=P,Jt=!0,Ri=!0)}if(Y.isSkinnedMesh){Nt.setOptional(W,Y,"bindMatrix"),Nt.setOptional(W,Y,"bindMatrixInverse");const Rn=Y.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),Nt.setValue(W,"boneTexture",Rn.boneTexture,I))}Y.isBatchedMesh&&(Nt.setOptional(W,Y,"batchingTexture"),Nt.setValue(W,"batchingTexture",Y._matricesTexture,I),Nt.setOptional(W,Y,"batchingIdTexture"),Nt.setValue(W,"batchingIdTexture",Y._indirectTexture,I),Nt.setOptional(W,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Nt.setValue(W,"batchingColorTexture",Y._colorsTexture,I));const Gi=te.morphAttributes;if((Gi.position!==void 0||Gi.normal!==void 0||Gi.color!==void 0)&&je.update(Y,te,mn),(Jt||$e.receiveShadow!==Y.receiveShadow)&&($e.receiveShadow=Y.receiveShadow,Nt.setValue(W,"receiveShadow",Y.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(ei.envMap.value=Ge,ei.flipEnvMap.value=Ge.isCubeTexture&&Ge.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&j.environment!==null&&(ei.envMapIntensity.value=j.environmentIntensity),Jt&&(Nt.setValue(W,"toneMappingExposure",w.toneMappingExposure),$e.needsLights&&ol(ei,Ri),Re&&ne.fog===!0&&pe.refreshFogUniforms(ei,Re),pe.refreshMaterialUniforms(ei,ne,z,se,y.state.transmissionRenderTarget[P.id]),Gu.upload(W,rl($e),ei,I)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(Gu.upload(W,rl($e),ei,I),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&Nt.setValue(W,"center",Y.center),Nt.setValue(W,"modelViewMatrix",Y.modelViewMatrix),Nt.setValue(W,"normalMatrix",Y.normalMatrix),Nt.setValue(W,"modelMatrix",Y.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){const Rn=ne.uniformsGroups;for(let ti=0,Fn=Rn.length;ti<Fn;ti++){const al=Rn[ti];G.update(al,mn),G.bind(al,mn)}}return mn}function ol(P,j){P.ambientLightColor.needsUpdate=j,P.lightProbe.needsUpdate=j,P.directionalLights.needsUpdate=j,P.directionalLightShadows.needsUpdate=j,P.pointLights.needsUpdate=j,P.pointLightShadows.needsUpdate=j,P.spotLights.needsUpdate=j,P.spotLightShadows.needsUpdate=j,P.rectAreaLights.needsUpdate=j,P.hemisphereLights.needsUpdate=j}function cc(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(P,j,te){Ke.get(P.texture).__webglTexture=j,Ke.get(P.depthTexture).__webglTexture=te;const ne=Ke.get(P);ne.__hasExternalTextures=!0,ne.__autoAllocateDepthBuffer=te===void 0,ne.__autoAllocateDepthBuffer||ft.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ne.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,j){const te=Ke.get(P);te.__webglFramebuffer=j,te.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(P,j=0,te=0){O=P,F=j,N=te;let ne=!0,Y=null,Re=!1,Ae=!1;if(P){const Ge=Ke.get(P);if(Ge.__useDefaultFramebuffer!==void 0)Ze.bindFramebuffer(W.FRAMEBUFFER,null),ne=!1;else if(Ge.__webglFramebuffer===void 0)I.setupRenderTarget(P);else if(Ge.__hasExternalTextures)I.rebindTextures(P,Ke.get(P.texture).__webglTexture,Ke.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Ye=P.depthTexture;if(Ge.__boundDepthTexture!==Ye){if(Ye!==null&&Ke.has(Ye)&&(P.width!==Ye.image.width||P.height!==Ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(P)}}const st=P.texture;(st.isData3DTexture||st.isDataArrayTexture||st.isCompressedArrayTexture)&&(Ae=!0);const at=Ke.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(at[j])?Y=at[j][te]:Y=at[j],Re=!0):P.samples>0&&I.useMultisampledRTT(P)===!1?Y=Ke.get(P).__webglMultisampledFramebuffer:Array.isArray(at)?Y=at[te]:Y=at,L.copy(P.viewport),K.copy(P.scissor),X=P.scissorTest}else L.copy(k).multiplyScalar(z).floor(),K.copy(re).multiplyScalar(z).floor(),X=Be;if(Ze.bindFramebuffer(W.FRAMEBUFFER,Y)&&ne&&Ze.drawBuffers(P,Y),Ze.viewport(L),Ze.scissor(K),Ze.setScissorTest(X),Re){const Ge=Ke.get(P.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ge.__webglTexture,te)}else if(Ae){const Ge=Ke.get(P.texture),st=j||0;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ge.__webglTexture,te||0,st)}b=-1},this.readRenderTargetPixels=function(P,j,te,ne,Y,Re,Ae){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=Ke.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ae!==void 0&&(Xe=Xe[Ae]),Xe){Ze.bindFramebuffer(W.FRAMEBUFFER,Xe);try{const Ge=P.texture,st=Ge.format,at=Ge.type;if(!ut.textureFormatReadable(st)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ut.textureTypeReadable(at)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=P.width-ne&&te>=0&&te<=P.height-Y&&W.readPixels(j,te,ne,Y,it.convert(st),it.convert(at),Re)}finally{const Ge=O!==null?Ke.get(O).__webglFramebuffer:null;Ze.bindFramebuffer(W.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(P,j,te,ne,Y,Re,Ae){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=Ke.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ae!==void 0&&(Xe=Xe[Ae]),Xe){const Ge=P.texture,st=Ge.format,at=Ge.type;if(!ut.textureFormatReadable(st))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ut.textureTypeReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(j>=0&&j<=P.width-ne&&te>=0&&te<=P.height-Y){Ze.bindFramebuffer(W.FRAMEBUFFER,Xe);const Ye=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Ye),W.bufferData(W.PIXEL_PACK_BUFFER,Re.byteLength,W.STREAM_READ),W.readPixels(j,te,ne,Y,it.convert(st),it.convert(at),0);const yt=O!==null?Ke.get(O).__webglFramebuffer:null;Ze.bindFramebuffer(W.FRAMEBUFFER,yt);const Rt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await IC(W,Rt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Ye),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Re),W.deleteBuffer(Ye),W.deleteSync(Rt),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,j=null,te=0){P.isTexture!==!0&&(La("WebGLRenderer: copyFramebufferToTexture function signature has changed."),j=arguments[0]||null,P=arguments[1]);const ne=Math.pow(2,-te),Y=Math.floor(P.image.width*ne),Re=Math.floor(P.image.height*ne),Ae=j!==null?j.x:0,Xe=j!==null?j.y:0;I.setTexture2D(P,0),W.copyTexSubImage2D(W.TEXTURE_2D,te,0,0,Ae,Xe,Y,Re),Ze.unbindTexture()},this.copyTextureToTexture=function(P,j,te=null,ne=null,Y=0){P.isTexture!==!0&&(La("WebGLRenderer: copyTextureToTexture function signature has changed."),ne=arguments[0]||null,P=arguments[1],j=arguments[2],Y=arguments[3]||0,te=null);let Re,Ae,Xe,Ge,st,at,Ye,yt,Rt;const vt=P.isCompressedTexture?P.mipmaps[Y]:P.image;te!==null?(Re=te.max.x-te.min.x,Ae=te.max.y-te.min.y,Xe=te.isBox3?te.max.z-te.min.z:1,Ge=te.min.x,st=te.min.y,at=te.isBox3?te.min.z:0):(Re=vt.width,Ae=vt.height,Xe=vt.depth||1,Ge=0,st=0,at=0),ne!==null?(Ye=ne.x,yt=ne.y,Rt=ne.z):(Ye=0,yt=0,Rt=0);const pn=it.convert(j.format),ht=it.convert(j.type);let $e;j.isData3DTexture?(I.setTexture3D(j,0),$e=W.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(I.setTexture2DArray(j,0),$e=W.TEXTURE_2D_ARRAY):(I.setTexture2D(j,0),$e=W.TEXTURE_2D),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,j.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,j.unpackAlignment);const fi=W.getParameter(W.UNPACK_ROW_LENGTH),At=W.getParameter(W.UNPACK_IMAGE_HEIGHT),mn=W.getParameter(W.UNPACK_SKIP_PIXELS),hi=W.getParameter(W.UNPACK_SKIP_ROWS),Jt=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,vt.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,vt.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Ge),W.pixelStorei(W.UNPACK_SKIP_ROWS,st),W.pixelStorei(W.UNPACK_SKIP_IMAGES,at);const Ri=P.isDataArrayTexture||P.isData3DTexture,Nt=j.isDataArrayTexture||j.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){const ei=Ke.get(P),Gi=Ke.get(j),Rn=Ke.get(ei.__renderTarget),ti=Ke.get(Gi.__renderTarget);Ze.bindFramebuffer(W.READ_FRAMEBUFFER,Rn.__webglFramebuffer),Ze.bindFramebuffer(W.DRAW_FRAMEBUFFER,ti.__webglFramebuffer);for(let Fn=0;Fn<Xe;Fn++)Ri&&W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ke.get(P).__webglTexture,Y,at+Fn),P.isDepthTexture?(Nt&&W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ke.get(j).__webglTexture,Y,Rt+Fn),W.blitFramebuffer(Ge,st,Re,Ae,Ye,yt,Re,Ae,W.DEPTH_BUFFER_BIT,W.NEAREST)):Nt?W.copyTexSubImage3D($e,Y,Ye,yt,Rt+Fn,Ge,st,Re,Ae):W.copyTexSubImage2D($e,Y,Ye,yt,Rt+Fn,Ge,st,Re,Ae);Ze.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ze.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Nt?P.isDataTexture||P.isData3DTexture?W.texSubImage3D($e,Y,Ye,yt,Rt,Re,Ae,Xe,pn,ht,vt.data):j.isCompressedArrayTexture?W.compressedTexSubImage3D($e,Y,Ye,yt,Rt,Re,Ae,Xe,pn,vt.data):W.texSubImage3D($e,Y,Ye,yt,Rt,Re,Ae,Xe,pn,ht,vt):P.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Y,Ye,yt,Re,Ae,pn,ht,vt.data):P.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Y,Ye,yt,vt.width,vt.height,pn,vt.data):W.texSubImage2D(W.TEXTURE_2D,Y,Ye,yt,Re,Ae,pn,ht,vt);W.pixelStorei(W.UNPACK_ROW_LENGTH,fi),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,At),W.pixelStorei(W.UNPACK_SKIP_PIXELS,mn),W.pixelStorei(W.UNPACK_SKIP_ROWS,hi),W.pixelStorei(W.UNPACK_SKIP_IMAGES,Jt),Y===0&&j.generateMipmaps&&W.generateMipmap($e),Ze.unbindTexture()},this.copyTextureToTexture3D=function(P,j,te=null,ne=null,Y=0){return P.isTexture!==!0&&(La("WebGLRenderer: copyTextureToTexture3D function signature has changed."),te=arguments[0]||null,ne=arguments[1]||null,P=arguments[2],j=arguments[3],Y=arguments[4]||0),La('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,j,te,ne,Y)},this.initRenderTarget=function(P){Ke.get(P).__webglFramebuffer===void 0&&I.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?I.setTextureCube(P,0):P.isData3DTexture?I.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?I.setTexture2DArray(P,0):I.setTexture2D(P,0),Ze.unbindTexture()},this.resetState=function(){F=0,N=0,O=null,Ze.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ar}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Et._getDrawingBufferColorSpace(e),t.unpackColorSpace=Et._getUnpackColorSpace()}}class kp{constructor(e,t=1,r=1e3){this.isFog=!0,this.name="",this.color=new Tt(e),this.near=t,this.far=r}clone(){return new kp(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class jD extends wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bi,this.environmentIntensity=1,this.environmentRotation=new Bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Ju extends Nn{constructor(e,t,r,o,l,u,c,h,d){super(e,t,r,o,l,u,c,h,d),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ec extends zi{constructor(e=1,t=32,r=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:r,thetaLength:o},t=Math.max(3,t);const l=[],u=[],c=[],h=[],d=new q,m=new lt;u.push(0,0,0),c.push(0,0,1),h.push(.5,.5);for(let g=0,v=3;g<=t;g++,v+=3){const x=r+g/t*o;d.x=e*Math.cos(x),d.y=e*Math.sin(x),u.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(u[v]/e+1)/2,m.y=(u[v+1]/e+1)/2,h.push(m.x,m.y)}for(let g=1;g<=t;g++)l.push(g,g+1,0);this.setIndex(l),this.setAttribute("position",new An(u,3)),this.setAttribute("normal",new An(c,3)),this.setAttribute("uv",new An(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ec(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Bp extends zi{constructor(e=1,t=1,r=1,o=32,l=1,u=!1,c=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:r,radialSegments:o,heightSegments:l,openEnded:u,thetaStart:c,thetaLength:h};const d=this;o=Math.floor(o),l=Math.floor(l);const m=[],g=[],v=[],x=[];let M=0;const E=[],S=r/2;let y=0;D(),u===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(m),this.setAttribute("position",new An(g,3)),this.setAttribute("normal",new An(v,3)),this.setAttribute("uv",new An(x,2));function D(){const w=new q,B=new q;let F=0;const N=(t-e)/r;for(let O=0;O<=l;O++){const b=[],R=O/l,L=R*(t-e)+e;for(let K=0;K<=o;K++){const X=K/o,ae=X*h+c,ce=Math.sin(ae),le=Math.cos(ae);B.x=L*ce,B.y=-R*r+S,B.z=L*le,g.push(B.x,B.y,B.z),w.set(ce,N,le).normalize(),v.push(w.x,w.y,w.z),x.push(X,1-R),b.push(M++)}E.push(b)}for(let O=0;O<o;O++)for(let b=0;b<l;b++){const R=E[b][O],L=E[b+1][O],K=E[b+1][O+1],X=E[b][O+1];(e>0||b!==0)&&(m.push(R,L,X),F+=3),(t>0||b!==l-1)&&(m.push(L,K,X),F+=3)}d.addGroup(y,F,0),y+=F}function C(w){const B=M,F=new lt,N=new q;let O=0;const b=w===!0?e:t,R=w===!0?1:-1;for(let K=1;K<=o;K++)g.push(0,S*R,0),v.push(0,R,0),x.push(.5,.5),M++;const L=M;for(let K=0;K<=o;K++){const ae=K/o*h+c,ce=Math.cos(ae),le=Math.sin(ae);N.x=b*le,N.y=S*R,N.z=b*ce,g.push(N.x,N.y,N.z),v.push(0,R,0),F.x=ce*.5+.5,F.y=le*.5*R+.5,x.push(F.x,F.y),M++}for(let K=0;K<o;K++){const X=B+K,ae=L+K;w===!0?m.push(ae,ae+1,X):m.push(ae+1,ae,X),O+=3}d.addGroup(y,O,w===!0?1:2),y+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bp(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class zp extends zi{constructor(e=.5,t=1,r=32,o=1,l=0,u=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:r,phiSegments:o,thetaStart:l,thetaLength:u},r=Math.max(3,r),o=Math.max(1,o);const c=[],h=[],d=[],m=[];let g=e;const v=(t-e)/o,x=new q,M=new lt;for(let E=0;E<=o;E++){for(let S=0;S<=r;S++){const y=l+S/r*u;x.x=g*Math.cos(y),x.y=g*Math.sin(y),h.push(x.x,x.y,x.z),d.push(0,0,1),M.x=(x.x/t+1)/2,M.y=(x.y/t+1)/2,m.push(M.x,M.y)}g+=v}for(let E=0;E<o;E++){const S=E*(r+1);for(let y=0;y<r;y++){const D=y+S,C=D,w=D+r+1,B=D+r+2,F=D+1;c.push(C,w,F),c.push(w,B,F)}}this.setIndex(c),this.setAttribute("position",new An(h,3)),this.setAttribute("normal",new An(d,3)),this.setAttribute("uv",new An(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zp(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class rr extends tl{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bx,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Vp extends wn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Tt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const Uh=new Vt,U_=new q,F_=new q;class iS{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.map=null,this.mapPass=null,this.matrix=new Vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fp,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new It(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,r=this.matrix;U_.setFromMatrixPosition(e.matrixWorld),t.position.copy(U_),F_.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(F_),t.updateMatrixWorld(),Uh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uh),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Uh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const O_=new Vt,Ra=new q,Fh=new q;class XD extends iS{constructor(){super(new Zn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new lt(4,2),this._viewportCount=6,this._viewports=[new It(2,1,1,1),new It(0,1,1,1),new It(3,1,1,1),new It(1,1,1,1),new It(3,0,1,1),new It(1,0,1,1)],this._cubeDirections=[new q(1,0,0),new q(-1,0,0),new q(0,0,1),new q(0,0,-1),new q(0,1,0),new q(0,-1,0)],this._cubeUps=[new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,0,1),new q(0,0,-1)]}updateMatrices(e,t=0){const r=this.camera,o=this.matrix,l=e.distance||r.far;l!==r.far&&(r.far=l,r.updateProjectionMatrix()),Ra.setFromMatrixPosition(e.matrixWorld),r.position.copy(Ra),Fh.copy(r.position),Fh.add(this._cubeDirections[t]),r.up.copy(this._cubeUps[t]),r.lookAt(Fh),r.updateMatrixWorld(),o.makeTranslation(-Ra.x,-Ra.y,-Ra.z),O_.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),this._frustum.setFromProjectionMatrix(O_)}}class YD extends Vp{constructor(e,t,r=0,o=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=o,this.shadow=new XD}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class qD extends iS{constructor(){super(new Zx(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class k_ extends Vp{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.target=new wn,this.shadow=new qD}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class KD extends Vp{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class $D{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=B_(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=B_();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function B_(){return performance.now()}const z_=new Vt;class ZD{constructor(e,t,r=0,o=1/0){this.ray=new Ip(e,t),this.near=r,this.far=o,this.camera=null,this.layers=new Np,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return z_.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(z_),this}intersectObject(e,t=!0,r=[]){return Vd(e,this,r,t),r.sort(V_),r}intersectObjects(e,t=!0,r=[]){for(let o=0,l=e.length;o<l;o++)Vd(e[o],this,r,t);return r.sort(V_),r}}function V_(n,e){return n.distance-e.distance}function Vd(n,e,t,r){let o=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(o=!1),o===!0&&r===!0){const l=n.children;for(let u=0,c=l.length;u<c;u++)Vd(l[u],e,t,!0)}}class H_{constructor(e=1,t=0,r=0){return this.radius=e,this.phi=t,this.theta=r,this}set(e,t,r){return this.radius=e,this.phi=t,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,r){return this.radius=Math.sqrt(e*e+t*t+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(En(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class QD extends Is{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Tp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Tp);const G_={type:"change"},Hp={type:"start"},rS={type:"end"},Nu=new Ip,W_=new Gr,JD=Math.cos(70*Hr.DEG2RAD),nn=new q,Gn=2*Math.PI,Lt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Oh=1e-6;class eL extends QD{constructor(e,t=null){super(e,t),this.state=Lt.NONE,this.enabled=!0,this.target=new q,this.cursor=new q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Co.ROTATE,MIDDLE:Co.DOLLY,RIGHT:Co.PAN},this.touches={ONE:wo.ROTATE,TWO:wo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new q,this._lastQuaternion=new Ds,this._lastTargetPosition=new q,this._quat=new Ds().setFromUnitVectors(e.up,new q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new H_,this._sphericalDelta=new H_,this._scale=1,this._panOffset=new q,this._rotateStart=new lt,this._rotateEnd=new lt,this._rotateDelta=new lt,this._panStart=new lt,this._panEnd=new lt,this._panDelta=new lt,this._dollyStart=new lt,this._dollyEnd=new lt,this._dollyDelta=new lt,this._dollyDirection=new q,this._mouse=new lt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=nL.bind(this),this._onPointerDown=tL.bind(this),this._onPointerUp=iL.bind(this),this._onContextMenu=cL.bind(this),this._onMouseWheel=oL.bind(this),this._onKeyDown=aL.bind(this),this._onTouchStart=lL.bind(this),this._onTouchMove=uL.bind(this),this._onMouseDown=rL.bind(this),this._onMouseMove=sL.bind(this),this._interceptControlDown=fL.bind(this),this._interceptControlUp=hL.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(G_),this.update(),this.state=Lt.NONE}update(e=null){const t=this.object.position;nn.copy(t).sub(this.target),nn.applyQuaternion(this._quat),this._spherical.setFromVector3(nn),this.autoRotate&&this.state===Lt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,o=this.maxAzimuthAngle;isFinite(r)&&isFinite(o)&&(r<-Math.PI?r+=Gn:r>Math.PI&&(r-=Gn),o<-Math.PI?o+=Gn:o>Math.PI&&(o-=Gn),r<=o?this._spherical.theta=Math.max(r,Math.min(o,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+o)/2?Math.max(r,this._spherical.theta):Math.min(o,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let l=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const u=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),l=u!=this._spherical.radius}if(nn.setFromSpherical(this._spherical),nn.applyQuaternion(this._quatInverse),t.copy(this.target).add(nn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let u=null;if(this.object.isPerspectiveCamera){const c=nn.length();u=this._clampDistance(c*this._scale);const h=c-u;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),l=!!h}else if(this.object.isOrthographicCamera){const c=new q(this._mouse.x,this._mouse.y,0);c.unproject(this.object);const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),l=h!==this.object.zoom;const d=new q(this._mouse.x,this._mouse.y,0);d.unproject(this.object),this.object.position.sub(d).add(c),this.object.updateMatrixWorld(),u=nn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;u!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(u).add(this.object.position):(Nu.origin.copy(this.object.position),Nu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Nu.direction))<JD?this.object.lookAt(this.target):(W_.setFromNormalAndCoplanarPoint(this.object.up,this.target),Nu.intersectPlane(W_,this.target))))}else if(this.object.isOrthographicCamera){const u=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),u!==this.object.zoom&&(this.object.updateProjectionMatrix(),l=!0)}return this._scale=1,this._performCursorZoom=!1,l||this._lastPosition.distanceToSquared(this.object.position)>Oh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Oh||this._lastTargetPosition.distanceToSquared(this.target)>Oh?(this.dispatchEvent(G_),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Gn/60*this.autoRotateSpeed*e:Gn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){nn.setFromMatrixColumn(t,0),nn.multiplyScalar(-e),this._panOffset.add(nn)}_panUp(e,t){this.screenSpacePanning===!0?nn.setFromMatrixColumn(t,1):(nn.setFromMatrixColumn(t,0),nn.crossVectors(this.object.up,nn)),nn.multiplyScalar(e),this._panOffset.add(nn)}_pan(e,t){const r=this.domElement;if(this.object.isPerspectiveCamera){const o=this.object.position;nn.copy(o).sub(this.target);let l=nn.length();l*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*l/r.clientHeight,this.object.matrix),this._panUp(2*t*l/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),o=e-r.left,l=t-r.top,u=r.width,c=r.height;this._mouse.x=o/u*2-1,this._mouse.y=-(l/c)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Gn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Gn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Gn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Gn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Gn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Gn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._rotateStart.set(r,o)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panStart.set(r,o)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,o=e.pageY-t.y,l=Math.sqrt(r*r+o*o);this._dollyStart.set(0,l)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),o=.5*(e.pageX+r.x),l=.5*(e.pageY+r.y);this._rotateEnd.set(o,l)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Gn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Gn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panEnd.set(r,o)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,o=e.pageY-t.y,l=Math.sqrt(r*r+o*o);this._dollyEnd.set(0,l),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const u=(e.pageX+t.x)*.5,c=(e.pageY+t.y)*.5;this._updateZoomParameters(u,c)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new lt,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function tL(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function nL(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function iL(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(rS),this.state=Lt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function rL(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Co.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Lt.DOLLY;break;case Co.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Lt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Lt.ROTATE}break;case Co.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Lt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Lt.PAN}break;default:this.state=Lt.NONE}this.state!==Lt.NONE&&this.dispatchEvent(Hp)}function sL(n){switch(this.state){case Lt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Lt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Lt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function oL(n){this.enabled===!1||this.enableZoom===!1||this.state!==Lt.NONE||(n.preventDefault(),this.dispatchEvent(Hp),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(rS))}function aL(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function lL(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case wo.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Lt.TOUCH_ROTATE;break;case wo.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Lt.TOUCH_PAN;break;default:this.state=Lt.NONE}break;case 2:switch(this.touches.TWO){case wo.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Lt.TOUCH_DOLLY_PAN;break;case wo.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Lt.TOUCH_DOLLY_ROTATE;break;default:this.state=Lt.NONE}break;default:this.state=Lt.NONE}this.state!==Lt.NONE&&this.dispatchEvent(Hp)}function uL(n){switch(this._trackPointer(n),this.state){case Lt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Lt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Lt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Lt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Lt.NONE}}function cL(n){this.enabled!==!1&&n.preventDefault()}function fL(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function hL(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function dL(n){const t=document.createElement("canvas");t.width=512,t.height=512;const r=t.getContext("2d");if(!r)return new Ju(t);const o=r.createLinearGradient(0,0,512,512);o.addColorStop(0,n.backgroundColor),o.addColorStop(1,"#09090b"),r.fillStyle=o,r.fillRect(0,0,512,512);const l=r.createRadialGradient(512*.65,512*.35,20,512*.5,512*.5,512*.7);l.addColorStop(0,`${n.accentColor}44`),l.addColorStop(1,"transparent"),r.fillStyle=l,r.fillRect(0,0,512,512),r.save(),pL(r,n,512),r.restore(),r.strokeStyle="rgba(255,255,255,0.06)",r.lineWidth=14,r.beginPath(),r.arc(512/2,512/2,512*.43,0,Math.PI*2),r.stroke(),r.fillStyle="rgba(255,255,255,0.72)",r.font="600 16px Inter, system-ui, sans-serif",r.fillText(n.genre.toUpperCase(),32,46),r.textAlign="right",r.fillStyle=n.accentColor,r.fillText(`${n.year}  •  33⅓ RPM`,480,46),r.textAlign="left";const u=r.createLinearGradient(0,512*.58,0,512);u.addColorStop(0,"rgba(0,0,0,0)"),u.addColorStop(1,"rgba(0,0,0,0.88)"),r.fillStyle=u,r.fillRect(0,512*.58,512,512*.42),r.fillStyle=n.secondaryColor,r.font="600 22px Inter, system-ui, sans-serif",r.fillText(n.artist.toUpperCase(),32,434),r.fillStyle="#ffffff",r.font="700 32px Inter, system-ui, sans-serif";const c=mL(r,n.title,448),h=c.length>1?466:478;c.slice(0,2).forEach((m,g)=>{r.fillText(m,32,h+g*34)}),r.strokeStyle="rgba(255,255,255,0.14)",r.lineWidth=4,r.strokeRect(2,2,508,508);const d=new Ju(t);return d.colorSpace=In,d.anisotropy=4,d}function pL(n,e,t){const r=t/2,o=t*.46;switch(e.pattern){case"prism":{n.strokeStyle=e.accentColor,n.lineWidth=5,n.beginPath(),n.moveTo(r,o-115),n.lineTo(r+125,o+95),n.lineTo(r-125,o+95),n.closePath(),n.stroke(),n.strokeStyle=e.secondaryColor,n.lineWidth=2.5,n.beginPath(),n.moveTo(0,o+10),n.lineTo(r-32,o-10),n.moveTo(r+38,o-6),n.lineTo(t,o+38),n.stroke();break}case"waves":{for(let l=0;l<8;l++){n.strokeStyle=l%2===0?e.accentColor:e.secondaryColor,n.globalAlpha=.25+l*.08,n.lineWidth=3,n.beginPath();for(let u=24;u<=t-24;u+=8){const c=o-70+l*22+Math.sin(u*.03+l*.6)*24;u===24?n.moveTo(u,c):n.lineTo(u,c)}n.stroke()}n.globalAlpha=1;break}case"circles":{for(let l=5;l>=1;l--)n.fillStyle=l%2===0?e.accentColor:e.secondaryColor,n.globalAlpha=.14+(6-l)*.08,n.beginPath(),n.arc(r,o,l*28,0,Math.PI*2),n.fill();n.globalAlpha=1;break}case"sunburst":{const l=n.createLinearGradient(0,o-110,0,o+90);l.addColorStop(0,e.secondaryColor),l.addColorStop(1,e.accentColor),n.fillStyle=l,n.beginPath(),n.arc(r,o,105,0,Math.PI*2),n.fill(),n.fillStyle=e.backgroundColor;for(let u=o+10;u<o+105;u+=22)n.fillRect(r-120,u,240,8);break}case"stripes":{const l=[e.accentColor,e.secondaryColor,"#f43f5e","#eab308"];for(let u=0;u<10;u++)n.fillStyle=l[u%l.length],n.globalAlpha=.65,n.fillRect(42+u*44,96+u%3*18,26,220);n.globalAlpha=1;break}case"minimal":{n.fillStyle=e.accentColor,n.fillRect(56,120,t-112,16),n.fillStyle=e.secondaryColor,n.globalAlpha=.85,n.fillRect(56,152,(t-112)*.68,10),n.globalAlpha=.45,n.fillRect(56,176,(t-112)*.42,10),n.globalAlpha=1;break}case"rings":{n.strokeStyle=e.accentColor,n.lineWidth=4;for(let l=32;l<=128;l+=24)n.globalAlpha=.85-l/200,n.beginPath(),n.arc(r,o,l,0,Math.PI*2),n.stroke();n.globalAlpha=1;break}case"grid":{n.strokeStyle=e.accentColor,n.lineWidth=2,n.globalAlpha=.45;for(let l=64;l<=t-64;l+=48)n.beginPath(),n.moveTo(l,90),n.lineTo(l,t-140),n.stroke();for(let l=90;l<=t-140;l+=48)n.beginPath(),n.moveTo(64,l),n.lineTo(t-64,l),n.stroke();n.globalAlpha=.9,n.fillStyle=e.secondaryColor,n.fillRect(r-48,o-48,96,96),n.globalAlpha=1;break}}}function mL(n,e,t){const r=e.split(" "),o=[];let l="";for(const u of r){const c=l?`${l} ${u}`:u;n.measureText(c).width>t&&l?(o.push(l),l=u):l=c}return l&&o.push(l),o}function gL(){const n=document.createElement("canvas");n.width=512,n.height=256;const e=n.getContext("2d");if(e){e.fillStyle="#3c2618",e.fillRect(0,0,512,256);for(let r=0;r<90;r++){const o=r/90*256;e.strokeStyle=r%2===0?"rgba(28, 16, 9, 0.32)":"rgba(92, 58, 36, 0.25)",e.lineWidth=2+r%3,e.beginPath(),e.moveTo(0,o),e.bezierCurveTo(160,o+r%5-2,340,o-r%4+2,512,o),e.stroke()}}const t=new Ju(n);return t.wrapS=Xa,t.wrapT=Xa,t.colorSpace=In,t}function vL(n){const t=document.createElement("canvas");t.width=256,t.height=256;const r=t.getContext("2d");r&&(r.fillStyle=n.accentColor,r.beginPath(),r.arc(256/2,256/2,256/2,0,Math.PI*2),r.fill(),r.strokeStyle="rgba(0,0,0,0.35)",r.lineWidth=6,r.beginPath(),r.arc(256/2,256/2,256*.42,0,Math.PI*2),r.stroke(),r.fillStyle="#111115",r.font="700 16px Inter, sans-serif",r.textAlign="center",r.fillText(n.artist.slice(0,18),256/2,256/2-38),r.font="600 13px Inter, sans-serif",r.fillText("SIDE A • 33⅓ RPM",256/2,256/2+52),r.fillStyle="#09090b",r.beginPath(),r.arc(256/2,256/2,12,0,Math.PI*2),r.fill());const o=new Ju(t);return o.colorSpace=In,o}const kh=new q(0,.45,7.2),Bh=new q(0,.1,0);function _L({albums:n,matchingIds:e,selectedAlbumId:t,isPlaying:r,resetSignal:o,onSelectAlbum:l}){const u=Me.useRef(null),[c,h]=Me.useState(null),d=Me.useRef(t),m=Me.useRef(e),g=Me.useRef(r),v=Me.useRef(l),x=Me.useRef({active:!1,pos:kh.clone(),target:Bh.clone()});return Me.useEffect(()=>{d.current=t},[t]),Me.useEffect(()=>{m.current=e},[e]),Me.useEffect(()=>{g.current=r},[r]),Me.useEffect(()=>{v.current=l},[l]),Me.useEffect(()=>{o>0&&(x.current={active:!0,pos:kh.clone(),target:Bh.clone()})},[o]),Me.useEffect(()=>{const M=u.current;if(!M)return;const E=M.clientWidth||window.innerWidth,S=M.clientHeight||window.innerHeight,y=new jD;y.background=new Tt("#0e0d12"),y.fog=new kp("#0e0d12",11,22);const D=new Zn(42,E/S,.1,50);D.position.copy(kh);const C=new WD({antialias:!0,powerPreference:"high-performance"});C.setSize(E,S),C.setPixelRatio(Math.min(window.devicePixelRatio,2)),C.shadowMap.enabled=!0,C.shadowMap.type=wx,C.toneMapping=Cx,C.toneMappingExposure=1.08,M.appendChild(C.domElement);const w=new eL(D,C.domElement);w.enableDamping=!0,w.dampingFactor=.07,w.target.copy(Bh),w.minDistance=3.5,w.maxDistance=11.5,w.minPolarAngle=Math.PI*.24,w.maxPolarAngle=Math.PI*.56,w.minAzimuthAngle=-Math.PI*.35,w.maxAzimuthAngle=Math.PI*.35;const B=()=>{x.current.active=!1};w.addEventListener("start",B);const F=new KD("#f4efe6",.68);y.add(F);const N=new k_("#fff4e0",1.9);N.position.set(4.5,6.5,6.5),N.castShadow=!0,N.shadow.mapSize.set(1024,1024),N.shadow.camera.near=1,N.shadow.camera.far=20,N.shadow.camera.left=-6,N.shadow.camera.right=6,N.shadow.camera.top=5,N.shadow.camera.bottom=-5,N.shadow.bias=-5e-4,y.add(N);const O=new k_("#60a5fa",.65);O.position.set(-5,3,-4),y.add(O);const b=new YD("#f59e0b",.55,14);b.position.set(0,-1.2,4.2),y.add(b);const R=[],L=[],K=[],X=new nl(32,32),ae=new rr({color:"#121118",roughness:.85,metalness:.1}),ce=new cn(X,ae);ce.rotation.x=-Math.PI/2,ce.position.y=-2.28,ce.receiveShadow=!0,y.add(ce),L.push(X),K.push(ae);const le=gL();R.push(le);const se=new rr({map:le,roughness:.62,metalness:.06}),z=new rr({color:"#1b1b22",roughness:.42,metalness:.72});K.push(se,z);const ue=new Cs,oe=new lr(8.6,.16,1.35),k=new lr(.14,4.5,1.28),re=new lr(8.5,.05,.05);L.push(oe,k,re),[.22,-1.96,2.38].forEach(pe=>{const ge=new cn(oe,se);ge.position.set(0,pe,-.15),ge.castShadow=!0,ge.receiveShadow=!0,ue.add(ge)}),[-4.24,4.24].forEach(pe=>{const ge=new cn(k,z);ge.position.set(pe,.21,-.15),ge.castShadow=!0,ge.receiveShadow=!0,ue.add(ge)}),[.95,-1.25].forEach(pe=>{const ge=new cn(re,z);ge.position.set(0,pe,-.68),ue.add(ge)}),y.add(ue);const J=new lr(1.48,1.48,.056),fe=new Bp(.66,.66,.014,48),we=new zp(.32,.58,48),xe=new ec(.24,36),De=new ec(.032,18);L.push(J,fe,we,xe,De);const Oe=new rr({color:"#101014",roughness:.26,metalness:.35}),Qe=new rr({color:"#1f1f26",roughness:.22,metalness:.55,side:Ni}),xt=new rr({color:"#18181f",roughness:.7}),mt=new Up({color:"#09090b"});K.push(Oe,Qe,xt,mt);const Pt=[],W=[];n.forEach((pe,ge)=>{const nt=Math.floor(ge/4),ye=ge%4,Ue=new q((ye-1.5)*1.96,nt===0?1.08:-1.1,-.12),be=new Cs;be.position.copy(Ue);const je=dL(pe),Fe=vL(pe);R.push(je,Fe);const ct=new rr({map:je,roughness:.45,metalness:.05}),it=new rr({color:pe.accentColor,roughness:.5}),_t=new rr({map:Fe,roughness:.35});K.push(ct,it,_t);const G=[xt,it,xt,xt,ct,xt],Pe=new cn(J,G);Pe.castShadow=!0,Pe.receiveShadow=!0,Pe.userData={albumId:pe.id},be.add(Pe);const ie=new Cs;ie.position.set(0,0,-.004);const he=new cn(fe,Oe);he.rotation.x=Math.PI/2,he.castShadow=!0,ie.add(he);const Le=new cn(we,Qe);Le.position.z=.0085,ie.add(Le);const Ie=new cn(xe,_t);Ie.position.z=.0095,ie.add(Ie);const rt=new cn(De,mt);rt.position.z=.011,ie.add(rt),be.add(ie),y.add(be),Pt.push({album:pe,root:be,sleeve:Pe,discGroup:ie,basePos:Ue,hitTarget:Pe}),W.push(Pe)});const Kt=new ZD,ft=new lt;let ut=null,Ze={x:0,y:0};const wt=pe=>{const ge=C.domElement.getBoundingClientRect();ft.x=(pe.clientX-ge.left)/ge.width*2-1,ft.y=-((pe.clientY-ge.top)/ge.height)*2+1},Ke=pe=>{wt(pe),Kt.setFromCamera(ft,D);const ge=Kt.intersectObjects(W,!1);if(ge.length>0){const nt=ge[0].object.userData.albumId;ut=nt,C.domElement.style.cursor="pointer";const ye=Pt.find(Ue=>Ue.album.id===nt);ye&&h({album:ye.album,x:pe.clientX,y:pe.clientY})}else ut!==null&&(ut=null,C.domElement.style.cursor="grab",h(null))},I=pe=>{Ze={x:pe.clientX,y:pe.clientY}},A=pe=>{if(Math.hypot(pe.clientX-Ze.x,pe.clientY-Ze.y)>6)return;wt(pe),Kt.setFromCamera(ft,D);const nt=Kt.intersectObjects(W,!1);if(nt.length>0){const ye=nt[0].object.userData.albumId;v.current(ye===d.current?null:ye)}else d.current!==null&&v.current(null)},Q=()=>{ut=null,h(null)};C.domElement.style.cursor="grab",C.domElement.addEventListener("pointermove",Ke),C.domElement.addEventListener("pointerdown",I),C.domElement.addEventListener("pointerup",A),C.domElement.addEventListener("pointerleave",Q);const me=()=>{if(!M)return;const pe=M.clientWidth||window.innerWidth,ge=M.clientHeight||window.innerHeight;D.aspect=pe/ge,D.updateProjectionMatrix(),C.setSize(pe,ge)};window.addEventListener("resize",me);const ve=new $D;let de=0;const He=()=>{de=requestAnimationFrame(He);const pe=Math.min(ve.getDelta(),.05),ge=1-Math.exp(-8*pe),nt=d.current,ye=m.current,Ue=g.current;Pt.forEach(be=>{const je=be.album.id===nt,Fe=be.album.id===ut,ct=ye.has(be.album.id),it=je?be.basePos.z+1.15:Fe?be.basePos.z+.34:ct?be.basePos.z:be.basePos.z-.28,_t=je?be.basePos.y+.14:Fe?be.basePos.y+.04:be.basePos.y,G=je?be.basePos.x-.12:be.basePos.x;be.root.position.x=Hr.lerp(be.root.position.x,G,ge),be.root.position.y=Hr.lerp(be.root.position.y,_t,ge),be.root.position.z=Hr.lerp(be.root.position.z,it,ge);const Pe=je?-.14:Fe?.08:0,ie=je?-.05:-.08;be.root.rotation.y=Hr.lerp(be.root.rotation.y,Pe,ge),be.root.rotation.x=Hr.lerp(be.root.rotation.x,ie,ge);const he=ct||je?1:.9;be.root.scale.setScalar(Hr.lerp(be.root.scale.x,he,ge));const Le=je?.56:0;be.discGroup.position.x=Hr.lerp(be.discGroup.position.x,Le,ge),je&&Ue&&(be.discGroup.rotation.z-=pe*2.4)}),x.current.active&&(D.position.lerp(x.current.pos,ge),w.target.lerp(x.current.target,ge),D.position.distanceTo(x.current.pos)<.03&&w.target.distanceTo(x.current.target)<.03&&(x.current.active=!1)),w.update(),C.render(y,D)};return He(),()=>{cancelAnimationFrame(de),window.removeEventListener("resize",me),w.removeEventListener("start",B),C.domElement.removeEventListener("pointermove",Ke),C.domElement.removeEventListener("pointerdown",I),C.domElement.removeEventListener("pointerup",A),C.domElement.removeEventListener("pointerleave",Q),w.dispose(),L.forEach(pe=>pe.dispose()),K.forEach(pe=>pe.dispose()),R.forEach(pe=>pe.dispose()),C.dispose(),C.domElement.parentNode===M&&M.removeChild(C.domElement)}},[n]),Ee.jsx("div",{ref:u,className:"relative h-full w-full select-none",children:c&&c.album.id!==t&&Ee.jsxs("div",{className:"pointer-events-none fixed z-20 -translate-x-1/2 -translate-y-full rounded-xl border border-white/15 bg-zinc-950/85 px-3 py-2 shadow-xl backdrop-blur-md",style:{left:c.x,top:c.y-16},children:[Ee.jsx("p",{className:"text-xs font-semibold text-white",children:c.album.title}),Ee.jsxs("p",{className:"text-[11px] text-zinc-400",children:[c.album.artist," • ",c.album.year]})]})})}function yL({album:n,previewData:e,isLoadingPreview:t,isPlaying:r,progress:o,onClose:l,onTogglePlay:u,onPrev:c,onNext:h}){return Ee.jsx(Y_,{mode:"wait",children:n&&Ee.jsxs(ja.aside,{initial:{opacity:0,x:40,scale:.98},animate:{opacity:1,x:0,scale:1},exit:{opacity:0,x:40,scale:.98},transition:{type:"spring",stiffness:320,damping:28},className:"fixed bottom-4 right-4 top-20 z-30 flex w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-white/12 bg-zinc-950/85 shadow-2xl backdrop-blur-xl sm:top-20",children:[Ee.jsxs("div",{className:"flex items-center justify-between border-b border-white/10 px-5 py-3.5",children:[Ee.jsxs("div",{className:"flex items-center gap-2",children:[Ee.jsx("span",{className:"h-2.5 w-2.5 rounded-full",style:{backgroundColor:n.accentColor}}),Ee.jsxs("span",{className:"font-mono text-xs uppercase tracking-wider text-zinc-400",children:[n.genre," • ",n.year]})]}),Ee.jsxs("div",{className:"flex items-center gap-1",children:[Ee.jsx("button",{type:"button",onClick:c,"aria-label":"Album sebelumnya",className:"rounded-lg p-1.5 text-zinc-400 transition hover:bg-white/10 hover:text-white",children:Ee.jsx(SA,{className:"h-4 w-4"})}),Ee.jsx("button",{type:"button",onClick:h,"aria-label":"Album berikutnya",className:"rounded-lg p-1.5 text-zinc-400 transition hover:bg-white/10 hover:text-white",children:Ee.jsx(MA,{className:"h-4 w-4"})}),Ee.jsx("button",{type:"button",onClick:l,"aria-label":"Tutup panel",className:"ml-1 rounded-lg p-1.5 text-zinc-400 transition hover:bg-white/10 hover:text-white",children:Ee.jsx(RA,{className:"h-4 w-4"})})]})]}),Ee.jsxs("div",{className:"flex-1 space-y-5 overflow-y-auto p-5",children:[Ee.jsxs("div",{className:"relative mx-auto flex w-56 items-center justify-center py-2",children:[Ee.jsx(ja.div,{animate:{x:r?34:18,rotate:r?360:0},transition:r?{x:{type:"spring",stiffness:200,damping:20},rotate:{repeat:1/0,duration:3,ease:"linear"}}:{type:"spring",stiffness:200,damping:20},className:"absolute right-0 flex h-40 w-40 items-center justify-center rounded-full border border-zinc-700/70 bg-gradient-to-br from-zinc-800 via-zinc-950 to-black shadow-xl",children:Ee.jsx("div",{className:"flex h-14 w-14 items-center justify-center rounded-full border border-black/40",style:{backgroundColor:n.accentColor},children:Ee.jsx("div",{className:"h-3 w-3 rounded-full bg-zinc-950"})})}),Ee.jsx("div",{className:"relative z-10 h-44 w-44 -translate-x-4 overflow-hidden rounded-xl border border-white/15 shadow-2xl",style:{background:`linear-gradient(135deg, ${n.backgroundColor}, ${n.accentColor}40)`},children:e!=null&&e.artworkUrl?Ee.jsx("img",{src:e.artworkUrl,alt:`${n.title} cover`,className:"h-full w-full object-cover"}):Ee.jsxs("div",{className:"flex h-full w-full flex-col justify-between p-4",children:[Ee.jsx(Ep,{className:"h-8 w-8 opacity-80",style:{color:n.accentColor}}),Ee.jsxs("div",{children:[Ee.jsx("p",{className:"text-[10px] font-semibold uppercase tracking-widest text-zinc-400",children:n.artist}),Ee.jsx("p",{className:"text-sm font-bold text-white leading-tight",children:n.title})]})]})})]}),Ee.jsxs("div",{className:"space-y-1.5",children:[Ee.jsx("h2",{className:"text-xl font-bold tracking-tight text-white",children:n.title}),Ee.jsx("p",{className:"text-sm font-medium text-zinc-400",children:n.artist}),Ee.jsxs("div",{className:"flex items-center gap-4 pt-1 text-xs text-zinc-400",children:[Ee.jsxs("span",{className:"inline-flex items-center gap-1 rounded-full bg-amber-400/10 px-2.5 py-0.5 font-medium text-amber-300",children:[Ee.jsx(AA,{className:"h-3.5 w-3.5 fill-amber-300 text-amber-300"}),n.rating.toFixed(1)]}),Ee.jsxs("span",{children:["Durasi ",n.duration]})]})]}),Ee.jsxs("div",{className:"rounded-xl border border-white/10 bg-white/[0.03] p-3.5",children:[Ee.jsxs("div",{className:"mb-2.5 flex items-center justify-between gap-3",children:[Ee.jsxs("div",{className:"min-w-0",children:[Ee.jsxs("p",{className:"flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-zinc-400",children:[Ee.jsx(CA,{className:"h-3.5 w-3.5 text-amber-400"}),"Track Favorit"]}),Ee.jsx("p",{className:"truncate text-sm font-semibold text-white",children:(e==null?void 0:e.trackName)??n.favoriteTrack})]}),Ee.jsx("button",{type:"button",onClick:u,disabled:t||!(e!=null&&e.previewUrl),className:"flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-400 text-zinc-950 shadow-lg transition hover:scale-105 hover:bg-amber-300 disabled:cursor-not-allowed disabled:bg-zinc-800 disabled:text-zinc-500","aria-label":r?"Pause preview":"Play preview",children:r?Ee.jsx(Mx,{className:"h-4 w-4 fill-current"}):Ee.jsx(Ex,{className:"ml-0.5 h-4 w-4 fill-current"})})]}),Ee.jsx("div",{className:"h-1.5 w-full overflow-hidden rounded-full bg-white/10",children:Ee.jsx("div",{className:"h-full rounded-full transition-all duration-150",style:{width:`${o}%`,backgroundColor:n.accentColor}})}),Ee.jsx("p",{className:"mt-2 text-[11px] text-zinc-500",children:t?"Mengambil preview 30 detik dari iTunes...":e!=null&&e.previewUrl?"Preview audio 30 detik (iTunes Search API)":"Preview audio tidak tersedia (mode offline)"})]}),Ee.jsxs("div",{className:"space-y-1.5",children:[Ee.jsx("h3",{className:"text-xs font-semibold uppercase tracking-wider text-zinc-400",children:"Catatan Kolektor"}),Ee.jsx("p",{className:"text-sm leading-relaxed text-zinc-300",children:n.notes})]})]})]},n.id)})}function xL({album:n,isPlaying:e,onTogglePlay:t,onStop:r,onFocusAlbum:o}){return Ee.jsx(Y_,{children:n&&Ee.jsxs(ja.div,{initial:{opacity:0,y:24},animate:{opacity:1,y:0},exit:{opacity:0,y:24},transition:{type:"spring",stiffness:340,damping:28},className:"fixed bottom-4 left-4 z-20 flex items-center gap-3 rounded-2xl border border-white/12 bg-zinc-950/85 px-3.5 py-2.5 shadow-2xl backdrop-blur-xl",children:[Ee.jsxs("button",{type:"button",onClick:o,className:"flex items-center gap-3 text-left",children:[Ee.jsx(ja.div,{animate:{rotate:e?360:0},transition:e?{repeat:1/0,duration:2.5,ease:"linear"}:{duration:.2},className:"flex h-9 w-9 items-center justify-center rounded-full bg-white/5",children:Ee.jsx(Ep,{className:"h-6 w-6",style:{color:n.accentColor}})}),Ee.jsxs("div",{className:"max-w-[160px]",children:[Ee.jsx("p",{className:"truncate text-xs font-semibold text-white",children:n.favoriteTrack}),Ee.jsxs("p",{className:"truncate text-[11px] text-zinc-400",children:[n.artist," — ",n.title]})]})]}),Ee.jsxs("div",{className:"flex items-center gap-1 pl-1",children:[Ee.jsx("button",{type:"button",onClick:t,"aria-label":e?"Pause":"Play",className:"rounded-lg bg-white/10 p-1.5 text-white transition hover:bg-white/20",children:e?Ee.jsx(Mx,{className:"h-3.5 w-3.5"}):Ee.jsx(Ex,{className:"h-3.5 w-3.5"})}),Ee.jsx("button",{type:"button",onClick:r,"aria-label":"Stop",className:"rounded-lg p-1.5 text-zinc-400 transition hover:bg-white/10 hover:text-white",children:Ee.jsx(wA,{className:"h-3.5 w-3.5"})})]})]})})}function SL(){const[n,e]=Me.useState("All"),[t,r]=Me.useState(""),[o,l]=Me.useState(null),[u,c]=Me.useState(0),h=Me.useRef(null),[d,m]=Me.useState(null),[g,v]=Me.useState(!1),[x,M]=Me.useState(!1),[E,S]=Me.useState(null),[y,D]=Me.useState(0),C=Me.useMemo(()=>Qi.find(L=>L.id===o)??null,[o]),w=Me.useMemo(()=>Qi.find(L=>L.id===E)??null,[E]),B=Me.useMemo(()=>{const L=t.trim().toLowerCase(),K=Qi.filter(X=>{const ae=n==="All"||X.genre===n,ce=!L||X.title.toLowerCase().includes(L)||X.artist.toLowerCase().includes(L)||X.favoriteTrack.toLowerCase().includes(L);return ae&&ce}).map(X=>X.id);return new Set(K)},[n,t]);Me.useEffect(()=>{const L=new Audio;L.volume=.65,h.current=L;const K=()=>{L.duration>0&&D(L.currentTime/L.duration*100)},X=()=>{M(!1),D(0)};return L.addEventListener("timeupdate",K),L.addEventListener("ended",X),()=>{L.pause(),L.removeEventListener("timeupdate",K),L.removeEventListener("ended",X)}},[]),Me.useEffect(()=>{if(!C){m(null),v(!1);return}const L=new AbortController;return v(!0),bA(C.itunesQuery,L.signal).then(K=>{L.signal.aborted||(m(K),v(!1))}).catch(()=>{L.signal.aborted||v(!1)}),()=>{L.abort()}},[C]);const F=Me.useCallback(()=>{const L=h.current;L&&(L.pause(),L.currentTime=0),M(!1),D(0),S(null)},[]),N=Me.useCallback(()=>{const L=h.current;if(L){if(C&&E===C.id){x?(L.pause(),M(!1)):L.src&&L.play().then(()=>M(!0)).catch(()=>M(!1));return}C&&(d!=null&&d.previewUrl)?(L.src=d.previewUrl,L.currentTime=0,D(0),S(C.id),L.play().then(()=>M(!0)).catch(()=>M(!1))):E&&!C&&(x?(L.pause(),M(!1)):L.src&&L.play().then(()=>M(!0)).catch(()=>M(!1)))}},[C,E,x,d]),O=Me.useCallback(L=>{L&&L!==E&&x&&F(),l(L)},[E,x,F]),b=Me.useCallback(L=>{if(!o)return;const K=Qi.findIndex(ae=>ae.id===o);if(K===-1)return;const X=(K+L+Qi.length)%Qi.length;O(Qi[X].id)},[o,O]);Me.useEffect(()=>{const L=K=>{const X=K.target;(X==null?void 0:X.tagName)==="INPUT"||(X==null?void 0:X.tagName)==="TEXTAREA"||(K.key==="Escape"&&o?l(null):K.key===" "&&(C||w)&&(K.preventDefault(),N()))};return window.addEventListener("keydown",L),()=>window.removeEventListener("keydown",L)},[o,C,w,N]);const R=!!C&&x&&E===(C==null?void 0:C.id);return Ee.jsxs("div",{className:"relative h-screen w-screen overflow-hidden bg-[#0e0d12]",children:[Ee.jsx(_L,{albums:Qi,matchingIds:B,selectedAlbumId:o,isPlaying:R,resetSignal:u,onSelectAlbum:O}),Ee.jsxs("header",{className:"pointer-events-none fixed inset-x-0 top-0 z-30 flex flex-wrap items-center justify-between gap-3 p-4",children:[Ee.jsxs("div",{className:"pointer-events-auto flex items-center gap-2.5 rounded-2xl border border-white/10 bg-zinc-950/75 px-3.5 py-2 backdrop-blur-xl",children:[Ee.jsx(Ep,{className:"h-5 w-5 text-amber-400"}),Ee.jsxs("div",{children:[Ee.jsxs("h1",{className:"text-sm font-bold tracking-tight text-white",children:["SPIN ",Ee.jsx("span",{className:"font-normal text-zinc-500",children:"//"})," 3D Vinyl Archive"]}),Ee.jsxs("p",{className:"text-[11px] text-zinc-400",children:[B.size," dari ",Qi.length," piringan hitam"]})]})]}),Ee.jsx("nav",{"aria-label":"Filter genre",className:"pointer-events-auto hidden items-center gap-1 rounded-2xl border border-white/10 bg-zinc-950/75 p-1 backdrop-blur-xl lg:flex",children:PA.map(L=>{const K=n===L;return Ee.jsxs("button",{type:"button",onClick:()=>e(L),className:`relative rounded-xl px-3 py-1.5 text-xs font-medium transition ${K?"text-zinc-950":"text-zinc-300 hover:text-white"}`,children:[K&&Ee.jsx(ja.span,{layoutId:"active-genre-pill",transition:{type:"spring",stiffness:380,damping:30},className:"absolute inset-0 -z-10 rounded-xl bg-amber-400"}),L]},L)})}),Ee.jsxs("div",{className:"pointer-events-auto flex items-center gap-2",children:[Ee.jsxs("div",{className:"relative",children:[Ee.jsx(TA,{className:"pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400"}),Ee.jsx("input",{type:"text",value:t,onChange:L=>r(L.target.value),placeholder:"Cari album / artis...",className:"w-40 rounded-xl border border-white/10 bg-zinc-950/75 py-2 pl-8 pr-3 text-xs text-white placeholder:text-zinc-500 backdrop-blur-xl focus:border-amber-400/60 focus:outline-none sm:w-52"})]}),Ee.jsxs("button",{type:"button",onClick:()=>{l(null),c(L=>L+1)},title:"Reset Kamera",className:"flex items-center gap-1.5 rounded-xl border border-white/10 bg-zinc-950/75 px-3 py-2 text-xs font-medium text-zinc-200 backdrop-blur-xl transition hover:border-white/25 hover:text-white",children:[Ee.jsx(EA,{className:"h-3.5 w-3.5"}),Ee.jsx("span",{className:"hidden sm:inline",children:"Reset View"})]})]})]}),!C&&!w&&Ee.jsx("div",{className:"pointer-events-none fixed bottom-5 left-1/2 z-10 -translate-x-1/2 rounded-full border border-white/10 bg-zinc-950/70 px-4 py-1.5 text-xs text-zinc-400 backdrop-blur-md",children:"Geser untuk memutar rak • Scroll untuk zoom • Klik album untuk memutar vinyl"}),Ee.jsx(yL,{album:C,previewData:d,isLoadingPreview:g,isPlaying:R,progress:(C==null?void 0:C.id)===E?y:0,onClose:()=>l(null),onTogglePlay:N,onPrev:()=>b(-1),onNext:()=>b(1)}),Ee.jsx(xL,{album:w,isPlaying:x,onTogglePlay:N,onStop:F,onFocusAlbum:()=>{w&&l(w.id)}})]})}jM.createRoot(document.getElementById("root")).render(Ee.jsx(Me.StrictMode,{children:Ee.jsx(SL,{})}));
