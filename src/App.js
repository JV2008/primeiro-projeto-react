import React, { useState, useEffect } from 'react';
import './App.css';
import './components/analytics/analytics.css';
import AnalyticsDashboard from './components/analytics/AnalyticsDashboard';

// Ícones personalizados
const Icons = {
  wallet: '💰',
  plus: '➕',
  income: '📈',
  expense: '📉',
  delete: '🗑️',
  filter: '⚙️',
};

// Componente Dashboard - KPIs Principais
const DashboardKPIs = ({ totalReceitas, totalDespesas }) => {
  const saldoAtual = totalReceitas - totalDespesas;

  return (
    <div className="dashboard-kpis">
      <div className="kpi-card kpi-saldo">
        <div className="kpi-icon">{Icons.wallet}</div>
        <div className="kpi-content">
          <h3 className="kpi-label">Saldo Atual</h3>
          <p className={`kpi-value ${saldoAtual >= 0 ? 'positive' : 'negative'}`}>
            R$ {saldoAtual.toFixed(2)}
          </p>
        </div>
      </div>

      <div className="kpi-card kpi-receita">
        <div className="kpi-icon">{Icons.income}</div>
        <div className="kpi-content">
          <h3 className="kpi-label">Receitas</h3>
          <p className="kpi-value positive">R$ {totalReceitas.toFixed(2)}</p>
        </div>
      </div>

      <div className="kpi-card kpi-despesa">
        <div className="kpi-icon">{Icons.expense}</div>
        <div className="kpi-content">
          <h3 className="kpi-label">Despesas</h3>
          <p className="kpi-value negative">R$ {totalDespesas.toFixed(2)}</p>
        </div>
      </div>
    </div>
  );
};

// Componente Formulário de Transação
const TransactionForm = ({ onAddTransaction }) => {
  const [descricao, setDescricao] = useState('');
  const [valor, setValor] = useState('');
  const [tipo, setTipo] = useState('receita');
  const [categoria, setCategoria] = useState('Salário');

  const categoriasReceita = ['Salário', 'Freelance', 'Investimento', 'Bônus', 'Outros'];
  const categoriasDespesa = ['Alimentação', 'Transporte', 'Aluguel', 'Utilidades', 'Lazer', 'Saúde', 'Educação', 'Compras', 'Outros'];

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!descricao.trim() || !valor.trim()) {
      alert('Por favor, preencha todos os campos');
      return;
    }

    const valorNum = parseFloat(valor);
    if (valorNum <= 0) {
      alert('O valor deve ser maior que zero');
      return;
    }

    onAddTransaction({
      descricao,
      valor: valorNum,
      tipo,
      categoria,
      id: Date.now(),
      data: new Date().toLocaleDateString('pt-BR'),
    });

    setDescricao('');
    setValor('');
    setTipo('receita');
    setCategoria('Salário');
  };

  const categoriasDisponiveis = tipo === 'receita' ? categoriasReceita : categoriasDespesa;

  return (
    <div className="form-card">
      <div className="form-header">
        <h2>{Icons.plus} Adicionar Transação</h2>
        <p>Registre sua entrada ou saída financeira</p>
      </div>

      <form onSubmit={handleSubmit} className="transaction-form">
        <div className="form-row">
          <div className="form-group full-width">
            <label>Descrição</label>
            <input
              type="text"
              value={descricao}
              onChange={(e) => setDescricao(e.target.value)}
              placeholder="Ex: Salário de maio, Almoço..."
              className="form-input"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Valor (R$)</label>
            <input
              type="number"
              step="0.01"
              min="0"
              value={valor}
              onChange={(e) => setValor(e.target.value)}
              placeholder="0.00"
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label>Tipo</label>
            <select
              value={tipo}
              onChange={(e) => {
                setTipo(e.target.value);
                setCategoria(e.target.value === 'receita' ? 'Salário' : 'Alimentação');
              }}
              className="form-input"
            >
              <option value="receita">Receita</option>
              <option value="despesa">Despesa</option>
            </select>
          </div>

          <div className="form-group">
            <label>Categoria</label>
            <select value={categoria} onChange={(e) => setCategoria(e.target.value)} className="form-input">
              {categoriasDisponiveis.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button type="submit" className="btn-submit">
          Adicionar Transação
        </button>
      </form>
    </div>
  );
};

// Componente Item de Transação (Tabela)
const TransactionTableRow = ({ transaction, onDelete }) => {
  const isReceita = transaction.tipo === 'receita';
  const sinal = isReceita ? '+' : '-';

  const getCategoryColor = (category) => {
    const colors = {
      'Salário': 'tag-blue',
      'Freelance': 'tag-purple',
      'Investimento': 'tag-green',
      'Bônus': 'tag-yellow',
      'Alimentação': 'tag-orange',
      'Transporte': 'tag-red',
      'Aluguel': 'tag-blue',
      'Utilidades': 'tag-gray',
      'Lazer': 'tag-pink',
      'Saúde': 'tag-teal',
      'Educação': 'tag-indigo',
      'Compras': 'tag-rose',
    };
    return colors[category] || 'tag-gray';
  };

  return (
    <tr className="transaction-row">
      <td className="col-descricao">
        <span className="transaction-desc">{transaction.descricao}</span>
      </td>
      <td className="col-categoria">
        <span className={`tag ${getCategoryColor(transaction.categoria)}`}>
          {transaction.categoria}
        </span>
      </td>
      <td className="col-data">
        <span className="transaction-date">{transaction.data}</span>
      </td>
      <td className="col-valor">
        <span className={`valor-badge ${isReceita ? 'positive' : 'negative'}`}>
          {sinal} R$ {transaction.valor.toFixed(2)}
        </span>
      </td>
      <td className="col-acao">
        <button
          className="btn-delete-row"
          onClick={() => {
            if (window.confirm('Deseja excluir esta transação?')) {
              onDelete(transaction.id);
            }
          }}
          title="Deletar transação"
        >
          {Icons.delete}
        </button>
      </td>
    </tr>
  );
};

// Componente Lista de Transações (Tabela)
const TransactionTable = ({ transactions, onDeleteTransaction }) => {
  if (transactions.length === 0) {
    return (
      <div className="table-container empty-state">
        <div className="empty-state-content">
          <p className="empty-icon">📭</p>
          <h3>Nenhuma transação registrada</h3>
          <p>Comece adicionando uma transação para ver seu histórico aqui.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="table-container">
      <div className="table-header">
        <h2>Histórico de Transações</h2>
        <span className="transaction-count">{transactions.length} transações</span>
      </div>
      <table className="transactions-table">
        <thead>
          <tr>
            <th className="col-descricao">Descrição</th>
            <th className="col-categoria">Categoria</th>
            <th className="col-data">Data</th>
            <th className="col-valor">Valor</th>
            <th className="col-acao">Ação</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((transaction) => (
            <TransactionTableRow
              key={transaction.id}
              transaction={transaction}
              onDelete={onDeleteTransaction}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};

// Componente Principal
const App = () => {
  const [transactions, setTransactions] = useState([]);
  const [filterType, setFilterType] = useState('todos');
  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard' ou 'analytics'

  // Carregar dados do LocalStorage ao montar
  useEffect(() => {
    const savedTransactions = localStorage.getItem('transactions');
    if (savedTransactions) {
      try {
        setTransactions(JSON.parse(savedTransactions));
      } catch (error) {
        console.error('Erro ao carregar transações:', error);
      }
    }
  }, []);

  // Salvar dados no LocalStorage quando transactions mudar
  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  const handleAddTransaction = (transaction) => {
    setTransactions([transaction, ...transactions]);
  };

  const handleDeleteTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  // Calcular totais
  const totalReceitas = transactions
    .filter((t) => t.tipo === 'receita')
    .reduce((sum, t) => sum + t.valor, 0);

  const totalDespesas = transactions
    .filter((t) => t.tipo === 'despesa')
    .reduce((sum, t) => sum + t.valor, 0);

  // Filtrar transações
  const transactionsFiltradas =
    filterType === 'receita'
      ? transactions.filter((t) => t.tipo === 'receita')
      : filterType === 'despesa'
      ? transactions.filter((t) => t.tipo === 'despesa')
      : transactions;

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <div>
            <h1 className="header-title">Organizador de Finanças</h1>
            <p className="header-subtitle">Controle suas receitas e despesas com inteligência</p>
          </div>
        </div>

        {/* Abas de Navegação */}
        <div className="app-tabs">
          <button
            className={`tab-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <span className="tab-icon">💳</span>
            Transações
          </button>
          <button
            className={`tab-btn ${activeTab === 'analytics' ? 'active' : ''}`}
            onClick={() => setActiveTab('analytics')}
          >
            <span className="tab-icon">📊</span>
            Análises & Relatórios
          </button>
        </div>
      </header>

      <main className="app-main">
        {/* Dashboard Principal - Transações */}
        {activeTab === 'dashboard' && (
          <>
            {/* KPIs */}
            <DashboardKPIs totalReceitas={totalReceitas} totalDespesas={totalDespesas} />

            {/* Formulário e Histórico lado a lado */}
            <div className="content-wrapper">
              <div className="form-section">
                <TransactionForm onAddTransaction={handleAddTransaction} />
              </div>

              <div className="history-section">
                <div className="filter-controls">
                  <button
                    className={`filter-btn ${filterType === 'todos' ? 'active' : ''}`}
                    onClick={() => setFilterType('todos')}
                  >
                    Todas ({transactions.length})
                  </button>
                  <button
                    className={`filter-btn ${filterType === 'receita' ? 'active' : ''}`}
                    onClick={() => setFilterType('receita')}
                  >
                    Receitas ({transactions.filter((t) => t.tipo === 'receita').length})
                  </button>
                  <button
                    className={`filter-btn ${filterType === 'despesa' ? 'active' : ''}`}
                    onClick={() => setFilterType('despesa')}
                  >
                    Despesas ({transactions.filter((t) => t.tipo === 'despesa').length})
                  </button>
                </div>

                <TransactionTable
                  transactions={transactionsFiltradas}
                  onDeleteTransaction={handleDeleteTransaction}
                />
              </div>
            </div>
          </>
        )}

        {/* Dashboard de Analytics */}
        {activeTab === 'analytics' && <AnalyticsDashboard transactions={transactions} />}
      </main>

      <footer className="app-footer">
        <p>💎 Organizador de Finanças Pessoais © 2024 | Desenvolvido com React e ❤️</p>
      </footer>
    </div>
  );
};

export default App;
