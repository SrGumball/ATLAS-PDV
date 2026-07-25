import { useState } from 'react';
import { Search, Plus, X, Check, Receipt } from 'lucide-react';

interface Conta {
  id: number; descricao: string; cliente: string; valor: number; vencimento: string; status: 'aberta' | 'recebida' | 'vencida'; origem: string;
}

const mock: Conta[] = [
  { id: 1, descricao: 'Venda a prazo - VND-0005', cliente: 'Pedro Santos', valor: 520.00, vencimento: '2026-08-05', status: 'aberta', origem: 'Venda' },
  { id: 2, descricao: 'Venda parcelada 1/3', cliente: 'Empresa XYZ Ltda', valor: 1200.00, vencimento: '2026-07-30', status: 'aberta', origem: 'Venda' },
  { id: 3, descricao: 'Serviço de consultoria', cliente: 'Maria Oliveira', valor: 350.00, vencimento: '2026-07-20', status: 'recebida', origem: 'Serviço' },
  { id: 4, descricao: 'Venda parcelada 2/3', cliente: 'Empresa XYZ Ltda', valor: 1200.00, vencimento: '2026-07-18', status: 'vencida', origem: 'Venda' },
];

export default function ContasReceberPage() {
  const [search, setSearch] = useState('');
  const [data, setData] = useState<Conta[]>(mock);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ descricao: '', cliente: '', valor: '', vencimento: '', origem: '' });

  const filtered = data.filter(c => c.descricao.toLowerCase().includes(search.toLowerCase()) || c.cliente.toLowerCase().includes(search.toLowerCase()));
  const fmt = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const totalAberta = data.filter(c => c.status === 'aberta').reduce((a, c) => a + c.valor, 0);
  const totalVencida = data.filter(c => c.status === 'vencida').reduce((a, c) => a + c.valor, 0);

  const statusStyle = (s: string) => ({
    padding: '3px 10px', borderRadius: 12, fontSize: 11, fontWeight: 600 as const,
    background: s === 'recebida' ? 'rgba(16,185,129,0.1)' : s === 'vencida' ? 'rgba(239,68,68,0.1)' : 'rgba(37,99,235,0.1)',
    color: s === 'recebida' ? '#10b981' : s === 'vencida' ? '#ef4444' : '#2563eb'
  });

  const marcarRecebida = (id: number) => setData(prev => prev.map(c => c.id === id ? { ...c, status: 'recebida' as const } : c));

  const handleSave = () => {
    if (!form.descricao) return;
    setData(prev => [...prev, { id: Math.max(0, ...prev.map(c => c.id)) + 1, ...form, valor: Number(form.valor), status: 'aberta' as const }]);
    setShowModal(false); setForm({ descricao: '', cliente: '', valor: '', vencimento: '', origem: '' });
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>Contas a Receber</h2>
        <div className="action-bar">
          <div className="search-bar"><Search size={16} /><input placeholder="Buscar..." value={search} onChange={e => setSearch(e.target.value)} /></div>
          <button className="btn btn-primary" onClick={() => setShowModal(true)}><Plus size={16} /> Nova Conta</button>
        </div>
      </div>
      <div className="page-body">
        <div style={{ display: 'flex', gap: 16, marginBottom: 20 }}>
          <div className="stat-card" style={{ flex: 1 }}><div className="stat-card-header"><span>A Receber</span></div><div className="stat-card-value" style={{ color: '#2563eb', fontSize: 22 }}>{fmt(totalAberta)}</div></div>
          <div className="stat-card" style={{ flex: 1 }}><div className="stat-card-header"><span>Em Atraso</span></div><div className="stat-card-value" style={{ color: '#ef4444', fontSize: 22 }}>{fmt(totalVencida)}</div></div>
        </div>
        {filtered.length === 0 ? (
          <div className="empty-state"><Receipt size={48} /><p>Nenhuma conta encontrada</p></div>
        ) : (
          <div className="data-table-wrapper"><table className="data-table">
            <thead><tr><th>Descrição</th><th>Cliente</th><th>Origem</th><th>Valor</th><th>Vencimento</th><th>Status</th><th style={{width:90}}>Ações</th></tr></thead>
            <tbody>{filtered.map(c => (
              <tr key={c.id}><td>{c.descricao}</td><td>{c.cliente}</td><td>{c.origem}</td><td style={{ fontWeight: 700 }}>{fmt(c.valor)}</td><td>{new Date(c.vencimento + 'T12:00:00').toLocaleDateString('pt-BR')}</td>
                <td><span style={statusStyle(c.status)}>{c.status === 'recebida' ? 'Recebida' : c.status === 'vencida' ? 'Vencida' : 'Aberta'}</span></td>
                <td>{c.status !== 'recebida' && <button className="btn btn-sm" style={{ background: 'rgba(16,185,129,0.1)', color: '#10b981', border: '1px solid rgba(16,185,129,0.2)' }} onClick={() => marcarRecebida(c.id)}><Check size={13} /> Receber</button>}</td>
              </tr>))}</tbody>
          </table></div>
        )}
      </div>
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header"><h3>Nova Conta a Receber</h3><button className="modal-close" onClick={() => setShowModal(false)}><X size={18} /></button></div>
            <div className="modal-body"><div className="form-grid">
              <div className="form-group"><label>Descrição</label><input className="form-input" value={form.descricao} onChange={e => setForm({...form, descricao: e.target.value})} /></div>
              <div className="form-group"><label>Cliente</label><input className="form-input" value={form.cliente} onChange={e => setForm({...form, cliente: e.target.value})} /></div>
              <div className="form-group"><label>Origem</label><input className="form-input" value={form.origem} onChange={e => setForm({...form, origem: e.target.value})} placeholder="Venda, Serviço, etc." /></div>
              <div className="form-group"><label>Valor</label><input className="form-input" type="number" step="0.01" value={form.valor} onChange={e => setForm({...form, valor: e.target.value})} /></div>
              <div className="form-group"><label>Vencimento</label><input className="form-input" type="date" value={form.vencimento} onChange={e => setForm({...form, vencimento: e.target.value})} /></div>
            </div></div>
            <div className="modal-footer"><button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancelar</button><button className="btn btn-primary" onClick={handleSave}>Salvar</button></div>
          </div>
        </div>
      )}
    </div>
  );
}
