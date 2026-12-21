// figma-frame-lint.js · chặng 1 của audit Figma: so frame responsive với frame nguồn.
// Chạy bằng use_figma (Figma Plugin API). CHỈ ĐỌC: không tạo, sửa, ẩn, dời hay xoá node nào.
// Đọc references/figma-audit.md (mục "hai chặng") để biết kết quả dùng vào đâu.
//
// CÁCH DÙNG
// 1. Sửa khối CONFIG bên dưới: mỗi phần tử của PAIRS là {frameId, sourceId}.
//    frameId = frame cần audit; sourceId = frame nguồn nó được nhân bản ra (có thể để rỗng ''
//    nếu không có nguồn: khi đó chỉ chạy các phép lint, không so chữ hay instance).
// 2. Mỗi lần gọi use_figma chỉ nên đưa 3 đến 7 cặp, kết quả mỗi cặp khoảng 1 đến 2 KB JSON.
// 3. Script trả về một mảng, mỗi phần tử là kết quả của một cặp. Đọc từng trường theo bảng dưới.
//
// CÁC PHÉP KIỂM (giữ nguyên các phép kiểm của bản đã chạy thật ở một app; hai phép chọn node con
// nay tắt mặc định, bật trong CONFIG)
// - Chữ: so tập chữ (đếm theo nội dung, bỏ khác biệt về khoảng trắng) giữa frame và nguồn.
//     (chỉ chạy khi có sourceId; không có nguồn thì bỏ qua phép so chữ)
//     missing = có ở nguồn, không có ở frame; extra = có ở frame, không có ở nguồn;
//     styleDiff = cùng chữ nhưng khác text style, cỡ chữ hoặc biến màu.
// - Instance (chỉ instance ngoài cùng, không đi vào ruột instance): so theo TÊN instance với nguồn.
//     "extra" (frame có, nguồn không), "missing" (nguồn có, frame không), "component" (khác main
//     component hoặc bộ variant), "props" (khác componentProperties).
// - sizeFlag: instance mà tỉ lệ rộng/cao so với main component lệch quá 2%, hoặc cả rộng lẫn cao
//     đều đổi quá 2%.
// - lint (mỗi loại là "số ở frame (src số ở nguồn)"): nonint-font, nonint-radius, nonint-stroke
//     (số lẻ); unbound-fill, unbound-stroke (SOLID không gắn variable); zero-size; empty-frame
//     (frame, instance hoặc group không con và không fill, stroke, effect); name-scratch (tên có
//     "scratch" hoặc "copy"); default-name (tên kiểu "Rectangle 12"); outside-clip.
// - images: scaleMode, cỡ khung và cỡ ảnh gốc của fill IMAGE (để tính méo bằng mắt hoặc bằng tay).
//
// NHIỄU ĐÃ BIẾT (đã gặp ở lô mẫu, mỗi mục cần người đọc lọc)
// - outside-clip: phần lớn là nội dung trong vùng cuộn, cắt có chủ ý. Chỉ để ý node nằm ngoài
//     frame cắt mà KHÔNG thuộc vùng cuộn. Đừng đếm số lượng, đọc từng ví dụ.
// - sizeFlag: báo cả instance auto layout được kéo rộng hợp lệ (FILL) và instance HUG. Chỉ là lỗi
//     khi tỉ lệ đổi mà không có FILL hoặc HUG giải thích. Mở node ra xem layoutSizing.
// - unbound-fill: đếm cả khung layout bọc (cố ý không có màu). Tách khung layout khỏi chữ, icon,
//     nền thẻ, ảnh khi đọc; chỉ nhóm sau mới là lỗi. Xem ví dụ trong trường ex.unbound-fill.
// - Diff instance theo tên: khi frame và nguồn khác cấu trúc (nguồn dựng tay, frame dùng
//     component) thì extra và missing nhiều. Đọc tay, đừng tin số đếm.
// - Frame bàn phím, thanh điều hướng giữ chỗ: sinh hàng chục unbound-fill và chữ "extra". Biết
//     trước thì gạt ra khỏi số đếm.
//
// SCRIPT KHÔNG THẤY (phải bù bằng nhìn ảnh)
// - Node bị override ẩn đi (script bỏ qua node ẩn) và màu bên trong instance (không lint).
//     Chữ đang hiện trong instance vẫn được so.
// - Chữ có fill thô: không đếm ở unbound-fill (nhánh TEXT thoát trước); chỉ lộ qua styleDiff
//     khi lệch nguồn.
// - Màu pixel: script đọc biến đang gắn, không biết biến đó có đúng nghĩa không. Chấm radio gắn
//     nhầm biến "chữ trên nền brand" thay vì "chữ trên nút chính" qua được script.
// - Ảnh méo hay crop mất chủ thể: script chỉ in tỉ lệ, kết luận phải nhìn ảnh.
// - Layer ẩn: script bỏ qua node visible = false, không báo. Layer ẩn nằm ngoài khung phải
//     liệt kê bằng một lệnh riêng.
// - Chữ trong tooltip, hover, state không vẽ ra.
//
// Kiểm cú pháp ngoài Figma: bọc nội dung file trong hàm async rồi chạy `node --check`.

// ===== CONFIG =====
const PAIRS = [
  // { frameId: '<id frame cần audit>', sourceId: '<id frame nguồn, hoặc rỗng>' },
];
const CAP = 12; // số dòng tối đa mỗi danh sách trong kết quả
// Tuỳ chọn. Để null nghĩa là không dùng (mặc định, giống một lần chạy thẳng cặp frame và nguồn).
// FRAME_SUBNODE_NAME: nếu frame là khung ba cột, chỉ so một pane bên trong: tên (bắt đầu bằng) của pane.
// FRAME_NAME_PREFIX: chỉ áp FRAME_SUBNODE_NAME cho frame có tên bắt đầu bằng chuỗi này (vd tiền tố cỡ).
// SOURCE_PICK_NAME_REGEX: nguồn là khung "cặp Light|Dark": chuỗi regex nhận ra nó, rồi lấy con
//   FRAME tên kết thúc bằng "Light", không chứa "|", cao hơn 800.
const FRAME_SUBNODE_NAME = null;
const FRAME_NAME_PREFIX = null;
const SOURCE_PICK_NAME_REGEX = null;
// ===== HẾT CONFIG =====

const norm = s => (s||'').replace(/\s+/g,' ').trim();
const vcache = {}, scache = {};
async function vname(id){ if(!id) return null; if(!(id in vcache)){ const v = await figma.variables.getVariableByIdAsync(id); vcache[id]= v? v.name : '?'; } return vcache[id]; }
async function sname(id){ if(!id||id===figma.mixed) return null; if(!(id in scache)){ const s = await figma.getStyleByIdAsync(id); scache[id]= s? s.name : '?'; } return scache[id]; }
async function collect(root){
  const T=[], I=[], L=[]; // texts, instances, lints
  async function walk(n, inInst, clip, depth){
    if(n.visible===false) return;
    const bb = n.absoluteBoundingBox;
    const label = n.name.slice(0,40)+'#'+n.id;
    if(n.type==='TEXT'){
      const fs = n.fontSize===figma.mixed?'mixed':n.fontSize;
      const st = await sname(n.textStyleId);
      const f0 = Array.isArray(n.fills)&&n.fills[0]; let fv=null, fraw=null;
      if(f0&&f0.type==='SOLID'){ fv = await vname(f0.boundVariables&&f0.boundVariables.color&&f0.boundVariables.color.id); if(!fv) fraw='raw'; }
      T.push({c:norm(n.characters), st, fs, fv:fv||fraw, id:n.id, inInst});
      if(!inInst && typeof fs==='number' && fs%1) L.push(['nonint-font',label,fs]);
      if(bb && clip && (bb.x>clip.x+clip.width||bb.x+bb.width<clip.x||bb.y>clip.y+clip.height||bb.y+bb.height<clip.y)) L.push(['outside-clip',label]);
      return;
    }
    if(!inInst){
      if(bb && (bb.width===0||bb.height===0)) L.push(['zero-size',label]);
      if(/scratch|copy/i.test(n.name)) L.push(['name-scratch',label]);
      if('cornerRadius' in n && typeof n.cornerRadius==='number' && n.cornerRadius%1) L.push(['nonint-radius',label,n.cornerRadius]);
      if('strokeWeight' in n && typeof n.strokeWeight==='number' && n.strokes&&n.strokes.length && n.strokeWeight%1) L.push(['nonint-stroke',label,n.strokeWeight]);
      if(Array.isArray(n.fills)){
        for(const f of n.fills){ if(f.visible===false) continue;
          if(f.type==='SOLID' && !(f.boundVariables&&f.boundVariables.color)) L.push(['unbound-fill',label]);
          if(f.type==='IMAGE'){ let isz=null; try{ const im=figma.getImageByHash(f.imageHash); isz=await im.getSizeAsync(); }catch(e){}
            L.push(['image',label,f.scaleMode,Math.round(n.width)+'x'+Math.round(n.height), isz?isz.width+'x'+isz.height:'?']); } }
      }
      if(Array.isArray(n.strokes)) for(const s of n.strokes){ if(s.visible!==false && s.type==='SOLID' && !(s.boundVariables&&s.boundVariables.color)) L.push(['unbound-stroke',label]); }
      if((n.type==='FRAME'||n.type==='INSTANCE'||n.type==='GROUP')&&n.children&&n.children.length===0){
        const hasPaint = (Array.isArray(n.fills)&&n.fills.some(f=>f.visible!==false))||(n.strokes&&n.strokes.length)||(n.effects&&n.effects.length);
        if(!hasPaint) L.push(['empty-frame',label]); }
      if(/^(Rectangle|Frame|Ellipse|Group|Vector) \d+$/.test(n.name)) L.push(['default-name',label]);
      if(bb && clip && n!==root && (bb.x>=clip.x+clip.width||bb.x+bb.width<=clip.x||bb.y>=clip.y+clip.height||bb.y+bb.height<=clip.y)) L.push(['outside-clip',label]);
    }
    let childClip = clip;
    if(n.type==='INSTANCE' && !inInst){
      const mc = await n.getMainComponentAsync();
      const set = mc && mc.parent && mc.parent.type==='COMPONENT_SET' ? mc.parent.name : null;
      let props=null; try{ props = JSON.stringify(Object.fromEntries(Object.entries(n.componentProperties).map(([k,v])=>[k.split('#')[0],v.value]))); }catch(e){}
      I.push({n:n.name, m:mc?mc.name:null, s:set, w:Math.round(n.width*10)/10, h:Math.round(n.height*10)/10, mw:mc?Math.round(mc.width*10)/10:null, mh:mc?Math.round(mc.height*10)/10:null, props, id:n.id});
    }
    if('clipsContent' in n && n.clipsContent && bb) childClip = bb;
    if(n.children) for(const c of n.children) await walk(c, inInst||n.type==='INSTANCE', childClip, depth+1);
  }
  await walk(root,false,null,0);
  return {T,I,L};
}
function multiset(a, key){ const m={}; for(const x of a){ const k=key(x); (m[k]=m[k]||[]).push(x);} return m; }
const res=[];
for(const {frameId:fid, sourceId:sid} of PAIRS){
  let f = await figma.getNodeByIdAsync(fid);
  let s = sid ? await figma.getNodeByIdAsync(sid) : null;
  if(!f){ res.push({f:fid, error:'frame not found'}); continue; }
  if(FRAME_SUBNODE_NAME && (!FRAME_NAME_PREFIX || f.name.startsWith(FRAME_NAME_PREFIX))){
    const sub = f.findOne(n=>n.name.startsWith(FRAME_SUBNODE_NAME)); if(sub) f = sub; }
  if(s && SOURCE_PICK_NAME_REGEX && new RegExp(SOURCE_PICK_NAME_REGEX).test(s.name)){
    const l = s.findOne(n=>n.type==='FRAME' && /Light$/.test(n.name) && !/\|/.test(n.name) && n.height>800); if(l) s=l; }
  const A = await collect(f), B = s? await collect(s) : {T:[],I:[],L:[]};
  const ma = multiset(A.T,x=>x.c), mb = multiset(B.T,x=>x.c);
  const missing=[], extra=[], styleDiff=[];
  if(s){
    for(const k in mb){ const d=(mb[k].length)-(ma[k]?ma[k].length:0); if(d>0) missing.push(k.slice(0,60)+(d>1?' x'+d:'')); }
    for(const k in ma){ const d=(ma[k].length)-(mb[k]?mb[k].length:0); if(d>0) extra.push(k.slice(0,60)+(d>1?' x'+d:'')+' #'+ma[k][0].id); }
    for(const k in ma){ if(!mb[k]) continue; const a=ma[k][0], b=mb[k][0]; if(a.st!==b.st||a.fs!==b.fs||a.fv!==b.fv) styleDiff.push(k.slice(0,40)+' src['+b.st+','+b.fs+','+b.fv+'] frame['+a.st+','+a.fs+','+a.fv+'] #'+a.id); }
  }
  const mI = multiset(B.I,x=>x.n); const instDiff=[];
  for(const a of A.I){ const b=(mI[a.n]||[])[0]; if(!b){ if(s) instDiff.push('extra '+a.n+' ('+a.m+') #'+a.id); continue; }
    if(a.m!==b.m||a.s!==b.s) instDiff.push('component '+a.n+' src='+b.m+' frame='+a.m+' #'+a.id);
    else if(a.props!==b.props) instDiff.push('props '+a.n+' src='+b.props+' frame='+a.props+' #'+a.id); }
  const aN = new Set(A.I.map(x=>x.n)); for(const b of B.I) if(!aN.has(b.n)) instDiff.push('missing '+b.n+' ('+b.m+')');
  const sizeFlag = A.I.filter(a=>a.mw&&a.mh&&(Math.abs((a.w/a.mw)/(a.h/a.mh)-1)>0.02 || Math.abs(a.w/a.mw-1)>0.02 && Math.abs(a.h/a.mh-1)>0.02)).map(a=>a.n+' '+a.w+'x'+a.h+' vs main '+a.mw+'x'+a.mh+' #'+a.id);
  const cnt = (L,t)=>L.filter(x=>x[0]===t).length;
  const types=['nonint-font','nonint-radius','nonint-stroke','unbound-fill','unbound-stroke','zero-size','empty-frame','name-scratch','default-name','outside-clip'];
  const lint={}; for(const t of types){ const a=cnt(A.L,t), b=cnt(B.L,t); if(a||b) lint[t]=a+' (src '+b+')'; }
  const ex = {}; for(const t of ['nonint-font','nonint-radius','nonint-stroke','zero-size','empty-frame','name-scratch','default-name','outside-clip','unbound-fill']){ const e=A.L.filter(x=>x[0]===t).slice(0,5).map(x=>x.slice(1).join(' ')); if(e.length) ex[t]=e; }
  res.push({f:fid, name:f.name.slice(0,30), src:s&&s.id, texts:[A.T.length,B.T.length], missing:missing.slice(0,CAP), nMissing:missing.length, extra:extra.slice(0,CAP), nExtra:extra.length, styleDiff:styleDiff.slice(0,CAP), nStyle:styleDiff.length, instDiff:instDiff.slice(0,CAP), nInst:instDiff.length, sizeFlag:sizeFlag.slice(0,6), lint, ex, images:A.L.filter(x=>x[0]==='image').slice(0,4).map(x=>x.slice(1).join(' '))});
}
return res;
