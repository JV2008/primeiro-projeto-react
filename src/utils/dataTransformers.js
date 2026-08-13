/**
 * Utilitário para transformar dados de transações em formatos compatíveis com Chart.js
 */

/**
 * Calcula os dados de despesas por categoria para um mês específico
 */
export const getExpensesByCategoryData = (transactions, month, year) => {
  const monthlyTransactions = transactions.filter((t) => {
    const date = parseDate(t.data);
    const transMonth = date.getMonth() + 1;
    const transYear = date.getFullYear();
    return t.tipo === 'despesa' && transMonth === month && transYear === year;
  });

  const categoryTotals = {};
  monthlyTransactions.forEach((t) => {
    if (categoryTotals[t.categoria]) {
      categoryTotals[t.categoria] += t.valor;
    } else {
      categoryTotals[t.categoria] = t.valor;
    }
  });

  return categoryTotals;
};

/**
 * Calcula receitas vs despesas para os últimos 6 meses
 */
export const getRevenueVsExpenseDataLastSixMonths = (transactions) => {
  const monthData = {};
  const monthNames = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

  // Inicializar últimos 6 meses
  const now = new Date();
  for (let i = 5; i >= 0; i--) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = `${monthNames[date.getMonth()]}/${date.getFullYear()}`;
    monthData[key] = { receitas: 0, despesas: 0 };
  }

  // Preencher dados
  transactions.forEach((t) => {
    const date = parseDate(t.data);
    const key = `${monthNames[date.getMonth()]}/${date.getFullYear()}`;

    if (monthData[key]) {
      if (t.tipo === 'receita') {
        monthData[key].receitas += t.valor;
      } else {
        monthData[key].despesas += t.valor;
      }
    }
  });

  const labels = Object.keys(monthData);
  const receitas = labels.map((label) => monthData[label].receitas);
  const despesas = labels.map((label) => monthData[label].despesas);

  return { labels, receitas, despesas };
};

/**
 * Calcula a média de gastos diários para um mês
 */
export const getDailyAverageExpense = (transactions, month, year) => {
  const monthlyExpenses = transactions.filter((t) => {
    const date = parseDate(t.data);
    const transMonth = date.getMonth() + 1;
    const transYear = date.getFullYear();
    return t.tipo === 'despesa' && transMonth === month && transYear === year;
  });

  const totalExpenses = monthlyExpenses.reduce((sum, t) => sum + t.valor, 0);
  const daysInMonth = new Date(year, month, 0).getDate();

  return (totalExpenses / daysInMonth).toFixed(2);
};

/**
 * Calcula a taxa de poupança (percentual de quanto sobrou)
 */
export const getSavingsRate = (transactions, month, year) => {
  const monthlyTransactions = transactions.filter((t) => {
    const date = parseDate(t.data);
    const transMonth = date.getMonth() + 1;
    const transYear = date.getFullYear();
    return transMonth === month && transYear === year;
  });

  const totalIncome = monthlyTransactions
    .filter((t) => t.tipo === 'receita')
    .reduce((sum, t) => sum + t.valor, 0);

  const totalExpenses = monthlyTransactions
    .filter((t) => t.tipo === 'despesa')
    .reduce((sum, t) => sum + t.valor, 0);

  if (totalIncome === 0) return 0;

  const savings = ((totalIncome - totalExpenses) / totalIncome) * 100;
  return Math.max(0, savings).toFixed(2);
};

/**
 * Formata data em string "DD/MM/YYYY" para objeto Date
 */
export const parseDate = (dateString) => {
  const [day, month, year] = dateString.split('/').map(Number);
  return new Date(year, month - 1, day);
};

/**
 * Obtém o mês e ano atual em formato separado
 */
export const getCurrentMonthYear = () => {
  const now = new Date();
  return {
    month: now.getMonth() + 1,
    year: now.getFullYear(),
  };
};

/**
 * Gera lista de meses disponíveis com base nas transações
 */
export const getAvailableMonths = (transactions) => {
  const months = new Set();

  transactions.forEach((t) => {
    const date = parseDate(t.data);
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    months.add(key);
  });

  return Array.from(months)
    .sort()
    .reverse()
    .map((key) => {
      const [year, month] = key.split('-').map(Number);
      return { month, year };
    });
};

/**
 * Formata valor em moeda BRL
 */
export const formatCurrency = (value) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
};
