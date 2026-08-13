import React, { useState, useEffect } from 'react';
import MonthYearSelector from './MonthYearSelector';
import AnalyticsKPIs from './AnalyticsKPIs';
import ExpenseByCategoryChart from './ExpenseByCategoryChart';
import RevenueVsExpenseChart from './RevenueVsExpenseChart';
import { getCurrentMonthYear } from '../../utils/dataTransformers';

/**
 * Dashboard Principal de Analytics e Relatórios
 */
const AnalyticsDashboard = ({ transactions }) => {
  const { month: currentMonth, year: currentYear } = getCurrentMonthYear();
  const [selectedMonth, setSelectedMonth] = useState(currentMonth);
  const [selectedYear, setSelectedYear] = useState(currentYear);

  // Debug logging
  useEffect(() => {
    console.log('AnalyticsDashboard - Transações recebidas:', transactions);
    console.log('Número de transações:', transactions.length);
    if (transactions.length > 0) {
      console.log('Primeira transação:', transactions[0]);
      console.log('Tipo de data:', typeof transactions[0].data);
    }
  }, [transactions]);

  return (
    <div className="analytics-dashboard">
      {/* Header */}
      <div className="analytics-header">
        <h1>📊 Análise & Relatórios Financeiros</h1>
        <p>Visualize seus hábitos financeiros com gráficos interativos</p>
      </div>

      {/* Seletor de Mês/Ano */}
      <MonthYearSelector
        month={selectedMonth}
        year={selectedYear}
        onMonthChange={setSelectedMonth}
        onYearChange={setSelectedYear}
      />

      {/* KPIs */}
      <AnalyticsKPIs
        transactions={transactions}
        month={selectedMonth}
        year={selectedYear}
      />

      {/* Gráficos */}
      <div className="charts-grid">
        {/* Gráfico de Despesas por Categoria */}
        <div className="chart-grid-item">
          <ExpenseByCategoryChart
            transactions={transactions}
            month={selectedMonth}
            year={selectedYear}
          />
        </div>

        {/* Gráfico de Receitas vs Despesas */}
        <div className="chart-grid-item full-width">
          <RevenueVsExpenseChart transactions={transactions} />
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
