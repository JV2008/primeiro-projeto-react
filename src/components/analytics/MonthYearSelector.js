import React from 'react';

/**
 * Componente para selecionar mês e ano
 */
const MonthYearSelector = ({ month, year, onMonthChange, onYearChange }) => {
  const months = [
    { value: 1, label: 'Janeiro' },
    { value: 2, label: 'Fevereiro' },
    { value: 3, label: 'Março' },
    { value: 4, label: 'Abril' },
    { value: 5, label: 'Maio' },
    { value: 6, label: 'Junho' },
    { value: 7, label: 'Julho' },
    { value: 8, label: 'Agosto' },
    { value: 9, label: 'Setembro' },
    { value: 10, label: 'Outubro' },
    { value: 11, label: 'Novembro' },
    { value: 12, label: 'Dezembro' },
  ];

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 5 }, (_, i) => currentYear - i);

  return (
    <div className="month-year-selector">
      <div className="selector-group">
        <label htmlFor="month-select">Mês</label>
        <select
          id="month-select"
          value={month}
          onChange={(e) => onMonthChange(parseInt(e.target.value))}
          className="selector-input"
        >
          {months.map((m) => (
            <option key={m.value} value={m.value}>
              {m.label}
            </option>
          ))}
        </select>
      </div>

      <div className="selector-group">
        <label htmlFor="year-select">Ano</label>
        <select
          id="year-select"
          value={year}
          onChange={(e) => onYearChange(parseInt(e.target.value))}
          className="selector-input"
        >
          {years.map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>
      </div>

      <div className="selector-display">
        <span className="selector-text">
          📅 {months.find((m) => m.value === month)?.label} de {year}
        </span>
      </div>
    </div>
  );
};

export default MonthYearSelector;
