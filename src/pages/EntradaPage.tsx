import { useState } from 'react';
import { Search, Plus, X, ArrowDownToLine } from 'lucide-react';

interface Entrada {
  id: number; data: string; produto: string; quantidade: number; nota_fiscal: string; fornecedor: string;
}

const mock: Entrada[] = [
  { id: 1, data: '2026-07-24', produto: 'Arroz Integral 5kg', quantidade: 100, nota_fiscal: 'NF-001234', fornecedor: 'Distribuidora ABC' },
  { id: 2, data: '2026-07-23', produto: 'Feijão Preto 1kg', quantidade: 200, nota_fiscal: 'NF-001235', fornecedor: 'Atacadão Norte' },
  { id: 3, data: '2026-07-22', produto: 'Coca-Cola 2L', quantidade: 150, nota_fiscal: 'NF-001236', fornecedor: 'Bebidas Sul' },
];

export default function EntradaPage() {
  const [search, setSearch] = useState('');
  const [data, setData] = useState<Entrada[]>(mock);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ data: new Date().toISOString().split('T')[0], produto: '', quantidade: '', nota_fiscal: '', fornecedor: '' });

  const filtered = data.filter(e => e.produto.toLowerCase().includes(search.toLowerCase()) || e.nota_fiscal.includes(search));

  const handleSave = () => {
    if (!form.produto || !form.quantidade) return;
    setData(prev => [{ id: Math.max(0, ...prev.map(e => e.id)) + 1, ...form, quantidade: Number(form.quantidade) }, ...prev]);
    setShowModal(false);
    setForm({ data: new Date().toISOString().split('T')[0], produto: '', quantidade: '', nota_fiscal: '', fornecedor: '' });
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>Entrada de Estoque</h2>
        <div className="action-bar">
          <div className="search-bar"><Search size={16} /><input placeholder="Buscar produto ou NF..." value={search} onChange={e => setSearch(e.target.value)} /></div>
          <button className="btn btn-primary" onClick={() => setShowModal(true)}><Plus size={16} /> Nova Entrada</button>
        </div>
      </div>
      <div className="page-body">
        {filtered.length === 0 ? (
          <div className="empty-state"><ArrowDownToLine size={48} /><p>Nenhuma entrada registrada</p></div>
        ) : (
          <div className="data-table-wrapper"><table className="data-table">
            <thead><tr><th>Data</th><th>Produto</th><th>Quantidade</th><th>Nota Fiscal</th><th>Fornecedor</th></tr></thead>
            <tbody>{filtered.map(e => (
              <tr key={e.id}><td>{new Date(e.data + 'T12:00:00').toLocaleDateString('pt-BR')}</td><td>{e.produto}</td><td style={{fontWeight:600, color:'#10b981'}}>+{e.quantidade}</td><td>{e.nota_fiscal}</td><td>{e.fornecedor}</td></tr>
            ))}</tbody>
          </table></div>
        )}
      </div>
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header"><h3>Nova Entrada de Estoque</h3><button className="modal-close" onClick={() => setShowModal(false)}><X size={18} /></button></div>
            <div className="modal-body"><div className="form-grid">
              <div className="form-group"><label>Data</label><input className="form-input" type="date" value={form.data} onChange={e => setForm({...form, data: e.target.value})} /></div>
              <div className="form-group"><label>Produto</label><input className="form-input" value={form.produto} onChange={e => setForm({...form, produto: e.target.value})} placeholder="Nome do produto" /></div>
              <div className="form-group"><label>Quantidade</label><input className="form-input" type="number" value={form.quantidade} onChange={e => setForm({...form, quantidade: e.target.value})} /></div>
              <div className="form-group"><label>Nota Fiscal</label><input className="form-input" value={form.nota_fiscal} onChange={e => setForm({...form, nota_fiscal: e.target.value})} /></div>
              <div className="form-group"><label>Fornecedor</label><input className="form-input" value={form.fornecedor} onChange={e => setForm({...form, fornecedor: e.target.value})} /></div>
            </div></div>
            <div className="modal-footer"><button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancelar</button><button className="btn btn-primary" onClick={handleSave}>Registrar Entrada</button></div>
          </div>
        </div>
      )}
    </div>
  );
}
