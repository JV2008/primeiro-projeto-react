/**
 * Configurações padrão para gráficos Chart.js
 */

// Paleta de cores moderna para as categorias
export const categoryColors = {
  'Salário': '#3b82f6',
  'Freelance': '#a855f7',
  'Investimento': '#10b981',
  'Bônus': '#f59e0b',
  'Alimentação': '#f97316',
  'Transporte': '#ef4444',
  'Aluguel': '#3b82f6',
  'Utilidades': '#6b7280',
  'Lazer': '#ec4899',
  'Saúde': '#14b8a6',
  'Educação': '#6366f1',
  'Compras': '#f43f5e',
  'Outros': '#8b5cf6',
};

// Configuração padrão para gráficos de rosca/pizza
export const doughnutChartOptions = {
  responsive: true,
  maintainAspectRatio: true,
  plugins: {
    legend: {
      position: 'right',
      labels: {
        padding: 15,
        font: {
          size: 12,
          weight: '600',
        },
        usePointStyle: true,
      },
    },
    tooltip: {
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
      padding: 12,
      titleFont: { size: 13, weight: 'bold' },
      bodyFont: { size: 12 },
      displayColors: true,
      borderColor: 'rgba(255, 255, 255, 0.2)',
      borderWidth: 1,
      callbacks: {
        label: function (context) {
          const total = context.dataset.data.reduce((a, b) => a + b, 0);
          const percentage = ((context.parsed / total) * 100).toFixed(1);
          return `${context.label}: R$ ${context.parsed.toFixed(2)} (${percentage}%)`;
        },
      },
    },
  },
};

// Configuração padrão para gráficos de barras
export const barChartOptions = {
  responsive: true,
  maintainAspectRatio: true,
  plugins: {
    legend: {
      display: true,
      labels: {
        padding: 15,
        font: {
          size: 12,
          weight: '600',
        },
        usePointStyle: true,
      },
    },
    tooltip: {
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
      padding: 12,
      titleFont: { size: 13, weight: 'bold' },
      bodyFont: { size: 12 },
      displayColors: true,
      borderColor: 'rgba(255, 255, 255, 0.2)',
      borderWidth: 1,
      callbacks: {
        label: function (context) {
          return `${context.dataset.label}: R$ ${context.parsed.y.toFixed(2)}`;
        },
      },
    },
  },
  scales: {
    y: {
      beginAtZero: true,
      ticks: {
        callback: function (value) {
          return 'R$ ' + value.toFixed(0);
        },
        font: { size: 11 },
      },
      grid: {
        color: 'rgba(0, 0, 0, 0.05)',
      },
    },
    x: {
      ticks: {
        font: { size: 11 },
      },
      grid: {
        display: false,
      },
    },
  },
};

// Cores para receitas vs despesas
export const revenueExpenseColors = {
  receitas: '#10b981',
  despesas: '#ef4444',
};

/**
 * Gera cores para um gráfico com base no número de categorias
 */
export const generateCategoryChartData = (categoryTotals, colors = categoryColors) => {
  const labels = Object.keys(categoryTotals);
  const data = Object.values(categoryTotals);
  const chartColors = labels.map((label) => colors[label] || '#8b5cf6');

  return {
    labels,
    datasets: [
      {
        data,
        backgroundColor: chartColors,
        borderColor: 'rgba(255, 255, 255, 0.8)',
        borderWidth: 2,
        hoverBorderWidth: 3,
      },
    ],
  };
};

/**
 * Gera dados para gráfico de receitas vs despesas
 */
export const generateRevenueVsExpenseData = (labels, receitas, despesas) => {
  return {
    labels,
    datasets: [
      {
        label: 'Receitas',
        data: receitas,
        backgroundColor: revenueExpenseColors.receitas,
        borderColor: revenueExpenseColors.receitas,
        borderWidth: 2,
        borderRadius: 6,
        hoverBackgroundColor: '#059669',
      },
      {
        label: 'Despesas',
        data: despesas,
        backgroundColor: revenueExpenseColors.despesas,
        borderColor: revenueExpenseColors.despesas,
        borderWidth: 2,
        borderRadius: 6,
        hoverBackgroundColor: '#dc2626',
      },
    ],
  };
};
