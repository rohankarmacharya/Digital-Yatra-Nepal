import React from "react";
import { Calendar, Gift, Plane } from "lucide-react";

interface EventItem {
  id: number;
  title: string;
  date: string;
  type: "cultural" | "national" | "religious";
  nepaliDate?: string;
}

const eventsList: EventItem[] = [
  {
    id: 1,
    title: "World NGO Day",
    date: "Feb 26",
    type: "cultural",
    nepaliDate: "१४ फागुन",
  },
  {
    id: 2,
    title: "Zero Discrimination Day",
    date: "Feb 28",
    type: "national",
    nepaliDate: "१६ फागुन",
  },
  {
    id: 3,
    title: "World Wildlife Day",
    date: "Mar 1",
    type: "cultural",
    nepaliDate: "१७ फागुन",
  },
  {
    id: 4,
    title: "International Women's Day",
    date: "Mar 3",
    type: "national",
    nepaliDate: "१९ फागुन",
  },
  {
    id: 5,
    title: "Holi Festival",
    date: "Mar 7",
    type: "religious",
    nepaliDate: "२३ फागुन",
  },
  {
    id: 6,
    title: "Maha Shivaratri",
    date: "Mar 8",
    type: "religious",
    nepaliDate: "२४ फागुन",
  },
  {
    id: 7,
    title: "National Day",
    date: "Mar 14",
    type: "national",
    nepaliDate: "३० फागुन",
  },
  {
    id: 8,
    title: "Ghode Jatra",
    date: "Mar 20",
    type: "cultural",
    nepaliDate: "६ चैत्र",
  },
];

const horoscopes = [
  {
    sign: "मेष (Aries)",
    prediction: "आज तपाईंको दिन राम्रो हुनेछ। नयाँ अवसरहरू आउनेछन्।",
  },
  {
    sign: "वृष (Taurus)",
    prediction: "आर्थिक पक्ष बलियो हुनेछ। परिवारसँग समय बिताउनुहोस्।",
  },
  {
    sign: "मिथुन (Gemini)",
    prediction: "संचारमा सावधानी अपनाउनुहोस्। मित्रहरूसँग भेटघाट हुनेछ।",
  },
  {
    sign: "कर्कट (Cancer)",
    prediction: "स्वास्थ्यमा ध्यान दिनुहोस्। आराम गर्नुहोस्।",
  },
  {
    sign: "सिंह (Leo)",
    prediction: "आत्मविश्वास बढ्नेछ। नेतृत्व क्षमता देखाउनुहोस्।",
  },
  {
    sign: "कन्या (Virgo)",
    prediction: "विश्लेषणात्मक क्षमता बढ्नेछ। योजनाहरू बनाउनुहोस्।",
  },
  {
    sign: "तुला (Libra)",
    prediction: "सम्बन्धहरू सुधार हुनेछन्। सन्तुलन कायम राख्नुहोस्।",
  },
  // Add remaining horoscope signs and predictions here
];

const SidePanel: React.FC = () => {
  return (
    <div className="side-panel">
      <h2>Upcoming Events</h2>
      <ul>
        {eventsList.map((event) => (
          <li key={event.id}>
            <span>
              {event.title} - {event.date} ({event.nepaliDate})
            </span>
            {event.type === "cultural" && <Calendar />}
            {event.type === "national" && <Gift />}
            {event.type === "religious" && <Plane />}
          </li>
        ))}
      </ul>

      <h2>Horoscopes</h2>
      <ul>
        {horoscopes.map((horoscope, index) => (
          <li key={index}>
            <strong>{horoscope.sign}:</strong> {horoscope.prediction}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SidePanel;
