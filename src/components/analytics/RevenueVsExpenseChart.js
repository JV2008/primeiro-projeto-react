import React from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import {
  getRevenueVsExpenseDataLastSixMonths,
  formatCurrency,
} from '../../utils/dataTransformers';
import {
  generateRevenueVsExpenseData,
  barChartOptions,
} from './ChartConfig';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

/**
 * Gráfico de Barras com Comparação de Receitas vs Despesas (Últimos 6 Meses)
 */
const RevenueVsExpenseChart = ({ transactions }) => {
  const { labels, receitas, despesas } = getRevenueVsExpenseDataLastSixMonths(
    transactions
  );

  const chartData = generateRevenueVsExpenseData(labels, receitas, despesas);

  // Calcular totais
  const totalReceitas = receitas.reduce((a, b) => a + b, 0);
  const totalDespesas = despesas.reduce((a, b) => a + b, 0);
  const totalSaldo = totalReceitas - totalDespesas;

  return (
    <div className="chart-card">
      <div className="chart-header">
        <h3>Receitas vs Despesas - Últimos 6 Meses</h3>
      </div>

      <div className="chart-wrapper full-width">
        <div className="chart-canvas-container">
          <Bar data={chartData} options={barChartOptions} />
        </div>
      </div>

      <div className="chart-summary">
        <div className="summary-item receita">
          <span className="summary-label">Total de Receitas</span>
          <span className="summary-value">{formatCurrency(totalReceitas)}</span>
        </div>
        <div className="summary-item despesa">
          <span className="summary-label">Total de Despesas</span>
          <span className="summary-value">{formatCurrency(totalDespesas)}</span>
        </div>
        <div className={`summary-item saldo ${totalSaldo >= 0 ? 'positive' : 'negative'}`}>
          <span className="summary-label">Saldo Total</span>
          <span className="summary-value">{formatCurrency(totalSaldo)}</span>
        </div>
      </div>
    </div>
  );
};

export default RevenueVsExpenseChart;
