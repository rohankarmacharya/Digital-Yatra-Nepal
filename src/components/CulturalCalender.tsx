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
  // February 2025
  '2025-02-26': [{ id: 1, name: 'World NGO Day', type: 'cultural', description: 'A day to recognize and celebrate the importance of non-governmental organizations worldwide.' }],
  '2025-02-27': [{ id: 2, name: 'Cultural Festival', type: 'cultural', description: 'Annual cultural festival celebrating diverse traditions and heritage.' }],
  '2025-02-28': [{ id: 3, name: 'Zero Discrimination Day', type: 'national', description: 'A day to promote equality, inclusion and celebrate the right of everyone to live a full and productive life with dignity.' }],
  
  // March 2025
  '2025-03-01': [{ id: 4, name: 'World Wildlife Day', type: 'cultural', description: 'A day to celebrate and raise awareness of the world\'s wild animals and plants.' }],
  '2025-03-03': [{ id: 5, name: 'International Women\'s Day', type: 'national', description: 'A global day celebrating the social, economic, cultural, and political achievements of women.' }],
  '2025-03-07': [{ id: 6, name: 'Holi Festival', type: 'religious', description: 'The festival of colors, celebrating the arrival of spring and the triumph of good over evil.' }],
  '2025-03-08': [{ id: 7, name: 'Maha Shivaratri', type: 'religious', description: 'A Hindu festival celebrated annually in honor of Lord Shiva.' }],
  '2025-03-14': [{ id: 8, name: 'National Day', type: 'national', description: 'A day to commemorate the nation\'s history, culture and heritage.' }],
  '2025-03-20': [{ id: 31, name: 'Ghode Jatra', type: 'cultural', description: 'The festival of horses, celebrated in Kathmandu with horse racing and other activities.' }],
  '2025-03-25': [{ id: 32, name: 'Ram Navami', type: 'religious', description: 'A Hindu festival celebrating the birth of Lord Rama.' }],
  
  // April 2025
  '2025-04-07': [{ id: 9, name: 'World Health Day', type: 'national', description: 'A global health awareness day celebrated under the sponsorship of the World Health Organization.' }],
  '2025-04-14': [{ id: 10, name: 'Nepali New Year', type: 'holiday', description: 'The beginning of the Nepali calendar year, also known as Bikram Sambat New Year.' }],
  '2025-04-22': [{ id: 11, name: 'Earth Day', type: 'cultural', description: 'A day to demonstrate support for environmental protection and raise awareness about pollution and climate change.' }],
  '2025-04-25': [{ id: 33, name: 'Loktantra Diwas', type: 'national', description: 'Democracy Day, commemorating the establishment of democracy in Nepal.' }],
  
  // May 2025
  '2025-05-01': [{ id: 12, name: 'Labor Day', type: 'holiday', description: 'International Workers\' Day, celebrating the achievements of workers and labor movements.' }],
  '2025-05-08': [{ id: 13, name: 'World Red Cross Day', type: 'cultural', description: 'A day to recognize the work of Red Cross volunteers and staff around the world.' }],
  '2025-05-15': [{ id: 14, name: 'Buddha Jayanti', type: 'religious', description: 'A Buddhist festival celebrating the birth of Gautama Buddha.' }],
  '2025-05-24': [{ id: 34, name: 'Ganatantra Diwas', type: 'national', description: 'Republic Day, commemorating the establishment of the Federal Democratic Republic of Nepal.' }],
  
  // June 2025
  '2025-06-05': [{ id: 15, name: 'World Environment Day', type: 'cultural', description: 'A day for encouraging awareness and action for the protection of the environment.' }],
  '2025-06-21': [{ id: 16, name: 'International Yoga Day', type: 'cultural', description: 'A day to raise awareness worldwide of the many benefits of practicing yoga.' }],
  '2025-06-15': [{ id: 35, name: 'Father\'s Day (Kushe Aunsi)', type: 'cultural', description: 'A day to honor fathers and celebrate fatherhood, also known as Gokarna Aunsi in Nepal.' }],
  
  // July 2025
  '2025-07-11': [{ id: 17, name: 'World Population Day', type: 'national', description: 'A day to raise awareness of global population issues.' }],
  '2025-07-29': [{ id: 18, name: 'International Tiger Day', type: 'cultural', description: 'A day to raise awareness for tiger conservation.' }],
  '2025-07-04': [{ id: 36, name: 'Guru Purnima', type: 'religious', description: 'A day to honor spiritual and academic teachers.' }],
  '2025-07-16': [{ id: 37, name: 'Nag Panchami', type: 'religious', description: 'A day of worship to the snake god, Nag.' }],
  
  // August 2025
  '2025-08-12': [{ id: 19, name: 'International Youth Day', type: 'cultural', description: 'A day to celebrate the potential of youth as partners in today\'s global society.' }],
  '2025-08-19': [{ id: 20, name: 'Janai Purnima', type: 'religious', description: 'A sacred thread festival where Hindu men change their Janai (sacred thread).' }],
  '2025-08-23': [{ id: 38, name: 'Gaijatra', type: 'cultural', description: 'A festival to commemorate the death of loved ones in the past year.' }],
  '2025-08-30': [{ id: 39, name: 'Krishna Janmashtami', type: 'religious', description: 'A Hindu festival celebrating the birth of Lord Krishna.' }],
  
  // September 2025
  '2025-09-05': [{ id: 21, name: 'Teacher\'s Day', type: 'national', description: 'A day to appreciate and honor teachers for their contributions to education and society.' }],
  '2025-09-27': [{ id: 22, name: 'World Tourism Day', type: 'cultural', description: 'A day to foster awareness of tourism\'s social, cultural, political and economic value.' }],
  '2025-09-08': [{ id: 40, name: 'Indra Jatra', type: 'cultural', description: 'A festival honoring Indra, the god of rain and harvest.' }],
  '2025-09-17': [{ id: 41, name: 'Constitution Day', type: 'national', description: 'A day commemorating the adoption of the Constitution of Nepal.' }],
  
  // October 2025
  '2025-10-02': [{ id: 23, name: 'Gandhi Jayanti', type: 'national', description: 'A day to commemorate the birth of Mahatma Gandhi.' }],
  '2025-10-15': [{ id: 24, name: 'Dashain Festival', type: 'religious', description: 'The most auspicious festival in Nepal, celebrating the victory of good over evil.' }],
  '2025-10-12': [{ id: 42, name: 'Ghatasthapana', type: 'religious', description: 'The first day of Dashain, marking the beginning of the festival.' }],
  '2025-10-20': [{ id: 43, name: 'Vijaya Dashami', type: 'religious', description: 'The main day of Dashain, celebrating the victory of goddess Durga over the demon Mahishasura.' }],
  
  // November 2025
  '2025-11-11': [{ id: 25, name: 'Tihar Festival', type: 'religious', description: 'A five-day festival of lights, celebrating the bond between brothers and sisters.' }],
  '2025-11-25': [{ id: 26, name: 'International Day for Elimination of Violence against Women', type: 'national', description: 'A day to raise awareness about violence against women and girls.' }],
  '2025-11-13': [{ id: 44, name: 'Laxmi Puja', type: 'religious', description: 'The third day of Tihar, dedicated to the worship of Goddess Laxmi.' }],
  '2025-11-15': [{ id: 45, name: 'Bhai Tika', type: 'religious', description: 'The fifth day of Tihar, celebrating the bond between brothers and sisters.' }],
  
  // December 2025
  '2025-12-01': [{ id: 27, name: 'World AIDS Day', type: 'national', description: 'A day to raise awareness about AIDS and show support for people living with HIV.' }],
  '2025-12-25': [{ id: 28, name: 'Christmas', type: 'religious', description: 'A Christian festival celebrating the birth of Jesus Christ.' }],
  '2025-12-10': [{ id: 46, name: 'Human Rights Day', type: 'national', description: 'A day to honor the adoption of the Universal Declaration of Human Rights.' }],
  '2025-12-18': [{ id: 47, name: 'International Migrants Day', type: 'cultural', description: 'A day to recognize the contributions and rights of migrants worldwide.' }],
  
  // January 2026
  '2026-01-01': [{ id: 29, name: 'New Year', type: 'holiday', description: 'The first day of the Gregorian calendar year.' }],
  '2026-01-14': [{ id: 30, name: 'Maghe Sankranti', type: 'religious', description: 'A festival marking the end of the winter solstice and the beginning of longer days.' }],
  '2026-01-26': [{ id: 48, name: 'Sonam Lhosar', type: 'cultural', description: 'Tamang New Year, celebrating the beginning of the new year according to the Tamang calendar.' }],
  '2026-01-30': [{ id: 49, name: 'Martyrs\' Day', type: 'national', description: 'A day to honor those who sacrificed their lives for democracy and freedom in Nepal.' }]
};

// Nepali date mapping (simplified for demo)
const nepaliDates: Record<string, { tithi: string, nepaliDay: number }> = {
  '2025-02-26': { tithi: 'दशमी', nepaliDay: 14 },
  '2025-02-27': { tithi: 'एकादशी', nepaliDay: 15 },
  '2025-02-28': { tithi: 'द्वादशी', nepaliDay: 16 },
  '2025-03-01': { tithi: 'त्रयोदशी', nepaliDay: 17 },
  '2025-03-02': { tithi: 'चतुर्दशी', nepaliDay: 18 },
  '2025-03-03': { tithi: 'पूर्णिमा', nepaliDay: 19 },
  '2025-03-04': { tithi: 'प्रतिपदा', nepaliDay: 20 },
  '2025-03-05': { tithi: 'द्वितीया', nepaliDay: 21 },
  '2025-03-06': { tithi: 'तृतीया', nepaliDay: 22 },
  '2025-03-07': { tithi: 'चतुर्थी', nepaliDay: 23 },
  '2025-03-08': { tithi: 'पञ्चमी', nepaliDay: 24 },
  '2025-03-09': { tithi: 'षष्ठी', nepaliDay: 25 },
  '2025-03-10': { tithi: 'सप्तमी', nepaliDay: 26 },
  '2025-03-11': { tithi: 'अष्टमी', nepaliDay: 27 },
  '2025-03-12': { tithi: 'नवमी', nepaliDay: 28 },
  '2025-03-13': { tithi: 'दशमी', nepaliDay: 29 },
  '2025-03-14': { tithi: 'एकादशी', nepaliDay: 30 },
  '2025-03-15': { tithi: 'द्वादशी', nepaliDay: 1 },
  '2025-03-16': { tithi: 'त्रयोदशी', nepaliDay: 2 },
  '2025-03-17': { tithi: 'चतुर्दशी', nepaliDay: 3 },
  '2025-03-18': { tithi: 'औंसी', nepaliDay: 4 },
  '2025-03-19': { tithi: 'प्रतिपदा', nepaliDay: 5 },
  '2025-03-20': { tithi: 'द्वितीया', nepaliDay: 6 },
  '2025-03-21': { tithi: 'तृतीया', nepaliDay: 7 },
  '2025-03-22': { tithi: 'चतुर्थी', nepaliDay: 8 },
  '2025-03-23': { tithi: 'पञ्चमी', nepaliDay: 9 },
  '2025-03-24': { tithi: 'षष्ठी', nepaliDay: 10 },
  '2025-03-25': { tithi: 'सप्तमी', nepaliDay: 11 },
  '2025-03-26': { tithi: 'अष्टमी', nepaliDay: 12 },
  '2025-03-27': { tithi: 'नवमी', nepaliDay: 13 },
  '2025-03-28': { tithi: 'दशमी', nepaliDay: 14 },
  '2025-03-29': { tithi: 'एकादशी', nepaliDay: 15 },
  '2025-03-30': { tithi: 'द्वादशी', nepaliDay: 16 },
  '2025-03-31': { tithi: 'त्रयोदशी', nepaliDay: 17 },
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
    
    // First day of the month
    const firstDayOfMonth = new Date(year, month, 1);
    const startingDayOfWeek = firstDayOfMonth.getDay();
    
    // Last day of the month
    const lastDayOfMonth = new Date(year, month + 1, 0);
    const totalDaysInMonth = lastDayOfMonth.getDate();
    
    // Days from previous month to show
    const daysFromPrevMonth = startingDayOfWeek;
    
    // Last day of previous month
    const lastDayOfPrevMonth = new Date(year, month, 0).getDate();
    
    const today = new Date();
    const isCurrentMonth = today.getMonth() === month && today.getFullYear() === year;
    const currentDay = today.getDate();
    
    const days: CalendarDay[] = [];
    
    // Add days from previous month
    for (let i = daysFromPrevMonth - 1; i >= 0; i--) {
      const day = lastDayOfPrevMonth - i;
      const date = new Date(year, month - 1, day);
      const dateString = date.toISOString().split('T')[0];
      const nepaliInfo = nepaliDates[dateString];
      
      days.push({
        day,
        events: sampleEvents[dateString] || [],
        isCurrentMonth: false,
        isToday: false,
        nepaliDate: nepaliInfo?.tithi,
        nepaliDay: nepaliInfo?.nepaliDay,
        tithi: nepaliInfo?.tithi
      });
    }
    
    // Add days from current month
    for (let day = 1; day <= totalDaysInMonth; day++) {
      const date = new Date(year, month, day);
      const dateString = date.toISOString().split('T')[0];
      const nepaliInfo = nepaliDates[dateString];
      
      days.push({
        day,
        events: sampleEvents[dateString] || [],
        isCurrentMonth: true,
        isToday: isCurrentMonth && day === currentDay,
        nepaliDate: nepaliInfo?.tithi,
        nepaliDay: nepaliInfo?.nepaliDay,
        tithi: nepaliInfo?.tithi
      });
    }
    
    // Add days from next month to complete the grid (if needed)
    const totalCalendarDays = 42; // 6 rows of 7 days
    const remainingDays = totalCalendarDays - days.length;
    
    for (let day = 1; day <= remainingDays; day++) {
      const date = new Date(year, month + 1, day);
      const dateString = date.toISOString().split('T')[0];
      const nepaliInfo = nepaliDates[dateString];
      
      days.push({
        day,
        events: sampleEvents[dateString] || [],
        isCurrentMonth: false,
        isToday: false,
        nepaliDate: nepaliInfo?.tithi,
        nepaliDay: nepaliInfo?.nepaliDay,
        tithi: nepaliInfo?.tithi
      });
    }
    
    return days;
  };

  const calendarDays = generateCalendarDays();
  
  // Get current month and year for display
  const currentMonthName = MONTHS[currentDate.getMonth()];
  const currentYear = currentDate.getFullYear();
  const currentNepaliMonth = NEPALI_MONTHS[currentDate.getMonth()];

  // Get events for the current month
  const getEventsForMonth = (year: number, month: number) => {
    const events: CalendarEvent[] = [];
    const monthStr = (month + 1).toString().padStart(2, '0');
    
    for (const dateStr in sampleEvents) {
      if (dateStr.startsWith(`${year}-${monthStr}`)) {
        events.push(...sampleEvents[dateStr]);
      }
    }
    
    return events;
  };

  // Count events by type for the current month
  const countEventsByType = () => {
    const events = getEventsForMonth(currentDate.getFullYear(), currentDate.getMonth());
    const counts = {
      holiday: 0,
      cultural: 0,
      national: 0,
      religious: 0
    };
    
    events.forEach(event => {
      counts[event.type]++;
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
          <span className="text-red-600 font-semibold">| {currentNepaliMonth} 2081</span>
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
                  index === 0 || index === 6 ? 'text-red-600' : ''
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
                } ${day.isToday ? 'bg-blue-50' : ''} ${
                  index % 7 === 0 || index % 7 === 6 ? 'text-red-600' : ''
                }`}
              >
                <div className="flex justify-between">
                  <span className={`text-lg font-semibold ${day.events.length > 0 ? 'text-red-600' : ''}`}>
                    {day.day}
                  </span>
                  <div className="flex flex-col items-end">
                    {day.nepaliDay && (
                      <span className="text-xs text-red-500 font-medium">{day.nepaliDay}</span>
                    )}
                    {day.tithi && (
                      <span className="text-xs text-gray-500">{day.tithi}</span>
                    )}
                  </div>
                </div>
                
                {day.events.map(event => {
                  const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day.isCurrentMonth ? day.day : 0);
                  if (!day.isCurrentMonth) {
                    if (index < 7) { // First row, previous month
                      date.setMonth(date.getMonth() - 1);
                      date.setDate(day.day);
                    } else { // Last rows, next month
                      date.setMonth(date.getMonth() + 1);
                      date.setDate(day.day);
                    }
                  }
                  const dateString = date.toISOString().split('T')[0];
                  
                  return (
                    <div 
                      key={event.id}
                      className={`mt-1 p-1 text-xs rounded cursor-pointer ${
                        event.type === 'holiday' ? 'bg-red-100 text-red-800' :
                        event.type === 'cultural' ? 'bg-green-100 text-green-800' :
                        event.type === 'national' ? 'bg-blue-100 text-blue-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}
                      onClick={() => handleEventClick(event, dateString)}
                    >
                      {event.name}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </>
      ) : (
        <YearView 
          year={currentDate.getFullYear()} 
          events={sampleEvents}
          onSelectMonth={(month) => {
            setCurrentDate(new Date(currentDate.getFullYear(), month, 1));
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
