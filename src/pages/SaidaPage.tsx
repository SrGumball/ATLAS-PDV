import { useState } from 'react';
import { Search, Plus, X, ArrowUpFromLine } from 'lucide-react';

interface Saida {
  id: number; data: string; produto: string; quantidade: number; motivo: string;
}

const mock: Saida[] = [
  { id: 1, data: '2026-07-24', produto: 'Detergente Líquido 500ml', quantidade: 5, motivo: 'Produto vencido' },
  { id: 2, data: '2026-07-23', produto: 'Óleo de Soja 900ml', quantidade: 2, motivo: 'Avaria no transporte' },
];

export default function SaidaPage() {
  const [search, setSearch] = useState('');
  const [data, setData] = useState<Saida[]>(mock);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ data: new Date().toISOString().split('T')[0], produto: '', quantidade: '', motivo: '' });

  const filtered = data.filter(s => s.produto.toLowerCase().includes(search.toLowerCase()));

  const handleSave = () => {
    if (!form.produto || !form.quantidade) return;
    setData(prev => [{ id: Math.max(0, ...prev.map(s => s.id)) + 1, ...form, quantidade: Number(form.quantidade) }, ...prev]);
    setShowModal(false);
    setForm({ data: new Date().toISOString().split('T')[0], produto: '', quantidade: '', motivo: '' });
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>Saída de Estoque</h2>
        <div className="action-bar">
          <div className="search-bar"><Search size={16} /><input placeholder="Buscar produto..." value={search} onChange={e => setSearch(e.target.value)} /></div>
          <button className="btn btn-primary" onClick={() => setShowModal(true)}><Plus size={16} /> Nova Saída</button>
        </div>
      </div>
      <div className="page-body">
        {filtered.length === 0 ? (
          <div className="empty-state"><ArrowUpFromLine size={48} /><p>Nenhuma saída registrada</p></div>
        ) : (
          <div className="data-table-wrapper"><table className="data-table">
            <thead><tr><th>Data</th><th>Produto</th><th>Quantidade</th><th>Motivo</th></tr></thead>
            <tbody>{filtered.map(s => (
              <tr key={s.id}><td>{new Date(s.data + 'T12:00:00').toLocaleDateString('pt-BR')}</td><td>{s.produto}</td><td style={{fontWeight:600, color:'#ef4444'}}>-{s.quantidade}</td><td>{s.motivo}</td></tr>
            ))}</tbody>
          </table></div>
        )}
      </div>
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header"><h3>Nova Saída de Estoque</h3><button className="modal-close" onClick={() => setShowModal(false)}><X size={18} /></button></div>
            <div className="modal-body"><div className="form-grid">
              <div className="form-group"><label>Data</label><input className="form-input" type="date" value={form.data} onChange={e => setForm({...form, data: e.target.value})} /></div>
              <div className="form-group"><label>Produto</label><input className="form-input" value={form.produto} onChange={e => setForm({...form, produto: e.target.value})} /></div>
              <div className="form-group"><label>Quantidade</label><input className="form-input" type="number" value={form.quantidade} onChange={e => setForm({...form, quantidade: e.target.value})} /></div>
              <div className="form-group"><label>Motivo</label><input className="form-input" value={form.motivo} onChange={e => setForm({...form, motivo: e.target.value})} placeholder="Ex: Avaria, vencido, devolução" /></div>
            </div></div>
            <div className="modal-footer"><button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancelar</button><button className="btn btn-primary" onClick={handleSave}>Registrar Saída</button></div>
          </div>
        </div>
      )}
    </div>
  );
}
