import React from 'react';

interface MonthSelectorProps {
  onSelectMonth: (month: number) => void;
  onSelectYear: (year: number) => void;
  currentYear: number;
}

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

const YEARS = Array.from({ length: 10 }, (_, i) => 2025 - 5 + i);

const MonthSelector: React.FC<MonthSelectorProps> = ({ 
  onSelectMonth, 
  onSelectYear,
  currentYear 
}) => {
  return (
    <div className="p-4 bg-white rounded-lg shadow-lg">
      <div className="mb-4">
        <h3 className="text-lg font-bold mb-2">Select Year</h3>
        <div className="grid grid-cols-5 gap-2">
          {YEARS.map(year => (
            <button
              key={year}
              onClick={() => onSelectYear(year)}
              className={`py-1 px-2 rounded ${
                year === currentYear 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-100 hover:bg-gray-200'
              }`}
            >
              {year}
            </button>
          ))}
        </div>
      </div>
      
      <div>
        <h3 className="text-lg font-bold mb-2">Select Month</h3>
        <div className="grid grid-cols-3 gap-2">
          {MONTHS.map((month, index) => (
            <button
              key={month}
              onClick={() => onSelectMonth(index)}
              className="py-2 px-3 bg-gray-100 rounded hover:bg-gray-200"
            >
              {month}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MonthSelector;
