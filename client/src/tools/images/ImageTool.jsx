import { useEffect, useRef, useState } from 'react';
import { Download } from 'lucide-react';
import FileDrop from '../../components/FileDrop.jsx';
import { formatBytes, downloadBlob, loadImage, canvasToBlob } from '../../lib/utils.js';

const EXT = { 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/png': 'png' };

export default function ImageTool({ mode }) {
  const compress = mode === 'compress';
  const [files, setFiles] = useState([]);
  const [format, setFormat] = useState(compress ? 'original' : 'image/jpeg');
  const [quality, setQuality] = useState(compress ? 70 : 92);
  const [maxWidth, setMaxWidth] = useState('');
  const [results, setResults] = useState([]);
  const [busy, setBusy] = useState(false);
  const urls = useRef([]);

  const clearUrls = () => { urls.current.forEach(URL.revokeObjectURL); urls.current = []; };
  useEffect(() => clearUrls, []);

  const run = async () => {
    setBusy(true);
    clearUrls();
    const out = [];
    for (const file of files) {
      try {
        const img = await loadImage(file);
        let w = img.naturalWidth, h = img.naturalHeight;
        const mw = Math.floor(Number(maxWidth));
        if (Number.isFinite(mw) && mw > 0 && mw < w) { h = Math.max(1, Math.round((h * mw) / w)); w = mw; }
        const target = format === 'original' ? (EXT[file.type] ? file.type : 'image/jpeg') : format;
        const canvas = document.createElement('canvas');
        canvas.width = w; canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (target === 'image/jpeg') { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w, h); }
        ctx.drawImage(img, 0, 0, w, h);
        const blob = await canvasToBlob(canvas, target, quality / 100);
        const url = URL.createObjectURL(blob);
        urls.current.push(url);
        const name = `${file.name.replace(/\.[^.]+$/, '')}${compress ? '-compressed' : ''}.${EXT[blob.type] || 'png'}`;
        out.push({ name, before: file.size, after: blob.size, w, h, blob, url });
      } catch (e) {
        out.push({ name: file.name, error: e.message });
      }
    }
    setResults(out);
    setBusy(false);
  };

  const ok = results.filter((r) => !r.error);

  return (
    <div>
      <FileDrop accept="image/*" multiple onFiles={(f) => { setFiles(f); setResults([]); }}>
        {files.length ? `${files.length} image(s) selected. Click to change.` : 'Drop images here or click to choose (JPG, PNG, WebP, GIF, BMP)'}
      </FileDrop>

      <div className="opts">
        <label className="lbl">Output format
          <select className="field" value={format} onChange={(e) => setFormat(e.target.value)}>
            {compress && <option value="original">Keep original format</option>}
            <option value="image/jpeg">JPG</option>
            <option value="image/webp">WebP</option>
            <option value="image/png">PNG</option>
          </select>
        </label>
        <label className="lbl">Quality: {quality}%
          <input type="range" min="10" max="100" value={quality} onChange={(e) => setQuality(+e.target.value)} />
        </label>
        <label className="lbl">Max width in pixels (optional)
          <input className="field" type="number" min="1" step="1" value={maxWidth} placeholder="Original size" onChange={(e) => setMaxWidth(e.target.value)} />
        </label>
      </div>

      <button className="btn" onClick={run} disabled={!files.length || busy}>
        {busy ? 'Working…' : compress ? 'Compress' : 'Convert'}
      </button>
      {ok.length > 1 && (
        <button className="btn alt" style={{ marginLeft: 10 }} onClick={() => ok.forEach((r) => downloadBlob(r.blob, r.name))}>
          Download all
        </button>
      )}

      <div className="results">
        {results.map((r, i) => r.error ? (
          <div className="res" key={i}><span className="error">{r.name}: {r.error}</span></div>
        ) : (
          <div className="res" key={i}>
            <img src={r.url} alt="" />
            <div className="res-info">
              <strong>{r.name}</strong>
              <span>{formatBytes(r.before)} → {formatBytes(r.after)} ({r.w}×{r.h})
                {r.after < r.before ? ` · ${Math.round((1 - r.after / r.before) * 100)}% smaller` : r.after > r.before ? ' · larger than the original' : ''}
              </span>
            </div>
            <button className="btn alt small" onClick={() => downloadBlob(r.blob, r.name)}><Download size={14} /> Download</button>
          </div>
        ))}
      </div>
      <p className="note">PNG ignores the quality setting. Files stay on your device. Animated GIFs are flattened to one frame; HEIC support depends on your browser.</p>
    </div>
  );
}
