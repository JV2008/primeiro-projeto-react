import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import {
  getExpensesByCategoryData,
  formatCurrency,
} from '../../utils/dataTransformers';
import {
  generateCategoryChartData,
  doughnutChartOptions,
} from './ChartConfig';

ChartJS.register(ArcElement, Tooltip, Legend);

/**
 * Gráfico de Rosca com Distribuição de Despesas por Categoria
 */
const ExpenseByCategoryChart = ({ transactions, month, year }) => {
  const categoryData = getExpensesByCategoryData(transactions, month, year);

  // Se não houver despesas, mostrar mensagem
  if (Object.keys(categoryData).length === 0) {
    return (
      <div className="chart-container empty-chart">
        <div className="empty-chart-content">
          <p className="empty-icon">📊</p>
          <h3>Nenhuma despesa registrada</h3>
          <p>Adicione transações de despesa para visualizar a distribuição.</p>
        </div>
      </div>
    );
  }

  const chartData = generateCategoryChartData(categoryData);
  const totalExpense = Object.values(categoryData).reduce((a, b) => a + b, 0);

  return (
    <div className="chart-card">
      <div className="chart-header">
        <h3>Distribuição de Despesas por Categoria</h3>
        <span className="chart-total">Total: {formatCurrency(totalExpense)}</span>
      </div>

      <div className="chart-wrapper">
        <div className="chart-canvas-container">
          <Doughnut data={chartData} options={doughnutChartOptions} />
        </div>

        <div className="chart-legend-details">
          <h4>Detalhamento</h4>
          <div className="legend-items">
            {Object.entries(categoryData).map(([category, value]) => {
              const percentage = ((value / totalExpense) * 100).toFixed(1);
              return (
                <div key={category} className="legend-item">
                  <span className="legend-category">{category}</span>
                  <span className="legend-value">
                    {formatCurrency(value)}
                    <em>({percentage}%)</em>
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExpenseByCategoryChart;
