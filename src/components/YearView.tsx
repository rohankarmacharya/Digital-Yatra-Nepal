import React from 'react';

interface YearViewProps {
  year: number;
  events: Record<string, any[]>;
  onSelectMonth: (month: number) => void;
}

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

const NEPALI_MONTHS = [
  'बैशाख', 'जेठ', 'असार', 'श्रावण', 'भदौ', 'असोज',
  'कार्तिक', 'मंसिर', 'पुष', 'माघ', 'फागुन', 'चैत्र'
];

const DAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

const YearView: React.FC<YearViewProps> = ({ year, events, onSelectMonth }) => {
  // Function to generate mini calendar for a month
  const generateMonthCalendar = (month: number) => {
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    const days = [];
    
    // Add empty cells for days before the 1st of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(<div key={`empty-${i}`} className="w-6 h-6"></div>);
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const dateString = date.toISOString().split('T')[0];
      const hasEvents = events[dateString] && events[dateString].length > 0;
      
      days.push(
        <div 
          key={day}
          className={`w-6 h-6 flex items-center justify-center text-xs ${
            hasEvents ? 'bg-red-100 text-red-800 rounded-full' : ''
          }`}
        >
          {day}
        </div>
      );
    }
    
    return days;
  };

  // Count events for each month
  const countEventsPerMonth = () => {
    const counts = Array(12).fill(0);
    
    for (const dateStr in events) {
      const date = new Date(dateStr);
      const month = date.getMonth();
      counts[month] += events[dateStr].length;
    }
    
    return counts;
  };

  const eventCounts = countEventsPerMonth();

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold text-center mb-6">{year} Calendar</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {MONTHS.map((month, index) => (
          <div 
            key={month}
            className="border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => onSelectMonth(index)}
          >
            <div className={`p-2 text-center font-bold text-white ${
              index % 4 === 0 ? 'bg-red-600' :
              index % 4 === 1 ? 'bg-blue-600' :
              index % 4 === 2 ? 'bg-green-600' :
              'bg-yellow-600'
            }`}>
              {month} <span className="text-xs">({NEPALI_MONTHS[index]})</span>
            </div>
            
            <div className="p-2">
              <div className="grid grid-cols-7 gap-1 mb-1">
                {DAYS.map(day => (
                  <div key={day} className="w-6 h-6 flex items-center justify-center text-xs font-medium">
                    {day}
                  </div>
                ))}
              </div>
              
              <div className="grid grid-cols-7 gap-1">
                {generateMonthCalendar(index)}
              </div>
              
              {eventCounts[index] > 0 && (
                <div className="mt-2 text-xs text-center text-red-600 font-medium">
                  {eventCounts[index]} events
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default YearView;
