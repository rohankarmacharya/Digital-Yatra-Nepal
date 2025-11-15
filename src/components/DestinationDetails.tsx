import React, { useState } from 'react';
import { useParams } from 'react-router-dom';

interface Destination {
  name: string;
  region: string;
  description: string;
  imageUrl: string;
  altitude: string;
  bestTime: string;
  highlights: string[];
  activities: string[];
}

const destinations: Destination[] = [
  {
    name: "Mount Everest Base Camp",
    region: "Solukhumbu",
    description:
      "The legendary base camp of the world's highest peak offers an unforgettable trekking experience through Sherpa villages, Buddhist monasteries, and dramatic mountain landscapes.",
    imageUrl: "https://images.unsplash.com/photo-1544735716-392fe2489ffa",
    altitude: "5,364m",
    bestTime: "March-May, September-November",
    highlights: [
      "Kala Patthar viewpoint",
      "Namche Bazaar",
      "Tengboche Monastery",
    ],
    activities: ["Trekking", "Photography", "Cultural exploration"],
  },
  {
    name: "Annapurna Circuit",
    region: "Gandaki",
    description:
      "One of the world's most diverse treks, crossing Thorong La Pass and offering views of the entire Annapurna range.",
    imageUrl:
      "https://images.pexels.com/photos/2856273/pexels-photo-2856273.jpeg?auto=compress&cs=tinysrgb&w=600",
    altitude: "5,416m (at Thorong La Pass)",
    bestTime: "October-November, March-April",
    highlights: ["Thorong La Pass", "Tilicho Lake", "Poon Hill"],
    activities: ["Trekking", "Hot springs", "Mountain biking"],
  },
  {
    name: "Chitwan National Park",
    region: "Terai",
    description:
      "UNESCO World Heritage site home to diverse wildlife including Bengal tigers, one-horned rhinoceros, and various bird species.",
    imageUrl:
      "https://media.cntraveller.com/photos/611be8abdb797d0116fd445e/16:9/w_1920%2Cc_limit/Elephants-and-their-mahouts-from-Tiger-Tops-Elephant-Camp-bathe-at-the-river-Chitwan-National-Park-Nepal-conde-nast-traveller-20nov17-crookes-and-jackson.jpg",
    altitude: "100m",
    bestTime: "October-March",
    highlights: [
      "Jungle safari",
      "Elephant breeding center",
      "Tharu cultural program",
    ],
    activities: ["Wildlife viewing", "Canoeing", "Cultural shows"],
  },
  {
    name: "Pokhara",
    region: "Gandaki",
    description:
      "Scenic lakeside city offering adventure sports, stunning mountain views, and relaxing atmosphere.",
    imageUrl: "https://www.volunteerworldnepal.org/wp-content/uploads/2021/11/pokhara-chitwan-tour-and-volunteering-work.jpg",
    altitude: "827m",
    bestTime: "September-November, March-May",
    highlights: ["Phewa Lake", "World Peace Pagoda", "Sarangkot"],
    activities: ["Paragliding", "Boating", "Cave exploration"],
  },
  {
    name: "Lumbini",
    region: "Lumbini",
    description:
      "Birthplace of Lord Buddha and UNESCO World Heritage site featuring ancient monasteries and archaeological remains.",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSw0g5l_ywcBoTN1Ktgpf8bY7z4TQ5AQRk5rg&s",
    altitude: "150m",
    bestTime: "October-March",
    highlights: ["Maya Devi Temple", "Ashoka Pillar", "World Peace Pagoda"],
    activities: ["Meditation", "Historical tours", "Cultural visits"],
  },
  {
    name: "Upper Mustang",
    region: "Mustang",
    description:
      "Former forbidden kingdom with Tibetan culture, ancient monasteries, and dramatic desert landscapes.",
    imageUrl:
      "https://www.nepalsanctuarytreks.com/wp-content/uploads/2022/09/IMG20220603113038-scaled-e1655199373930-1280x600-1.jpg",
    altitude: "3,840m",
    bestTime: "March-October",
    highlights: ["Lo Manthang", "Chhoser Caves", "Lompa Gompa"],
    activities: ["Trekking", "Cultural tours", "Photography"],
  },
  {
    name: "Langtang Valley",
    region: "Bagmati",
    description:
      "Beautiful valley offering excellent trekking opportunities and views of Langtang Lirung.",
    imageUrl:
      "https://www.magicalsummits.com/wp-content/uploads/2023/02/Langtang-Valley-Trek-1.jpg",
    altitude: "3,430m",
    bestTime: "March-May, October-November",
    highlights: ["Kyanjin Gompa", "Tserko Ri", "Langtang Village"],
    activities: ["Trekking", "Cheese factory visit", "Wildlife viewing"],
  },
  {
    name: "Rara Lake",
    region: "Karnali",
    description:
      "Nepal's largest lake surrounded by pristine forests and snow-capped peaks.",
    imageUrl:
      "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0e/85/3f/22/rara-lake-lies-in-western.jpg?w=900&h=500&s=1",
    altitude: "2,990m",
    bestTime: "September-November",
    highlights: ["Rara National Park", "Clear blue waters", "Alpine forests"],
    activities: ["Hiking", "Boating", "Bird watching"],
  },
  {
    name: "Janakpur",
    region: "Madhesh",
    description:
      "Religious and cultural center known for Janaki Temple and Hindu mythology.",
    imageUrl:
      "https://imgs.search.brave.com/0vzu-knzxAtZfA2zf9ZnAbfvhjgxQXMtEDvhw6XvLVo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/aG9saWRheXN0b25l/cGFsLmluL21lZGlh/L2ZpbGVzL0Jsb2dz/L0phbmFrcHVyL0ph/bmFrcHVyLU5lcGFs/LnBuZw",
    altitude: "74m",
    bestTime: "October-March",
    highlights: ["Janaki Temple", "Vivah Mandap", "Ram Mandir"],
    activities: ["Religious tours", "Cultural exploration", "Photography"],
  },
  {
    name: "Gokyo Lakes",
    region: "Solukhumbu",
    description:
      "Series of turquoise lakes offering spectacular mountain views and peaceful atmosphere.",
    imageUrl:
      "https://imgs.search.brave.com/7UFZj2kAraFXinJKt0F1x5guDP_ZUSXJ-AmXzy4YG1k/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/a2lta2ltLmNvbS9p/bWFnZXMvdXBsb2Fk/cy9hcnRpY2xlX2lt/YWdlcy9pbWFnZXMv/ODhjNDM0NWY4YTRl/OTI4NTYzMmZjNmMx/NmIxYjU4YzU4ODJk/NzViNy9iaWcuanBn/PzE0NzI2MTczODk",
    altitude: "4,700-5,000m",
    bestTime: "March-May, September-November",
    highlights: ["Gokyo Ri", "Fifth Lake", "Ngozumpa Glacier"],
    activities: ["Trekking", "Photography", "Lake exploration"],
  },
  {
    name: "Bardia National Park",
    region: "Terai",
    description:
      "Less crowded alternative to Chitwan, offering pristine wildlife viewing opportunities.",
    imageUrl:
      "https://imgs.search.brave.com/1vTOe0MzC0owEmFeByMEt-YXkXoY1NLQPJyrtBYfzBE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/a2lta2ltLmNvbS9m/aWxlcy9hL2ltYWdl/cy9jYjMyMWJhNGVh/MjJiNzViOTkxNTk5/NTdkOWM4ZTllMDBj/MjI3N2YzL2JpZy03/NDA3Y2JlMDUyMDQ3/NjcxMTdjMzBjY2Nk/OTQyYTc1Zi5qcGc",
    altitude: "152m",
    bestTime: "October-March",
    highlights: ["Tiger tracking", "Tharu villages", "Karnali River"],
    activities: ["Wildlife safari", "River rafting", "Bird watching"],
  },
  {
    name: "Patan Durbar Square",
    region: "Bagmati",
    description:
      "UNESCO World Heritage site known for exquisite architecture and cultural heritage.",
    imageUrl:
      "https://imgs.search.brave.com/Cq_7JlQhH9Ww5ZElKy9HerrNkNuEGGAw62QpBatmkd8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/ZW5jb3VudGVyc25l/cGFsLmNvbS9hc3Nl/dHMvaW1hZ2VzL3Rv/dXItaW4tbmVwYWwv/ZGF5LXRvdXItaW4t/bmVwYWwvcGF0YW4u/anBn",
    altitude: "1,320m",
    bestTime: "October-March",
    highlights: ["Krishna Temple", "Patan Museum", "Golden Temple"],
    activities: ["Cultural tours", "Art workshops", "Photography"],
  },
  {
    name: "Manaslu Circuit",
    region: "Gandaki",
    description:
      "Less crowded alternative to Annapurna Circuit with stunning mountain views.",
    imageUrl:
      "https://imgs.search.brave.com/2QAJtHxatfp6CohqSCByK3I3yv4FUFA5OfoqnLRJ99Y/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9kMjF2/d205Nnp5Znd2ZC5j/bG91ZGZyb250Lm5l/dC9hc3NldHMvZmls/ZXMvMTMyNS9tYW5h/c2x1LjE4MDB4NzAw/LndlYnA",
    altitude: "5,106m (at Larkya La Pass)",
    bestTime: "March-May, September-November",
    highlights: ["Larkya La Pass", "Sama Gaon", "Birendra Lake"],
    activities: ["Trekking", "Cultural exploration", "Photography"],
  },
  {
    name: "Bhaktapur Durbar Square",
    region: "Bagmati",
    description:
      "Ancient city known for traditional art, architecture, and pottery making.",
    imageUrl:
      "https://imgs.search.brave.com/JtGsmYdC8CUv7vXWucssu7xbPe5v6MR0-24v2VnqLcM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/aG9saWRheW5lcGFs/LmNvbS9uZXBhbC9p/bWFnZXMvYmhha3Rh/cHVyLWR1cmJhci1z/cXVhcmUuanBn",
    altitude: "1,401m",
    bestTime: "October-March",
    highlights: ["Nyatapola Temple", "Potter's Square", "55 Window Palace"],
    activities: ["Cultural tours", "Pottery making", "Photography"],
  },
  {
    name: "Phoksundo Lake",
    region: "Dolpo",
    description:
      "Stunning turquoise lake in remote Dolpo region with dramatic landscapes.",
    imageUrl:
      "https://imgs.search.brave.com/-bFsaH2AupmBXwkKP1ZTdJRCYIvlVXVFJN8uTRsxCcw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/ZGlzY292ZXJhbHRp/dHVkZS5jb20vdXBs/b2Fkcy9pbWcvc2Ut/cGhva3N1bmRvLWxh/a2Uud2VicA",
    altitude: "3,611m",
    bestTime: "June-September",
    highlights: ["Ringmo Village", "Shey Phoksundo National Park", "Waterfall"],
    activities: ["Trekking", "Photography", "Cultural exploration"],
  },
  {
    name: "Nagarkot",
    region: "Bagmati",
    description:
      "Popular hill station offering panoramic views of the Himalayas.",
    imageUrl:
      "https://imgs.search.brave.com/jdxeRtvpt4BqA3Z_fdVrVhdL38tguEKFiE4LWswA9Fg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5zdWJsaW1ldHJh/aWxzLmNvbS91cGxv/YWRzL2ltZy91bnRp/dGxlZC1kZXNpZ24t/LTQwLS53ZWJw",
    altitude: "2,175m",
    bestTime: "October-March",
    highlights: ["Sunrise views", "Hiking trails", "Mountain panorama"],
    activities: ["Hiking", "Photography", "Mountain biking"],
  },
  {
    name: "Gosaikunda Lake",
    region: "Bagmati",
    description:
      "Sacred high-altitude lake popular among both trekkers and pilgrims.",
    imageUrl:
      "https://imgs.search.brave.com/lN0z5kgkCjbgt9_hQd9QSyG_MEWgp0huOdigru-Kxag/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/c2NlbmljbmVwYWx0/cmVrcy5jb20vdXBs/b2Fkcy9pbWcvZ29z/YWlua3VuZGEtbGFr/ZS10cmVrLmpwZw",
    altitude: "4,380m",
    bestTime: "March-May, September-November",
    highlights: ["Sacred lake", "Lauribina Pass", "Mountain views"],
    activities: ["Trekking", "Pilgrimage", "Photography"],
  },
  {
    name: "Ilam",
    region: "Province No. 1",
    description:
      "Tea garden region known for its scenic beauty and organic tea production.",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/b/b8/Ilam_green.jpg",
    altitude: "1,460m",
    bestTime: "March-May, September-November",
    highlights: ["Tea gardens", "Sunrise views", "Mai Pokhari"],
    activities: ["Tea garden tours", "Hiking", "Photography"],
  },
  {
    name: "Tilicho Lake",
    region: "Gandaki",
    description:
      "Highest altitude lake in the world, offering spectacular mountain views.",
    imageUrl:
      "https://www.nepalhightrek.com/wp-content/uploads/2024/07/Tilicho-Lake-Trek.jpg",
    altitude: "4,919m",
    bestTime: "September-October",
    highlights: ["Tilicho Base Camp", "Lake views", "Mountain panorama"],
    activities: ["Trekking", "Photography", "Adventure sports"],
  },
  {
    name: "Dhorpatan Hunting Reserve",
    region: "Gandaki",
    description:
      "Only hunting reserve in Nepal, known for blue sheep and other wildlife.",
    imageUrl:
      "https://www.footprintadventure.com/uploads/media/Dhorpatan%20Hunting%20Reserve/Dhorpatan%20HUnting%20Reserve.jpg",
    altitude: "2,850-5,500m",
    bestTime: "March-April, September-November",
    highlights: ["Wildlife viewing", "Alpine meadows", "Mountain views"],
    activities: ["Hunting (with permit)", "Trekking", "Bird watching"],
  },
  {
    name: "Bandipur",
    region: "Gandaki",
    description:
      "Preserved Newari trading town offering cultural experiences and mountain views.",
    imageUrl:
      "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/5e/89/62/caption.jpg?w=800&h=800&s=1",
    altitude: "1,030m",
    bestTime: "October-March",
    highlights: ["Traditional architecture", "Tundikhel", "Siddha Cave"],
    activities: ["Cultural tours", "Hiking", "Cave exploration"],
  },
  {
    name: "Api Nampa Conservation Area",
    region: "Sudurpashchim",
    description:
      "Remote conservation area offering pristine wilderness and cultural experiences.",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Api_Nampa.JPG/1200px-Api_Nampa.JPG",
    altitude: "1,500-7,132m",
    bestTime: "March-May, September-November",
    highlights: ["Api Himal", "Traditional villages", "Biodiversity"],
    activities: ["Trekking", "Cultural exploration", "Wildlife viewing"],
  },
  {
    name: "Koshi Tappu Wildlife Reserve",
    region: "Province No. 1",
    description:
      "Important bird watching site and home to wild water buffaloes.",
    imageUrl:
      "https://media.nepaltrekadventures.com/uploads/img/koshi-tappu-wildlife.webp",
    altitude: "90m",
    bestTime: "November-March",
    highlights: ["Bird watching", "Wild buffaloes", "Wetlands"],
    activities: ["Bird watching", "Wildlife viewing", "Boat rides"],
  },
  {
    name: "Khaptad National Park",
    region: "Sudurpashchim",
    description:
      "Spiritual and natural paradise known for medicinal herbs and religious sites.",
    imageUrl:
      "https://www.wildernessexcursion.com/uploads/img/khaptad-trek.jpg",
    altitude: "1,400-3,300m",
    bestTime: "March-May, September-November",
    highlights: ["Khaptad Baba Ashram", "Alpine meadows", "Religious sites"],
    activities: ["Pilgrimage", "Hiking", "Meditation"],
  },
  {
    name: "Makalu Base Camp",
    region: "Province No. 1",
    description:
      "Trek to the base of world's fifth highest peak through diverse landscapes.",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTg0lHILhgCFd9TMyEvmgOItJBCnlDBzzNdtQ&s",
    altitude: "4,870m",
    bestTime: "March-May, September-November",
    highlights: ["Makalu view", "Barun Valley", "Shipton La Pass"],
    activities: ["Trekking", "Photography", "Wildlife viewing"],
  },
  {
    name: "Dhulikhel",
    region: "Bagmati",
    description:
      "Historic town offering panoramic Himalayan views and cultural experiences.",
    imageUrl:
      "https://mountainlayerstrek.com/public/uploads/Dhulikhel%20Anciant%20town.jpg",
    altitude: "1,550m",
    bestTime: "October-March",
    highlights: ["Sunrise/sunset views", "Kali Temple", "Hiking trails"],
    activities: ["Hiking", "Photography", "Cultural tours"],
  },
  {
    name: "Kanchenjunga Base Camp",
    region: "Province No. 1",
    description:
      "Trek to the base of world's third highest peak through remote landscapes.",
    imageUrl:
      "https://www.himalayanmagictreks.com/public/uploads/Kanchenjunga-8.jpg",
    altitude: "5,143m",
    bestTime: "March-May, September-November",
    highlights: ["Kanchenjunga view", "Yalung Glacier", "Remote villages"],
    activities: ["Trekking", "Cultural exploration", "Photography"],
  },
  {
    name: "Swayambhunath",
    region: "Bagmati",
    description:
      "Ancient religious complex known as Monkey Temple with panoramic valley views.",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/Swayambhunath_2018.jpg/1200px-Swayambhunath_2018.jpg",
    altitude: "1,425m",
    bestTime: "October-March",
    highlights: ["Buddhist stupa", "Valley views", "Religious artifacts"],
    activities: ["Cultural tours", "Photography", "Meditation"],
  },
  {
    name: "Pashupatinath",
    region: "Bagmati",
    description:
      "Most important Hindu temple complex in Nepal and UNESCO World Heritage site.",
    imageUrl:
      "https://admin.ntb.gov.np/image-cache/different_styles_of_temples_in_pashupatinath_premises_kathmandu_nepal-1626732471.jpeg?p=main&s=439b4c6b9e4be20362b324550c5278ed",
    altitude: "1,300m",
    bestTime: "October-March",
    highlights: ["Main temple", "Cremation ghats", "Evening aarti"],
    activities: ["Religious tours", "Cultural exploration", "Photography"],
  },
  {
    name: "Namche Bazaar",
    region: "Solukhumbu",
    description:
      "Gateway to Everest and largest Sherpa settlement in the region.",
    imageUrl:
      "https://excitingnepal.com/wp-content/uploads/2019/08/namche-III.jpg",
    altitude: "3,440m",
    bestTime: "March-May, September-November",
    highlights: ["Mountain views", "Sherpa culture", "Saturday market"],
    activities: ["Acclimatization hikes", "Shopping", "Cultural exploration"],
  },
];

export default function DestinationDetails() {
  const { name } = useParams<{ name: string }>();
  const destination = destinations.find(
    (dest) => dest.name.replace(/\s+/g, "-").toLowerCase() === name
  );

  const [reviews, setReviews] = useState([
    { id: 1, user: 'Traveler1', rating: 5, comment: 'Amazing place!' },
    { id: 2, user: 'Explorer2', rating: 4, comment: 'Beautiful views.' },
  ]);
  const [newReview, setNewReview] = useState({ user: '', rating: 5, comment: '' });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setNewReview(prev => ({ ...prev, [name]: value }));
  };

  const addReview = () => {
    const nextId = reviews.length > 0 ? Math.max(...reviews.map(r => r.id)) + 1 : 1;
    setReviews(prev => [...prev, { ...newReview, id: nextId }]);
    setNewReview({ user: '', rating: 5, comment: '' });
  };

  if (!destination) {
    return <div>Destination not found</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <img
            src={destination.imageUrl}
            alt={destination.name}
            className="w-full h-auto object-cover"
            style={{ maxHeight: '500px' }}
          />
          <div className="p-6">
            <h1 className="text-3xl font-semibold mb-4">{destination.name}</h1>
            <p className="text-gray-600 mb-4">{destination.description}</p>
            <div className="space-y-2">
              <p>
                <strong>Region:</strong> {destination.region}
              </p>
              <p>
                <strong>Altitude:</strong> {destination.altitude}
              </p>
              <p>
                <strong>Best Time to Visit:</strong> {destination.bestTime}
              </p>
              <div>
                <strong>Highlights:</strong>
                <ul className="list-disc list-inside ml-2 text-gray-600">
                  {destination.highlights.map((highlight, index) => (
                    <li key={index}>{highlight}</li>
                  ))}
                </ul>
              </div>
              <div>
                <strong>Activities:</strong>
                <div className="flex flex-wrap gap-2 mt-1">
                  {destination.activities.map((activity, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-indigo-100 text-indigo-800 text-sm rounded-full"
                    >
                      {activity}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Rating and Traveler Reviews Section */}
            <div className="mt-8">
              <h2 className="text-2xl font-semibold mb-4">
                Ratings and Reviews
              </h2>

              {/* Reviews List */}
              {reviews.map(review => (
                <div key={review.id} className="mb-4 p-4 bg-gray-100 rounded-lg">
                  <div className="flex items-center mb-2">
                    <strong className="mr-2">{review.user}</strong>
                    <span>Rating: {review.rating}/5</span>
                  </div>
                  <p>{review.comment}</p>
                </div>
              ))}

              {/* Add Review Form */}
              <div className="mt-6">
                <h3 className="text-xl font-semibold mb-2">Add a Review</h3>
                <input
                  type="text"
                  name="user"
                  placeholder="Your Name"
                  value={newReview.user}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 mb-2"
                />
                <select
                  name="rating"
                  value={newReview.rating}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 mb-2"
                >
                  <option value="1">1 - Poor</option>
                  <option value="2">2 - Fair</option>
                  <option value="3">3 - Average</option>
                  <option value="4">4 - Good</option>
                  <option value="5">5 - Excellent</option>
                </select>
                <textarea
                  name="comment"
                  placeholder="Your Review"
                  value={newReview.comment}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 mb-2"
                />
                <button
                  onClick={addReview}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  Submit Review
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
