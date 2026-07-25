import { useState } from 'react';
import { Search, Plus, X, Check, CreditCard } from 'lucide-react';

interface Conta {
  id: number; descricao: string; fornecedor: string; valor: number; vencimento: string; status: 'aberta' | 'paga' | 'vencida'; categoria: string; observacao: string;
}

const mock: Conta[] = [
  { id: 1, descricao: 'Compra de mercadorias', fornecedor: 'Distribuidora ABC', valor: 3500.00, vencimento: '2026-07-28', status: 'aberta', categoria: 'Fornecedores', observacao: 'NF 12345' },
  { id: 2, descricao: 'Energia elétrica', fornecedor: 'ENEL', valor: 890.00, vencimento: '2026-07-30', status: 'aberta', categoria: 'Despesas Fixas', observacao: '' },
  { id: 3, descricao: 'Aluguel loja', fornecedor: 'Imobiliária Centro', valor: 4500.00, vencimento: '2026-07-15', status: 'paga', categoria: 'Despesas Fixas', observacao: 'Pago dia 14/07' },
  { id: 4, descricao: 'Internet + Telefone', fornecedor: 'Vivo', valor: 189.90, vencimento: '2026-07-20', status: 'vencida', categoria: 'Despesas Fixas', observacao: '' },
  { id: 5, descricao: 'Compra de bebidas', fornecedor: 'Bebidas Sul', valor: 2200.00, vencimento: '2026-08-05', status: 'aberta', categoria: 'Fornecedores', observacao: 'NF 56789' },
];

export default function ContasPagarPage() {
  const [search, setSearch] = useState('');
  const [data, setData] = useState<Conta[]>(mock);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ descricao: '', fornecedor: '', valor: '', vencimento: '', categoria: '', observacao: '' });

  const filtered = data.filter(c => c.descricao.toLowerCase().includes(search.toLowerCase()) || c.fornecedor.toLowerCase().includes(search.toLowerCase()));
  const fmt = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const totalAberta = data.filter(c => c.status === 'aberta').reduce((a, c) => a + c.valor, 0);
  const totalVencida = data.filter(c => c.status === 'vencida').reduce((a, c) => a + c.valor, 0);

  const statusStyle = (s: string) => ({
    padding: '3px 10px', borderRadius: 12, fontSize: 11, fontWeight: 600 as const,
    background: s === 'paga' ? 'rgba(16,185,129,0.1)' : s === 'vencida' ? 'rgba(239,68,68,0.1)' : 'rgba(245,158,11,0.1)',
    color: s === 'paga' ? '#10b981' : s === 'vencida' ? '#ef4444' : '#f59e0b'
  });

  const handleSave = () => {
    if (!form.descricao) return;
    setData(prev => [...prev, { id: Math.max(0, ...prev.map(c => c.id)) + 1, ...form, valor: Number(form.valor), status: 'aberta' as const }]);
    setShowModal(false); setForm({ descricao: '', fornecedor: '', valor: '', vencimento: '', categoria: '', observacao: '' });
  };

  const marcarPaga = (id: number) => setData(prev => prev.map(c => c.id === id ? { ...c, status: 'paga' as const } : c));

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>Contas a Pagar</h2>
        <div className="action-bar">
          <div className="search-bar"><Search size={16} /><input placeholder="Buscar..." value={search} onChange={e => setSearch(e.target.value)} /></div>
          <button className="btn btn-primary" onClick={() => setShowModal(true)}><Plus size={16} /> Nova Conta</button>
        </div>
      </div>
      <div className="page-body">
        <div style={{ display: 'flex', gap: 16, marginBottom: 20 }}>
          <div className="stat-card" style={{ flex: 1 }}>
            <div className="stat-card-header"><span>A Vencer</span></div>
            <div className="stat-card-value" style={{ color: '#f59e0b', fontSize: 22 }}>{fmt(totalAberta)}</div>
          </div>
          <div className="stat-card" style={{ flex: 1 }}>
            <div className="stat-card-header"><span>Vencidas</span></div>
            <div className="stat-card-value" style={{ color: '#ef4444', fontSize: 22 }}>{fmt(totalVencida)}</div>
          </div>
        </div>
        {filtered.length === 0 ? (
          <div className="empty-state"><CreditCard size={48} /><p>Nenhuma conta encontrada</p></div>
        ) : (
          <div className="data-table-wrapper"><table className="data-table">
            <thead><tr><th>Descrição</th><th>Fornecedor</th><th>Categoria</th><th>Valor</th><th>Vencimento</th><th>Status</th><th style={{width:80}}>Ações</th></tr></thead>
            <tbody>{filtered.map(c => (
              <tr key={c.id}><td>{c.descricao}</td><td>{c.fornecedor}</td><td>{c.categoria}</td><td style={{ fontWeight: 700 }}>{fmt(c.valor)}</td><td>{new Date(c.vencimento + 'T12:00:00').toLocaleDateString('pt-BR')}</td>
                <td><span style={statusStyle(c.status)}>{c.status === 'paga' ? 'Paga' : c.status === 'vencida' ? 'Vencida' : 'Aberta'}</span></td>
                <td>{c.status !== 'paga' && <button className="btn btn-sm" style={{ background: 'rgba(16,185,129,0.1)', color: '#10b981', border: '1px solid rgba(16,185,129,0.2)' }} onClick={() => marcarPaga(c.id)}><Check size={13} /> Pagar</button>}</td>
              </tr>))}</tbody>
          </table></div>
        )}
      </div>
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header"><h3>Nova Conta a Pagar</h3><button className="modal-close" onClick={() => setShowModal(false)}><X size={18} /></button></div>
            <div className="modal-body"><div className="form-grid">
              <div className="form-group"><label>Descrição</label><input className="form-input" value={form.descricao} onChange={e => setForm({...form, descricao: e.target.value})} /></div>
              <div className="form-group"><label>Fornecedor</label><input className="form-input" value={form.fornecedor} onChange={e => setForm({...form, fornecedor: e.target.value})} /></div>
              <div className="form-group"><label>Categoria</label><input className="form-input" value={form.categoria} onChange={e => setForm({...form, categoria: e.target.value})} placeholder="Fornecedores, Despesas, etc." /></div>
              <div className="form-group"><label>Valor</label><input className="form-input" type="number" step="0.01" value={form.valor} onChange={e => setForm({...form, valor: e.target.value})} /></div>
              <div className="form-group"><label>Vencimento</label><input className="form-input" type="date" value={form.vencimento} onChange={e => setForm({...form, vencimento: e.target.value})} /></div>
              <div className="form-group"><label>Observação</label><input className="form-input" value={form.observacao} onChange={e => setForm({...form, observacao: e.target.value})} /></div>
            </div></div>
            <div className="modal-footer"><button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancelar</button><button className="btn btn-primary" onClick={handleSave}>Salvar</button></div>
          </div>
        </div>
      )}
    </div>
  );
}
