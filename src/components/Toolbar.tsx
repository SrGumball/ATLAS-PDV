import {
  Users, Truck, Package, UserCog,
  ArrowDownToLine, ArrowUpFromLine, ClipboardList,
  ShoppingCart, FileText, FileSpreadsheet,
  Wallet, CreditCard, Receipt,
  BarChart3, LayoutDashboard,
  Settings, LogOut
} from 'lucide-react';

export interface ToolbarAction {
  id: string;
  label: string;
  icon: React.ReactNode;
  group: string;
  color: string;
  isExit?: boolean;
}

export const toolbarItems: ToolbarAction[] = [
  { id: 'clientes',      label: 'Clientes',        icon: <Users size={24} />,            group: 'Cadastros',   color: '#2563eb' },
  { id: 'fornecedores',  label: 'Fornecedores',     icon: <Truck size={24} />,            group: 'Cadastros',   color: '#0891b2' },
  { id: 'produtos',      label: 'Produtos',         icon: <Package size={24} />,          group: 'Cadastros',   color: '#b45309' },
  { id: 'funcionarios',  label: 'Funcionários',     icon: <UserCog size={24} />,          group: 'Cadastros',   color: '#7c3aed' },
  { id: 'entrada',       label: 'Entrada',          icon: <ArrowDownToLine size={24} />,  group: 'Estoque',     color: '#059669' },
  { id: 'saida',         label: 'Saída',            icon: <ArrowUpFromLine size={24} />,  group: 'Estoque',     color: '#dc2626' },
  { id: 'inventario',    label: 'Inventário',       icon: <ClipboardList size={24} />,    group: 'Estoque',     color: '#d97706' },
  { id: 'pdv',           label: 'PDV',              icon: <ShoppingCart size={24} />,      group: 'Vendas',      color: '#16a34a' },
  { id: 'orcamentos',    label: 'Orçamentos',       icon: <FileText size={24} />,         group: 'Vendas',      color: '#4f46e5' },
  { id: 'pedidos',       label: 'Pedidos',          icon: <FileSpreadsheet size={24} />,  group: 'Vendas',      color: '#0369a1' },
  { id: 'caixa',         label: 'Caixa',            icon: <Wallet size={24} />,           group: 'Financeiro',  color: '#15803d' },
  { id: 'contas_pagar',  label: 'Contas a Pagar',   icon: <CreditCard size={24} />,       group: 'Financeiro',  color: '#ca8a04' },
  { id: 'contas_receber',label: 'Contas a Receber',  icon: <Receipt size={24} />,          group: 'Financeiro',  color: '#0d9488' },
  { id: 'relatorios',    label: 'Relatórios',       icon: <BarChart3 size={24} />,        group: 'Relatórios',  color: '#2563eb' },
  { id: 'dashboard',     label: 'Dashboard',        icon: <LayoutDashboard size={24} />,  group: 'Relatórios',  color: '#7c3aed' },
  { id: 'config',        label: 'Configurações',    icon: <Settings size={24} />,         group: 'Sistema',     color: '#6b7280' },
  { id: 'sair',          label: 'Sair',             icon: <LogOut size={24} />,           group: 'Sistema',     color: '#dc2626', isExit: true },
];

interface Props {
  onAction: (id: string) => void;
  activeTab: string;
}

export default function Toolbar({ onAction, activeTab }: Props) {
  let visibleItems = toolbarItems;
  
  if (activeTab !== 'Principal') {
    visibleItems = toolbarItems.filter(i => {
      if (activeTab === 'Utilitários') return i.group === 'Sistema';
      if (activeTab === 'Ajuda') return false;
      return i.group === activeTab;
    });
  }

  const groups = [...new Set(visibleItems.map(i => i.group))];

  return (
    <div className="toolbar">
      {groups.map(group => (
        <div className="toolbar-group" key={group}>
          {visibleItems.filter(i => i.group === group).map(item => (
            <button
              key={item.id}
              className={`toolbar-item${item.isExit ? ' exit-btn' : ''}`}
              onClick={() => onAction(item.id)}
              title={item.label}
            >
              <div className="icon" style={{ color: item.color }}>{item.icon}</div>
              <span className="label">{item.label}</span>
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}
