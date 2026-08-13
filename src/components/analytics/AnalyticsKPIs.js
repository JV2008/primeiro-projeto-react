import React from 'react';
import {
  getDailyAverageExpense,
  getSavingsRate,
  formatCurrency,
} from '../../utils/dataTransformers';

/**
 * Cards de Métricas Rápidas (KPIs)
 */
const AnalyticsKPIs = ({ transactions, month, year }) => {
  const dailyAverage = getDailyAverageExpense(transactions, month, year);
  const savingsRate = getSavingsRate(transactions, month, year);

  // Calcular receitas e despesas do mês
  const monthlyTransactions = transactions.filter((t) => {
    const date = new Date(t.data);
    const transMonth = date.getMonth() + 1;
    const transYear = date.getFullYear();
    return transMonth === month && transYear === year;
  });

  const totalIncome = monthlyTransactions
    .filter((t) => t.tipo === 'receita')
    .reduce((sum, t) => sum + t.valor, 0);

  const totalExpense = monthlyTransactions
    .filter((t) => t.tipo === 'despesa')
    .reduce((sum, t) => sum + t.valor, 0);

  const savings = totalIncome - totalExpense;

  return (
    <div className="analytics-kpis">
      <div className="kpi-card-analytics">
        <div className="kpi-icon-analytics">📊</div>
        <div className="kpi-content-analytics">
          <h4 className="kpi-title">Gasto Médio Diário</h4>
          <p className="kpi-value-analytics">{formatCurrency(dailyAverage)}</p>
          <p className="kpi-subtitle">Baseado em despesas do mês</p>
        </div>
      </div>

      <div className="kpi-card-analytics">
        <div className="kpi-icon-analytics">💰</div>
        <div className="kpi-content-analytics">
          <h4 className="kpi-title">Taxa de Poupança</h4>
          <p className={`kpi-value-analytics ${savingsRate >= 0 ? 'positive' : 'negative'}`}>
            {savingsRate}%
          </p>
          <p className="kpi-subtitle">% do total recebido</p>
        </div>
      </div>

      <div className="kpi-card-analytics">
        <div className="kpi-icon-analytics">📈</div>
        <div className="kpi-content-analytics">
          <h4 className="kpi-title">Receita Mensal</h4>
          <p className="kpi-value-analytics positive">{formatCurrency(totalIncome)}</p>
          <p className="kpi-subtitle">Total de entrada</p>
        </div>
      </div>

      <div className="kpi-card-analytics">
        <div className="kpi-icon-analytics">📉</div>
        <div className="kpi-content-analytics">
          <h4 className="kpi-title">Despesa Mensal</h4>
          <p className="kpi-value-analytics negative">{formatCurrency(totalExpense)}</p>
          <p className="kpi-subtitle">Total de saída</p>
        </div>
      </div>

      <div className="kpi-card-analytics highlight">
        <div className="kpi-icon-analytics">✨</div>
        <div className="kpi-content-analytics">
          <h4 className="kpi-title">Saldo Final do Mês</h4>
          <p className={`kpi-value-analytics ${savings >= 0 ? 'positive' : 'negative'}`}>
            {formatCurrency(savings)}
          </p>
          <p className="kpi-subtitle">Receita - Despesa</p>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsKPIs;
