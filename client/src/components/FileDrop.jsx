import { useRef, useState } from 'react';
import { Upload } from 'lucide-react';

export default function FileDrop({ accept, multiple = false, onFiles, children }) {
  const input = useRef(null);
  const [over, setOver] = useState(false);
  const take = (list) => { const arr = [...list]; if (arr.length) onFiles(arr); };
  return (
    <>
      <button
        type="button"
        className={`drop${over ? ' over' : ''}`}
        onClick={() => input.current.click()}
        onDragOver={(e) => { e.preventDefault(); setOver(true); }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); take(e.dataTransfer.files); }}
      >
        <Upload size={22} />
        <span>{children || 'Drop files here or click to choose'}</span>
      </button>
      <input ref={input} type="file" hidden accept={accept} multiple={multiple}
        onChange={(e) => { take(e.target.files); e.target.value = ''; }} />
    </>
  );
}
