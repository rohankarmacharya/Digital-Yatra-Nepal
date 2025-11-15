import React from 'react';

interface Event {
  id: number;
  name: string;
  type: 'holiday' | 'cultural' | 'national' | 'religious';
  description?: string;
  date?: string;
}

interface EventDetailsProps {
  event: Event;
  onClose: () => void;
}

const EventDetails: React.FC<EventDetailsProps> = ({ event, onClose }) => {
  const formatDate = (dateString?: string) => {
    if (!dateString) return '';
    
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };
  
  const getEventTypeColor = (type: string) => {
    switch (type) {
      case 'holiday':
        return 'bg-red-100 text-red-800 border-red-300';
      case 'cultural':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'national':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'religious':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
        <div className={`p-4 rounded-t-lg ${getEventTypeColor(event.type)}`}>
          <h2 className="text-xl font-bold">{event.name}</h2>
          <p className="text-sm">{formatDate(event.date)}</p>
        </div>
        
        <div className="p-4">
          <div className="mb-4">
            <span className={`inline-block px-2 py-1 rounded text-xs ${getEventTypeColor(event.type)}`}>
              {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
            </span>
          </div>
          
          <p className="text-gray-700 mb-4">
            {event.description || 'No description available for this event.'}
          </p>
          
          <div className="border-t pt-4">
            <button
              onClick={onClose}
              className="w-full py-2 bg-gray-100 hover:bg-gray-200 rounded font-medium"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetails;
