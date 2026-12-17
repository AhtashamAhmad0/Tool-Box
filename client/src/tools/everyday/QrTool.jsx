import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Download } from 'lucide-react';
import { downloadBlob } from '../../lib/utils.js';

export default function QrTool() {
  const [text, setText] = useState('https://example.com');
  const [size, setSize] = useState(320);
  const [level, setLevel] = useState('M');
  const [png, setPng] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!text) { setPng(''); setError(''); return; }
    let cancelled = false;
    setPng('');
    QRCode.toDataURL(text, { width: size, margin: 2, errorCorrectionLevel: level })
      .then((u) => { if (!cancelled) { setPng(u); setError(''); } })
      .catch(() => { if (!cancelled) { setPng(''); setError('That text is too long for a QR code.'); } });
    return () => { cancelled = true; };
  }, [text, size, level]);

  const savePng = async () => {
    try { downloadBlob(await (await fetch(png)).blob(), 'qr-code.png'); }
    catch { setError('Could not download the PNG. Please try again.'); }
  };
  const saveSvg = async () => {
    try {
      const svg = await QRCode.toString(text, { type: 'svg', margin: 2, errorCorrectionLevel: level });
      downloadBlob(new Blob([svg], { type: 'image/svg+xml' }), 'qr-code.svg');
    } catch {
      setError('Could not create the SVG. Please try again.');
    }
  };

  return (
    <div>
      <label className="lbl">Link or text
        <input className="field" value={text} onChange={(e) => setText(e.target.value)} placeholder="https://example.com" />
      </label>
      <div className="opts">
        <label className="lbl">Size
          <select className="field" value={size} onChange={(e) => setSize(+e.target.value)}>
            {[200, 320, 512, 1024].map((s) => <option key={s} value={s}>{s} px</option>)}
          </select>
        </label>
        <label className="lbl">Error correction
          <select className="field" value={level} onChange={(e) => setLevel(e.target.value)}>
            <option value="L">Low (smallest code)</option><option value="M">Medium</option>
            <option value="Q">Quartile</option><option value="H">High (most durable)</option>
          </select>
        </label>
      </div>
      {error && <p className="error" role="alert">{error}</p>}
      {png && (
        <>
          <div className="qr"><img src={png} alt="QR code preview" width={Math.min(size, 320)} height={Math.min(size, 320)} /></div>
          <div className="row">
            <button className="btn" onClick={savePng}><Download size={15} /> PNG</button>
            <button className="btn alt" onClick={saveSvg}><Download size={15} /> SVG</button>
          </div>
        </>
      )}
    </div>
  );
}
