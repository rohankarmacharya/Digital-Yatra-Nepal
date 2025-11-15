import React from 'react';

export default function Updates() {
  const updates = [
    {
      id: 1,
      title: "New Trekking Routes Opened",
      date: "March 15, 2025",
      category: "Trekking",
      description: "Three new trekking routes in the Annapurna region have been opened for tourists. These routes offer unique perspectives of the Annapurna range and pass through traditional villages.",
      imageUrl: "https://images.unsplash.com/photo-1544735716-392fe2489ffa"
    },
    {
      id: 2,
      title: "COVID-19 Travel Guidelines Update",
      date: "March 10, 2025",
      category: "Travel Advisory",
      description: "Updated travel guidelines for international tourists visiting Nepal. New protocols have been implemented to ensure safe travel throughout the country.",
      imageUrl: "https://images.unsplash.com/photo-1584634731339-252c581abfc5"
    },
    {
      id: 3,
      title: "New Cultural Heritage Site Discovered",
      date: "March 5, 2025",
      category: "Culture",
      description: "Archaeologists have discovered a new cultural heritage site in the Kathmandu Valley, dating back to the 12th century.",
      imageUrl: "https://images.unsplash.com/photo-1582650625119-3a31f8fa2699"
    },
    {
      id: 4,
      title: "E-Governance Initiatives for Tourist Safety",
      date: "April 1, 2025",
      category: "E-Governance",
      description: "The Government of Nepal has launched new e-governance initiatives to ensure the safety and security of tourists, including a real-time tracking system and emergency response services.",
      imageUrl: "https://images.unsplash.com/photo-1569982175971-d92b6e586263"
    },
    {
      id: 5,
      title: "Tourism Infrastructure Development",
      date: "April 5, 2025",
      category: "Infrastructure",
      description: "New infrastructure projects aimed at improving tourist experiences, including upgraded airport facilities and better road connectivity to remote areas.",
      imageUrl: "https://images.unsplash.com/photo-1544996857-bb9ad6e548ca"
    },
    {
      id: 6,
      title: "Sustainable Tourism Practices Encouraged",
      date: "April 10, 2025",
      category: "Environment",
      description: "Initiatives to promote sustainable tourism practices, encouraging eco-friendly travel and conservation efforts across Nepal.",
      imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
    },
    {
      id: 7,
      title: "Tourist Information Mobile App Launched",
      date: "April 15, 2025",
      category: "E-Governance",
      description: "A new mobile app provides tourists with real-time information on destinations, safety guidelines, and emergency contacts.",
      imageUrl: "https://images.unsplash.com/photo-1555215695-3004980ad54e"
    },
    {
      id: 8,
      title: "Online Registration for Trekkers Mandatory",
      date: "April 20, 2025",
      category: "E-Governance",
      description: "All trekkers are now required to register online before commencing their trek to ensure better tracking and safety measures.",
      imageUrl: "https://images.unsplash.com/photo-1615795343955-5e6015213544"
    },
    {
      id: 9,
      title: "AI-Powered Safety System Deployed",
      date: "May 1, 2025",
      category: "E-Governance",
      description: "An advanced AI-powered system is now active, monitoring tourist areas for potential safety hazards and providing real-time alerts to authorities.",
      imageUrl: "https://images.unsplash.com/photo-1573497019938-57840f4c0684"
    },
    {
      id: 10,
      title: "Smart Tourist Card Introduced",
      date: "May 5, 2025",
      category: "E-Governance",
      description: "A smart tourist card has been introduced, offering access to various services and enabling easy tracking and assistance in case of emergencies.",
      imageUrl: "https://images.unsplash.com/photo-1504297666714-48c93f178442"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900">Latest Updates</h1>
          <p className="mt-4 text-xl text-gray-600">Stay informed about travel news and updates in Nepal</p>
        </div>

        {updates.length === 0 ? (
          <div className="text-center text-gray-600">No updates available.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {updates.map((update) => (
              <div key={update.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
                <img
                  src={update.imageUrl}
                  alt={update.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm text-gray-500">{update.date}</span>
                    <span className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-sm">
                      {update.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{update.title}</h3>
                  <p className="text-gray-600">{update.description}</p>
                  <button className="mt-4 text-indigo-600 hover:text-indigo-800 font-medium">
                    Read more →
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
