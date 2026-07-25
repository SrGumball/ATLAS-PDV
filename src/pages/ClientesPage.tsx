import { useState } from 'react';
import { Search, Plus, Pencil, Trash2, X, Users } from 'lucide-react';

interface Cliente {
  id: number; tipo: string; nome: string; cpf_cnpj: string; rg_ie: string; telefone: string; celular: string; email: string;
  cep: string; endereco: string; numero: string; complemento: string; bairro: string; cidade: string; uf: string;
  data_nascimento: string; limite_credito: number; observacao: string; ativo: boolean;
}

const mock: Cliente[] = [
  { id: 1, tipo: 'PF', nome: 'João Silva', cpf_cnpj: '123.456.789-00', rg_ie: '12.345.678-9', telefone: '(11) 3333-1234', celular: '(11) 99999-1234', email: 'joao@email.com', cep: '01001-000', endereco: 'Rua das Flores', numero: '100', complemento: 'Apt 12', bairro: 'Centro', cidade: 'São Paulo', uf: 'SP', data_nascimento: '1985-03-15', limite_credito: 5000, observacao: 'Cliente VIP', ativo: true },
  { id: 2, tipo: 'PJ', nome: 'Empresa XYZ Ltda', cpf_cnpj: '12.345.678/0001-90', rg_ie: '123.456.789.000', telefone: '(21) 3222-5678', celular: '(21) 98888-5678', email: 'contato@xyz.com', cep: '20040-020', endereco: 'Av. Rio Branco', numero: '500', complemento: 'Sala 301', bairro: 'Centro', cidade: 'Rio de Janeiro', uf: 'RJ', data_nascimento: '', limite_credito: 15000, observacao: '', ativo: true },
  { id: 3, tipo: 'PF', nome: 'Maria Oliveira', cpf_cnpj: '987.654.321-00', rg_ie: '98.765.432-1', telefone: '', celular: '(31) 97777-9012', email: 'maria@email.com', cep: '30130-000', endereco: 'Rua da Bahia', numero: '200', complemento: '', bairro: 'Funcionários', cidade: 'Belo Horizonte', uf: 'MG', data_nascimento: '1990-08-22', limite_credito: 3000, observacao: '', ativo: true },
];

const emptyForm = { tipo: 'PF', nome: '', cpf_cnpj: '', rg_ie: '', telefone: '', celular: '', email: '', cep: '', endereco: '', numero: '', complemento: '', bairro: '', cidade: '', uf: '', data_nascimento: '', limite_credito: '', observacao: '', ativo: true };

export default function ClientesPage() {
  const [search, setSearch] = useState('');
  const [data, setData] = useState<Cliente[]>(mock);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Cliente | null>(null);
  const [form, setForm] = useState<any>(emptyForm);

  const filtered = data.filter(c => c.nome.toLowerCase().includes(search.toLowerCase()) || c.cpf_cnpj.includes(search) || c.celular.includes(search));
  const fmt = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  const openNew = () => { setEditing(null); setForm({...emptyForm}); setShowModal(true); };
  const openEdit = (c: Cliente) => { setEditing(c); setForm({ ...c, limite_credito: String(c.limite_credito) }); setShowModal(true); };
  const handleSave = () => {
    if (!form.nome) return;
    const item = { ...form, limite_credito: Number(form.limite_credito || 0) };
    if (editing) { setData(prev => prev.map(c => c.id === editing.id ? { ...c, ...item } : c)); }
    else { setData(prev => [...prev, { ...item, id: Math.max(0, ...prev.map(c => c.id)) + 1 }]); }
    setShowModal(false);
  };

  const F = (field: string, label: string, props: any = {}) => (
    <div className="form-group" style={props.span ? { gridColumn: `span ${props.span}` } : undefined}>
      <label>{label}</label>
      {props.type === 'select' ? (
        <select className="form-input" value={(form as any)[field]} onChange={e => setForm({...form, [field]: e.target.value})}>{props.options.map((o: string) => <option key={o} value={o}>{o}</option>)}</select>
      ) : props.type === 'textarea' ? (
        <textarea className="form-input" rows={2} value={(form as any)[field]} onChange={e => setForm({...form, [field]: e.target.value})} style={{ resize: 'vertical' }} />
      ) : (
        <input className="form-input" type={props.type || 'text'} value={(form as any)[field]} onChange={e => setForm({...form, [field]: e.target.value})} placeholder={props.placeholder} maxLength={props.maxLength} step={props.step} />
      )}
    </div>
  );

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>Clientes</h2>
        <div className="action-bar">
          <div className="search-bar"><Search size={16} /><input placeholder="Buscar por nome, CPF/CNPJ ou celular..." value={search} onChange={e => setSearch(e.target.value)} /></div>
          <button className="btn btn-primary" onClick={openNew}><Plus size={16} /> Novo Cliente</button>
        </div>
      </div>
      <div className="page-body">
        {filtered.length === 0 ? (
          <div className="empty-state"><Users size={48} /><p>Nenhum cliente encontrado</p></div>
        ) : (
          <div className="data-table-wrapper"><table className="data-table">
            <thead><tr><th>Tipo</th><th>Nome / Razão Social</th><th>CPF/CNPJ</th><th>Celular</th><th>Email</th><th>Cidade/UF</th><th>Limite</th><th>Status</th><th style={{width:80}}>Ações</th></tr></thead>
            <tbody>{filtered.map(c => (
              <tr key={c.id}>
                <td><span style={{ padding: '2px 8px', borderRadius: 8, fontSize: 10, fontWeight: 700, background: c.tipo === 'PJ' ? 'rgba(37,99,235,0.1)' : 'rgba(124,58,237,0.1)', color: c.tipo === 'PJ' ? '#2563eb' : '#7c3aed' }}>{c.tipo}</span></td>
                <td style={{ fontWeight: 600 }}>{c.nome}</td><td>{c.cpf_cnpj}</td><td>{c.celular}</td><td>{c.email}</td><td>{c.cidade}/{c.uf}</td><td>{fmt(c.limite_credito)}</td>
                <td><span style={{ padding: '3px 10px', borderRadius: 12, fontSize: 11, fontWeight: 600, background: c.ativo ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)', color: c.ativo ? '#10b981' : '#ef4444' }}>{c.ativo ? 'Ativo' : 'Inativo'}</span></td>
                <td><div style={{ display: 'flex', gap: 6 }}>
                  <button className="btn btn-secondary btn-sm" onClick={() => openEdit(c)}><Pencil size={13} /></button>
                  <button className="btn btn-danger btn-sm" onClick={() => setData(p => p.filter(x => x.id !== c.id))}><Trash2 size={13} /></button>
                </div></td></tr>
            ))}</tbody>
          </table></div>
        )}
      </div>
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" style={{ maxWidth: 720 }} onClick={e => e.stopPropagation()}>
            <div className="modal-header"><h3>{editing ? 'Editar' : 'Novo'} Cliente</h3><button className="modal-close" onClick={() => setShowModal(false)}><X size={18} /></button></div>
            <div className="modal-body">
              <h4 style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12 }}>Dados Pessoais</h4>
              <div className="form-grid">
                {F('tipo', 'Tipo Pessoa', { type: 'select', options: ['PF', 'PJ'] })}
                {F('nome', form.tipo === 'PJ' ? 'Razão Social' : 'Nome Completo', { span: 2 })}
                {F('cpf_cnpj', form.tipo === 'PJ' ? 'CNPJ' : 'CPF')}
                {F('rg_ie', form.tipo === 'PJ' ? 'Inscrição Estadual' : 'RG')}
                {F('data_nascimento', form.tipo === 'PJ' ? 'Data Abertura' : 'Data Nascimento', { type: 'date' })}
              </div>
              <h4 style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: 1, margin: '20px 0 12px' }}>Contato</h4>
              <div className="form-grid">
                {F('telefone', 'Telefone Fixo')}
                {F('celular', 'Celular / WhatsApp')}
                {F('email', 'Email')}
              </div>
              <h4 style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: 1, margin: '20px 0 12px' }}>Endereço</h4>
              <div className="form-grid">
                {F('cep', 'CEP')}
                {F('endereco', 'Logradouro', { span: 2 })}
                {F('numero', 'Número')}
                {F('complemento', 'Complemento')}
                {F('bairro', 'Bairro')}
                {F('cidade', 'Cidade')}
                {F('uf', 'UF', { maxLength: 2 })}
              </div>
              <h4 style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: 1, margin: '20px 0 12px' }}>Comercial</h4>
              <div className="form-grid">
                {F('limite_credito', 'Limite de Crédito', { type: 'number', step: '0.01' })}
                {F('ativo', 'Status', { type: 'select', options: ['true', 'false'] })}
                {F('observacao', 'Observações', { type: 'textarea', span: 2 })}
              </div>
            </div>
            <div className="modal-footer"><button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancelar</button><button className="btn btn-primary" onClick={handleSave}>Salvar</button></div>
          </div>
        </div>
      )}
    </div>
  );
}
