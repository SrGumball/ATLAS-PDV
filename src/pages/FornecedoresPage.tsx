import { useState } from 'react';
import { Search, Plus, Pencil, Trash2, X, Truck } from 'lucide-react';

interface Fornecedor {
  id: number; razao_social: string; cnpj: string; telefone: string; email: string; contato: string; cidade: string; uf: string;
}

const mock: Fornecedor[] = [
  { id: 1, razao_social: 'Distribuidora ABC Ltda', cnpj: '12.345.678/0001-90', telefone: '(11) 3333-1234', email: 'contato@abc.com', contato: 'Carlos', cidade: 'São Paulo', uf: 'SP' },
  { id: 2, razao_social: 'Atacadão Norte S.A.', cnpj: '98.765.432/0001-10', telefone: '(92) 3222-5678', email: 'vendas@norte.com', contato: 'Ana', cidade: 'Manaus', uf: 'AM' },
  { id: 3, razao_social: 'Bebidas Sul Ltda', cnpj: '45.678.901/0001-23', telefone: '(51) 3111-9012', email: 'comercial@sul.com', contato: 'Roberto', cidade: 'Porto Alegre', uf: 'RS' },
];

export default function FornecedoresPage() {
  const [search, setSearch] = useState('');
  const [data, setData] = useState<Fornecedor[]>(mock);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Fornecedor | null>(null);
  const [form, setForm] = useState({ razao_social: '', cnpj: '', telefone: '', email: '', contato: '', cidade: '', uf: '' });

  const filtered = data.filter(f => f.razao_social.toLowerCase().includes(search.toLowerCase()) || f.cnpj.includes(search));

  const openNew = () => { setEditing(null); setForm({ razao_social: '', cnpj: '', telefone: '', email: '', contato: '', cidade: '', uf: '' }); setShowModal(true); };
  const openEdit = (f: Fornecedor) => { setEditing(f); setForm({ razao_social: f.razao_social, cnpj: f.cnpj, telefone: f.telefone, email: f.email, contato: f.contato, cidade: f.cidade, uf: f.uf }); setShowModal(true); };
  const handleSave = () => {
    if (!form.razao_social) return;
    if (editing) { setData(prev => prev.map(f => f.id === editing.id ? { ...f, ...form } : f)); }
    else { setData(prev => [...prev, { id: Math.max(0, ...prev.map(f => f.id)) + 1, ...form }]); }
    setShowModal(false);
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>Fornecedores</h2>
        <div className="action-bar">
          <div className="search-bar"><Search size={16} /><input placeholder="Buscar..." value={search} onChange={e => setSearch(e.target.value)} /></div>
          <button className="btn btn-primary" onClick={openNew}><Plus size={16} /> Novo Fornecedor</button>
        </div>
      </div>
      <div className="page-body">
        {filtered.length === 0 ? (
          <div className="empty-state"><Truck size={48} /><p>Nenhum fornecedor encontrado</p></div>
        ) : (
          <div className="data-table-wrapper"><table className="data-table">
            <thead><tr><th>Razão Social</th><th>CNPJ</th><th>Telefone</th><th>Contato</th><th>Cidade</th><th>UF</th><th style={{width:80}}>Ações</th></tr></thead>
            <tbody>{filtered.map(f => (
              <tr key={f.id}><td>{f.razao_social}</td><td>{f.cnpj}</td><td>{f.telefone}</td><td>{f.contato}</td><td>{f.cidade}</td><td>{f.uf}</td>
                <td><div style={{ display: 'flex', gap: 6 }}>
                  <button className="btn btn-secondary btn-sm" onClick={() => openEdit(f)}><Pencil size={13} /></button>
                  <button className="btn btn-danger btn-sm" onClick={() => setData(p => p.filter(x => x.id !== f.id))}><Trash2 size={13} /></button>
                </div></td></tr>
            ))}</tbody>
          </table></div>
        )}
      </div>
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header"><h3>{editing ? 'Editar' : 'Novo'} Fornecedor</h3><button className="modal-close" onClick={() => setShowModal(false)}><X size={18} /></button></div>
            <div className="modal-body"><div className="form-grid">
              <div className="form-group"><label>Razão Social</label><input className="form-input" value={form.razao_social} onChange={e => setForm({...form, razao_social: e.target.value})} /></div>
              <div className="form-group"><label>CNPJ</label><input className="form-input" value={form.cnpj} onChange={e => setForm({...form, cnpj: e.target.value})} /></div>
              <div className="form-group"><label>Telefone</label><input className="form-input" value={form.telefone} onChange={e => setForm({...form, telefone: e.target.value})} /></div>
              <div className="form-group"><label>Email</label><input className="form-input" value={form.email} onChange={e => setForm({...form, email: e.target.value})} /></div>
              <div className="form-group"><label>Contato</label><input className="form-input" value={form.contato} onChange={e => setForm({...form, contato: e.target.value})} /></div>
              <div className="form-group"><label>Cidade</label><input className="form-input" value={form.cidade} onChange={e => setForm({...form, cidade: e.target.value})} /></div>
              <div className="form-group"><label>UF</label><input className="form-input" value={form.uf} onChange={e => setForm({...form, uf: e.target.value})} maxLength={2} /></div>
            </div></div>
            <div className="modal-footer"><button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancelar</button><button className="btn btn-primary" onClick={handleSave}>Salvar</button></div>
          </div>
        </div>
      )}
    </div>
  );
}
