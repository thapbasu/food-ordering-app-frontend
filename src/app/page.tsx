'use client';

import { useState, useEffect } from 'react';
import { ShoppingCart, Heart, Star, ChevronLeft, ChevronRight, Search, MapPin, Clock } from 'lucide-react';

type Category = {
  id: number;
  name: string;
  image: string;
};

type FoodItem = {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  categoryId: number;
  rating?: number;
  badges?: string[];
  originalPrice?: number;
};

const categories: Category[] = [
  { id: 1, name: 'Pizza', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=500&q=80' },
  { id: 2, name: 'Burger', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80' },
  { id: 3, name: 'Sushi', image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?auto=format&fit=crop&w=500&q=80' },
  { id: 4, name: 'Dessert', image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=500&q=80' },
  { id: 5, name: 'Salad', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=500&q=80' },
  { id: 6, name: 'Pasta', image: 'https://images.unsplash.com/photo-1621996346565-e3dbc92d2abb?auto=format&fit=crop&w=500&q=80' },
];

const foodItems: FoodItem[] = [
  { id: 1, name: 'Margherita Pizza', description: 'Classic delight with fresh tomatoes, mozzarella and basil', price: 12.99, image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=500&q=80', categoryId: 1, rating: 4.8, badges: ['Popular'] },
  { id: 2, name: 'Cheeseburger Deluxe', description: 'Juicy beef patty with cheddar cheese, lettuce and tomato', price: 9.99, image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=500&q=80', categoryId: 2, rating: 4.5 },
  { id: 3, name: 'California Roll', description: 'Fresh crab, avocado, and cucumber with sesame seeds', price: 14.50, image: 'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?auto=format&fit=crop&w=500&q=80', categoryId: 3, rating: 4.7, badges: ['New'] },
  { id: 4, name: 'Chocolate Lava Cake', description: 'Rich molten chocolate cake with vanilla ice cream', price: 6.99, image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=500&q=80', categoryId: 4, rating: 4.9, badges: ['Popular'] },
  { id: 5, name: 'Mediterranean Salad', description: 'Fresh greens, olives, feta cheese, and Mediterranean dressing', price: 8.99, image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=500&q=80', categoryId: 5, rating: 4.3, badges: ['Healthy'] },
  { id: 6, name: 'Truffle Pasta', description: 'Creamy pasta with black truffle and parmesan cheese', price: 18.99, image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=500&q=80', categoryId: 6, rating: 4.6, badges: ['Premium'] },
  { id: 7, name: 'Pepperoni Pizza', description: 'Classic pepperoni with mozzarella on crispy crust', price: 14.99, image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=500&q=80', categoryId: 1, rating: 4.4 },
  { id: 8, name: 'BBQ Bacon Burger', description: 'Smoky BBQ sauce, crispy bacon, onion rings', price: 12.99, image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433a?auto=format&fit=crop&w=500&q=80', categoryId: 2, rating: 4.7, badges: ['Popular'] },
  { id: 9, name: 'Dragon Roll', description: 'Tempura shrimp, cucumber, topped with eel and avocado', price: 16.50, image: 'https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&w=500&q=80', categoryId: 3, rating: 4.8, badges: ['New', 'Spicy'] },
  { id: 10, name: 'Tiramisu', description: 'Traditional Italian dessert with coffee and mascarpone', price: 7.99, image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=500&q=80', categoryId: 4, rating: 4.5 },
];

const banners = [
  {
    id: 1,
    title: "50% OFF Your First Order",
    subtitle: "Use code WELCOME50",
    description: "Get amazing discounts on your favorite meals",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?auto=format&fit=crop&w=1200&q=80",
    buttonText: "Order Now",
    backgroundColor: "bg-gradient-to-r from-orange-500 to-red-500"
  },
  {
    id: 2,
    title: "Free Delivery Weekend",
    subtitle: "No minimum order required",
    description: "Enjoy free delivery on all orders this weekend",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1200&q=80",
    buttonText: "Explore Menu",
    backgroundColor: "bg-gradient-to-r from-green-500 to-emerald-500"
  },
  {
    id: 3,
    title: "New Sushi Collection",
    subtitle: "Fresh from Japan",
    description: "Authentic Japanese sushi made by expert chefs",
    image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?auto=format&fit=crop&w=1200&q=80",
    buttonText: "Try Now",
    backgroundColor: "bg-gradient-to-r from-blue-500 to-purple-500"
  },
  {
    id: 4,
    title: "Pizza Party Deal",
    subtitle: "Buy 2 Get 1 Free",
    description: "Perfect for sharing with friends and family",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80",
    buttonText: "Order Pizza",
    backgroundColor: "bg-gradient-to-r from-yellow-500 to-orange-500"
  }
];

const HomePage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = selectedCategory
    ? foodItems.filter((item) => item.categoryId === selectedCategory)
    : foodItems;

  const searchedItems = searchQuery
    ? filteredItems.filter(item => 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : filteredItems;

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % banners.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length);
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, []);

  const getBadgeColor = (badge: string) => {
    const colors = {
      'Popular': 'bg-red-500 text-white',
      'New': 'bg-green-500 text-white',
      'Healthy': 'bg-emerald-500 text-white',
      'Premium': 'bg-purple-500 text-white',
      'Spicy': 'bg-orange-500 text-white'
    };
    return colors[badge as keyof typeof colors] || 'bg-gray-500 text-white';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-gray-900">FoodHub</h1>
              <div className="hidden md:flex items-center text-gray-600 space-x-1">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">New York, NY</span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="hidden sm:flex items-center text-gray-600 space-x-1">
                <Clock className="w-4 h-4" />
                <span className="text-sm">25-30 min</span>
              </div>
              <div className="relative">
                <ShoppingCart className="w-6 h-6 text-gray-700" />
                <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">3</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Discover Delicious Food
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Order from your favorite restaurants and get it delivered fast
          </p>
          
          {/* Search Bar */}
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search for food..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none"
            />
          </div>
        </div>

        {/* Promotional Banners Carousel */}
        <section className="mb-12">
          <div className="relative overflow-hidden rounded-3xl">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {banners.map((banner) => (
                <div key={banner.id} className="w-full flex-shrink-0">
                  <div className="relative h-48 md:h-64 lg:h-72 rounded-3xl overflow-hidden">
                    <img 
                      src={banner.image} 
                      alt={banner.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40"></div>
                    <div className={`absolute inset-0 ${banner.backgroundColor} opacity-80`}></div>
                    
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full px-8 md:px-12 lg:px-16">
                        <div className="max-w-lg">
                          <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-white mb-2 md:mb-4">
                            {banner.title}
                          </h2>
                          <p className="text-lg md:text-xl text-white/90 font-semibold mb-2">
                            {banner.subtitle}
                          </p>
                          <p className="text-sm md:text-base text-white/80 mb-4 md:mb-6">
                            {banner.description}
                          </p>
                          <button className="bg-white text-gray-900 px-6 md:px-8 py-3 md:py-4 rounded-xl font-bold text-sm md:text-base hover:bg-gray-100 transform hover:scale-105 transition-all duration-200 shadow-lg">
                            {banner.buttonText}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Navigation Arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 p-2 md:p-3 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all duration-200"
            >
              <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 text-white" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 p-2 md:p-3 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all duration-200"
            >
              <ChevronRight className="w-5 h-5 md:w-6 md:h-6 text-white" />
            </button>
            
            {/* Dots Indicator */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
              {banners.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-2 h-2 md:w-3 md:h-3 rounded-full transition-all duration-200 ${
                    index === currentSlide ? 'bg-white' : 'bg-white/50'
                  }`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Browse by Category</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className={`relative rounded-2xl overflow-hidden cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-xl border-3 ${
                  selectedCategory === cat.id ? 'border-orange-500 shadow-lg' : 'border-transparent'
                }`}
                onClick={() => setSelectedCategory(cat.id === selectedCategory ? null : cat.id)}
              >
                <img src={cat.image} alt={cat.name} className="w-full h-24 sm:h-32 object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/20 flex items-end justify-center p-3">
                  <span className="text-white font-semibold text-sm sm:text-lg text-center">{cat.name}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* All Food Items */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-gray-900">
              {selectedCategory ? categories.find(c => c.id === selectedCategory)?.name : 'All Items'}
              <span className="text-gray-500 font-normal ml-2">({searchedItems.length} items)</span>
            </h3>
            {selectedCategory && (
              <button
                onClick={() => setSelectedCategory(null)}
                className="text-orange-500 hover:text-orange-600 font-medium"
              >
                Clear filter
              </button>
            )}
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {searchedItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden transform hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
              >
                <div className="relative">
                  <img src={item.image} alt={item.name} className="w-full h-48 object-cover" />
                  {item.badges && item.badges.length > 0 && (
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1">
                      {item.badges.map((badge) => (
                        <span
                          key={badge}
                          className={`px-2 py-1 rounded-full text-xs font-semibold ${getBadgeColor(badge)}`}
                        >
                          {badge}
                        </span>
                      ))}
                    </div>
                  )}
                  <button className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-colors">
                    <Heart className="w-4 h-4 text-gray-600" />
                  </button>
                </div>
                <div className="p-4 space-y-3">
                  <div className="flex items-start justify-between">
                    <h4 className="text-lg font-bold text-gray-900 flex-1">{item.name}</h4>
                    {item.rating && (
                      <div className="flex items-center space-x-1 ml-2">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium text-gray-600">{item.rating}</span>
                      </div>
                    )}
                  </div>
                  <p className="text-gray-600 text-sm line-clamp-2">{item.description}</p>
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center space-x-2">
                      <span className="text-lg font-bold text-orange-600">${item.price.toFixed(2)}</span>
                      {item.originalPrice && (
                        <span className="text-sm text-gray-400 line-through">${item.originalPrice.toFixed(2)}</span>
                      )}
                    </div>
                    <div className="flex space-x-2">
                      <button className="p-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors">
                        <ShoppingCart className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {searchedItems.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <Search className="w-16 h-16 mx-auto" />
              </div>
              <h4 className="text-xl font-semibold text-gray-600 mb-2">No items found</h4>
              <p className="text-gray-500">Try adjusting your search or browse our categories</p>
            </div>
          )}
        </section>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h5 className="text-2xl font-bold mb-4">FoodHub</h5>
            <p className="text-gray-400">Delicious food delivered to your doorstep</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;