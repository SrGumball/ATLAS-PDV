import { useState } from 'react';
import { Search, Plus, Pencil, Trash2, X, UserCog } from 'lucide-react';

interface Funcionario {
  id: number; nome: string; cpf: string; cargo: string; telefone: string; email: string; salario: number; ativo: boolean;
}

const mock: Funcionario[] = [
  { id: 1, nome: 'Admin Sistema', cpf: '000.000.000-00', cargo: 'Administrador', telefone: '(11) 99999-0000', email: 'admin@atlaspdv.com', salario: 5000, ativo: true },
  { id: 2, nome: 'Maria Caixa', cpf: '111.222.333-44', cargo: 'Operador de Caixa', telefone: '(11) 98888-1111', email: 'maria@atlaspdv.com', salario: 2200, ativo: true },
  { id: 3, nome: 'José Estoque', cpf: '555.666.777-88', cargo: 'Estoquista', telefone: '(11) 97777-2222', email: 'jose@atlaspdv.com', salario: 2000, ativo: true },
];

export default function FuncionariosPage() {
  const [search, setSearch] = useState('');
  const [data, setData] = useState<Funcionario[]>(mock);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Funcionario | null>(null);
  const [form, setForm] = useState({ nome: '', cpf: '', cargo: '', telefone: '', email: '', salario: '', ativo: true });

  const filtered = data.filter(f => f.nome.toLowerCase().includes(search.toLowerCase()) || f.cpf.includes(search));
  const fmt = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  const openNew = () => { setEditing(null); setForm({ nome: '', cpf: '', cargo: '', telefone: '', email: '', salario: '', ativo: true }); setShowModal(true); };
  const openEdit = (f: Funcionario) => { setEditing(f); setForm({ nome: f.nome, cpf: f.cpf, cargo: f.cargo, telefone: f.telefone, email: f.email, salario: String(f.salario), ativo: f.ativo }); setShowModal(true); };
  const handleSave = () => {
    if (!form.nome) return;
    if (editing) { setData(prev => prev.map(f => f.id === editing.id ? { ...f, ...form, salario: Number(form.salario) } : f)); }
    else { setData(prev => [...prev, { id: Math.max(0, ...prev.map(f => f.id)) + 1, ...form, salario: Number(form.salario) }]); }
    setShowModal(false);
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>Funcionários</h2>
        <div className="action-bar">
          <div className="search-bar"><Search size={16} /><input placeholder="Buscar..." value={search} onChange={e => setSearch(e.target.value)} /></div>
          <button className="btn btn-primary" onClick={openNew}><Plus size={16} /> Novo Funcionário</button>
        </div>
      </div>
      <div className="page-body">
        {filtered.length === 0 ? (
          <div className="empty-state"><UserCog size={48} /><p>Nenhum funcionário encontrado</p></div>
        ) : (
          <div className="data-table-wrapper"><table className="data-table">
            <thead><tr><th>Nome</th><th>CPF</th><th>Cargo</th><th>Telefone</th><th>Salário</th><th>Status</th><th style={{width:80}}>Ações</th></tr></thead>
            <tbody>{filtered.map(f => (
              <tr key={f.id}><td>{f.nome}</td><td>{f.cpf}</td><td>{f.cargo}</td><td>{f.telefone}</td><td>{fmt(f.salario)}</td>
                <td><span style={{ padding: '3px 10px', borderRadius: 12, fontSize: 11, fontWeight: 600, background: f.ativo ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)', color: f.ativo ? '#10b981' : '#ef4444' }}>{f.ativo ? 'Ativo' : 'Inativo'}</span></td>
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
            <div className="modal-header"><h3>{editing ? 'Editar' : 'Novo'} Funcionário</h3><button className="modal-close" onClick={() => setShowModal(false)}><X size={18} /></button></div>
            <div className="modal-body"><div className="form-grid">
              <div className="form-group"><label>Nome</label><input className="form-input" value={form.nome} onChange={e => setForm({...form, nome: e.target.value})} /></div>
              <div className="form-group"><label>CPF</label><input className="form-input" value={form.cpf} onChange={e => setForm({...form, cpf: e.target.value})} /></div>
              <div className="form-group"><label>Cargo</label><input className="form-input" value={form.cargo} onChange={e => setForm({...form, cargo: e.target.value})} /></div>
              <div className="form-group"><label>Telefone</label><input className="form-input" value={form.telefone} onChange={e => setForm({...form, telefone: e.target.value})} /></div>
              <div className="form-group"><label>Email</label><input className="form-input" value={form.email} onChange={e => setForm({...form, email: e.target.value})} /></div>
              <div className="form-group"><label>Salário</label><input className="form-input" type="number" step="0.01" value={form.salario} onChange={e => setForm({...form, salario: e.target.value})} /></div>
              <div className="form-group"><label>Status</label>
                <select className="form-input" value={form.ativo ? 'true' : 'false'} onChange={e => setForm({...form, ativo: e.target.value === 'true'})}>
                  <option value="true">Ativo</option><option value="false">Inativo</option>
                </select>
              </div>
            </div></div>
            <div className="modal-footer"><button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancelar</button><button className="btn btn-primary" onClick={handleSave}>Salvar</button></div>
          </div>
        </div>
      )}
    </div>
  );
}
