import { useState } from 'react';
import { Search, Eye, FileSpreadsheet } from 'lucide-react';

interface Pedido {
  id: number; numero: string; data: string; cliente: string; total: number; forma_pagamento: string; status: 'concluido' | 'cancelado' | 'pendente'; itens: number;
}

const mock: Pedido[] = [
  { id: 1, numero: 'VND-0001', data: '2026-07-24 20:09', cliente: 'João Silva', total: 145.30, forma_pagamento: 'PIX', status: 'concluido', itens: 4 },
  { id: 2, numero: 'VND-0002', data: '2026-07-24 18:45', cliente: 'Consumidor Final', total: 32.80, forma_pagamento: 'Dinheiro', status: 'concluido', itens: 2 },
  { id: 3, numero: 'VND-0003', data: '2026-07-24 16:20', cliente: 'Maria Oliveira', total: 289.50, forma_pagamento: 'Crédito', status: 'concluido', itens: 8 },
  { id: 4, numero: 'VND-0004', data: '2026-07-24 14:10', cliente: 'Consumidor Final', total: 15.90, forma_pagamento: 'Débito', status: 'cancelado', itens: 1 },
  { id: 5, numero: 'VND-0005', data: '2026-07-23 19:30', cliente: 'Pedro Santos', total: 520.00, forma_pagamento: 'Crédito', status: 'pendente', itens: 15 },
];

export default function PedidosPage() {
  const [search, setSearch] = useState('');
  const [filtro, setFiltro] = useState<'todos' | 'concluido' | 'pendente' | 'cancelado'>('todos');

  const filtered = mock.filter(p => {
    const matchSearch = p.cliente.toLowerCase().includes(search.toLowerCase()) || p.numero.includes(search);
    return filtro === 'todos' ? matchSearch : matchSearch && p.status === filtro;
  });

  const fmt = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const statusStyle = (s: string) => ({
    padding: '3px 10px', borderRadius: 12, fontSize: 11, fontWeight: 600 as const,
    background: s === 'concluido' ? 'rgba(16,185,129,0.1)' : s === 'pendente' ? 'rgba(245,158,11,0.1)' : 'rgba(239,68,68,0.1)',
    color: s === 'concluido' ? '#10b981' : s === 'pendente' ? '#f59e0b' : '#ef4444'
  });

  const totalVendas = mock.filter(p => p.status === 'concluido').reduce((a, p) => a + p.total, 0);

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>Pedidos / Vendas</h2>
        <div className="action-bar">
          <div className="search-bar"><Search size={16} /><input placeholder="Buscar cliente ou número..." value={search} onChange={e => setSearch(e.target.value)} /></div>
          <div style={{ display: 'flex', gap: 4 }}>
            {(['todos', 'concluido', 'pendente', 'cancelado'] as const).map(f => (
              <button key={f} className={`btn btn-sm ${filtro === f ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setFiltro(f)} style={{ textTransform: 'capitalize' }}>{f === 'todos' ? 'Todos' : f === 'concluido' ? 'Concluídos' : f === 'pendente' ? 'Pendentes' : 'Cancelados'}</button>
            ))}
          </div>
        </div>
      </div>
      <div className="page-body">
        <div style={{ display: 'flex', gap: 12, marginBottom: 16, fontSize: 13 }}>
          <span style={{ color: 'var(--text-muted)' }}>Total de vendas concluídas: <strong style={{ color: '#10b981' }}>{fmt(totalVendas)}</strong></span>
          <span style={{ color: 'var(--text-muted)' }}>|</span>
          <span style={{ color: 'var(--text-muted)' }}>{filtered.length} registros</span>
        </div>
        {filtered.length === 0 ? (
          <div className="empty-state"><FileSpreadsheet size={48} /><p>Nenhum pedido encontrado</p></div>
        ) : (
          <div className="data-table-wrapper"><table className="data-table">
            <thead><tr><th>Número</th><th>Data/Hora</th><th>Cliente</th><th>Itens</th><th>Total</th><th>Pagamento</th><th>Status</th><th style={{width:50}}>Ações</th></tr></thead>
            <tbody>{filtered.map(p => (
              <tr key={p.id}><td style={{ fontWeight: 600 }}>{p.numero}</td><td>{p.data}</td><td>{p.cliente}</td><td>{p.itens}</td><td style={{ fontWeight: 700 }}>{fmt(p.total)}</td><td>{p.forma_pagamento}</td>
                <td><span style={statusStyle(p.status)}>{p.status === 'concluido' ? 'Concluído' : p.status === 'pendente' ? 'Pendente' : 'Cancelado'}</span></td>
                <td><button className="btn btn-secondary btn-sm"><Eye size={13} /></button></td></tr>
            ))}</tbody>
          </table></div>
        )}
      </div>
    </div>
  );
}
