import { useState } from 'react';
import { Toaster } from 'sonner';
import LoginPage from './pages/LoginPage';
import TitleBar from './components/TitleBar';
import Toolbar from './components/Toolbar';
import StatusBar from './components/StatusBar';
import HomePage from './pages/HomePage';
import ClientesPage from './pages/ClientesPage';
import FornecedoresPage from './pages/FornecedoresPage';
import ProdutosPage from './pages/ProdutosPage';
import FuncionariosPage from './pages/FuncionariosPage';
import EntradaPage from './pages/EntradaPage';
import SaidaPage from './pages/SaidaPage';
import InventarioPage from './pages/InventarioPage';
import PDVPage from './pages/PDVPage';
import OrcamentosPage from './pages/OrcamentosPage';
import PedidosPage from './pages/PedidosPage';
import CaixaPage from './pages/CaixaPage';
import ContasPagarPage from './pages/ContasPagarPage';
import ContasReceberPage from './pages/ContasReceberPage';
import RelatoriosPage from './pages/RelatoriosPage';
import DashboardPage from './pages/DashboardPage';
import ConfiguracoesPage from './pages/ConfiguracoesPage';

const tabs = ['Principal', 'Cadastros', 'Estoque', 'Vendas', 'Financeiro', 'Relatórios', 'Utilitários', 'Ajuda'];

function App() {
  const [usuario, setUsuario] = useState<any>(null);
  const [activeTab, setActiveTab] = useState('Principal');
  const [currentPage, setCurrentPage] = useState<string | null>(null);

  const handleAction = (id: string) => {
    if (id === 'sair') {
      setUsuario(null); // Desloga
      setCurrentPage(null);
      setActiveTab('Principal');
      return;
    }
    setCurrentPage(id);
    const tabMap: Record<string, string> = {
      clientes: 'Cadastros', fornecedores: 'Cadastros', produtos: 'Cadastros', funcionarios: 'Cadastros',
      entrada: 'Estoque', saida: 'Estoque', inventario: 'Estoque',
      pdv: 'Vendas', orcamentos: 'Vendas', pedidos: 'Vendas',
      caixa: 'Financeiro', contas_pagar: 'Financeiro', contas_receber: 'Financeiro',
      relatorios: 'Relatórios', dashboard: 'Relatórios',
      config: 'Utilitários',
    };
    if (tabMap[id]) setActiveTab(tabMap[id]);
  };

  const handleTab = (tab: string) => {
    setActiveTab(tab);
    if (tab === 'Principal') setCurrentPage(null);
  };

  const renderPage = () => {
    if (!currentPage) return <HomePage />;
    switch (currentPage) {
      case 'clientes': return <ClientesPage />;
      case 'fornecedores': return <FornecedoresPage />;
      case 'produtos': return <ProdutosPage />;
      case 'funcionarios': return <FuncionariosPage />;
      case 'entrada': return <EntradaPage />;
      case 'saida': return <SaidaPage />;
      case 'inventario': return <InventarioPage />;
      case 'pdv': return <PDVPage onExit={() => handleAction('sair')} />;
      case 'orcamentos': return <OrcamentosPage />;
      case 'pedidos': return <PedidosPage />;
      case 'caixa': return <CaixaPage />;
      case 'contas_pagar': return <ContasPagarPage />;
      case 'contas_receber': return <ContasReceberPage />;
      case 'relatorios': return <RelatoriosPage />;
      case 'dashboard': return <DashboardPage />;
      case 'config': return <ConfiguracoesPage />;
      default: return <HomePage />;
    }
  };

  const isPDV = currentPage === 'pdv';

  if (!usuario) {
    return (
      <>
        <TitleBar />
        <LoginPage onLogin={setUsuario} />
      </>
    );
  }

  return (
    <div className="app-layout">
      <Toaster position="top-right" richColors closeButton />
      {!isPDV && <TitleBar />}
      {!isPDV && (
        <nav className="tab-nav">
          {tabs.map(t => (
            <button key={t} className={`tab-btn${activeTab === t ? ' active' : ''}`} onClick={() => handleTab(t)}>
              {t}
            </button>
          ))}
        </nav>
      )}
      {!isPDV && <Toolbar onAction={handleAction} activeTab={activeTab} />}
      {renderPage()}
      {!isPDV && <StatusBar />}
    </div>
  );
}

export default App;
