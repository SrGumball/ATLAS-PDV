import { Minus, Square, X } from 'lucide-react';
import { getCurrentWindow } from '@tauri-apps/api/window';

export default function TitleBar() {
  const appWindow = getCurrentWindow();

  const handleMinimize = () => appWindow.minimize();
  const handleMaximize = () => appWindow.toggleMaximize();
  const handleClose = () => appWindow.close();

  return (
    <div className="titlebar" data-tauri-drag-region>
      <div className="titlebar-logo">
        <svg width="22" height="22" viewBox="0 0 260 200" fill="none">
          <path d="M130 15 L195 165 L175 165 L160 130 L100 130 L85 165 L65 165 Z" fill="url(#tg1)" />
          <path d="M130 55 L150 115 L110 115 Z" fill="#0d1b3e" />
          <path d="M55 130 Q130 95 210 125" stroke="#3b82f6" strokeWidth="6" fill="none" strokeLinecap="round" />
          <defs>
            <linearGradient id="tg1" x1="65" y1="15" x2="195" y2="165">
              <stop offset="0%" stopColor="#2563eb" /><stop offset="100%" stopColor="#93c5fd" />
            </linearGradient>
          </defs>
        </svg>
        <span className="titlebar-title"><span>ATLAS PDV</span> — Sistema de Gestão Empresarial</span>
      </div>
      <div className="titlebar-controls">
        <button className="titlebar-btn" title="Minimizar" onClick={handleMinimize}><Minus size={14} /></button>
        <button className="titlebar-btn" title="Maximizar" onClick={handleMaximize}><Square size={12} /></button>
        <button className="titlebar-btn close" title="Fechar" onClick={handleClose}><X size={14} /></button>
      </div>
    </div>
  );
}
