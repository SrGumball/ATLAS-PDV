import { useState } from 'react';
import { Search, Plus, Pencil, Trash2, X, Package as PackageIcon } from 'lucide-react';

interface Produto {
  id: number;
  codigo: string;
  nome: string;
  categoria: string;
  unidade: string;
  preco_custo: number;
  preco_venda: number;
  estoque: number;
}

const mockData: Produto[] = [
  { id: 1, codigo: '001', nome: 'Arroz Integral 5kg', categoria: 'Alimentos', unidade: 'UN', preco_custo: 12.50, preco_venda: 18.90, estoque: 45 },
  { id: 2, codigo: '002', nome: 'Feijão Preto 1kg', categoria: 'Alimentos', unidade: 'UN', preco_custo: 5.20, preco_venda: 8.50, estoque: 80 },
  { id: 3, codigo: '003', nome: 'Óleo de Soja 900ml', categoria: 'Alimentos', unidade: 'UN', preco_custo: 4.80, preco_venda: 7.90, estoque: 60 },
  { id: 4, codigo: '004', nome: 'Coca-Cola 2L', categoria: 'Bebidas', unidade: 'UN', preco_custo: 5.00, preco_venda: 8.99, estoque: 120 },
  { id: 5, codigo: '005', nome: 'Detergente Líquido 500ml', categoria: 'Limpeza', unidade: 'UN', preco_custo: 1.80, preco_venda: 3.50, estoque: 200 },
];

export default function ProdutosPage() {
  const [search, setSearch] = useState('');
  const [produtos, setProdutos] = useState<Produto[]>(mockData);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Produto | null>(null);
  const [form, setForm] = useState({ codigo: '', nome: '', categoria: '', unidade: 'UN', preco_custo: '', preco_venda: '', estoque: '' });

  const filtered = produtos.filter(p =>
    p.nome.toLowerCase().includes(search.toLowerCase()) ||
    p.codigo.includes(search)
  );

  const openNew = () => { setEditing(null); setForm({ codigo: '', nome: '', categoria: '', unidade: 'UN', preco_custo: '', preco_venda: '', estoque: '' }); setShowModal(true); };
  const openEdit = (p: Produto) => { setEditing(p); setForm({ codigo: p.codigo, nome: p.nome, categoria: p.categoria, unidade: p.unidade, preco_custo: String(p.preco_custo), preco_venda: String(p.preco_venda), estoque: String(p.estoque) }); setShowModal(true); };

  const handleSave = () => {
    if (!form.nome) return;
    if (editing) {
      setProdutos(prev => prev.map(p => p.id === editing.id ? { ...p, ...form, preco_custo: Number(form.preco_custo), preco_venda: Number(form.preco_venda), estoque: Number(form.estoque) } : p));
    } else {
      const newId = Math.max(0, ...produtos.map(p => p.id)) + 1;
      setProdutos(prev => [...prev, { id: newId, ...form, preco_custo: Number(form.preco_custo), preco_venda: Number(form.preco_venda), estoque: Number(form.estoque) }]);
    }
    setShowModal(false);
  };

  const handleDelete = (id: number) => { setProdutos(prev => prev.filter(p => p.id !== id)); };

  const fmt = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>Produtos</h2>
        <div className="action-bar">
          <div className="search-bar">
            <Search size={16} />
            <input placeholder="Buscar por nome ou código..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <button className="btn btn-primary" onClick={openNew}><Plus size={16} /> Novo Produto</button>
        </div>
      </div>
      <div className="page-body">
        {filtered.length === 0 ? (
          <div className="empty-state"><PackageIcon size={48} /><p>Nenhum produto encontrado</p></div>
        ) : (
          <div className="data-table-wrapper">
            <table className="data-table">
              <thead><tr><th>Código</th><th>Nome</th><th>Categoria</th><th>UN</th><th>Custo</th><th>Venda</th><th>Estoque</th><th style={{width:80}}>Ações</th></tr></thead>
              <tbody>
                {filtered.map(p => (
                  <tr key={p.id}>
                    <td>{p.codigo}</td><td>{p.nome}</td><td>{p.categoria}</td><td>{p.unidade}</td>
                    <td>{fmt(p.preco_custo)}</td><td>{fmt(p.preco_venda)}</td><td>{p.estoque}</td>
                    <td>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button className="btn btn-secondary btn-sm" onClick={() => openEdit(p)}><Pencil size={13} /></button>
                        <button className="btn btn-danger btn-sm" onClick={() => handleDelete(p.id)}><Trash2 size={13} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editing ? 'Editar Produto' : 'Novo Produto'}</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}><X size={18} /></button>
            </div>
            <div className="modal-body">
              <div className="form-grid">
                <div className="form-group"><label>Código</label><input className="form-input" value={form.codigo} onChange={e => setForm({...form, codigo: e.target.value})} /></div>
                <div className="form-group"><label>Nome</label><input className="form-input" value={form.nome} onChange={e => setForm({...form, nome: e.target.value})} /></div>
                <div className="form-group"><label>Categoria</label><input className="form-input" value={form.categoria} onChange={e => setForm({...form, categoria: e.target.value})} /></div>
                <div className="form-group"><label>Unidade</label><input className="form-input" value={form.unidade} onChange={e => setForm({...form, unidade: e.target.value})} /></div>
                <div className="form-group"><label>Preço Custo</label><input className="form-input" type="number" step="0.01" value={form.preco_custo} onChange={e => setForm({...form, preco_custo: e.target.value})} /></div>
                <div className="form-group"><label>Preço Venda</label><input className="form-input" type="number" step="0.01" value={form.preco_venda} onChange={e => setForm({...form, preco_venda: e.target.value})} /></div>
                <div className="form-group"><label>Estoque</label><input className="form-input" type="number" value={form.estoque} onChange={e => setForm({...form, estoque: e.target.value})} /></div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancelar</button>
              <button className="btn btn-primary" onClick={handleSave}>Salvar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
