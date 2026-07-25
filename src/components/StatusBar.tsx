import { User, Building2, Calendar, Clock, Activity } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function StatusBar() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const fmt = (n: number) => String(n).padStart(2, '0');
  const dateStr = `${fmt(time.getDate())}/${fmt(time.getMonth()+1)}/${time.getFullYear()}`;
  const timeStr = `${fmt(time.getHours())}:${fmt(time.getMinutes())}:${fmt(time.getSeconds())}`;

  return (
    <div className="statusbar">
      <div className="statusbar-item"><User size={13} /> USUÁRIO: ADMIN</div>
      <div className="statusbar-item"><Building2 size={13} /> EMPRESA: ATLAS PDV DEMONSTRAÇÃO</div>
      <div className="statusbar-item"><Calendar size={13} /> {dateStr}</div>
      <div className="statusbar-item"><Clock size={13} /> {timeStr}</div>
      <div className="statusbar-spacer" />
      <div className="statusbar-item"><Activity size={13} /> VERSÃO: 1.0.0</div>
      <div className="statusbar-dot" />
    </div>
  );
}
