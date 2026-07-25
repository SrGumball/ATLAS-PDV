import { Construction } from 'lucide-react';

export default function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="page-container">
      <div className="page-header"><h2>{title}</h2></div>
      <div className="page-body">
        <div className="empty-state">
          <Construction size={48} />
          <p>Módulo <strong>{title}</strong> em desenvolvimento</p>
          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Este módulo será implementado em breve.</span>
        </div>
      </div>
    </div>
  );
}
