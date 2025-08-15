import VideoCard from "./components/VideoCard";

// Mock data - replace with your actual data fetching
const mockVideos = [
  {
    id: 1,
    title: "Perfect Italian Carbonara Recipe - Traditional & Creamy",
    thumbnail: "/api/placeholder/400/225",
    duration: "12:34",
    channelName: "Chef Marco's Kitchen",
    channelAvatar: "/api/placeholder/44/44",
    views: "2.3M",
    uploadTime: "3 days ago",
    difficulty: "Easy",
    cookingTime: "20 min",
  },
  {
    id: 2,
    title: "Homemade Pizza Dough - No-Fail Recipe for Beginners",
    thumbnail: "/api/placeholder/400/225",
    duration: "8:45",
    channelName: "Pizza Paradise",
    channelAvatar: "/api/placeholder/44/44",
    views: "1.8M",
    uploadTime: "1 week ago",
    difficulty: "Medium",
    cookingTime: "2 hours",
  },
  {
    id: 3,
    title: "5-Minute Chocolate Mug Cake - Quick Dessert Recipe",
    thumbnail: "/api/placeholder/400/225",
    duration: "5:22",
    channelName: "Sweet Treats TV",
    channelAvatar: "/api/placeholder/44/44",
    views: "985K",
    uploadTime: "2 days ago",
    difficulty: "Easy",
    cookingTime: "5 min",
  },
  {
    id: 4,
    title: "Gordon Ramsay's Beef Wellington - Step by Step",
    thumbnail: "/api/placeholder/400/225",
    duration: "24:15",
    channelName: "Master Chef Tutorials",
    channelAvatar: "/api/placeholder/44/44",
    views: "4.1M",
    uploadTime: "5 days ago",
    difficulty: "Hard",
    cookingTime: "3 hours",
  },
  {
    id: 5,
    title: "Asian Stir Fry Basics - Wok Cooking Techniques",
    thumbnail: "/api/placeholder/400/225",
    duration: "15:30",
    channelName: "Asian Kitchen Secrets",
    channelAvatar: "/api/placeholder/44/44",
    views: "1.2M",
    uploadTime: "4 days ago",
    difficulty: "Medium",
    cookingTime: "15 min",
  },
  {
    id: 6,
    title: "French Croissants from Scratch - Bakery Quality",
    thumbnail: "/api/placeholder/400/225",
    duration: "18:42",
    channelName: "Artisan Bakery",
    channelAvatar: "/api/placeholder/44/44",
    views: "756K",
    uploadTime: "1 week ago",
    difficulty: "Hard",
    cookingTime: "4 hours",
  },
  {
    id: 7,
    title: "Healthy Buddha Bowl - Nutritious & Delicious",
    thumbnail: "/api/placeholder/400/225",
    duration: "10:15",
    channelName: "Healthy Eats",
    channelAvatar: "/api/placeholder/44/44",
    views: "1.5M",
    uploadTime: "2 days ago",
    difficulty: "Easy",
    cookingTime: "25 min",
  },
  {
    id: 8,
    title: "Classic French Onion Soup - Comfort Food at its Best",
    thumbnail: "/api/placeholder/400/225",
    duration: "16:22",
    channelName: "Comfort Kitchen",
    channelAvatar: "/api/placeholder/44/44",
    views: "892K",
    uploadTime: "6 days ago",
    difficulty: "Medium",
    cookingTime: "45 min",
  },
];

const categories = [
  "All",
  "Italian",
  "Desserts",
  "Quick Meals",
  "Baking",
  "Asian",
  "Vegetarian",
  "Healthy",
  "Breakfast",
  "Soup",
  "Pasta",
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <main className="max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-8">
        {/* Categories Filter */}
        <div className="mb-8 md:mb-12">
          <div className="flex space-x-3 md:space-x-4 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((category, index) => (
              <button
                key={category}
                className={`flex-shrink-0 px-6 py-3 rounded-2xl text-sm font-semibold transition-all duration-300 ${
                  index === 0
                    ? "bg-red-500 text-white shadow-lg shadow-red-500/30"
                    : "bg-white text-gray-700 hover:bg-gray-50 hover:shadow-md shadow-sm"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {mockVideos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </main>
    </div>
  );
}
