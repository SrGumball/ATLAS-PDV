import { useState } from 'react';
import { Search, Plus, Eye, Printer, X, FileText, Trash2 } from 'lucide-react';

interface Orcamento {
  id: number; numero: string; data: string; cliente: string; cpf_cnpj: string; itens: number; total: number; validade: string; status: 'aberto' | 'aprovado' | 'expirado';
}

const mock: Orcamento[] = [
  { id: 1, numero: 'ORC-0001', data: '2026-07-24', cliente: 'João Silva', cpf_cnpj: '123.456.789-00', itens: 5, total: 245.50, validade: '2026-08-08', status: 'aberto' },
  { id: 2, numero: 'ORC-0002', data: '2026-07-23', cliente: 'Maria Oliveira', cpf_cnpj: '987.654.321-00', itens: 3, total: 89.70, validade: '2026-08-07', status: 'aprovado' },
  { id: 3, numero: 'ORC-0003', data: '2026-07-20', cliente: 'Pedro Santos', cpf_cnpj: '12.345.678/0001-90', itens: 12, total: 1580.00, validade: '2026-07-27', status: 'expirado' },
];

export default function OrcamentosPage() {
  const [search, setSearch] = useState('');
  const [data, setData] = useState<Orcamento[]>(mock);
  const [detail, setDetail] = useState<Orcamento | null>(null);

  const filtered = data.filter(o => o.cliente.toLowerCase().includes(search.toLowerCase()) || o.numero.includes(search));
  const fmt = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const statusStyle = (s: string) => ({
    padding: '3px 10px', borderRadius: 12, fontSize: 11, fontWeight: 600 as const,
    background: s === 'aberto' ? 'rgba(37,99,235,0.1)' : s === 'aprovado' ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)',
    color: s === 'aberto' ? '#2563eb' : s === 'aprovado' ? '#10b981' : '#ef4444'
  });

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>Orçamentos</h2>
        <div className="action-bar">
          <div className="search-bar"><Search size={16} /><input placeholder="Buscar cliente ou número..." value={search} onChange={e => setSearch(e.target.value)} /></div>
          <button className="btn btn-primary"><Plus size={16} /> Novo Orçamento</button>
        </div>
      </div>
      <div className="page-body">
        {filtered.length === 0 ? (
          <div className="empty-state"><FileText size={48} /><p>Nenhum orçamento encontrado</p></div>
        ) : (
          <div className="data-table-wrapper"><table className="data-table">
            <thead><tr><th>Número</th><th>Data</th><th>Cliente</th><th>CPF/CNPJ</th><th>Itens</th><th>Total</th><th>Validade</th><th>Status</th><th style={{width:100}}>Ações</th></tr></thead>
            <tbody>{filtered.map(o => (
              <tr key={o.id}><td style={{ fontWeight: 600 }}>{o.numero}</td><td>{new Date(o.data + 'T12:00:00').toLocaleDateString('pt-BR')}</td><td>{o.cliente}</td><td>{o.cpf_cnpj}</td><td>{o.itens}</td><td style={{ fontWeight: 600 }}>{fmt(o.total)}</td><td>{new Date(o.validade + 'T12:00:00').toLocaleDateString('pt-BR')}</td>
                <td><span style={statusStyle(o.status)}>{o.status === 'aberto' ? 'Aberto' : o.status === 'aprovado' ? 'Aprovado' : 'Expirado'}</span></td>
                <td><div style={{ display: 'flex', gap: 6 }}>
                  <button className="btn btn-secondary btn-sm" onClick={() => setDetail(o)}><Eye size={13} /></button>
                  <button className="btn btn-secondary btn-sm"><Printer size={13} /></button>
                  <button className="btn btn-danger btn-sm" onClick={() => setData(p => p.filter(x => x.id !== o.id))}><Trash2 size={13} /></button>
                </div></td></tr>
            ))}</tbody>
          </table></div>
        )}
      </div>
      {detail && (
        <div className="modal-overlay" onClick={() => setDetail(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header"><h3>Orçamento {detail.numero}</h3><button className="modal-close" onClick={() => setDetail(null)}><X size={18} /></button></div>
            <div className="modal-body">
              <div className="form-grid">
                <div className="form-group"><label>Cliente</label><div style={{ fontWeight: 600 }}>{detail.cliente}</div></div>
                <div className="form-group"><label>CPF/CNPJ</label><div>{detail.cpf_cnpj}</div></div>
                <div className="form-group"><label>Data</label><div>{new Date(detail.data + 'T12:00:00').toLocaleDateString('pt-BR')}</div></div>
                <div className="form-group"><label>Validade</label><div>{new Date(detail.validade + 'T12:00:00').toLocaleDateString('pt-BR')}</div></div>
                <div className="form-group"><label>Total</label><div style={{ fontSize: 20, fontWeight: 800, color: 'var(--accent)' }}>{fmt(detail.total)}</div></div>
                <div className="form-group"><label>Status</label><span style={statusStyle(detail.status)}>{detail.status}</span></div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
