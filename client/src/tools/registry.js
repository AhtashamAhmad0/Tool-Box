import { lazy } from 'react';
import {
  FileJson, ImageDown, Repeat, Type, Binary, Hash, Palette, QrCode, KeyRound,
  Ruler, Calculator, Merge, Scissors, FileImage, Eraser, Video, FileText,
} from 'lucide-react';

export const CATEGORIES = ['Images', 'PDF', 'Text', 'Developer', 'Everyday', 'Video & Audio'];

/**
 * To add a tool: create its component, then add one entry here.
 * `component` present = ready. `phase` and no component = planned ("Coming soon").
 * `popular` puts it in the hero shortcuts.
 */
export const TOOLS = [
  { id: 'json-formatter', name: 'JSON formatter', category: 'Developer', icon: FileJson, popular: true,
    description: 'Validate, format or minify JSON.',
    component: lazy(() => import('./json/JsonFormatter.jsx')) },
  { id: 'image-compressor', name: 'Image compressor', category: 'Images', icon: ImageDown, popular: true,
    description: 'Reduce image size and dimensions.',
    component: lazy(() => import('./images/ImageCompressor.jsx')) },
  { id: 'image-converter', name: 'Image converter', category: 'Images', icon: Repeat,
    description: 'Convert between JPG, PNG and WebP.',
    component: lazy(() => import('./images/ImageConverter.jsx')) },
  { id: 'qr', name: 'QR code generator', category: 'Everyday', icon: QrCode, popular: true,
    description: 'Create QR codes for links and text.',
    component: lazy(() => import('./everyday/QrTool.jsx')) },
  { id: 'text-tools', name: 'Text tools', category: 'Text', icon: Type,
    description: 'Word count, case converter, find and replace.',
    component: lazy(() => import('./text/TextTools.jsx')) },
  { id: 'base64', name: 'Base64', category: 'Developer', icon: Binary,
    description: 'Encode and decode text or images.',
    component: lazy(() => import('./developer/Base64Tool.jsx')) },
  { id: 'hash', name: 'Hash generator', category: 'Developer', icon: Hash,
    description: 'SHA-1, SHA-256 and SHA-512.',
    component: lazy(() => import('./developer/HashTool.jsx')) },
  { id: 'color', name: 'Color converter', category: 'Developer', icon: Palette,
    description: 'HEX, RGB and HSL.',
    component: lazy(() => import('./developer/ColorTool.jsx')) },
  { id: 'password', name: 'Password generator', category: 'Everyday', icon: KeyRound,
    description: 'Strong random passwords.',
    component: lazy(() => import('./everyday/PasswordTool.jsx')) },
  { id: 'units', name: 'Unit converter', category: 'Everyday', icon: Ruler,
    description: 'Length, weight, temperature and more.',
    component: lazy(() => import('./everyday/UnitTool.jsx')) },
  { id: 'calculators', name: 'Calculators', category: 'Everyday', icon: Calculator,
    description: 'Percentage, EMI, age and BMI.',
    component: lazy(() => import('./everyday/Calculators.jsx')) },
  { id: 'pdf-merge', name: 'PDF merge', category: 'PDF', icon: Merge, popular: true, phase: 3,
    description: 'Combine PDFs into one file.' },
  { id: 'pdf-split', name: 'PDF split', category: 'PDF', icon: Scissors, phase: 3,
    description: 'Extract pages from a PDF.' },
  { id: 'image-to-pdf', name: 'Image to PDF', category: 'PDF', icon: FileImage, phase: 3,
    description: 'Turn images into a PDF.' },
  { id: 'bg-remover', name: 'Background remover', category: 'Images', icon: Eraser, phase: 4,
    description: 'Remove image backgrounds in the browser.' },
  { id: 'video-converter', name: 'Video converter', category: 'Video & Audio', icon: Video, phase: 6,
    description: 'Convert and compress video.' },
  { id: 'pdf-to-word', name: 'PDF to Word', category: 'PDF', icon: FileText, phase: 6,
    description: 'Convert a PDF to an editable document.' },
];

export const isReady = (tool) => Boolean(tool.component);
export const findTool = (id) => TOOLS.find((t) => t.id === id);
export const searchTools = (q) => {
  const s = q.trim().toLowerCase();
  if (!s) return [];
  return TOOLS.filter((t) => `${t.name} ${t.description} ${t.category}`.toLowerCase().includes(s))
    .sort((a, b) => Number(isReady(b)) - Number(isReady(a)));
};
