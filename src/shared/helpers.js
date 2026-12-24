// src/shared/helpers.js —— 从 game.bundle.js 按清单逐字节迁出（Batch 3.3）
// 符号名保留 esbuild minify 原名：bundle 工作副本经 import 同名绑定引用，引用处零修改。
// [生成物] 本文件由迁移脚本生成，验收后将在 manifest 中标记 sealed=true 转为正式源码。
// 冻结基线 SHA-256: d8dfeac2332f8f4de53efdee8e31b34799dbd22863c8cac75e57828764db9848

import { $s, Qs, xl } from "../config/constants.js";

export function ms(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n){let i=n.wireframe===!0,a=r[e.id];a===void 0&&(a={},r[e.id]=a);let o=a[t.id];o===void 0&&(o={},a[t.id]=o);let s=o[i];return s===void 0&&(s=f(c()),o[i]=s),s}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){w();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n)u(n[e].object),delete n[e];delete t[e]}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n)u(n[e].object),delete n[e];delete t[e]}delete r[e.id]}function C(e){for(let t in r){let n=r[t];if(n[e.id]===void 0)continue;let i=n[e.id];for(let e in i)u(i[e].object),delete i[e];delete n[e.id]}}function w(){T(),o=!0,a!==i&&(a=i,l(a.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:w,resetDefaultState:T,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}} // loaders PureFunction（推断）
export function hs(e,t,n){let r;function i(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=i,this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)},this.renderMultiDrawInstances=function(e,a,o,s){if(o===0)return;let c=t.get(`WEBGL_multi_draw`);if(c===null)for(let t=0;t<e.length;t++)i(e[t],a[t],s[t]);else{c.multiDrawArraysInstancedWEBGL(r,e,0,a,0,s,0,o);let t=0;for(let e=0;e<o;e++)t+=a[e]*s[e];n.update(t,r,1)}}} // rendering PureFunction（推断）
export function gs(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(console.warn(`THREE.WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=m>0,S=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,vertexTextures:x,maxSamples:S}} // rendering PureFunction（推断）
export function Fs(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)} // rendering PureFunction（推断）
export function zs(){return`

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
	`} // loaders PureFunction（推断）
export function Us(e,t,n){let r,i,a;function o(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))}this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=o,this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)},this.renderMultiDrawInstances=function(e,s,c,l){if(c===0)return;let u=t.get(`WEBGL_multi_draw`);if(u===null)for(let t=0;t<e.length;t++)o(e[t]/a,s[t],l[t]);else{u.multiDrawElementsInstancedWEBGL(r,s,0,i,e,0,l,0,c);let t=0;for(let e=0;e<c;e++)t+=s[e]*l[e];n.update(t,r,1)}}} // rendering PureFunction（推断）
export function Ws(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:console.error(`THREE.WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}} // loaders PureFunction（推断）
export function Ks(e,t,n,r){let i=new WeakMap;function a(a){let o=r.render.frame,c=a.geometry,l=t.get(a,c);if(i.get(l)!==o&&(t.update(l),i.set(l,o)),a.isInstancedMesh&&(a.hasEventListener(`dispose`,s)===!1&&a.addEventListener(`dispose`,s),i.get(a)!==o&&(n.update(a.instanceMatrix,e.ARRAY_BUFFER),a.instanceColor!==null&&n.update(a.instanceColor,e.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let e=a.skeleton;i.get(e)!==o&&(e.update(),i.set(e,o))}return l}function o(){i=new WeakMap}function s(e){let t=e.target;t.removeEventListener(`dispose`,s),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:a,dispose:o}} // rendering PureFunction（推断）
export const ec = new Float32Array(16); // rendering PureFunction（推断）
export const tc = new Float32Array(9); // gameplay PureFunction（推断）
export const nc = new Float32Array(4); // gameplay PureFunction（推断）
export function rc(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Qs[i];if(a===void 0&&(a=new Float32Array(i),Qs[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a} // rendering PureFunction（推断）
export function ic(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0} // rendering PureFunction（推断）
export function ac(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]} // rendering PureFunction（推断）
export function oc(e,t){let n=$s[t];n===void 0&&(n=new Int32Array(t),$s[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n} // gameplay PureFunction（推断）
export function sc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)} // gameplay PureFunction（推断）
export function cc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ic(n,t))return;e.uniform2fv(this.addr,t),ac(n,t)}} // gameplay PureFunction（推断）
export function lc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ic(n,t))return;e.uniform3fv(this.addr,t),ac(n,t)}} // gameplay PureFunction（推断）
export function uc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ic(n,t))return;e.uniform4fv(this.addr,t),ac(n,t)}} // gameplay PureFunction（推断）
export function dc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ic(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ac(n,t)}else{if(ic(n,r))return;nc.set(r),e.uniformMatrix2fv(this.addr,!1,nc),ac(n,r)}} // gameplay PureFunction（推断）
export function fc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ic(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ac(n,t)}else{if(ic(n,r))return;tc.set(r),e.uniformMatrix3fv(this.addr,!1,tc),ac(n,r)}} // gameplay PureFunction（推断）
export function pc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ic(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ac(n,t)}else{if(ic(n,r))return;ec.set(r),e.uniformMatrix4fv(this.addr,!1,ec),ac(n,r)}} // rendering PureFunction（推断）
export function mc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)} // gameplay PureFunction（推断）
export function hc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ic(n,t))return;e.uniform2iv(this.addr,t),ac(n,t)}} // gameplay PureFunction（推断）
export function gc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ic(n,t))return;e.uniform3iv(this.addr,t),ac(n,t)}} // gameplay PureFunction（推断）
export function _c(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ic(n,t))return;e.uniform4iv(this.addr,t),ac(n,t)}} // gameplay PureFunction（推断）
export function vc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)} // gameplay PureFunction（推断）
export function yc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ic(n,t))return;e.uniform2uiv(this.addr,t),ac(n,t)}} // gameplay PureFunction（推断）
export function bc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ic(n,t))return;e.uniform3uiv(this.addr,t),ac(n,t)}} // gameplay PureFunction（推断）
export function xc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ic(n,t))return;e.uniform4uiv(this.addr,t),ac(n,t)}} // gameplay PureFunction（推断）
export function Dc(e,t){e.uniform1fv(this.addr,t)} // gameplay PureFunction（推断）
export function Oc(e,t){let n=rc(t,this.size,2);e.uniform2fv(this.addr,n)} // gameplay PureFunction（推断）
export function kc(e,t){let n=rc(t,this.size,3);e.uniform3fv(this.addr,n)} // gameplay PureFunction（推断）
export function Ac(e,t){let n=rc(t,this.size,4);e.uniform4fv(this.addr,n)} // gameplay PureFunction（推断）
export function jc(e,t){let n=rc(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)} // gameplay PureFunction（推断）
export function Mc(e,t){let n=rc(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)} // gameplay PureFunction（推断）
export function Nc(e,t){let n=rc(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)} // rendering PureFunction（推断）
export function Pc(e,t){e.uniform1iv(this.addr,t)} // gameplay PureFunction（推断）
export function Fc(e,t){e.uniform2iv(this.addr,t)} // gameplay PureFunction（推断）
export function Ic(e,t){e.uniform3iv(this.addr,t)} // gameplay PureFunction（推断）
export function Lc(e,t){e.uniform4iv(this.addr,t)} // gameplay PureFunction（推断）
export function Rc(e,t){e.uniform1uiv(this.addr,t)} // gameplay PureFunction（推断）
export function zc(e,t){e.uniform2uiv(this.addr,t)} // gameplay PureFunction（推断）
export function Bc(e,t){e.uniform3uiv(this.addr,t)} // gameplay PureFunction（推断）
export function Vc(e,t){e.uniform4uiv(this.addr,t)} // gameplay PureFunction（推断）
export const Yc = class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}}; // gameplay PureFunction（推断）
export function Zc(e,t){e.seq.push(t),e.map[t.id]=t} // gameplay PureFunction（推断）
export function el(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r} // rendering PureFunction（推断）
export function rl(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)} // gameplay PureFunction（推断）
export function ol(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+rl(e.getShaderSource(t),r)}return i} // loaders PureFunction（推断）
export function cl(e,t){let n;switch(t){case 1:n=`Linear`;break;case 2:n=`Reinhard`;break;case 3:n=`Cineon`;break;case 4:n=`ACESFilmic`;break;case 6:n=`AgX`;break;case 7:n=`Neutral`;break;case 5:n=`Custom`;break;default:console.warn(`THREE.WebGLProgram: Unsupported toneMapping:`,t),n=`Linear`}return`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`} // loaders PureFunction（推断）
export function dl(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ml).join(`
`)} // loaders PureFunction（推断）
export function fl(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)} // loaders PureFunction（推断）
export function pl(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n} // loaders PureFunction（推断）
export function ml(e){return e!==``} // loaders PureFunction（推断）
export function hl(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)} // loaders PureFunction（推断）
export function gl(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)} // loaders PureFunction（推断）
export const yl = new Map; // rendering PureFunction（推断）
export function Sl(e){return e.replace(xl,Cl)} // loaders PureFunction（推断）
export function Cl(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i} // loaders PureFunction（推断）
export function wl(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t} // loaders PureFunction（推断）
export function Tl(e){let t=`SHADOWMAP_TYPE_BASIC`;return e.shadowMapType===1?t=`SHADOWMAP_TYPE_PCF`:e.shadowMapType===2?t=`SHADOWMAP_TYPE_PCF_SOFT`:e.shadowMapType===3&&(t=`SHADOWMAP_TYPE_VSM`),t} // loaders PureFunction（推断）
export function El(e){let t=`ENVMAP_TYPE_CUBE`;if(e.envMap)switch(e.envMapMode){case 301:case 302:t=`ENVMAP_TYPE_CUBE`;break;case 306:t=`ENVMAP_TYPE_CUBE_UV`}return t} // loaders PureFunction（推断）
export function Dl(e){let t=`ENVMAP_MODE_REFLECTION`;if(e.envMap)switch(e.envMapMode){case 302:t=`ENVMAP_MODE_REFRACTION`}return t} // loaders PureFunction（推断）
export function Ol(e){let t=`ENVMAP_BLENDING_NONE`;if(e.envMap)switch(e.combine){case 0:t=`ENVMAP_BLENDING_MULTIPLY`;break;case 1:t=`ENVMAP_BLENDING_MIX`;break;case 2:t=`ENVMAP_BLENDING_ADD`}return t} // loaders PureFunction（推断）
export function kl(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}} // loaders PureFunction（推断）
export function Fl(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}} // rendering PureFunction（推断）
export function Il(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.z===t.z?e.id-t.id:e.z-t.z:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder} // gameplay PureFunction（推断）
export function Ll(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder} // gameplay PureFunction（推断）
export function Rl(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(n,r,i,a,o,s){let c=e[t];return c===void 0?(c={id:n.id,object:n,geometry:r,material:i,groupOrder:a,renderOrder:n.renderOrder,z:o,group:s},e[t]=c):(c.id=n.id,c.object=n,c.geometry=r,c.material=i,c.groupOrder=a,c.renderOrder=n.renderOrder,c.z=o,c.group=s),t++,c}function s(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.push(u):a.transparent===!0?i.push(u):n.push(u)}function c(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function l(e,t){n.length>1&&n.sort(e||Il),r.length>1&&r.sort(t||Ll),i.length>1&&i.sort(t||Ll)}function u(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:s,unshift:c,finish:u,sort:l}} // gameplay PureFunction（推断）
export function zl(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Rl,e.set(t,[i])):n>=r.length?(i=new Rl,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}} // rendering PureFunction（推断）
export function Ul(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map} // rendering PureFunction（推断）
export function su(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(m(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return console.error(`THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(p(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=h(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=h(i[e]),a=n%16,o=a%r.boundary,s=a+o;n+=o,s!==0&&16-s<r.storage&&(n+=16-s),t.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=r.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?console.warn(`THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.`):console.warn(`THREE.WebGLRenderer: Unsupported uniform value type.`,e),t}function g(t){let n=t.target;n.removeEventListener(`dispose`,g);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:_}} // rendering PureFunction（推断）
export const X = (e,t=0,n=1)=>Math.max(t,Math.min(n,e)); // loaders PureFunction（推断）
export const Mu = (e,t,n)=>e+(t-e)*n; // loaders PureFunction（推断）
export const Nu = (e,t,n,r)=>t+(e-t)*Math.exp(-n*r); // loaders PureFunction（推断）
export const Vu = (e,t,n)=>{e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <lights_fragment_begin>`,`#include <lights_fragment_begin>
  #if NUM_DIR_LIGHTS > 0
  { float w = dot(normal, directionalLights[0].direction); float b = smoothstep(-.45, .55, w) * (1. - smoothstep(.15, .95, w)); reflectedLight.directDiffuse += directionalLights[0].color * b * ${n.toFixed(3)} * vec3(${t}) * diffuseColor.rgb; }
  #endif
  { float f = pow(1. - saturate(dot(normal, geometryViewDir)), 2.6); reflectedLight.directDiffuse += f * ${(n*.3).toFixed(3)} * vec3(${t}) * diffuseColor.rgb * ambientLightColor; }`)},e.customProgramCacheKey=()=>`soft`+t+n}; // loaders PureFunction（推断）
export const ad = (e,t)=>(e.d-e.n[1]*t)/e.n[0]; // gameplay PureFunction（推断）
export function yd(e){let t=0,n=0;for(let r=0;r<e.length;r++){let[i,a]=e[r],[o,s]=e[(r+1)%e.length],c=i*s-o*a;t+=c,n+=c*(i*i+i*o+o*o+a*a+a*s+s*s)}return t?n/t/6:0} // gameplay PureFunction（推断）
export const af = e=>(Math.floor(e/10)/10).toFixed(1); // ui PureFunction（推断）
export const of = e=>e.length?String(e.sort((e,t)=>e-t)[e.length>>1]):`—`; // gameplay PureFunction（推断）
export const cf = e=>`${e.from?`练习 `:``}${e.won?`剩余 ${af(e.left)}%`:`${Math.floor(e.cm)}cm，变成了味噌汤`}　被击中 ${e.count.map(e=>e.waves?e.hits:`–`).join(`・`)}　每秒${Math.round(e.fps)}枚`; // ui PureFunction（推断）
export const lf = e=>Math.min(4.5,1.1+e*34); // gameplay PureFunction（推断）
export function uf(e){let t=``,n=0,r=()=>{n&&=(t+=n.toString(36)+`z.`,0)};for(let i of e)i===0?n++:(r(),t+=(i<0?`-`:``)+Math.abs(i).toString(35)+`.`);return r(),t} // gameplay PureFunction（推断）
export function zf(e,t){if(typeof e.animate!=`function`)throw Error(`no animate`);let n=[...e.children];if(n.length<2)throw Error(`no words`);let r=e.parentElement,i=r.getBoundingClientRect(),a=e.getBoundingClientRect(),o=parseFloat(getComputedStyle(e).fontSize)||40,s=document.createRange();s.selectNodeContents(n[1]);let c=s.getBoundingClientRect(),l={l:c.left-a.left,t:c.top-a.top,r:c.right-a.left,b:c.bottom-a.top},u={x:(l.l+l.r)/2,y:(l.t+l.b)/2},d=-Math.cos(Math.PI/3),f=Math.sin(Math.PI/3),p=-f,m=d,h=4*(a.width+a.height)+400,g=(e,t)=>[u.x+d*e+p*t,u.y+f*e+m*t],_=e=>`polygon(${[[-h,0],[h,0],[h,e*h],[-h,e*h]].map(([e,t])=>g(e,t).map(e=>e.toFixed(1)+`px`).join(` `)).join(`,`)})`,v=r.querySelector(`.act`);r.classList.add(`cut`),e.style.visibility=`hidden`,v&&(v.inert=!0);let y=t=>{let n=e.cloneNode(!0);return n.setAttribute(`aria-hidden`,`true`),n.style.visibility=``,n.children[t].style.visibility=`hidden`,e.after(n),n},b=y(1),x=[1,-1].map(e=>{let t=y(0);return t.style.clipPath=_(e),t}),S=-1/0,C=1/0;for(let[e,t,n,r]of[[u.x,d,l.l,l.r],[u.y,f,l.t,l.b]])if(Math.abs(t)>1e-6){let i=(n-e)/t,a=(r-e)/t;S=Math.max(S,Math.min(i,a)),C=Math.min(C,Math.max(i,a))}C>S||(S=-o,C=o);let w=document.createRange();w.selectNodeContents(n[0]);let T=w.getBoundingClientRect().bottom-a.top+.15*o;S=Math.max(S-.45*o,(T-u.y)/f),C+=.45*o;let E=document.createElement(`i`),[D,O]=g(S,0),k=`rotate(${Math.atan2(f,d).toFixed(4)}rad)`;E.className=`slash`,E.setAttribute(`aria-hidden`,`true`);let A=Math.max(2,o*.04);E.style.cssText=`left:${(a.left-i.left+D).toFixed(1)}px;top:${(a.top-i.top+O).toFixed(1)}px;width:${(C-S).toFixed(1)}px;height:${A.toFixed(1)}px;margin-top:${(-A/2).toFixed(1)}px;transform:${k} scaleX(0)`,r.append(E);let j=(e,t,n)=>e.animate(t,{duration:n,fill:`forwards`}),ee=1.4,M=.5*o,te=(e,t,n)=>`translate(${(d*t*e+p*n*e).toFixed(2)}px,${(f*t*e+m*n*e).toFixed(2)}px)`,ne=t?[j(E,[{transform:`${k} scaleX(1)`,opacity:0},{transform:`${k} scaleX(1)`,opacity:1,offset:.2},{transform:`${k} scaleX(1)`,opacity:0}],420),...[b,...x].map(e=>j(e,[{opacity:1},{opacity:1,offset:.35},{opacity:0}],600))]:[j(E,[{transform:`${k} scaleX(0)`,opacity:1,easing:`cubic-bezier(.15,.7,.3,1)`},{transform:`${k} scaleX(1)`,opacity:1,offset:.22,easing:`ease-in`},{transform:`${k} scaleX(1) scaleY(.35)`,opacity:0}],400),j(x[0],[{transform:`none`,opacity:1},{transform:te(1,0,ee),opacity:1,offset:.26,easing:`cubic-bezier(.55,0,.85,.45)`},{transform:te(1,M*.45,ee*1.6),opacity:.8,offset:.66},{transform:te(1,M,ee*2.2),opacity:0}],610),j(x[1],[{transform:`none`,opacity:1},{transform:te(-1,0,ee),opacity:1,offset:.26},{transform:te(-1,.03*o,ee*1.4),opacity:.9,offset:.62},{transform:te(-1,.06*o,ee*1.6),opacity:0}],610),j(b,[{opacity:1},{opacity:1,offset:.7},{opacity:0}],610)],re=()=>{for(let e of ne)e.finish()};addEventListener(`resize`,re);let ie=!1;return{undo(){if(!ie){ie=!0,removeEventListener(`resize`,re);for(let e of ne)e.cancel();E.remove();for(let e of[b,...x])e.remove();e.style.visibility=``,r.classList.remove(`cut`,`wait`),v&&(v.inert=!1)}}}} // ui PureFunction（推断）
export const Z = e=>document.querySelector(e); // ui PureFunction（推断）
export const rp = Z(`#stage`); // input PureFunction（推断）
export const ip = Z(`#say`); // gameplay PureFunction（推断）
export const ap = Z(`#hint`); // input PureFunction（推断）
export const op = Z(`#hud`); // gameplay PureFunction（推断）
export const sp = Z(`#title`); // ui PureFunction（推断）
export const cp = Z(`#result`); // ui PureFunction（推断）
export const lp = Z(`#resume`); // input PureFunction（推断）
export const up = Z(`#book`); // ui PureFunction（推断）
export const dp = Z(`#rank`); // ui PureFunction（推断）
export const fp = Z(`#load`); // gameplay PureFunction（推断）
export const mp = e=>{fp.remove(),ip.textContent=e,ip.className=`on`,sp.hidden=!0}; // ui PureFunction（推断）
export const Mp = new Map; // input PureFunction（推断）
export const Pp = ()=>up.open||dp.open; // input PureFunction（推断）
export const qp = e=>new Promise(t=>setTimeout(t,e)); // gameplay PureFunction（推断）
export const Jp = matchMedia(`(prefers-reduced-motion: reduce)`); // gameplay PureFunction（推断）
export const em = Z(`#left b`); // gameplay PureFunction（推断）
export const tm = Z(`#cm b`); // gameplay PureFunction（推断）
export const nm = Z(`#road i`); // gameplay PureFunction（推断）
export const Wm = Z(`#todo`); // ui PureFunction（推断）
export const ah = Z(`#load b`); // gameplay PureFunction（推断）
export const oh = Z(`#load p`); // gameplay PureFunction（推断）

// 符号语义映射表（原始名 -> 推断语义名；AI 推断，非原始开发者命名；证据见 docs/analysis/）:
//   ms     -> (待命名)  // loaders PureFunction（推断） | function | 4320B
//   hs     -> (待命名)  // rendering PureFunction（推断） | function | 647B
//   gs     -> (待命名)  // rendering PureFunction（推断） | function | 1864B
//   Fs     -> (待命名)  // rendering PureFunction（推断） | function | 70B
//   zs     -> (待命名)  // loaders PureFunction（推断） | function | 1035B
//   Us     -> (待命名)  // rendering PureFunction（推断） | function | 729B
//   Ws     -> (待命名)  // loaders PureFunction（推断） | function | 513B
//   Ks     -> (待命名)  // rendering PureFunction（推断） | function | 643B
//   ec     -> (待命名)  // rendering PureFunction（推断） | const | 20B
//   tc     -> (待命名)  // gameplay PureFunction（推断） | const | 19B
//   nc     -> (待命名)  // gameplay PureFunction（推断） | const | 19B
//   rc     -> (待命名)  // rendering PureFunction（推断） | function | 197B
//   ic     -> (待命名)  // rendering PureFunction（推断） | function | 113B
//   ac     -> (待命名)  // rendering PureFunction（推断） | function | 58B
//   oc     -> (待命名)  // gameplay PureFunction（推断） | function | 131B
//   sc     -> (待命名)  // gameplay PureFunction（推断） | function | 78B
//   cc     -> (待命名)  // gameplay PureFunction（推断） | function | 185B
//   lc     -> (待命名)  // gameplay PureFunction（推断） | function | 333B
//   uc     -> (待命名)  // gameplay PureFunction（推断） | function | 235B
//   dc     -> (待命名)  // gameplay PureFunction（推断） | function | 201B
//   fc     -> (待命名)  // gameplay PureFunction（推断） | function | 201B
//   pc     -> (待命名)  // rendering PureFunction（推断） | function | 201B
//   mc     -> (待命名)  // gameplay PureFunction（推断） | function | 78B
//   hc     -> (待命名)  // gameplay PureFunction（推断） | function | 185B
//   gc     -> (待命名)  // gameplay PureFunction（推断） | function | 210B
//   _c     -> (待命名)  // gameplay PureFunction（推断） | function | 235B
//   vc     -> (待命名)  // gameplay PureFunction（推断） | function | 79B
//   yc     -> (待命名)  // gameplay PureFunction（推断） | function | 187B
//   bc     -> (待命名)  // gameplay PureFunction（推断） | function | 212B
//   xc     -> (待命名)  // gameplay PureFunction（推断） | function | 237B
//   Dc     -> (待命名)  // gameplay PureFunction（推断） | function | 43B
//   Oc     -> (待命名)  // gameplay PureFunction（推断） | function | 67B
//   kc     -> (待命名)  // gameplay PureFunction（推断） | function | 67B
//   Ac     -> (待命名)  // gameplay PureFunction（推断） | function | 67B
//   jc     -> (待命名)  // gameplay PureFunction（推断） | function | 76B
//   Mc     -> (待命名)  // gameplay PureFunction（推断） | function | 76B
//   Nc     -> (待命名)  // rendering PureFunction（推断） | function | 77B
//   Pc     -> (待命名)  // gameplay PureFunction（推断） | function | 43B
//   Fc     -> (待命名)  // gameplay PureFunction（推断） | function | 43B
//   Ic     -> (待命名)  // gameplay PureFunction（推断） | function | 43B
//   Lc     -> (待命名)  // gameplay PureFunction（推断） | function | 43B
//   Rc     -> (待命名)  // gameplay PureFunction（推断） | function | 44B
//   zc     -> (待命名)  // gameplay PureFunction（推断） | function | 44B
//   Bc     -> (待命名)  // gameplay PureFunction（推断） | function | 44B
//   Vc     -> (待命名)  // gameplay PureFunction（推断） | function | 44B
//   Yc     -> (待命名)  // gameplay PureFunction（推断） | const | 157B
//   Zc     -> (待命名)  // gameplay PureFunction（推断） | function | 45B
//   el     -> (待命名)  // rendering PureFunction（推断） | function | 91B
//   rl     -> (待命名)  // gameplay PureFunction（推断） | function | 175B
//   ol     -> (待命名)  // loaders PureFunction（推断） | function | 254B
//   cl     -> (待命名)  // loaders PureFunction（推断） | function | 358B
//   dl     -> (待命名)  // loaders PureFunction（推断） | function | 193B
//   fl     -> (待命名)  // loaders PureFunction（推断） | function | 105B
//   pl     -> (待命名)  // loaders PureFunction（推断） | function | 300B
//   ml     -> (待命名)  // loaders PureFunction（推断） | function | 29B
//   hl     -> (待命名)  // loaders PureFunction（推断） | function | 665B
//   gl     -> (待命名)  // loaders PureFunction（推断） | function | 154B
//   yl     -> (待命名)  // rendering PureFunction（推断） | const | 7B
//   Sl     -> (待命名)  // loaders PureFunction（推断） | function | 39B
//   Cl     -> (待命名)  // loaders PureFunction（推断） | function | 154B
//   wl     -> (待命名)  // loaders PureFunction（推断） | function | 864B
//   Tl     -> (待命名)  // loaders PureFunction（推断） | function | 190B
//   El     -> (待命名)  // loaders PureFunction（推断） | function | 160B
//   Dl     -> (待命名)  // loaders PureFunction（推断） | function | 124B
//   Ol     -> (待命名)  // loaders PureFunction（推断） | function | 193B
//   kl     -> (待命名)  // loaders PureFunction（推断） | function | 160B
//   Fl     -> (待命名)  // rendering PureFunction（推断） | function | 263B
//   Il     -> (待命名)  // gameplay PureFunction（推断） | function | 222B
//   Ll     -> (待命名)  // gameplay PureFunction（推断） | function | 164B
//   Rl     -> (待命名)  // gameplay PureFunction（推断） | function | 920B
//   zl     -> (待命名)  // rendering PureFunction（推断） | function | 200B
//   Ul     -> (待命名)  // rendering PureFunction（推断） | function | 79B
//   su     -> (待命名)  // rendering PureFunction（推断） | function | 3142B
//   X      -> (待命名)  // loaders PureFunction（推断） | const | 38B
//   Mu     -> (待命名)  // loaders PureFunction（推断） | const | 18B
//   Nu     -> (待命名)  // loaders PureFunction（推断） | const | 33B
//   Vu     -> (待命名)  // loaders PureFunction（推断） | const | 644B
//   ad     -> (待命名)  // gameplay PureFunction（推断） | const | 28B
//   yd     -> (待命名)  // gameplay PureFunction（推断） | function | 156B
//   af     -> formatTofuPercent  // ui PureFunction（推断） | const | 35B
//   of     -> formatMedian  // gameplay PureFunction（推断） | const | 55B
//   cf     -> buildRunSummaryLine  // ui PureFunction（推断） | const | 158B
//   lf     -> inputRepeatAccel  // gameplay PureFunction（推断） | const | 25B
//   uf     -> encodeMoveLog  // gameplay PureFunction（推断） | function | 156B
//   zf     -> (待命名)  // ui PureFunction（推断） | function | 3029B
//   Z      -> querySelector  // ui PureFunction（推断） | const | 28B
//   rp     -> stageEl  // input PureFunction（推断） | const | 11B
//   ip     -> sayEl  // gameplay PureFunction（推断） | const | 9B
//   ap     -> hintEl  // input PureFunction（推断） | const | 10B
//   op     -> hudEl  // gameplay PureFunction（推断） | const | 9B
//   sp     -> titleEl  // ui PureFunction（推断） | const | 11B
//   cp     -> resultEl  // ui PureFunction（推断） | const | 12B
//   lp     -> resumeEl  // input PureFunction（推断） | const | 12B
//   up     -> bookEl  // ui PureFunction（推断） | const | 10B
//   dp     -> rankEl  // ui PureFunction（推断） | const | 10B
//   fp     -> loadEl  // gameplay PureFunction（推断） | const | 10B
//   mp     -> showFatalLoadError  // ui PureFunction（推断） | const | 64B
//   Mp     -> (待命名)  // input PureFunction（推断） | const | 7B
//   Pp     -> isAnyDialogOpen  // input PureFunction（推断） | const | 20B
//   qp     -> sleepPromise  // gameplay PureFunction（推断） | const | 34B
//   Jp     -> (待命名)  // gameplay PureFunction（推断） | const | 46B
//   em     -> (待命名)  // gameplay PureFunction（推断） | const | 12B
//   tm     -> (待命名)  // gameplay PureFunction（推断） | const | 10B
//   nm     -> (待命名)  // gameplay PureFunction（推断） | const | 12B
//   Wm     -> (待命名)  // ui PureFunction（推断） | const | 10B
//   ah     -> (待命名)  // gameplay PureFunction（推断） | const | 12B
//   oh     -> (待命名)  // gameplay PureFunction（推断） | const | 12B
