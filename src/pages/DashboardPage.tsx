import { DollarSign, ShoppingBag, TrendingUp, Users, Package, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const stats = [
  { label: 'Vendas Hoje', value: 'R$ 4.580,00', sub: '+12% vs ontem', icon: <DollarSign size={18} />, up: true },
  { label: 'Pedidos', value: '38', sub: '6 pendentes', icon: <ShoppingBag size={18} />, up: true },
  { label: 'Faturamento Mensal', value: 'R$ 87.250', sub: '+8.5% vs mês anterior', icon: <TrendingUp size={18} />, up: true },
  { label: 'Clientes Ativos', value: '245', sub: '12 novos esta semana', icon: <Users size={18} />, up: true },
  { label: 'Produtos Cadastrados', value: '1.830', sub: '15 com estoque baixo', icon: <Package size={18} />, up: false },
  { label: 'Ticket Médio', value: 'R$ 120,52', sub: '-3% vs semana passada', icon: <DollarSign size={18} />, up: false },
];

export default function DashboardPage() {
  return (
    <div className="page-container">
      <div className="page-header"><h2>Dashboard</h2></div>
      <div className="page-body">
        <div className="dashboard-grid">
          {stats.map((s, i) => (
            <div className="stat-card" key={i}>
              <div className="stat-card-header">
                <span>{s.label}</span>
                <div className="icon-wrap">{s.icon}</div>
              </div>
              <div className="stat-card-value">{s.value}</div>
              <div className="stat-card-sub" style={{ color: s.up ? 'var(--success)' : 'var(--danger)', display: 'flex', alignItems: 'center', gap: 4 }}>
                {s.up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />} {s.sub}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
