import { useState } from 'react';
import { Search, AlertTriangle, ClipboardList } from 'lucide-react';

interface ProdutoEstoque {
  id: number; codigo: string; nome: string; categoria: string; estoque: number; estoque_minimo: number; preco_venda: number;
}

const mock: ProdutoEstoque[] = [
  { id: 1, codigo: '001', nome: 'Arroz Integral 5kg', categoria: 'Alimentos', estoque: 45, estoque_minimo: 20, preco_venda: 18.90 },
  { id: 2, codigo: '002', nome: 'Feijão Preto 1kg', categoria: 'Alimentos', estoque: 80, estoque_minimo: 30, preco_venda: 8.50 },
  { id: 3, codigo: '003', nome: 'Óleo de Soja 900ml', categoria: 'Alimentos', estoque: 8, estoque_minimo: 15, preco_venda: 7.90 },
  { id: 4, codigo: '004', nome: 'Coca-Cola 2L', categoria: 'Bebidas', estoque: 120, estoque_minimo: 50, preco_venda: 8.99 },
  { id: 5, codigo: '005', nome: 'Detergente 500ml', categoria: 'Limpeza', estoque: 3, estoque_minimo: 20, preco_venda: 3.50 },
  { id: 6, codigo: '006', nome: 'Sabão em Pó 1kg', categoria: 'Limpeza', estoque: 0, estoque_minimo: 10, preco_venda: 12.90 },
];

export default function InventarioPage() {
  const [search, setSearch] = useState('');
  const [filtro, setFiltro] = useState<'todos' | 'baixo' | 'zerado'>('todos');

  const filtered = mock.filter(p => {
    const matchSearch = p.nome.toLowerCase().includes(search.toLowerCase()) || p.codigo.includes(search);
    if (filtro === 'baixo') return matchSearch && p.estoque > 0 && p.estoque <= p.estoque_minimo;
    if (filtro === 'zerado') return matchSearch && p.estoque === 0;
    return matchSearch;
  });

  const fmt = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const totalItens = mock.reduce((a, p) => a + p.estoque, 0);
  const totalValor = mock.reduce((a, p) => a + p.estoque * p.preco_venda, 0);
  const baixoEstoque = mock.filter(p => p.estoque > 0 && p.estoque <= p.estoque_minimo).length;
  const zerados = mock.filter(p => p.estoque === 0).length;

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>Inventário</h2>
        <div className="action-bar">
          <div className="search-bar"><Search size={16} /><input placeholder="Buscar produto..." value={search} onChange={e => setSearch(e.target.value)} /></div>
        </div>
      </div>
      <div className="page-body">
        <div className="dashboard-grid" style={{ marginBottom: 20 }}>
          <div className="stat-card" style={{ cursor: 'pointer', borderColor: filtro === 'todos' ? '#2563eb' : undefined }} onClick={() => setFiltro('todos')}>
            <div className="stat-card-header"><span>Total de Itens</span></div>
            <div className="stat-card-value">{totalItens}</div>
            <div className="stat-card-sub">Valor total: {fmt(totalValor)}</div>
          </div>
          <div className="stat-card" style={{ cursor: 'pointer', borderColor: filtro === 'baixo' ? '#f59e0b' : undefined }} onClick={() => setFiltro('baixo')}>
            <div className="stat-card-header"><span>Estoque Baixo</span><div className="icon-wrap" style={{ background: 'rgba(245,158,11,0.1)', color: '#f59e0b' }}><AlertTriangle size={18} /></div></div>
            <div className="stat-card-value" style={{ color: '#f59e0b' }}>{baixoEstoque}</div>
            <div className="stat-card-sub">Abaixo do mínimo</div>
          </div>
          <div className="stat-card" style={{ cursor: 'pointer', borderColor: filtro === 'zerado' ? '#ef4444' : undefined }} onClick={() => setFiltro('zerado')}>
            <div className="stat-card-header"><span>Sem Estoque</span><div className="icon-wrap" style={{ background: 'rgba(239,68,68,0.1)', color: '#ef4444' }}><AlertTriangle size={18} /></div></div>
            <div className="stat-card-value" style={{ color: '#ef4444' }}>{zerados}</div>
            <div className="stat-card-sub">Estoque zerado</div>
          </div>
        </div>
        {filtered.length === 0 ? (
          <div className="empty-state"><ClipboardList size={48} /><p>Nenhum produto encontrado</p></div>
        ) : (
          <div className="data-table-wrapper"><table className="data-table">
            <thead><tr><th>Código</th><th>Produto</th><th>Categoria</th><th>Estoque</th><th>Mínimo</th><th>Valor Unit.</th><th>Valor Total</th><th>Status</th></tr></thead>
            <tbody>{filtered.map(p => {
              const status = p.estoque === 0 ? 'zerado' : p.estoque <= p.estoque_minimo ? 'baixo' : 'ok';
              const statusColor = status === 'zerado' ? '#ef4444' : status === 'baixo' ? '#f59e0b' : '#10b981';
              const statusLabel = status === 'zerado' ? 'Sem Estoque' : status === 'baixo' ? 'Estoque Baixo' : 'Normal';
              return (
                <tr key={p.id}><td>{p.codigo}</td><td>{p.nome}</td><td>{p.categoria}</td>
                  <td style={{ fontWeight: 700, color: statusColor }}>{p.estoque}</td>
                  <td>{p.estoque_minimo}</td><td>{fmt(p.preco_venda)}</td><td>{fmt(p.estoque * p.preco_venda)}</td>
                  <td><span style={{ padding: '3px 10px', borderRadius: 12, fontSize: 11, fontWeight: 600, background: `${statusColor}15`, color: statusColor }}>{statusLabel}</span></td>
                </tr>);
            })}</tbody>
          </table></div>
        )}
      </div>
    </div>
  );
}
