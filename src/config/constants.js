// src/config/constants.js —— 从 game.bundle.js 按清单逐字节迁出（Batch 3.3）
// 符号名保留 esbuild minify 原名：bundle 工作副本经 import 同名绑定引用，引用处零修改。
// [生成物] 本文件由迁移脚本生成，验收后将在 manifest 中标记 sealed=true 转为正式源码。
// 冻结基线 SHA-256: d8dfeac2332f8f4de53efdee8e31b34799dbd22863c8cac75e57828764db9848

import { X } from "../shared/helpers.js";

export const us = {r:0,b:0,g:0}; // rendering Immutable（推断）
export const ys = 4; // rendering Immutable（推断）
export const bs = [.125,.215,.35,.446,.526,.582]; // config Immutable（推断）
export const xs = 20; // rendering Immutable（推断）
export const Os = (1+Math.sqrt(5))/2; // config Immutable（推断）
export const ks = 1/Os; // config Immutable（推断）
export const Qs = []; // config Immutable（推断）
export const $s = []; // config Immutable（推断）
export const Xc = /(\w+)(\])?(\[|\.)?/g; // config Immutable（推断）
export const tl = 37297; // loaders Immutable（推断）
export const _l = /^[ \t]*#include +<([\w\d./]+)>/gm; // config Immutable（推断）
export const xl = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g; // config Immutable（推断）
export const ql = `void main() {
	gl_Position = vec4( position, 1.0 );
}`; // rendering Immutable（推断）
export const Jl = `uniform sampler2D shadow_pass;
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
}`; // loaders Immutable（推断）
export const Xl = {0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3}; // loaders Immutable（推断）
export const eu = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`; // loaders Immutable（推断）
export const tu = `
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

}`; // loaders Immutable（推断）
export const lu = `/a/`; // services Immutable（推断）
export const uu = `?8bdf499c15`; // services Immutable（推断）
export const _u = 12e3; // services Immutable（推断）
export const vu = 3; // services Immutable（推断）
export const Tu = `in vec3 position; out vec2 uv; void main(){ uv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`; // rendering Immutable（推断）
export const Eu = `precision highp float; precision highp sampler2D; in vec2 uv; out vec4 o;`; // loaders Immutable（推断）
export const Du = `${Eu} uniform sampler2D t; uniform vec2 px; uniform float cut;
vec3 s(vec2 d){ vec3 c = clamp(texture(t, uv + d * px).rgb, 0., 40.); if (cut > 0.) { float l = max(c.r, max(c.g, c.b)); c *= smoothstep(cut * .6, cut * 1.6, l); c /= 1. + max(c.r, max(c.g, c.b)) * .06; } return c; }
void main(){ vec3 a = s(vec2(0.)) * .125; a += (s(vec2(-1,-1)) + s(vec2(1,-1)) + s(vec2(-1,1)) + s(vec2(1,1))) * .125; a += (s(vec2(-2,-2)) + s(vec2(2,-2)) + s(vec2(-2,2)) + s(vec2(2,2))) * .03125; a += (s(vec2(0,-2)) + s(vec2(0,2)) + s(vec2(-2,0)) + s(vec2(2,0))) * .0625; o = vec4(a, 1.); }`; // loaders Immutable（推断）
export const Ou = `${Eu} uniform sampler2D t, b; uniform vec2 px; uniform float k;
void main(){ vec3 a = texture(t, uv).rgb * 4.; a += (texture(t, uv + vec2(px.x, 0.)).rgb + texture(t, uv - vec2(px.x, 0.)).rgb + texture(t, uv + vec2(0., px.y)).rgb + texture(t, uv - vec2(0., px.y)).rgb) * 2.; a += texture(t, uv + px).rgb + texture(t, uv - px).rgb + texture(t, uv + vec2(px.x, -px.y)).rgb + texture(t, uv + vec2(-px.x, px.y)).rgb; o = vec4(texture(b, uv).rgb + a / 16. * k, 1.); }`; // loaders Immutable（推断）
export const ku = `${Eu} uniform sampler2D t, b; uniform float time, split, dark, gain, warm, calm, raw; uniform vec2 size;
const mat3 I = mat3(.856627153315983,.137318972929847,.11189821299995,.0951212405381588,.761241990602591,.0767994186031903,.0482516061458583,.101439036467562,.811302368396859);
const mat3 O = mat3(1.1271005818144368,-.1413297634984383,-.14132976349843826,-.11060664309660323,1.157823702216272,-.11060664309660294,-.016493938717834573,-.016493938717834257,1.2519364065950405);
const mat3 A = mat3(.6274,.0691,.0164,.3293,.9195,.088,.0433,.0113,.8956), B = mat3(1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187);
vec3 curve(vec3 x){ vec3 a = x * x, b = a * a; return 15.5 * b * a - 40.14 * b * x + 31.96 * b - 6.868 * a * x + .4298 * a + .1191 * x - .00232; }
float hash(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec3 at(vec2 u){ return texture(t, u).rgb; }
void main(){
  vec2 c = uv - .5; float r = dot(c * vec2(1., size.y / size.x > 1.2 ? .8 : 1.), c), s = split * (.35 + r * 3.);
  vec3 h = split > .0001 ? vec3(at(uv - c * s).r, at(uv).g, at(uv + c * s).b) : at(uv);
  h += texture(b, uv).rgb * .055;
  h *= gain * mix(1., 1. - smoothstep(.10, .62, r) * .72, 1.) * (1. - dark); h *= mix(vec3(1.), vec3(1.10, .98, .84), warm);
  vec3 plain = max(h, 0.); h = I * (A * max(h, 0.)); h = clamp((log2(max(h, 1e-10)) + 12.47393) / 16.5, 0., 1.); h = curve(h);
  h = pow(max(h, 0.), vec3(1.22)) * 1.03; float l = dot(h, vec3(.2126, .7152, .0722)); h = l + (h - l) * 1.16;
  h = B * pow(max(O * h, 0.), vec3(2.2)); h = clamp(mix(h, plain, raw), 0., 1.);
  h = mix(12.92 * h, 1.055 * pow(max(h, 1e-5), vec3(1. / 2.4)) - .055, step(.0031308, h));
  h += (hash(gl_FragCoord.xy + fract(time) * 917.) - .5) * (.030 * (1. - calm) + .006) * (1. - l * .6);
  o = vec4(h, 1.); }`; // loaders Immutable（推断）
export const ju = {out:e=>1-(1-X(e))**3,in:e=>X(e)**3,both:e=>(e=X(e),e*e*(3-2*e)),back:e=>(e=X(e)-1,e*e*(2.7*e+1.7)+1)}; // loaders Immutable（推断）
export const Pu = -34.2; // loaders Immutable（推断）
export const Fu = 8; // loaders Immutable（推断）
export const Iu = 48; // loaders Immutable（推断）
export const Bu = -8.5; // loaders Immutable（推断）
export const Hu = 8; // config Immutable（推断）
export const Uu = 7; // config Immutable（推断）
export const Ku = .82; // rendering Immutable（推断）
export const qu = .034; // config Immutable（推断）
export const Ju = 3; // config Immutable（推断）
export const Yu = 104; // config Immutable（推断）
export const Xu = [[1,0,1],[.5,.13,.86],[.13,.5,.5],[0,1,0]]; // config Immutable（推断）
export const ed = 7.2; // gameplay Immutable（推断）
export const td = -.02; // gameplay Immutable（推断）
export const nd = 160; // config Immutable（推断）
export const rd = Pu+4.4; // gameplay Immutable（推断）
export const id = 5; // gameplay Immutable（推断）
export const sd = [2.6,.16,.05]; // gameplay Immutable（推断）
export const cd = [3.2,2.5,2.1]; // gameplay Immutable（推断）
export const ld = [1.1,.06,.03]; // gameplay Immutable（推断）
export const ud = [1.5,1.7,1.9]; // gameplay Immutable（推断）
export const hd = 17; // rendering Immutable（推断）
export const gd = .04; // rendering Immutable（推断）
export const vd = 2.15; // rendering Immutable（推断）
export const xd = 300; // rendering Immutable（推断）
export const Sd = 60; // rendering Immutable（推断）
export const Cd = 90; // rendering Immutable（推断）
export const wd = 420; // rendering Immutable（推断）
export const Td = .2; // rendering Immutable（推断）
export const Dd = {sake:{mat:`brown`,prof:[[0,0],[.36,0],[.42,.06],[.42,1.75],[.39,1.98],[.18,2.42],[.145,2.82],[.17,2.84],[.17,2.92],[0,2.92]]},soy:{mat:`glass`,prof:[[0,0],[.3,0],[.34,.05],[.34,1.15],[.14,1.55],[.12,1.75],[.15,1.77],[.15,1.95],[0,1.95]]},jar:{mat:`glaze`,prof:[[0,0],[.4,0],[.52,.16],[.56,.62],[.5,1.02],[.38,1.16],[.42,1.2],[.42,1.3],[.1,1.38],[.12,1.5],[0,1.52]]},radish:{mat:`radish`,solid:!0,prof:[[0,0],[.02,.01],[.035,.12],[.07,.32],[.13,.6],[.2,.95],[.262,1.35],[.3,1.8],[.318,2.3],[.32,2.75],[.305,3],[.27,3.14],[.21,3.22],[.12,3.26],[0,3.27]]},bowl:{mat:`white`,prof:[[0,.06],[.22,.06],[.24,0],[.28,0],[.29,.08],[.48,.26],[.62,.52],[.6,.53],[.45,.3],[.24,.13],[0,.12]]},cup:{mat:`blue`,prof:[[0,.05],[.2,.05],[.22,0],[.25,0],[.32,.1],[.36,.46],[.36,.8],[.33,.8],[.33,.46],[.28,.14],[0,.12]]},pot:{mat:`copper`,prof:[[0,0],[.6,0],[.64,.05],[.64,.86],[.69,.88],[.69,.92],[.62,.92],[.6,.1],[0,.08]]}}; // rendering Immutable（推断）
export const Od = [[`sake`,-3.2,-5.2],[`soy`,-3.9,-4.5],[`bowl`,3.1,-4.2,3],[`radish`,3.3,-8.4],[`cup`,-3.1,-8.1,2],[`jar`,-3.8,-9.6],[`pot`,3.3,-11.8],[`soy`,2.8,-13.4],[`sake`,-3.1,-13],[`bowl`,-3.4,-15.6,4],[`radish`,2.9,-16.4],[`radish`,3.6,-16],[`jar`,3.2,-19.2],[`cup`,-2.9,-18.8,3],[`sake`,-3.5,-20.9],[`pot`,-3.2,-23.2],[`bowl`,3.1,-22.6,5],[`soy`,2.9,-25.4],[`jar`,-3,-26.2],[`sake`,3.4,-27.2],[`radish`,-2.9,-28.2]]; // rendering Immutable（推断）
export const kd = -.5; // rendering Immutable（推断）
export const jd = .085; // loaders Immutable（推断）
export const Md = 9.3; // loaders Immutable（推断）
export const Nd = .06; // loaders Immutable（推断）
export const Pd = .55; // loaders Immutable（推断）
export const Fd = 1.12; // loaders Immutable（推断）
export const Id = 1.15; // loaders Immutable（推断）
export const Rd = {name:`run.mp3`,hit:59.9979,long:61,first:236/48e3}; // loaders Immutable（推断）
export const zd = {name:`title.mp3`,from:21.27,to:68.7468}; // loaders Immutable（推断）
export const Bd = .42; // audio Immutable（推断）
export const Vd = .2; // audio Immutable（推断）
export const Hd = .025; // audio Immutable（推断）
export const _f = `2026-12-f`; // services Immutable（推断）
export const vf = 36e5; // services Immutable（推断）
export const Pf = `由于设备运行缓慢、游戏进度变慢，本局不计入排行榜。`; // gameplay Immutable（推断）
export const Ff = `由于中途长时间暂停，本局不计入排行榜。`; // gameplay Immutable（推断）
export const If = `到达时的数据未送达，无法确认用时，本局不计入排行榜。`; // services Immutable（推断）
export const Np = {l:!1,r:!1,t:0}; // input Immutable（推断）
export const Lp = [``,`斩击变快了`,`厨师第二把刀`,`看不见的斩击。预判菜刀的位置`,`还要更快`,`整个厨房都开始切剁`]; // gameplay Immutable（推断）
export const im = `变成了美味的<br>味噌汤。`; // ui Immutable（推断）
export const fm = `尚未上榜。`; // ui Immutable（推断）
export const pm = `昵称所有人可见，请勿填写真实姓名。留空则为「无名」。`; // ui Immutable（推断）
export const mm = `50%剩余超过50%的局和需要验证真人操作的局，也会保存手指操作数据。`; // ui Immutable（推断）
export const Om = {n:0,name:``}; // ui Immutable（推断）
export const th = {goal:3.15,soup:2.5}; // gameplay Immutable（推断）
export const nh = 1; // gameplay Immutable（推断）

// 符号语义映射表（原始名 -> 推断语义名；AI 推断，非原始开发者命名；证据见 docs/analysis/）:
//   us     -> (待命名)  // rendering Immutable（推断） | const | 13B
//   ys     -> (待命名)  // rendering Immutable（推断） | const | 1B
//   bs     -> (待命名)  // config Immutable（推断） | const | 30B
//   xs     -> (待命名)  // rendering Immutable（推断） | const | 2B
//   Os     -> (待命名)  // config Immutable（推断） | const | 18B
//   ks     -> (待命名)  // config Immutable（推断） | const | 4B
//   Qs     -> (待命名)  // config Immutable（推断） | const | 2B
//   $s     -> (待命名)  // config Immutable（推断） | const | 2B
//   Xc     -> (待命名)  // config Immutable（推断） | const | 21B
//   tl     -> (待命名)  // loaders Immutable（推断） | const | 5B
//   _l     -> (待命名)  // config Immutable（推断） | const | 34B
//   xl     -> (待命名)  // config Immutable（推断） | const | 142B
//   ql     -> (待命名)  // rendering Immutable（推断） | const | 55B
//   Jl     -> (待命名)  // loaders Immutable（推断） | const | 1058B
//   Xl     -> (待命名)  // loaders Immutable（推断） | const | 33B
//   eu     -> (待命名)  // loaders Immutable（推断） | const | 58B
//   tu     -> (待命名)  // loaders Immutable（推断） | const | 381B
//   lu     -> (待命名)  // services Immutable（推断） | const | 5B
//   uu     -> (待命名)  // services Immutable（推断） | const | 13B
//   _u     -> (待命名)  // services Immutable（推断） | const | 4B
//   vu     -> (待命名)  // services Immutable（推断） | const | 1B
//   Tu     -> (待命名)  // rendering Immutable（推断） | const | 116B
//   Eu     -> (待命名)  // loaders Immutable（推断） | const | 75B
//   Du     -> (待命名)  // loaders Immutable（推断） | const | 574B
//   Ou     -> (待命名)  // loaders Immutable（推断） | const | 463B
//   ku     -> (待命名)  // loaders Immutable（推断） | const | 1851B
//   ju     -> (待命名)  // loaders Immutable（推断） | const | 102B
//   Pu     -> (待命名)  // loaders Immutable（推断） | const | 5B
//   Fu     -> (待命名)  // loaders Immutable（推断） | const | 1B
//   Iu     -> (待命名)  // loaders Immutable（推断） | const | 2B
//   Bu     -> (待命名)  // loaders Immutable（推断） | const | 4B
//   Hu     -> (待命名)  // config Immutable（推断） | const | 1B
//   Uu     -> (待命名)  // config Immutable（推断） | const | 1B
//   Ku     -> (待命名)  // rendering Immutable（推断） | const | 3B
//   qu     -> (待命名)  // config Immutable（推断） | const | 4B
//   Ju     -> (待命名)  // config Immutable（推断） | const | 1B
//   Yu     -> (待命名)  // config Immutable（推断） | const | 3B
//   Xu     -> (待命名)  // config Immutable（推断） | const | 42B
//   ed     -> (待命名)  // gameplay Immutable（推断） | const | 3B
//   td     -> (待命名)  // gameplay Immutable（推断） | const | 4B
//   nd     -> (待命名)  // config Immutable（推断） | const | 3B
//   rd     -> (待命名)  // gameplay Immutable（推断） | const | 6B
//   id     -> (待命名)  // gameplay Immutable（推断） | const | 1B
//   sd     -> (待命名)  // gameplay Immutable（推断） | const | 13B
//   cd     -> (待命名)  // gameplay Immutable（推断） | const | 13B
//   ld     -> (待命名)  // gameplay Immutable（推断） | const | 13B
//   ud     -> (待命名)  // gameplay Immutable（推断） | const | 13B
//   hd     -> (待命名)  // rendering Immutable（推断） | const | 2B
//   gd     -> (待命名)  // rendering Immutable（推断） | const | 3B
//   vd     -> (待命名)  // rendering Immutable（推断） | const | 4B
//   xd     -> (待命名)  // rendering Immutable（推断） | const | 3B
//   Sd     -> (待命名)  // rendering Immutable（推断） | const | 2B
//   Cd     -> (待命名)  // rendering Immutable（推断） | const | 2B
//   wd     -> (待命名)  // rendering Immutable（推断） | const | 3B
//   Td     -> (待命名)  // rendering Immutable（推断） | const | 2B
//   Dd     -> (待命名)  // rendering Immutable（推断） | const | 907B
//   Od     -> (待命名)  // rendering Immutable（推断） | const | 407B
//   kd     -> (待命名)  // rendering Immutable（推断） | const | 3B
//   jd     -> (待命名)  // loaders Immutable（推断） | const | 4B
//   Md     -> (待命名)  // loaders Immutable（推断） | const | 3B
//   Nd     -> (待命名)  // loaders Immutable（推断） | const | 3B
//   Pd     -> (待命名)  // loaders Immutable（推断） | const | 3B
//   Fd     -> (待命名)  // loaders Immutable（推断） | const | 4B
//   Id     -> (待命名)  // loaders Immutable（推断） | const | 4B
//   Rd     -> (待命名)  // loaders Immutable（推断） | const | 51B
//   zd     -> (待命名)  // loaders Immutable（推断） | const | 40B
//   Bd     -> (待命名)  // audio Immutable（推断） | const | 3B
//   Vd     -> (待命名)  // audio Immutable（推断） | const | 2B
//   Hd     -> (待命名)  // audio Immutable（推断） | const | 4B
//   _f     -> (待命名)  // services Immutable（推断） | const | 11B
//   vf     -> (待命名)  // services Immutable（推断） | const | 4B
//   Pf     -> (待命名)  // gameplay Immutable（推断） | const | 27B
//   Ff     -> (待命名)  // gameplay Immutable（推断） | const | 21B
//   If     -> (待命名)  // services Immutable（推断） | const | 28B
//   Np     -> (待命名)  // input Immutable（推断） | const | 15B
//   Lp     -> (待命名)  // gameplay Immutable（推断） | const | 57B
//   im     -> (待命名)  // ui Immutable（推断） | const | 16B
//   fm     -> (待命名)  // ui Immutable（推断） | const | 7B
//   pm     -> (待命名)  // ui Immutable（推断） | const | 28B
//   mm     -> (待命名)  // ui Immutable（推断） | const | 37B
//   Om     -> (待命名)  // ui Immutable（推断） | const | 13B
//   th     -> (待命名)  // gameplay Immutable（推断） | const | 20B
//   nh     -> (待命名)  // gameplay Immutable（推断） | const | 1B
