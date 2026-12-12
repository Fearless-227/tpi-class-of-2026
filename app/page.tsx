 "use client";

import { useEffect, useRef, useState } from "react";

const W = 1080, H = 1350;
const BRAND_SRC = "/tpi-branding-reference.jpg";

export default function Home() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const photoRef = useRef<HTMLImageElement | null>(null);
  const brandRef = useRef<HTMLImageElement | null>(null);
  const [photoUrl, setPhotoUrl] = useState("");
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [department, setDepartment] = useState("");
  const [zoom, setZoom] = useState(1);
  const [x, setX] = useState(50);
  const [y, setY] = useState(42);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.src = BRAND_SRC;
    img.onload = () => { brandRef.current = img; setReady(true); };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    // Background and subtle vignette.
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, "#11150f"); bg.addColorStop(.48, "#62503a"); bg.addColorStop(1, "#101711");
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    const glow = ctx.createRadialGradient(540, 480, 40, 540, 480, 900);
    glow.addColorStop(0, "rgba(211,174,119,.42)"); glow.addColorStop(1, "rgba(0,0,0,.34)");
    ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);

    // Double gold frame.
    ctx.strokeStyle = "#d5b477"; ctx.lineWidth = 5; ctx.strokeRect(28, 28, W-56, H-56);
    ctx.strokeStyle = "rgba(255,235,190,.45)"; ctx.lineWidth = 1.5; ctx.strokeRect(42, 42, W-84, H-84);

    // Portrait window: fills the central upper area with a soft lower fade.
    if (photoRef.current) {
      const img = photoRef.current;
      const bx = 90, by = 170, bw = 900, bh = 825;
      const scale = Math.max(bw / img.width, bh / img.height) * zoom;
      const sw = bw / scale, sh = bh / scale;
      const sx = Math.max(0, Math.min(img.width - sw, (img.width - sw) * x / 100));
      const sy = Math.max(0, Math.min(img.height - sh, (img.height - sh) * y / 100));
      ctx.save();
      ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 20); ctx.clip();
      ctx.drawImage(img, sx, sy, sw, sh, bx, by, bw, bh);
      const fade = ctx.createLinearGradient(0, 720, 0, 1030);
      fade.addColorStop(0, "rgba(10,15,12,0)");
      fade.addColorStop(1, "rgba(10,15,12,.98)");
      ctx.fillStyle = fade; ctx.fillRect(bx, by, bw, bh);
      ctx.restore();
    } else {
      ctx.fillStyle = "rgba(0,0,0,.18)"; ctx.fillRect(90, 170, 900, 825);
      ctx.fillStyle = "#e9d8b6"; ctx.textAlign = "center";
      ctx.font = "600 34px Georgia"; ctx.fillText("YOUR GRADUATION PORTRAIT", 540, 560);
      ctx.font = "24px Arial"; ctx.fillText("Upload a photo to personalize your poster", 540, 610);
    }

    // Institution header.
    ctx.textAlign = "left"; ctx.fillStyle = "#f8f1e5";
    ctx.font = "bold 33px Georgia"; ctx.fillText("THE POLYTECHNIC, IBADAN", 78, 105);
    ctx.font = "20px Arial"; ctx.fillStyle = "#e3c98f"; ctx.fillText("41ST CONVOCATION CEREMONY", 80, 139);

    // Brand artwork is included as a visual reference; cropped portions are used as emblems.
    if (brandRef.current) {
      const b = brandRef.current;
      // 41st badge from the upper panel of the supplied artwork.
      ctx.drawImage(b, 275, 65, 465, 730, 850, 65, 145, 145);
      // TPI crest from the lower panel; the dark background blends into the poster.
      ctx.drawImage(b, 250, 970, 520, 500, 80, 1030, 130, 130);
    }

    // Lower text panel.
    const panel = ctx.createLinearGradient(0, 930, 0, H);
    panel.addColorStop(0, "rgba(7,12,10,.15)"); panel.addColorStop(.22, "rgba(7,12,10,.94)");
    panel.addColorStop(1, "rgba(7,12,10,.99)");
    ctx.fillStyle = panel; ctx.fillRect(45, 930, 990, 370);

    ctx.textAlign = "center";
    ctx.fillStyle = "#fffaf0";
    const displayName = (name.trim() || "YOUR FULL NAME").toUpperCase();
    let nameSize = displayName.length > 26 ? 48 : displayName.length > 18 ? 58 : 68;
    ctx.font = `bold ${nameSize}px Georgia`;
    ctx.fillText(displayName, 540, 1070, 900);
    ctx.fillStyle = "#f0dfbd";
    ctx.font = "36px Georgia";
    ctx.fillText(course.trim() || "Course of Study", 540, 1128, 900);
    if (department.trim()) {
      ctx.font = "22px Arial"; ctx.fillStyle = "#e4d4b6";
      ctx.fillText(department.trim(), 540, 1168, 850);
    }
    ctx.font = "bold 25px Georgia"; ctx.fillStyle = "#d9bd83";
    ctx.fillText("CLASS OF 2026", 540, 1225);
    ctx.font = "italic 25px Georgia"; ctx.fillStyle = "#f4e9d4";
    ctx.fillText("Celebrating excellence, achievement and new beginnings", 540, 1272, 900);
  }, [photoUrl, name, course, department, zoom, x, y, ready]);

  function uploadPhoto(file?: File) {
    if (!file) return;
    if (!file.type.startsWith("image/")) { alert("Please choose an image file."); return; }
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => { photoRef.current = img; setPhotoUrl(url); };
    img.src = url;
  }

  function download() {
    if (!photoRef.current) { alert("Please upload your portrait first."); return; }
    const canvas = canvasRef.current;
    if (!canvas) return;
    const a = document.createElement("a");
    a.download = `${(name.trim() || "TPI-graduand").replace(/[^a-z0-9]+/gi, "-")}-Class-of-2026.png`;
    a.href = canvas.toDataURL("image/png");
    a.click();
  }

  return <main className="page">
    <header className="topbar">
      <div className="mark">TPI <span>✦</span></div>
      <div><strong>THE POLYTECHNIC, IBADAN</strong><small>CLASS OF 2026 · 41ST CONVOCATION</small></div>
      <span className="free">100% FREE</span>
    </header>

    <section className="intro">
      <p className="eyebrow">CELEBRATE YOUR ACHIEVEMENT</p>
      <h1>Your convocation moment.<br/><em>Your own poster.</em></h1>
      <p>Upload your portrait, add your details and create your Class of 2026 poster in seconds.</p>
    </section>

    <section className="workspace">
      <div className="editor">
        <div className="section-heading"><span>01</span><div><h2>Personalize your poster</h2><p>Your photo and details stay in your browser.</p></div></div>
        <label className="upload">
          <input type="file" accept="image/*" onChange={e => uploadPhoto(e.target.files?.[0])}/>
          <span className="upload-icon">↑</span>
          <strong>{photoUrl ? "Change portrait" : "Upload your portrait"}</strong>
          <small>JPG or PNG · A clear, well-lit photo works best</small>
        </label>
        <label className="field">Full name<input value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. JOHN F DOE" maxLength={45}/></label>
        <label className="field">Course of study<input value={course} onChange={e=>setCourse(e.target.value)} placeholder="e.g. HND Computer Science" maxLength={55}/></label>
        <label className="field">Department (optional)<input value={department} onChange={e=>setDepartment(e.target.value)} placeholder="e.g. Computer Studies" maxLength={55}/></label>
        <div className="adjust">
          <div className="adjust-title"><strong>Adjust your portrait</strong><small>Fine-tune how your photo fits.</small></div>
          <label>Zoom <input type="range" min="1" max="2.5" step=".01" value={zoom} onChange={e=>setZoom(+e.target.value)}/></label>
          <label>Horizontal position <input type="range" min="0" max="100" value={x} onChange={e=>setX(+e.target.value)}/></label>
          <label>Vertical position <input type="range" min="0" max="100" value={y} onChange={e=>setY(+e.target.value)}/></label>
          <button className="reset" onClick={()=>{setZoom(1);setX(50);setY(42)}}>Reset portrait position</button>
        </div>
        <button className="download" onClick={download}>Download my poster <span>↓</span></button>
        <p className="privacy">🔒 Your photo is processed on this device and is not uploaded to a server.</p>
      </div>

      <div className="preview-wrap">
        <div className="preview-head"><div><strong>Live preview</strong><small>Updates as you type</small></div><span>4:5 POSTER</span></div>
        <div className="canvas-shell"><canvas ref={canvasRef} width={W} height={H}/></div>
        <p className="preview-note">Preview is illustrative. Confirm all official wording and branding with the institution before public release.</p>
      </div>
    </section>
    <footer><strong>THE POLYTECHNIC, IBADAN</strong><span>CLASS OF 2026 · 41ST CONVOCATION</span><small>Made for every graduand. Made to celebrate you.</small></footer>
  </main>;
}
