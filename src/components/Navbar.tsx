import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  Menu,
  X,
  Home,
  Info,
  Phone,
  Map,
  Mountain,
  Camera,
  LogOut,
  Calendar,
} from "lucide-react";
import { supabase } from "../lib/supabase";
import toast from "react-hot-toast";

const destinations = [
  "Mount Everest Base Camp",
  "Annapurna Circuit",
  "Chitwan National Park",
  "Pokhara",
  "Lumbini",
  "Upper Mustang",
  "Langtang Valley",
  "Rara Lake",
  "Janakpur",
  "Gokyo Lakes",
  "Bardia National Park",
  "Patan Durbar Square",
  "Manaslu Circuit",
  "Bhaktapur Durbar Square",
  "Phoksundo Lake",
  "Nagarkot",
  "Gosaikunda Lake",
  "Ilam",
  "Tilicho Lake",
  "Dhorpatan Hunting Reserve",
  "Bandipur",
  "Api Nampa Conservation Area",
  "Koshi Tappu Wildlife Reserve",
  "Khaptad National Park",
  "Makalu Base Camp",
  "Dhulikhel",
  "Kanchenjunga Base Camp",
  "Swayambhunath",
  "Pashupatinath",
  "Namche Bazaar",
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredSuggestions, setFilteredSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (searchQuery) {
      const filtered = destinations.filter((destination) =>
        destination.toLowerCase().startsWith(searchQuery.toLowerCase())
      );
      setFilteredSuggestions(filtered);
      setShowSuggestions(true);
    } else {
      setFilteredSuggestions([]);
      setShowSuggestions(false);
    }
  }, [searchQuery]);

  const handleLogout = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      toast.success("Logged out successfully");
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setSearchQuery(suggestion);
    setFilteredSuggestions([]);
    setShowSuggestions(false);
    navigateToDestination(suggestion);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const navigateToDestination = (destination: string) => {
    navigate(`/destination/${destination.replace(/\s+/g, "-").toLowerCase()}`);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery) {
      const destination = destinations.find(
        (dest) => dest.toLowerCase() === searchQuery.toLowerCase()
      );
      if (destination) {
        navigateToDestination(destination);
      } else {
        toast.error("Destination not found");
      }
      setSearchQuery("");
      setFilteredSuggestions([]);
      setShowSuggestions(false);
    }
  };

  return (
    <nav className="bg-white shadow-lg fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo and Brand */}
          <Link to="/" className="flex items-center">
            <Mountain className="h-8 w-8 text-indigo-600" />
            <span className="ml-2 text-xl font-bold text-gray-900">
              Digital Yatra Nepal
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Search Bar */}
            <div className="relative flex-grow">
              <form onSubmit={handleSearchSubmit}>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search anything..."
                    value={searchQuery}
                    onChange={handleSearchChange}
                    className="w-full px-4 py-2 pl-10 pr-4 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    onFocus={() => setShowSuggestions(true)}
                    onBlur={() => setTimeout(() => setShowSuggestions(false), 100)}
                  />
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                </div>
              </form>
              {showSuggestions && filteredSuggestions.length > 0 && (
                <ul className="absolute left-0 right-0 bg-white border border-gray-300 rounded-md mt-1 shadow-lg z-10">
                  {filteredSuggestions.map((suggestion, index) => (
                    <li
                      key={index}
                      className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                      onClick={() => handleSuggestionClick(suggestion)}
                    >
                      {suggestion}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Navigation Links */}
            <Link
              to="/"
              className="flex items-center text-gray-700 hover:text-indigo-600"
            >
              <Home className="h-4 w-4 mr-1" />
              Home
            </Link>
            <Link
              to="/updates"
              className="flex items-center text-gray-700 hover:text-indigo-600"
            >
              <Info className="h-4 w-4 mr-1" />
              Updates
            </Link>
            <Link
              to="/contact"
              className="flex items-center text-gray-700 hover:text-indigo-600"
            >
              <Phone className="h-4 w-4 mr-1" />
              Contact
            </Link>
            <Link
              to="/map"
              className="flex items-center text-gray-700 hover:text-indigo-600"
            >
              <Map className="h-4 w-4 mr-1" />
              Explore Map
            </Link>
            <Link
              to="/destinations"
              className="flex items-center text-gray-700 hover:text-indigo-600"
            >
              <Mountain className="h-4 w-4 mr-1" />
              Destinations
            </Link>
            <Link
              to="/apply"
              className="flex items-center text-gray-700 hover:text-indigo-600"
            >
              <Camera className="h-4 w-4 mr-1" />
              Apply
            </Link>
            <Link
              to="/culturalcalendar"
              className="flex items-center text-gray-700 hover:text-indigo-600"
            >
              <Calendar className="h-4 w-4 mr-1" />
              CulturalCalendar
            </Link>
            <button
              onClick={handleLogout}
              className="flex items-center text-gray-700 hover:text-indigo-600"
            >
              <LogOut className="h-4 w-4 mr-1" />
              Logout
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-indigo-600 focus:outline-none"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <div className="relative mb-4">
              <form onSubmit={handleSearchSubmit}>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search anything..."
                    value={searchQuery}
                    onChange={handleSearchChange}
                    className="w-full px-4 py-2 pl-10 pr-4 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    onFocus={() => setShowSuggestions(true)}
                    onBlur={() => setTimeout(() => setShowSuggestions(false), 100)}
                  />
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                </div>
              </form>
              {showSuggestions && filteredSuggestions.length > 0 && (
                <ul className="absolute left-0 right-0 bg-white border border-gray-300 rounded-md mt-1 shadow-lg z-10">
                  {filteredSuggestions.map((suggestion, index) => (
                    <li
                      key={index}
                      className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                      onClick={() => handleSuggestionClick(suggestion)}
                    >
                      {suggestion}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <Link
              to="/"
              className="flex items-center px-3 py-2 text-gray-700 hover:text-indigo-600"
              onClick={() => setIsMenuOpen(false)}
            >
              <Home className="h-4 w-4 mr-2" />
              Home
            </Link>
            <Link
              to="/updates"
              className="flex items-center px-3 py-2 text-gray-700 hover:text-indigo-600"
            >
              <Info className="h-4 w-4 mr-2" />
              Updates
            </Link>
            <Link
              to="/contact"
              className="flex items-center px-3 py-2 text-gray-700 hover:text-indigo-600"
            >
              <Phone className="h-4 w-4 mr-2" />
              Contact
            </Link>
            <Link
              to="/map"
              className="flex items-center px-3 py-2 text-gray-700 hover:text-indigo-600"
              onClick={() => setIsMenuOpen(false)}
            >
              <Map className="h-4 w-4 mr-2" />
              Explore Map
            </Link>
            <Link
              to="/destinations"
              className="flex items-center px-3 py-2 text-gray-700 hover:text-indigo-600"
              onClick={() => setIsMenuOpen(false)}
            >
              <Mountain className="h-4 w-4 mr-2" />
              Destinations
            </Link>
            <Link
              to="/apply"
              className="flex items-center px-3 py-2 text-gray-700 hover:text-indigo-600"
            >
              <Camera className="h-4 w-4 mr-2" />
              Apply
            </Link>
            <Link
              to="/culturalcalendar"
              className="flex items-center px-3 py-2 text-gray-700 hover:text-indigo-600"
              onClick={() => setIsMenuOpen(false)}
            >
              <Calendar className="h-4 w-4 mr-2" />
              CulturalCalendar
            </Link>
            <button
              onClick={handleLogout}
              className="flex items-center px-3 py-2 text-gray-700 hover:text-indigo-600 w-full text-left"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
