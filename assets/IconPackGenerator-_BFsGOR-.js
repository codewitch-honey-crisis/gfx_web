import{j as e,r as C}from"./main-CSQ1pSuf.js";import{t as V,g as Y,e as ie,b as re,c as ae,d as ce,a as oe,i as te,s as Z}from"./CGen-DINzAzCE.js";import{F as le,G as he}from"./GeneratedCode-Dm99P_Eo.js";const de=(n,t,s)=>{const i=[];if(!t||t.length===0){for(const r of n)(!s||!s.includes(r.index))&&i.push(r);return i}for(const r of n)r.name&&(r.name.includes(t)||r.search.includes(`${t} `))&&(!s||!s.includes(r.index))&&i.push(r);return i},ge=(n,t)=>{const s=[];if(t)for(const i of t)s.push(n[i]);return s},ue=(n,t)=>{const s=Math.pow(2,t)-1,i=new DataView(n),r=t/8;let b=Math.ceil(i.byteLength/4*r);const g=new Uint8ClampedArray(b);let u=0,a=0,w=0;for(let p=0;p<i.byteLength;p+=4){const m=i.getUint8(p+3);if(t===8){g[u++]=m;continue}const $=m/255,f=Math.round(s*$);switch(t){case 1:{a<<=1,a|=f,++w===8&&(w=0,g[u++]=a,a=0);continue}case 2:{a<<=2,a|=f,(w+=2)===8&&(w=0,g[u++]=a,a=0);continue}case 4:{a<<=4,a|=f,(w+=4)===8&&(w=0,g[u++]=a,a=0);continue}}throw new Error("Unsupported bit depth")}return w>0&&(g[u]=a<<8-w),g.buffer},fe=(n,t,s,i,r,b)=>new Promise((g,u)=>{let a=1;i&&i>0&&t>i&&(a=i/t),r&&r>0&&s*a>r&&(a=r/s);const p=new TextEncoder().encode(n),m=new Blob([p.buffer],{type:"image/svg+xml"}),$=URL.createObjectURL(m),f=new Image(Math.ceil(t*a),Math.ceil(s*a)),y=document.createElement("canvas");y.width=Math.ceil(t*a),y.height=Math.ceil(s*a);const k=y.getContext("2d");f.onload=()=>{k.drawImage(f,0,0);const S=k.getImageData(0,0,Math.ceil(t*a),Math.ceil(s*a));URL.revokeObjectURL($),g({width:Math.ceil(t*a),height:Math.ceil(s*a),bitmap:ue(S.data.buffer,b)})},f.onerror=()=>{URL.revokeObjectURL($),u("Unable to load image")},f.src=$}),X=(n,t,s)=>{if(s&&s>0){const i=s/n.height;return{width:Math.ceil(n.width*i),height:s,scale:i}}else if(t&&t>0){const i=t/n.width;return{width:t,height:Math.ceil(n.height*i),scale:i}}else throw new Error("clampWidth or clampHeight must be specified")},xe=(n,t,s,i,r)=>{let b=0;for(let g=0;g<t.length;++g){const u=n[t[g]];!r&&!i&&(i=32);const a=X(u,r,i);b+=Math.ceil(a.width*a.height*s/8)}return b},pe=n=>{const t=n.clampWidth,s=!t&&!n.clampHeight?32:n.clampHeight,i=X(n.icon,t,s);return e.jsxs("label",{className:"iconBox",children:[e.jsx("input",{type:"checkbox",checked:n.checked,onChange:n.onChange}),e.jsx("span",{dangerouslySetInnerHTML:{__html:n.icon.svg},style:{width:`${i.width}px`,height:`${i.height}px`}}),e.jsx("span",{children:n.icon.label})]})},me=(n,t)=>{let s=1,i=t;for(;n.has(i);)i=`${t}${++s}`;return n.set(i,i),i},ne=async n=>{const{icons:t,selected:s,fileName:i,bitDepth:r,clampWidth:b,outputType:g,arduino:u,preview:a}=n;let{clampHeight:w}=n;!(w>0)&&!(b>0)&&(w=32);const p=te(g),m=g==="GFX3",$=!(r>0),f=V(i),y=f.toUpperCase(),k=new Map;if(m)for(const l of["bit_depth","height","width","initialize"])k.set(`${f}_${l}`,!0);const S=s.map(l=>{const d=t[l];return{icon:d,dim:X(d,b,w),id:me(k,V(`${i}_${d.name}`))}});let c="";u&&!m&&(c+=`#include <Arduino.h>\r
`),c+=`#include <stdint.h>\r
`,p&&(c+=`#include <stddef.h>\r
`,$?(c+=`#include "gfx_core.hpp"\r
#include "gfx_positioning.hpp"\r
`,m&&(c+=`#include "gfx_svg_image.hpp"\r
`)):c+=`#include "gfx_pixel.hpp"\r
#include "gfx_bitmap.hpp"\r
`),c+=`\r
`;const O=(l,d,h)=>p?`static const ${l} ${f}_${d} = ${h};\r
`:`#define ${y}_${d.toUpperCase()} ${h}\r
`;$||(c+=O("size_t","bit_depth",r)),c+=w>0?O("uint16_t","height",w):O("uint16_t","width",b),c+=`\r
`;const T=`gfx::${m&&u?"progmem_bitmap":"const_bitmap"}<gfx::alpha_pixel<${r}>>`;m&&$&&(c+=`/// @brief Gets the icons in this file ready to draw. Call it before you use them\r
`,c+=`/// @param alloc where they take memory from, now and when they're drawn. It must outlive them\r
`,c+=`/// @return gfx::gfx_result::success, or what went wrong\r
`,c+=`gfx::gfx_result ${f}_initialize(gfx::allocator& alloc = gfx::default_allocator());\r
`);for(const{icon:l,dim:d,id:h}of S){if(p)$&&(c+=`/// @brief "${l.label}" dimensions\r
`,c+=m?`constexpr gfx::size16 ${h}_dimensions(${l.width}, ${l.height});\r
`:`static const gfx::sizef ${h}_dimensions(${l.width},${l.height});\r
`,c+=`/// @brief "${l.label}" scaled dimensions\r
`,c+=m?`constexpr gfx::size16 ${h}_scaled_dimensions(${d.width}, ${d.height});\r
`:`static const gfx::size16 ${h}_scaled_dimensions(${d.width},${d.height});\r
`,c+=`/// @brief "${l.label}" target scale\r
`,c+=`static const float ${h}_scale = ${d.scale};\r
`);else{const o=h.toUpperCase();$?(c+=`#define ${o}_DIMENSIONS {${l.width}, ${l.height}}\r
`,c+=`#define ${o}_SCALED_DIMENSIONS {${d.width}, ${d.height}}\r
`,c+=`#define ${o}_SCALE (${d.scale})\r
`):c+=`#define ${o}_DIMENSIONS {${d.width}, ${d.height}}\r
`,c+=`#ifdef __cplusplus\r
extern "C"\r
#else\r
extern\r
#endif\r
`}$?(c+=`/// @brief "${l.label}" - a SVG vector icon\r
`,m?c+=`extern gfx::vector_image ${h};\r
`:p?c+=`extern gfx::const_buffer_stream ${h};\r
`:c+=`const char* ${h}${u?" PROGMEM":""};\r
`):(c+=`/// @brief "${l.label}" - a ${d.width}x${d.height} alpha transparency map\r
`,p?c+=`extern const ${T} ${h};\r
`:c+=`const uint8_t ${h}[]${u?" PROGMEM":""};\r
`)}const A=[];for(const{icon:l,dim:d,id:h}of S){const o=p?`${h}_data`:h;let j="";if($){const I=new TextEncoder().encode(l.svg),F=a?void 0:I.buffer;m?(j+=Y(o,F,!0,u)+`\r
`,j+=`static ${re(u)} ${h}_stream\r
    (${ae(o,!0,u)});\r
`,j+=`static gfx::svg_image_decoder ${h}_decoder\r
    (${h}_stream, ${f}_allocator);\r
`,j+=`gfx::vector_image ${h}\r
    (${h}_decoder, ${f}_allocator);\r
`):(j+=ce(o,F,p,u)+`\r
`,p&&(j+=`gfx::const_buffer_stream ${h}\r
    ((const uint8_t*)${o}, ${I.length});\r
`))}else{const I=a?void 0:(await fe(l.svg,l.width,l.height,d.width,d.height,r)).bitmap,F=Math.ceil(d.width*r/8);m?(j+=Y(o,I,!1,u,F)+`\r
`,j+=`const ${T} ${h}\r
    ({${d.width}, ${d.height}}, ${u?`GFX_PROGMEM_ADDRESS(${o})`:o});\r
`):(j+=ie(o,I,p,u,F)+`\r
`,p&&(j+=`const ${T} ${h}\r
    ({${d.width}, ${d.height}}, ${o});\r
`))}A.push(j)}let _=A.join(`\r
`);m&&$&&(_=`static gfx::allocator ${f}_allocator = gfx::default_allocator();\r
\r
${_}\r
`,_+=`gfx::gfx_result ${f}_initialize(gfx::allocator& alloc) {\r
`,_+=`    gfx::svg_image_decoder* const decoders[] = {\r
`,_+=S.map(({id:l})=>`        &${l}_decoder`).join(`,\r
`)+`\r
    };\r
`,_+=`    // give back what an earlier call took, to where it came from\r
`,_+=`    for (gfx::svg_image_decoder* decoder : decoders) decoder->deinitialize();\r
`,_+=`    ${f}_allocator = alloc;\r
`,_+=`    for (gfx::svg_image_decoder* decoder : decoders) {\r
`,_+=`        const gfx::gfx_result result = decoder->initialize();\r
`,_+=`        if (result != gfx::gfx_result::success) return result;\r
`,_+=`    }\r
    return gfx::gfx_result::success;\r
}\r
`);let G="";if(m&&S.length>0){const l=S[0].id;$?(G+=`if (${f}_initialize() == gfx::gfx_result::success) {\r
`,G+=`    gfx::draw::fast_image(destination, gfx::spoint16(0, 0), ${l}, ${l}_scale);\r
`,G+=`}\r
`):G+=`gfx::draw::fast_icon(destination, gfx::spoint16(0, 0), ${l}, color);\r
`}return oe({identifier:f,page:"icon-pack",outputType:g,arduino:u,separate:n.separate,usage:G,declarations:c,implementation:_})},$e=n=>{let t,s;const i=ne({...n,preview:!0}).then(r=>t=r,r=>{s=r});return{read(){if(s)throw s;if(!t)throw i;return t}}},we=n=>{let t="pending",s;const i=n.then(r=>{t="success",s=r},r=>{t="error",s=r});return{read(){if(t==="pending")throw i;if(t==="error")throw s;if(t==="success")return s}}},_e=()=>{console.log("fetching icons");const n=fetch("../icons/icons.json").then(t=>{if(!t.ok)throw new Error(`HTTP error! Status: ${t.status}`);return t.json()}).then(t=>t).catch(t=>{throw console.error("Fetch error:",t),t});return we(n)},je=n=>te(n)?"cpp":"c",be=_e(),Me=()=>{const[n,t]=C.useState("C"),[s,i]=C.useState("icons"),[r,b]=C.useState("height"),[g,u]=C.useState("32"),[a,w]=C.useState("8"),[p,m]=C.useState(!1),[$,f]=C.useState(!1),[y,k]=C.useState(void 0),S=x=>{const z=[];Object.keys(x).forEach(function(E){z.push(E)}),z.sort();const M=new Map,v=[];new DOMParser;let W=0;for(const E of z)if(E&&E.length>0){const N=x[E];let q="";if(N.search&&N.search.terms)for(let D=0;D<N.search.terms.length;++D)q+=`${N.search.terms[D]} `;const J=Object.entries(N.svg);if(J){for(const[D,B]of J)if(B.raw){const se=B.raw;let U=Math.ceil(B.width);isNaN(U)&&(U=512);let R=Math.ceil(B.height);isNaN(R)&&(R=512);let L=V(E),P=D==="solid"?L:`${L}_${D}`,K=1;for(;M.has(P);)K++,P=L+K.toString(10);L=P;const Q={key:L,index:W,label:N.label,name:E,width:U,height:R,svg:se,search:q};M[L]=Q,v.push(Q),++W}}}return v},c=x=>{k(x.target.value)},O=x=>{b(x.target.value)},T=x=>{u(x.target.value)},A=x=>{t(x.target.value)},_=x=>{m(x.target.checked)},G=x=>{f(x.target.checked)},l=x=>{i(x.target.value)},d=x=>{w(x.target.value)},h=C.useMemo(()=>S(be.read())),[o,j]=C.useState([]),I={icons:h,selected:o,fileName:s,bitDepth:parseInt(a),clampHeight:r!=="width"?parseInt(g):void 0,clampWidth:r==="width"?parseInt(g):void 0,outputType:n,arduino:p,separate:$},F=$e(I),H=(x,z)=>{if(z.target.checked){const M=[];for(let v=0;v<o.length;++v)o[v]!==x.index&&M.push(o[v]);M.push(x.index),j(M)}else{const M=[];for(let v=0;v<o.length;++v)o[v]!==x.index&&M.push(o[v]);j(M)}};return e.jsxs(e.Fragment,{children:[e.jsx("table",{className:"options",children:e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("label",{htmlFor:"output",children:"Output:"})}),e.jsx("td",{children:e.jsxs("select",{id:"output",value:n,onChange:A,children:[e.jsx("option",{value:"C",children:"Raw C/++"}),e.jsx("option",{value:"GFX2",children:"GFX 2.x"}),e.jsx("option",{value:"GFX3",children:"GFX 3.x"})]})})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("label",{htmlFor:"arduino",children:"Arduino:"})}),e.jsx("td",{children:e.jsx("input",{type:"checkbox",id:"arduino",onChange:_})})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsxs("label",{htmlFor:"separate",children:["Separate ",Z(n,p)," file:"]})}),e.jsx("td",{children:e.jsx("input",{type:"checkbox",id:"separate",checked:$,onChange:G})})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("label",{htmlFor:"module",children:"Module id:"})}),e.jsx("td",{children:e.jsx("input",{type:"text",id:"module",value:s,onChange:l})})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsxs("select",{"aria-label":"Which side to size",value:r,onChange:O,children:[e.jsx("option",{value:"width",children:"width"}),e.jsx("option",{value:"height",children:"height"})]})}),e.jsx("td",{children:e.jsx("input",{type:"text","aria-label":"Size in pixels",value:g,onChange:T})})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("label",{htmlFor:"depth",children:"Bit depth:"})}),e.jsx("td",{children:e.jsxs("select",{id:"depth",value:a,onChange:d,children:[e.jsx("option",{value:"1",children:"Monochrome"}),e.jsx("option",{value:"2",children:"2 bits/px"}),e.jsx("option",{value:"4",children:"4 bits/px"}),e.jsx("option",{value:"8",children:"8 bits/px"}),e.jsx("option",{value:"0",children:"vector"})]})})]})]})}),g&&g>0&&s&&s.length>0&&o&&o.length>0&&e.jsx(le,{separate:$,sourceExtension:Z(n,p),generate:()=>ne(I)}),e.jsx("h2",{children:"Choose icons"}),e.jsxs("label",{className:"filter",children:["Filter:",e.jsx("input",{type:"text",onChange:c})]}),e.jsx(ee,{icons:de(h,y,o),selected:o,filter:y,clampHeight:r==="height"?g:void 0,clampWidth:r==="width"?g:void 0,iconChange:H}),e.jsxs("h2",{children:["Selected ",o.length," ",o.length===1?"item":"items",a>0&&e.jsxs(e.Fragment,{children:[" (",xe(h,o,a,r!=="width"?parseInt(g):void 0,r==="width"?parseInt(g):void 0)," bytes)"]})]}),o.length===0&&e.jsx("p",{children:"Choose icons above to add them to the pack."}),e.jsx(ee,{icons:ge(h,o),selected:o,filter:y,clampHeight:r==="height"?g:void 0,clampWidth:r==="width"?g:void 0,iconChange:H}),o.length>0&&s&&s.length>0&&e.jsx(e.Fragment,{children:e.jsx(C.Suspense,{fallback:e.jsx("p",{children:"Loading..."}),children:e.jsx(ve,{language:je(n),gen:F})})})]})},ee=n=>n.icons.length===0?null:e.jsx("div",{className:"iconGrid",children:n.icons.map(t=>e.jsx(pe,{clampHeight:n.clampHeight,clampWidth:n.clampWidth,icon:t,checked:n.selected.indexOf(t.index)>=0,onChange:s=>{n.iconChange(t,s)}},t.key))}),ve=n=>e.jsx(he,{language:n.language,...n.gen.read()});export{Me as default};
