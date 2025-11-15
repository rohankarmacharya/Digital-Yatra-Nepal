import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';
import YearView from './YearView';
import EventDetails from './EventDetails';

// Types for our calendar data
interface CalendarEvent {
  id: number;
  name: string;
  type: 'holiday' | 'cultural' | 'national' | 'religious';
  description?: string;
  date?: string;
}

interface CalendarDay {
  day: number;
  events: CalendarEvent[];
  isCurrentMonth: boolean;
  isToday: boolean;
  nepaliDate?: string;
  nepaliDay?: number;
  tithi?: string;
}

// Sample data for demonstration
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

const NEPALI_MONTHS = [
  'बैशाख', 'जेठ', 'असार', 'श्रावण', 'भदौ', 'असोज',
  'कार्तिक', 'मंसिर', 'पुष', 'माघ', 'फागुन', 'चैत्र'
];

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

// Sample events data for the entire year
const sampleEvents: Record<string, CalendarEvent[]> = {
  '2025-03-01': [{ id: 4, name: 'World Wildlife Day', type: 'cultural', description: 'A day to celebrate and raise awareness of the world\'s wild animals and plants.' }],
  '2025-03-07': [{ id: 6, name: 'Holi Festival', type: 'religious', description: 'The festival of colors, celebrating the arrival of spring and the triumph of good over evil.' }],
  '2025-03-14': [{ id: 8, name: 'National Day', type: 'national', description: 'A day to commemorate the nation\'s history, culture and heritage.' }],
  '2025-03-20': [{ id: 31, name: 'Ghode Jatra', type: 'cultural', description: 'The festival of horses, celebrated in Kathmandu with horse racing and other activities.' }],
  // Add more events as needed
};

// Nepali date mapping (simplified for demo)
const nepaliDates: Record<string, { tithi: string, nepaliDay: number }> = {
  '2025-03-01': { tithi: 'त्रयोदशी', nepaliDay: 17 },
  '2025-03-02': { tithi: 'चतुर्दशी', nepaliDay: 18 },
  '2025-03-03': { tithi: 'पूर्णिमा', nepaliDay: 19 },
  '2025-03-04': { tithi: 'प्रतिपदा', nepaliDay: 20 },
  // Add more dates as needed
};

const CulturalCalendar: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date(2025, 2, 1)); // March 2025
  const [viewMode, setViewMode] = useState<'month' | 'year'>('month');
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);
  
  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };
  
  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };
  
  const goToToday = () => {
    setCurrentDate(new Date());
  };

  const toggleViewMode = () => {
    setViewMode(viewMode === 'month' ? 'year' : 'month');
  };

  const handleEventClick = (event: CalendarEvent, dateStr: string) => {
    setSelectedEvent({...event, date: dateStr});
  };

  // Generate calendar days for the current month view
  const generateCalendarDays = (): CalendarDay[] => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    
    const firstDay = new Date(year, month, 1);
    const startingDayOfWeek = firstDay.getDay();
    
    const lastDay = new Date(year, month + 1, 0);
    const totalDaysInMonth = lastDay.getDate();
    
    const today = new Date();
    const isCurrentMonth = today.getMonth() === month && today.getFullYear() === year;
    const currentDay = today.getDate();
    
    const days: CalendarDay[] = [];
    
    // Add days from previous month
    const prevMonthLastDay = new Date(year, month, 0).getDate();
    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
      const day = prevMonthLastDay - i;
      const date = new Date(year, month - 1, day);
      const dateString = date.toISOString().split('T')[0];
      
      days.push({
        day,
        events: sampleEvents[dateString] || [],
        isCurrentMonth: false,
        isToday: false,
        nepaliDate: nepaliDates[dateString]?.tithi,
        nepaliDay: nepaliDates[dateString]?.nepaliDay
      });
    }
    
    // Add days from current month
    for (let day = 1; day <= totalDaysInMonth; day++) {
      const date = new Date(year, month, day);
      const dateString = date.toISOString().split('T')[0];
      
      days.push({
        day,
        events: sampleEvents[dateString] || [],
        isCurrentMonth: true,
        isToday: isCurrentMonth && day === currentDay,
        nepaliDate: nepaliDates[dateString]?.tithi,
        nepaliDay: nepaliDates[dateString]?.nepaliDay
      });
    }
    
    // Add days from next month
    const remainingDays = 42 - days.length; // 6 rows of 7 days
    for (let day = 1; day <= remainingDays; day++) {
      const date = new Date(year, month + 1, day);
      const dateString = date.toISOString().split('T')[0];
      
      days.push({
        day,
        events: sampleEvents[dateString] || [],
        isCurrentMonth: false,
        isToday: false,
        nepaliDate: nepaliDates[dateString]?.tithi,
        nepaliDay: nepaliDates[dateString]?.nepaliDay
      });
    }
    
    return days;
  };

  const calendarDays = generateCalendarDays();
  
  // Get current month and year for display
  const currentMonthName = MONTHS[currentDate.getMonth()];
  const currentYear = currentDate.getFullYear();
  const currentNepaliMonth = NEPALI_MONTHS[currentDate.getMonth()];

  // Count events by type for the current month
  const countEventsByType = () => {
    const counts = {
      holiday: 0,
      cultural: 0,
      national: 0,
      religious: 0
    };
    
    calendarDays.forEach(day => {
      if (day.isCurrentMonth) {
        day.events.forEach(event => {
          counts[event.type]++;
        });
      }
    });
    
    return counts;
  };

  const eventCounts = countEventsByType();

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Calendar Header */}
      <div className="bg-gray-50 p-4 border-b flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <h2 className="text-xl font-bold text-gray-800">
            {currentMonthName} {currentYear}
          </h2>
          <span className="text-red-600 font-semibold">| {currentNepaliMonth}</span>
        </div>
        <div className="flex items-center space-x-2">
          <button 
            onClick={goToToday}
            className="px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
          >
            Today
          </button>
          <button 
            onClick={toggleViewMode}
            className="px-3 py-1 bg-purple-100 text-purple-700 rounded hover:bg-purple-200 flex items-center"
          >
            <CalendarIcon size={16} className="mr-1" />
            {viewMode === 'month' ? 'Year View' : 'Month View'}
          </button>
          <button 
            onClick={prevMonth}
            className="p-1 rounded-full hover:bg-gray-200"
          >
            <ChevronLeft size={20} />
          </button>
          <button 
            onClick={nextMonth}
            className="p-1 rounded-full hover:bg-gray-200"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
      
      {viewMode === 'month' ? (
        <>
          {/* Calendar Grid */}
          <div className="grid grid-cols-7 bg-gray-100">
            {DAYS.map((day, index) => (
              <div 
                key={day} 
                className={`py-2 text-center font-medium text-gray-700 border-b ${
                  index === 0 ? 'text-red-600' : ''
                }`}
              >
                {day}
              </div>
            ))}
          </div>
          
          <div className="grid grid-cols-7 bg-white">
            {calendarDays.map((day, index) => (
              <div 
                key={index}
                className={`min-h-24 p-1 border border-gray-200 ${
                  !day.isCurrentMonth ? 'bg-gray-50 text-gray-400' : ''
                } ${day.isToday ? 'bg-blue-200 font-bold' : ''} relative`}
              >
                <div className="flex justify-between">
                  <span className={`text-lg font-semibold ${day.events.length > 0 ? 'text-red-600' : ''}`}>
                    {day.day}
                  </span>
                  {day.nepaliDay && (
                    <span className="text-xs text-gray-500">{day.nepaliDay}</span>
                  )}
                </div>
                
                {day.events.length > 0 && (
                  <div className="absolute top-0 left-0 w-full h-full bg-white bg-opacity-50 z-10 flex-col items-center justify-center hidden group-hover:flex">
                    {day.events.map(event => (
                      <div 
                        key={event.id}
                        onClick={(e) => {
                          e.stopPropagation(); // Prevent click from propagating to the day container
                          handleEventClick(event, `${currentYear}-${(currentDate.getMonth() + 1).toString().padStart(2, '0')}-${day.day.toString().padStart(2, '0')}`);
                        }}
                        className={`mt-1 p-1 text-xs rounded cursor-pointer ${
                          event.type === 'holiday' ? 'bg-red-100 text-red-800' :
                          event.type === 'cultural' ? 'bg-green-100 text-green-800' :
                          event.type === 'national' ? 'bg-blue-100 text-blue-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}
                      >
                        {event.name}
                      </div>
                    ))}
                  </div>
                )}
                
                {day.events.map(event => (
                  <div 
                    key={event.id}
                    onClick={(e) => {
                      e.stopPropagation(); // Prevent click from propagating to the day container
                      handleEventClick(event, `${currentYear}-${(currentDate.getMonth() + 1).toString().padStart(2, '0')}-${day.day.toString().padStart(2, '0')}`);
                    }}
                    className={`mt-1 p-1 text-xs rounded cursor-pointer ${
                      event.type === 'holiday' ? 'bg-red-100 text-red-800' :
                      event.type === 'cultural' ? 'bg-green-100 text-green-800' :
                      event.type === 'national' ? 'bg-blue-100 text-blue-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}
                  >
                    {event.name}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </>
      ) : (
        <YearView 
          year={currentYear} 
          events={sampleEvents}
          onSelectMonth={(month) => {
            setCurrentDate(new Date(currentYear, month, 1));
            setViewMode('month');
          }}
        />
      )}
      
      {/* Calendar Footer */}
      <div className="bg-gray-50 p-3 border-t">
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
            <span className="text-xs">Holidays ({eventCounts.holiday})</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
            <span className="text-xs">Cultural Events ({eventCounts.cultural})</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
            <span className="text-xs">National Events ({eventCounts.national})</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></div>
            <span className="text-xs">Religious Events ({eventCounts.religious})</span>
          </div>
        </div>
      </div>
      
      {/* Event Details Modal */}
      {selectedEvent && (
        <EventDetails 
          event={selectedEvent} 
          onClose={() => setSelectedEvent(null)} 
        />
      )}
    </div>
  );
};

export default CulturalCalendar;
