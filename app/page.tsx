'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  Moon,
  Sun,
  Phone,
  MapPin,
  Clock,
  Star,
  Check,
  ChevronDown,
  Utensils,
  Pizza,
  Coffee,
  Cake,
  Users,
  Calendar,
  Send,
  MessageSquare,
  Menu,
  X,
  Sparkles,
  Trash2,
  CheckCircle2,
  ChevronRight,
  TrendingUp,
  Heart,
  Gift,
  Award
} from 'lucide-react';
import { menuCategories, galleryItems, reviews, faqs, MenuItem } from '../lib/menuData';

export default function Home() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const storedTheme = localStorage.getItem('theme');
      return storedTheme !== 'light';
    }
    return true;
  });
  const [activeCategory, setActiveCategory] = useState('fast-food');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGalleryCat, setSelectedGalleryCat] = useState('All');
  const [faqOpen, setFaqOpen] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Inquiry Forms state
  const [bookingType, setBookingType] = useState<'table' | 'party' | 'cake' | 'general'>('table');
  const [formData, setFormData] = useState(() => {
    const today = typeof window !== 'undefined' ? new Date().toISOString().split('T')[0] : '';
    return {
      name: '',
      phone: '',
      guests: '2',
      date: today,
      time: '19:00',
      itemDetails: '',
      message: ''
    };
  });
  
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  
  // Admin / Staff state
  const [showAdmin, setShowAdmin] = useState(false);
  const [adminBookings, setAdminBookings] = useState<any[]>([]);
  const [adminLoading, setAdminLoading] = useState(false);

  // Update theme class on HTML element
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  // Fetch admin bookings
  const fetchBookings = async () => {
    setAdminLoading(true);
    try {
      const res = await fetch('/api/bookings');
      if (res.ok) {
        const data = await res.json();
        setAdminBookings(data.bookings || []);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setAdminLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const payload = {
        name: formData.name,
        phone: formData.phone,
        type: bookingType,
        guests: bookingType === 'table' || bookingType === 'party' ? Number(formData.guests) : 0,
        date: formData.date,
        time: formData.time,
        itemDetails: bookingType === 'cake' ? formData.itemDetails : '',
        message: formData.message
      };

      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        setSubmitSuccess(true);
        // Reset form
        setFormData({
          name: '',
          phone: '',
          guests: '2',
          date: new Date().toISOString().split('T')[0],
          time: '19:00',
          itemDetails: '',
          message: ''
        });
        // If admin panel is open, refresh
        if (showAdmin) {
          fetchBookings();
        }
        setTimeout(() => setSubmitSuccess(false), 6000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    try {
      const res = await fetch('/api/bookings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status: newStatus })
      });
      if (res.ok) {
        fetchBookings();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteBooking = async (id: string) => {
    if (confirm('Are you sure you want to remove this enquiry?')) {
      try {
        const res = await fetch(`/api/bookings?id=${id}`, {
          method: 'DELETE'
        });
        if (res.ok) {
          fetchBookings();
        }
      } catch (e) {
        console.error(e);
      }
    }
  };

  // Filter Menu
  const filteredMenuItems = (items: MenuItem[]) => {
    return items.filter(item => 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.hindiName.includes(searchQuery)
    );
  };

  // Filter gallery
  const filteredGallery = selectedGalleryCat === 'All' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === selectedGalleryCat);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'bg-stone-950 text-stone-100' : 'bg-stone-50 text-stone-900'}`}>
      
      {/* 1) HEADER & NAVIGATION */}
      <header className={`sticky top-0 z-50 transition-all duration-300 backdrop-blur-md border-b ${
        isDark ? 'bg-stone-950/80 border-stone-800' : 'bg-stone-50/80 border-stone-200'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo / Brand */}
            <a href="#" className="flex items-center space-x-3">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-gold-500 bg-gold-500 flex items-center justify-center">
                <span className="text-stone-950 font-display font-bold text-lg">KH</span>
              </div>
              <div>
                <h1 className="font-display font-bold text-lg sm:text-xl leading-tight text-gold-500">
                  Krishna Hotel
                </h1>
                <p className="text-[10px] uppercase tracking-widest font-sans opacity-70">
                  Restaurant & Fast Food
                </p>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex space-x-6 items-center">
              <a href="#" className="hover:text-gold-500 font-medium transition-colors text-sm">Home</a>
              <a href="#about" className="hover:text-gold-500 font-medium transition-colors text-sm">About</a>
              <a href="#menu" className="hover:text-gold-500 font-medium transition-colors text-sm">Menu</a>
              <a href="#gallery" className="hover:text-gold-500 font-medium transition-colors text-sm">Gallery</a>
              <a href="#reviews" className="hover:text-gold-500 font-medium transition-colors text-sm">Reviews</a>
              <a href="#enquiry" className="hover:text-gold-500 font-medium transition-colors text-sm">Bookings</a>
              <a href="#faq" className="hover:text-gold-500 font-medium transition-colors text-sm">FAQ</a>
              <a href="#contact" className="hover:text-gold-500 font-medium transition-colors text-sm">Contact</a>
            </nav>

            {/* Controls */}
            <div className="hidden sm:flex items-center space-x-4">
              <button
                onClick={() => setIsDark(!isDark)}
                className={`p-2 rounded-full transition-colors ${
                  isDark ? 'bg-stone-800 text-gold-500 hover:bg-stone-700' : 'bg-stone-200 text-stone-800 hover:bg-stone-300'
                }`}
                title="Toggle Dark/Light Mode"
                id="theme-toggle-btn"
              >
                {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              
              <a
                href="tel:7240897614"
                className="flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 h-11 rounded-lg text-sm font-semibold transition-colors shadow-lg"
              >
                <Phone className="w-4 h-4 animate-bounce" />
                <span>Call Now</span>
              </a>

              <a
                href="#enquiry"
                className="bg-gold-500 hover:bg-gold-600 text-stone-950 px-4 h-11 rounded-lg text-sm font-bold transition-all shadow-lg flex items-center"
              >
                Book Table
              </a>
            </div>

            {/* Mobile menu toggle & Theme toggles */}
            <div className="flex items-center space-x-2 lg:hidden">
              <button
                onClick={() => setIsDark(!isDark)}
                className={`p-2 rounded-full transition-colors ${
                  isDark ? 'bg-stone-800 text-gold-500' : 'bg-stone-200 text-stone-800'
                }`}
                id="mobile-theme-toggle"
              >
                {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`p-2 rounded-lg transition-colors ${
                  isDark ? 'text-stone-300 hover:bg-stone-800' : 'text-stone-700 hover:bg-stone-200'
                }`}
                id="mobile-menu-toggle-btn"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className={`lg:hidden border-t overflow-hidden ${
                isDark ? 'bg-stone-900 border-stone-800' : 'bg-white border-stone-200'
              }`}
            >
              <div className="px-4 py-6 space-y-4 flex flex-col">
                <a href="#" onClick={() => setMobileMenuOpen(false)} className="hover:text-gold-500 font-semibold text-lg py-2 border-b border-stone-800/10 dark:border-stone-100/10">Home</a>
                <a href="#about" onClick={() => setMobileMenuOpen(false)} className="hover:text-gold-500 font-semibold text-lg py-2 border-b border-stone-800/10 dark:border-stone-100/10">About</a>
                <a href="#menu" onClick={() => setMobileMenuOpen(false)} className="hover:text-gold-500 font-semibold text-lg py-2 border-b border-stone-800/10 dark:border-stone-100/10">Menu</a>
                <a href="#gallery" onClick={() => setMobileMenuOpen(false)} className="hover:text-gold-500 font-semibold text-lg py-2 border-b border-stone-800/10 dark:border-stone-100/10">Gallery</a>
                <a href="#reviews" onClick={() => setMobileMenuOpen(false)} className="hover:text-gold-500 font-semibold text-lg py-2 border-b border-stone-800/10 dark:border-stone-100/10">Reviews</a>
                <a href="#enquiry" onClick={() => setMobileMenuOpen(false)} className="hover:text-gold-500 font-semibold text-lg py-2 border-b border-stone-800/10 dark:border-stone-100/10">Bookings / Enquiry</a>
                <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="hover:text-gold-500 font-semibold text-lg py-2 border-b border-stone-800/10 dark:border-stone-100/10">FAQ</a>
                <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="hover:text-gold-500 font-semibold text-lg py-2">Contact</a>
                
                <div className="grid grid-cols-2 gap-4 pt-4">
                  <a
                    href="tel:7240897614"
                    className="flex items-center justify-center space-x-2 bg-emerald-600 text-white py-3 rounded-lg font-bold"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call Now</span>
                  </a>
                  <a
                    href="#enquiry"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-center bg-gold-500 text-stone-950 py-3 rounded-lg font-bold"
                  >
                    Book Table
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 2) HERO SECTION */}
      <section className="relative overflow-hidden pt-12 pb-24 lg:pt-20 lg:pb-32">
        {/* Background Decorative Blobs */}
        <div className="absolute top-0 right-0 -z-10 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 -z-10 w-80 h-80 bg-red-500/10 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero text content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center space-x-2 bg-emerald-500/10 text-emerald-500 dark:text-emerald-400 px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider">
                <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full inline-block mr-1"></span>
                100% Pure Veg Family Restaurant
              </div>

              <h2 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-tight">
                Taste the Tradition of <span className="text-gold-500">Pure Veg</span> Delight at <span className="text-red-500">Krishna</span>
              </h2>

              <p className={`font-sans text-lg max-w-2xl mx-auto lg:mx-0 ${isDark ? 'text-stone-300' : 'text-stone-600'}`}>
                Krishna Hotel & Fast Food is Khimlasa’s premier dining destination. Enjoy freshly prepared North Indian Paneer main courses, spicy fast food, crispy south Indian dosa, sweet refreshing shakes, and eggless designer cakes in a cozy, beautiful family environment.
              </p>

              {/* Badges */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-3 pt-2">
                <span className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold ${isDark ? 'bg-stone-900 border border-stone-800' : 'bg-stone-100 border border-stone-200'}`}>
                  🌟 4.3 Rated on Google
                </span>
                <span className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold ${isDark ? 'bg-stone-900 border border-stone-800' : 'bg-stone-100 border border-stone-200'}`}>
                  🍰 Fresh Cakes / Bakery
                </span>
                <span className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold ${isDark ? 'bg-stone-900 border border-stone-800' : 'bg-stone-100 border border-stone-200'}`}>
                  🎈 Air Conditioned Party Hall
                </span>
              </div>

              {/* CTA buttons */}
              <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 pt-4">
                <a
                  href="#menu"
                  className="bg-gold-500 hover:bg-gold-600 text-stone-950 px-8 py-4 rounded-xl text-base font-bold shadow-xl shadow-gold-500/10 hover:shadow-gold-500/20 transition-all text-center"
                >
                  Explore Menu
                </a>
                <a
                  href="#enquiry"
                  className={`px-8 py-4 rounded-xl text-base font-bold transition-all border text-center ${
                    isDark ? 'border-stone-800 bg-stone-900/50 hover:bg-stone-900 hover:border-stone-700' : 'border-stone-300 bg-white hover:bg-stone-50'
                  }`}
                >
                  Book Celebration / Table
                </a>
                <a
                  href="https://maps.app.goo.gl/K8fCq" // Realistic link
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2 text-gold-500 font-bold hover:text-gold-400 py-3 transition-colors"
                >
                  <MapPin className="w-5 h-5" />
                  <span>Get Directions</span>
                </a>
              </div>
            </div>

            {/* Hero visual mock banner */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-[400px] lg:max-w-none aspect-square rounded-3xl overflow-hidden border-4 border-gold-500/30 shadow-2xl">
                {/* Simulated colorful Indian restaurant branding style */}
                <div className="absolute inset-0 bg-gradient-to-tr from-stone-950 via-stone-900 to-red-950/60 flex flex-col justify-between p-6">
                  {/* Upper corner design */}
                  <div className="flex justify-between items-start">
                    <span className="bg-emerald-600 text-white text-[10px] font-bold px-3 py-1.5 rounded-full flex items-center space-x-1">
                      <span className="w-2 h-2 rounded-full bg-white animate-ping"></span>
                      <span>DINE-IN • DRIVE-THROUGH • DELIVERY</span>
                    </span>
                    <span className="bg-gold-500 text-stone-950 text-xs font-black px-2.5 py-1 rounded-md">
                      BEST IN MP
                    </span>
                  </div>

                  {/* Central branding design resembling the Lord Krishna poster from screenshot */}
                  <div className="my-auto text-center space-y-3">
                    <div className="w-20 h-20 mx-auto rounded-full bg-amber-100 flex items-center justify-center border-2 border-gold-500 shadow-lg relative">
                      <span className="text-3xl">🦚</span>
                    </div>
                    
                    <div className="flex justify-center space-x-2">
                      <span className="bg-emerald-600/30 text-emerald-400 text-[10px] border border-emerald-500/30 px-2.5 py-1 rounded-md font-bold">PURE VEG</span>
                      <span className="bg-amber-600/30 text-amber-400 text-[10px] border border-amber-500/30 px-2.5 py-1 rounded-md font-bold">FRESH CAKE</span>
                      <span className="bg-red-600/30 text-red-400 text-[10px] border border-red-500/30 px-2.5 py-1 rounded-md font-bold">PARTY HALL</span>
                    </div>
                  </div>

                  {/* Bottom banner */}
                  <div className="bg-gold-500 text-stone-950 p-3 rounded-xl text-center shadow-lg">
                    <p className="text-xs font-bold uppercase tracking-wider">FOOD IS READY</p>
                    <p className="text-[10px] font-medium opacity-90 mt-0.5">Dine with family & make sweet memories</p>
                  </div>
                </div>

                {/* Real-looking photo layer overlaid slightly to give high-quality visual */}
                <Image
                  src="/Back_Image.png"
                  alt="Delicious Pure Veg Indian Thali Paneer"
                  fill
                  className="opacity-20 object-cover pointer-events-none"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Small abstract cards floating */}
              <div className="absolute -bottom-6 -left-6 bg-stone-900 border border-stone-800 text-white p-3.5 rounded-2xl shadow-2xl flex items-center space-x-3 hidden sm:flex">
                <div className="bg-emerald-500/20 p-2 rounded-xl text-emerald-400">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-stone-400">Open Daily</p>
                  <p className="text-sm font-bold">11 AM - 11 PM</p>
                </div>
              </div>

              <div className="absolute -top-7 -right-6 bg-gold-500 text-stone-950 p-3.5 rounded-2xl shadow-2xl flex items-center space-x-3 hidden sm:flex">
                <div className="bg-stone-950 p-2 rounded-xl text-gold-500">
                  <Star className="w-5 h-5 fill-current" />
                </div>
                <div>
                  <p className="text-xs text-stone-950/70">Top Rated</p>
                  <p className="text-sm font-black">4.2 (15 Reviews)</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3) ABOUT US SECTION */}
      <section id="about" className={`py-20 border-y ${isDark ? 'bg-stone-900/40 border-stone-800' : 'bg-stone-100 border-stone-200'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Gallery style overlapping images representing interior */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-stone-800 shadow-lg">
                  <Image
                    src="/seat_hall_Image.png"
                    alt="Krishna Hotel Family Seating Area"
                    fill
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="bg-gold-500/10 border border-gold-500/20 p-6 rounded-2xl text-center space-y-2">
                  <h4 className="font-display font-bold text-2xl text-gold-500">100%</h4>
                  <p className="text-xs uppercase tracking-widest font-semibold">Pure Veg Ingredients</p>
                </div>
              </div>
              
              <div className="space-y-4 pt-8">
                <div className="bg-red-500/10 border border-red-500/20 p-6 rounded-2xl text-center space-y-2">
                  <h4 className="font-display font-bold text-2xl text-red-500">4.2 ★</h4>
                  <p className="text-xs uppercase tracking-widest font-semibold">Google Rating</p>
                </div>
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-stone-800 shadow-lg">
                  <Image
                    src="/Birthday_Image.png"
                    alt="Krishna Restaurant Balloon Party Decoration"
                    fill
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>

            {/* About us narrative */}
            <div className="space-y-6">
              <div className="inline-flex items-center space-x-2 text-gold-500 font-semibold text-sm uppercase tracking-wider">
                <span>About Krishna Restaurant</span>
              </div>
              <h3 className="font-display font-bold text-3xl sm:text-4xl leading-tight">
                Serving Pure, Delicious & Family-Friendly Food Since Day One
              </h3>
              <p className={`font-sans leading-relaxed ${isDark ? 'text-stone-300' : 'text-stone-600'}`}>
                Welcome to <strong className="text-gold-500">Krishna Hotel & Krishna Restaurant & Fast Food</strong>, the benchmark of premium dining in Khimlasa, Madhya Pradesh. We are proudly a 100% pure vegetarian family establishment designed to make your dining experiences memorable.
              </p>
              <p className={`font-sans leading-relaxed ${isDark ? 'text-stone-300' : 'text-stone-600'}`}>
                From crispy, butter-loaded street chaat to full-course Punjabi Paneer handis, authentic South Indian dosas, delicious burgers, and cheesy Italian pizzas, our chefs craft every meal with extreme hygiene, love, and the freshest local produce. Our in-house bakery also serves custom eggless cakes that are baked fresh on request.
              </p>
              
              <div className="space-y-3 pt-2">
                <div className="flex items-center space-x-3">
                  <div className="bg-emerald-500/10 text-emerald-400 p-1.5 rounded-full">
                    <Check className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-semibold">Premium, decorated celebration hall with balloon theme setups</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="bg-emerald-500/10 text-emerald-400 p-1.5 rounded-full">
                    <Check className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-semibold">Hygienic kitchen with zero vegetable compromise</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="bg-emerald-500/10 text-emerald-400 p-1.5 rounded-full">
                    <Check className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-semibold">Cozy family dining areas with extremely welcoming hospitality</span>
                </div>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row gap-4">
                <a
                  href="#enquiry"
                  className="bg-gold-500 hover:bg-gold-600 text-stone-950 px-6 py-3 rounded-lg text-sm font-bold text-center transition-colors"
                >
                  Book Party Hall Inquiry
                </a>
                <a
                  href="tel:7240897614"
                  className={`px-6 py-3 rounded-lg text-sm font-bold border text-center ${
                    isDark ? 'border-stone-800 bg-stone-900/50 hover:bg-stone-800' : 'border-stone-300 bg-white hover:bg-stone-50'
                  }`}
                >
                  Contact Owner
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4) WHY CHOOSE US / FEATURES SECTION */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-gold-500">Why Dine At Krishna?</h2>
            <p className={`font-sans text-sm sm:text-base ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
              We combine incredible taste, local values, cozy aesthetics, and absolute budget friendliness to offer the finest restaurant experience in Madhya Pradesh.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Feature 1 */}
            <div className={`p-6 rounded-2xl border transition-all duration-300 hover:scale-[1.03] ${
              isDark ? 'bg-stone-900/60 border-stone-800 hover:border-gold-500/40' : 'bg-white border-stone-200 hover:border-gold-500/40 hover:shadow-lg'
            }`}>
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center mb-4">
                <Utensils className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-lg mb-2">100% Pure Veg</h3>
              <p className={`text-xs sm:text-sm font-sans ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
                Our entire menu is completely vegetarian, processed in highly hygienic kitchens to respect your dietary beliefs.
              </p>
            </div>

            {/* Feature 2 */}
            <div className={`p-6 rounded-2xl border transition-all duration-300 hover:scale-[1.03] ${
              isDark ? 'bg-stone-900/60 border-stone-800 hover:border-gold-500/40' : 'bg-white border-stone-200 hover:border-gold-500/40 hover:shadow-lg'
            }`}>
              <div className="w-12 h-12 rounded-xl bg-gold-500/10 text-gold-500 flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-lg mb-2">Unbeatable Price</h3>
              <p className={`text-xs sm:text-sm font-sans ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
                Snacks start at just ₹10. Delicious combo meals with Cold Coffee, Burgers & Fries under ₹99 only!
              </p>
            </div>

            {/* Feature 3 */}
            <div className={`p-6 rounded-2xl border transition-all duration-300 hover:scale-[1.03] ${
              isDark ? 'bg-stone-900/60 border-stone-800 hover:border-gold-500/40' : 'bg-white border-stone-200 hover:border-gold-500/40 hover:shadow-lg'
            }`}>
              <div className="w-12 h-12 rounded-xl bg-red-500/10 text-red-500 flex items-center justify-center mb-4">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-lg mb-2">Family Seating</h3>
              <p className={`text-xs sm:text-sm font-sans ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
                Beautiful cushion sofa seating with rich lighting and decor, perfect for family dining and kids birthdays.
              </p>
            </div>

            {/* Feature 4 */}
            <div className={`p-6 rounded-2xl border transition-all duration-300 hover:scale-[1.03] ${
              isDark ? 'bg-stone-900/60 border-stone-800 hover:border-gold-500/40' : 'bg-white border-stone-200 hover:border-gold-500/40 hover:shadow-lg'
            }`}>
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center mb-4">
                <Cake className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-lg mb-2">Bakery & Cakes</h3>
              <p className={`text-xs sm:text-sm font-sans ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
                Premium, in-house freshly baked chocolate and doll cakes. Special designs prepared on 1-day advance orders.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5) DYNAMIC MENU SECTION */}
      <section id="menu" className={`py-20 border-t ${isDark ? 'bg-stone-900/20 border-stone-800' : 'bg-stone-100/50 border-stone-200'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
            <span className="text-red-500 font-black text-xs uppercase tracking-widest block">Digital Food Menu</span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-gold-500">Explore Our Delicious Menu</h2>
            <p className={`font-sans text-xs sm:text-sm ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
              Hand-crafted, hygienic, and extremely mouthwatering dishes. Use our quick categories or live search bar to find your favorite food.
            </p>
            <div className="p-0.5 bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-bold text-[10px] sm:text-xs rounded-full inline-flex items-center px-4 py-1.5 space-x-1.5 mx-auto">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block border border-white"></span>
              <span>Note: All items are 100% PURE EGGLESS VEGETARIAN</span>
            </div>
          </div>

          {/* Search bar & Category filters */}
          <div className="space-y-6 mb-12">
            {/* Search Input */}
            <div className="max-w-md mx-auto relative">
              <Search className="w-5 h-5 absolute left-4 top-3.5 text-stone-400" />
              <input
                type="text"
                placeholder="Search food items... (e.g., Paneer, Patties, Momos)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full py-3 pl-12 pr-4 rounded-xl text-sm font-medium border focus:outline-none focus:ring-2 focus:ring-gold-500 ${
                  isDark ? 'bg-stone-900 border-stone-800 text-white placeholder-stone-500' : 'bg-white border-stone-300 text-stone-900 placeholder-stone-400'
                }`}
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-3.5 text-stone-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Category tabs */}
            <div className="flex flex-wrap justify-center gap-2 overflow-x-auto pb-2">
              {menuCategories.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setActiveCategory(cat.id);
                      setSearchQuery(''); // Clear search on category shift
                    }}
                    className={`px-4 py-2.5 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
                      isActive 
                        ? 'bg-gold-500 text-stone-950 shadow-md shadow-gold-500/10' 
                        : isDark 
                          ? 'bg-stone-900 border border-stone-800 text-stone-300 hover:bg-stone-800' 
                          : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-50'
                    }`}
                  >
                    <span>{cat.title}</span>
                    <span className="opacity-80 block text-[9px] font-medium tracking-tight mt-0.5">{cat.hindiTitle}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Menu Items Render */}
          <div>
            {menuCategories.map((cat) => {
              if (cat.id !== activeCategory) return null;
              const items = filteredMenuItems(cat.items);
              
              if (items.length === 0) {
                return (
                  <div key={cat.id} className="text-center py-12 space-y-4">
                    <p className="text-lg text-stone-500 font-medium">No dishes found matching your query.</p>
                    <button 
                      onClick={() => setSearchQuery('')}
                      className="text-gold-500 font-bold hover:underline"
                    >
                      Clear Search & View All
                    </button>
                  </div>
                );
              }

              return (
                <div key={cat.id} className="space-y-6">
                  {/* Category Title Header */}
                  <div className="flex items-center justify-between border-b border-stone-800/10 dark:border-stone-100/10 pb-4">
                    <div>
                      <h3 className="font-display font-bold text-2xl text-gold-500">{cat.title}</h3>
                      <p className="text-xs uppercase tracking-widest font-sans opacity-70">{cat.hindiTitle}</p>
                    </div>
                    <span className="text-xs font-mono opacity-60">{items.length} items available</span>
                  </div>

                  {/* Cards Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {items.map((item, index) => (
                      <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2, delay: index * 0.03 }}
                        key={item.name}
                        className={`p-5 rounded-2xl border transition-all duration-300 hover:shadow-xl flex flex-col justify-between ${
                          isDark ? 'bg-stone-900/50 border-stone-800' : 'bg-white border-stone-200'
                        }`}
                      >
                        <div className="space-y-2">
                          <div className="flex items-start justify-between">
                            <div className="space-y-1">
                              <h4 className="font-display font-bold text-lg leading-tight flex items-center gap-1.5 flex-wrap">
                                <span>{item.name}</span>
                                {item.isBestseller && (
                                  <span className="bg-red-500 text-white text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider inline-block">
                                    ★ Bestseller
                                  </span>
                                )}
                              </h4>
                              <p className="text-xs font-display font-bold text-gold-500 tracking-wide">
                                {item.hindiName}
                              </p>
                            </div>
                            
                            {/* Price Badge */}
                            <div className="text-right">
                              <span className="font-display font-black text-lg text-emerald-500 dark:text-emerald-400">
                                ₹{item.price}
                              </span>
                            </div>
                          </div>

                          <p className={`text-xs sm:text-sm font-sans leading-relaxed ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
                            {item.description}
                          </p>
                        </div>

                        {/* Multi-price options if available (e.g. Steam/Fried/Crispy Momos) */}
                        {item.prices && (
                          <div className="mt-4 pt-3 border-t border-stone-800/10 dark:border-stone-100/10 grid grid-cols-3 gap-2">
                            {item.prices.map(p => (
                              <div key={p.label} className={`p-1.5 rounded-lg text-center text-[10px] ${
                                isDark ? 'bg-stone-900/80 border border-stone-800' : 'bg-stone-50 border border-stone-200'
                              }`}>
                                <p className="text-stone-400 font-semibold">{p.label}</p>
                                <p className="font-bold text-emerald-500 dark:text-emerald-400 mt-0.5">₹{p.value}</p>
                              </div>
                            ))}
                          </div>
                        )}
                      </motion.div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-12 text-center p-6 rounded-2xl border border-dashed border-gold-500/30 bg-gold-500/5 max-w-2xl mx-auto space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-gold-500">Need Custom Event Catering or Huge Orders?</p>
            <p className="text-xs leading-relaxed">
              * Note: Menu prices and availability may change subject to market rates. To place wholesale order, custom birthday themes, kitty parties, or high-volume orders, please contact our restaurant management directly.
            </p>
            <a href="tel:7240897614" className="inline-block text-xs font-black text-emerald-500 hover:underline mt-2">
              ☎ Call Management: 7240897614
            </a>
          </div>

        </div>
      </section>

      {/* 6) SPECIAL HIGHLIGHT CATEGORIES SECTION */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-gold-500">Our Signature Spheres</h2>
            <p className={`font-sans text-sm ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
              Explore our core specialties. Each sphere is carefully curated to offer the best culinary delight.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {/* 1 */}
            <div className={`p-4 rounded-2xl border text-center transition-all duration-300 hover:scale-[1.03] ${
              isDark ? 'bg-stone-900/40 border-stone-800' : 'bg-white border-stone-200 shadow-sm'
            }`}>
              <div className="w-14 h-14 rounded-full bg-red-500/10 text-red-500 flex items-center justify-center mx-auto mb-3 text-2xl">
                🍟
              </div>
              <h4 className="font-display font-bold text-sm sm:text-base">Fast Food & Snacks</h4>
              <p className="text-[10px] sm:text-xs text-stone-400 mt-1">Aalu Patties, Chaats, Pav Bhaji</p>
            </div>

            {/* 2 */}
            <div className={`p-4 rounded-2xl border text-center transition-all duration-300 hover:scale-[1.03] ${
              isDark ? 'bg-stone-900/40 border-stone-800' : 'bg-white border-stone-200 shadow-sm'
            }`}>
              <div className="w-14 h-14 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center mx-auto mb-3 text-2xl">
                🍛
              </div>
              <h4 className="font-display font-bold text-sm sm:text-base">Paneer Main Course</h4>
              <p className="text-[10px] sm:text-xs text-stone-400 mt-1">Matar Paneer, Kadai, Tandoori Roti</p>
            </div>

            {/* 3 */}
            <div className={`p-4 rounded-2xl border text-center transition-all duration-300 hover:scale-[1.03] ${
              isDark ? 'bg-stone-900/40 border-stone-800' : 'bg-white border-stone-200 shadow-sm'
            }`}>
              <div className="w-14 h-14 rounded-full bg-blue-500/10 text-blue-500 flex items-center justify-center mx-auto mb-3 text-2xl">
                🍰
              </div>
              <h4 className="font-display font-bold text-sm sm:text-base">Designer Cakes</h4>
              <p className="text-[10px] sm:text-xs text-stone-400 mt-1">Fresh Chocolate & Doll Cakes</p>
            </div>

            {/* 4 */}
            <div className={`p-4 rounded-2xl border text-center transition-all duration-300 hover:scale-[1.03] ${
              isDark ? 'bg-stone-900/40 border-stone-800' : 'bg-white border-stone-200 shadow-sm'
            }`}>
              <div className="w-14 h-14 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto mb-3 text-2xl">
                🥤
              </div>
              <h4 className="font-display font-bold text-sm sm:text-base">Shakes & Shodhar</h4>
              <p className="text-[10px] sm:text-xs text-stone-400 mt-1">Dry Fruit Lassi, Cold Coffee</p>
            </div>
          </div>
        </div>
      </section>

      {/* 7) GALLERY SECTION */}
      <section id="gallery" className={`py-20 border-t ${isDark ? 'bg-stone-900/40 border-stone-800' : 'bg-stone-100 border-stone-200'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-red-500 font-black text-xs uppercase tracking-widest block mb-1">Visual Ambiance</span>
              <h2 className="font-display font-extrabold text-3xl text-gold-500">Krishna Photo Gallery</h2>
              <p className={`font-sans text-xs sm:text-sm mt-1 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
                Witness our modern celebration seating decoration, freshly prepared dishes, and warm hospitality.
              </p>
            </div>

            {/* Category selection */}
            <div className="flex flex-wrap gap-2">
              {['All', 'Ambiance', 'Main Course', 'Fast Food', 'Chaat', 'Beverages', 'Bakery'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedGalleryCat(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    selectedGalleryCat === cat 
                      ? 'bg-gold-500 text-stone-950' 
                      : isDark 
                        ? 'bg-stone-900 text-stone-300 hover:bg-stone-800' 
                        : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGallery.map((item, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.03 }}
                key={item.title}
                className={`rounded-2xl overflow-hidden border transition-all duration-300 hover:shadow-xl ${
                  isDark ? 'bg-stone-900/60 border-stone-800' : 'bg-white border-stone-200'
                }`}
              >
                <div className="relative aspect-video w-full bg-stone-800">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-500 hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-3 left-3 bg-stone-950/80 text-gold-500 text-[10px] font-bold px-2.5 py-1 rounded-md backdrop-blur-sm">
                    {item.category}
                  </span>
                </div>
                <div className="p-5 space-y-2">
                  <h4 className="font-display font-bold text-base">{item.title}</h4>
                  <p className={`text-xs sm:text-sm font-sans ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 8) TESTIMONIALS / REVIEWS SECTION */}
      <section id="reviews" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Google Rating Aggregator Card */}
            <div className="lg:col-span-4 space-y-6 text-center lg:text-left">
              <span className="text-red-500 font-black text-xs uppercase tracking-widest block">Customer Reviews</span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-gold-500">Loved by Families In Khimlasa</h2>
              <p className={`font-sans text-xs sm:text-sm ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
                We take extreme pride in serving healthy, mouthwatering pure-veg meals. Here is our official Google review summary.
              </p>

              <div className={`p-6 rounded-2xl border text-center lg:text-left space-y-4 max-w-sm mx-auto lg:mx-0 ${
                isDark ? 'bg-stone-900 border-stone-800' : 'bg-white border-stone-200 shadow-sm'
              }`}>
                <div className="flex justify-center lg:justify-start items-center space-x-2">
                  <span className="font-display font-black text-4xl text-gold-500">4.3</span>
                  <div>
                    <div className="flex text-amber-500">
                      {[1, 2, 3, 4].map(n => <Star key={n} className="w-5 h-5 fill-current" />)}
                      <Star className="w-5 h-5 fill-current opacity-30" />
                    </div>
                    <p className="text-xs text-stone-400 mt-0.5">Based on 15 Google Local Reviews</p>
                  </div>
                </div>
                <p className="text-xs leading-relaxed">
                  Highly recognized for cleanliness, tasty Paneer, outstanding doll cakes, and family-friendly space decoration.
                </p>
                <a
                  href="https://maps.app.goo.gl/e3eSmSGddGNJvaX79" // Simulated realistic link
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-xs font-bold text-gold-500 hover:underline"
                >
                  Write a Google Review →
                </a>
              </div>
            </div>

            {/* Testimonials List */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {reviews.map((rev) => (
                <div
                  key={rev.name}
                  className={`p-6 rounded-2xl border flex flex-col justify-between space-y-4 ${
                    isDark ? 'bg-stone-900/30 border-stone-800' : 'bg-white border-stone-200 shadow-sm'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-display font-bold text-sm sm:text-base">{rev.name}</h4>
                      <span className="text-[10px] opacity-60">{rev.date}</span>
                    </div>
                    
                    <div className="flex text-amber-500">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>

                    <p className={`text-xs sm:text-sm font-sans leading-relaxed italic ${isDark ? 'text-stone-300' : 'text-stone-600'}`}>
                      &ldquo;{rev.text}&rdquo;
                    </p>
                  </div>

                  <div className="pt-2 border-t border-stone-850 flex items-center justify-between text-[10px] opacity-60">
                    <span className="font-bold">{rev.source}</span>
                    <span className="text-emerald-500 font-bold">✓ Verified Customer</span>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>
      </section>

      {/* 9) SERVICES HIGHLIGHT SECTION */}
      <section className={`py-20 border-y ${isDark ? 'bg-stone-900/40 border-stone-800' : 'bg-stone-100 border-stone-200'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-red-500 font-black text-xs uppercase tracking-widest block">Available Options</span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-gold-500">Dine, Drive & Celebrations</h2>
            <p className={`font-sans text-xs sm:text-sm ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
              Whether you want to dine with family, pick up food quickly, or throw a lavish birthday party, we have perfect services in Khimlasa.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className={`p-6 rounded-2xl text-center space-y-3 ${isDark ? 'bg-stone-900' : 'bg-white shadow-sm border border-stone-200'}`}>
              <span className="text-3xl block">🛋️</span>
              <h3 className="font-display font-bold text-lg">Dine-In Comfort</h3>
              <p className="text-xs text-stone-400">Cozy premium sofa seating with central AC. Fully sanitized tables.</p>
            </div>
            
            <div className={`p-6 rounded-2xl text-center space-y-3 ${isDark ? 'bg-stone-900' : 'bg-white shadow-sm border border-stone-200'}`}>
              <span className="text-3xl block">🚗</span>
              <h3 className="font-display font-bold text-lg">Drive-Through</h3>
              <p className="text-xs text-stone-400">Call us in advance, drive up, and get your food packed hot directly to your vehicle.</p>
            </div>

            <div className={`p-6 rounded-2xl text-center space-y-3 ${isDark ? 'bg-stone-900' : 'bg-white shadow-sm border border-stone-200'}`}>
              <span className="text-3xl block">📦</span>
              <h3 className="font-display font-bold text-lg">Hot Delivery</h3>
              <p className="text-xs text-stone-400">Fast local door-to-door delivery. Every curry is packaged in food-grade material.</p>
            </div>

            <div className={`p-6 rounded-2xl text-center space-y-3 ${isDark ? 'bg-stone-900' : 'bg-white shadow-sm border border-stone-200'}`}>
              <span className="text-3xl block">🎉</span>
              <h3 className="font-display font-bold text-lg">Birthday & Party Hall</h3>
              <p className="text-xs text-stone-400">Capacity of 40+ guests with balloons, lights, and bespoke music arrangements.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 10) RESERVATION & ENQUIRY SECTION */}
      <section id="enquiry" className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="border border-gold-500/20 rounded-3xl overflow-hidden shadow-2xl relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-stone-950 via-stone-900 to-red-950/20 -z-10" />

            <div className="grid grid-cols-1 md:grid-cols-12">
              
              {/* Form Intro Panel */}
              <div className="md:col-span-5 bg-gradient-to-b from-red-950/80 to-stone-950/95 p-8 text-white flex flex-col justify-between border-r border-stone-850">
                <div className="space-y-4">
                  <div className="bg-gold-500/10 text-gold-500 border border-gold-500/20 p-2.5 rounded-xl inline-block">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-2xl text-gold-500">Easy Inquiries</h3>
                  <p className="text-xs leading-relaxed text-stone-300">
                    Book a dining sofa, order a gorgeous eggless chocolate/doll cake, or request custom event booking. Submit this form and we will verify your request over phone call instantly.
                  </p>
                </div>

                <div className="space-y-4 pt-6 border-t border-stone-800">
                  <div className="flex items-center space-x-3 text-xs">
                    <Phone className="text-gold-500 w-4 h-4 shrink-0" />
                    <span>7240897614</span>
                  </div>
                  <div className="flex items-center space-x-3 text-xs">
                    <Clock className="text-gold-500 w-4 h-4 shrink-0" />
                    <span>Open Daily: 11 AM - 11 PM</span>
                  </div>
                  <div className="flex items-center space-x-3 text-xs">
                    <MapPin className="text-gold-500 w-4 h-4 shrink-0" />
                    <span>Malthon road main bus stand khimlasa , MP 470118</span>
                  </div>
                </div>
              </div>

              {/* Real submission form */}
              <div className={`md:col-span-7 p-8 ${isDark ? 'bg-stone-900/90' : 'bg-white text-stone-900'}`}>
                <h4 className="font-display font-extrabold text-xl mb-6">Online Booking & Enquiry</h4>
                
                {/* Switch form context buttons */}
                <div className="grid grid-cols-4 gap-1.5 mb-6 bg-stone-950/35 p-1 rounded-xl">
                  {(['table', 'party', 'cake', 'general'] as const).map(type => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => {
                        setBookingType(type);
                        setSubmitSuccess(false);
                      }}
                      className={`py-2 rounded-lg text-[10px] font-bold capitalize transition-all ${
                        bookingType === type 
                          ? 'bg-gold-500 text-stone-950' 
                          : 'text-stone-400 hover:text-white'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  {submitSuccess ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="text-center py-10 space-y-4"
                    >
                      <div className="w-16 h-16 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto">
                        <CheckCircle2 className="w-10 h-10" />
                      </div>
                      <h5 className="font-display font-bold text-lg text-emerald-500">Enquiry Submitted Successfully!</h5>
                      <p className="text-xs text-stone-400 max-w-sm mx-auto">
                        Thank you! We have received your booking details. Our restaurant manager will call you at <strong className="text-white">{formData.phone}</strong> shortly to confirm.
                      </p>
                      <button
                        onClick={() => setSubmitSuccess(false)}
                        className="text-gold-500 text-xs font-bold hover:underline"
                      >
                        Submit another enquiry
                      </button>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleFormSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-[10px] font-bold uppercase tracking-wider block mb-1">Your Name</label>
                          <input
                            type="text"
                            name="name"
                            required
                            value={formData.name}
                            onChange={handleInputChange}
                            placeholder="e.g. Rajesh Kumar"
                            className={`w-full p-2.5 rounded-lg text-xs border focus:ring-2 focus:ring-gold-500 focus:outline-none ${
                              isDark ? 'bg-stone-950 border-stone-800' : 'bg-stone-50 border-stone-300'
                            }`}
                          />
                        </div>
                        <div>
                          <label className="text-[10px] font-bold uppercase tracking-wider block mb-1">Phone Number</label>
                          <input
                            type="tel"
                            name="phone"
                            required
                            value={formData.phone}
                            onChange={handleInputChange}
                            placeholder="e.g. 7240897614"
                            className={`w-full p-2.5 rounded-lg text-xs border focus:ring-2 focus:ring-gold-500 focus:outline-none ${
                              isDark ? 'bg-stone-950 border-stone-800' : 'bg-stone-50 border-stone-300'
                            }`}
                          />
                        </div>
                      </div>

                      {/* Conditional fields based on type */}
                      {(bookingType === 'table' || bookingType === 'party') && (
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div>
                            <label className="text-[10px] font-bold uppercase tracking-wider block mb-1">Guests Count</label>
                            <input
                              type="number"
                              name="guests"
                              min="1"
                              max="100"
                              value={formData.guests}
                              onChange={handleInputChange}
                              className={`w-full p-2.5 rounded-lg text-xs border focus:ring-2 focus:ring-gold-500 focus:outline-none ${
                                isDark ? 'bg-stone-950 border-stone-800' : 'bg-stone-50 border-stone-300'
                              }`}
                            />
                          </div>
                          <div>
                            <label className="text-[10px] font-bold uppercase tracking-wider block mb-1">Booking Date</label>
                            <input
                              type="date"
                              name="date"
                              value={formData.date}
                              onChange={handleInputChange}
                              className={`w-full p-2.5 rounded-lg text-xs border focus:ring-2 focus:ring-gold-500 focus:outline-none ${
                                isDark ? 'bg-stone-950 border-stone-800' : 'bg-stone-50 border-stone-300'
                              }`}
                            />
                          </div>
                          <div>
                            <label className="text-[10px] font-bold uppercase tracking-wider block mb-1">Arrival Time</label>
                            <select
                              name="time"
                              value={formData.time}
                              onChange={handleInputChange}
                              className={`w-full p-2.5 rounded-lg text-xs border focus:ring-2 focus:ring-gold-500 focus:outline-none ${
                                isDark ? 'bg-stone-950 border-stone-800' : 'bg-stone-50 border-stone-300'
                              }`}
                            >
                              <option value="11:00">11:00 AM</option>
                              <option value="13:00">01:00 PM</option>
                              <option value="15:00">03:00 PM</option>
                              <option value="17:00">05:00 PM</option>
                              <option value="19:00">07:00 PM</option>
                              <option value="20:00">08:00 PM</option>
                              <option value="21:00">09:00 PM</option>
                            </select>
                          </div>
                        </div>
                      )}

                      {bookingType === 'cake' && (
                        <div>
                          <label className="text-[10px] font-bold uppercase tracking-wider block mb-1">Cake Specifications</label>
                          <select
                            name="itemDetails"
                            value={formData.itemDetails}
                            onChange={handleInputChange}
                            className={`w-full p-2.5 rounded-lg text-xs border focus:ring-2 focus:ring-gold-500 focus:outline-none mb-1 ${
                              isDark ? 'bg-stone-950 border-stone-800' : 'bg-stone-50 border-stone-300'
                            }`}
                          >
                            <option value="">-- Choose Cake Type --</option>
                            <option value="Fresh Cream Cake 500g (₹249)">Fresh Cream Cake 500g - ₹249</option>
                            <option value="Fresh Cream Cake 1KG (₹450)">Fresh Cream Cake 1KG - ₹450</option>
                            <option value="Premium Chocolate Cake 1KG (₹500)">Premium Chocolate Cake 1KG - ₹500</option>
                            <option value="Exclusive Doll Cake 1KG (₹550)">Exclusive Doll Cake 1KG - ₹550</option>
                          </select>
                          <p className="text-[10px] text-amber-500 italic">* Note: Cake orders must be submitted at least 1 day in advance.</p>
                        </div>
                      )}

                      <div>
                        <label className="text-[10px] font-bold uppercase tracking-wider block mb-1">Special Instructions / Message</label>
                        <textarea
                          name="message"
                          rows={3}
                          value={formData.message}
                          onChange={handleInputChange}
                          placeholder={
                            bookingType === 'party' 
                              ? "E.g. Tell us if you need balloon/floral decorations, specific sound setups, or custom menu sets..."
                              : bookingType === 'cake'
                                ? "E.g. Mention name to write on cake, favorite color theme, and exact picking hour..."
                                : "Add any specific seating preference or order notes..."
                          }
                          className={`w-full p-2.5 rounded-lg text-xs border focus:ring-2 focus:ring-gold-500 focus:outline-none ${
                            isDark ? 'bg-stone-950 border-stone-800' : 'bg-stone-50 border-stone-300'
                          }`}
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full bg-gold-500 hover:bg-gold-600 disabled:opacity-50 text-stone-950 py-3 rounded-xl text-xs font-bold transition-all shadow-xl flex items-center justify-center space-x-2"
                      >
                        {submitting ? (
                          <span>Submitting...</span>
                        ) : (
                          <>
                            <Send className="w-4 h-4" />
                            <span>Submit {bookingType === 'cake' ? 'Cake Order' : bookingType === 'party' ? 'Party Hall' : 'Table'} Enquiry</span>
                          </>
                        )}
                      </button>
                    </form>
                  )}
                </AnimatePresence>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* 11) MAPS & CONTACT SECTION */}
      <section id="contact" className={`py-20 border-t ${isDark ? 'bg-stone-900/20 border-stone-800' : 'bg-stone-100 border-stone-200'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
            <span className="text-red-500 font-black text-xs uppercase tracking-widest block">Store Locator</span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-gold-500">Visit Us or Get in Touch</h2>
            <p className={`font-sans text-sm ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
              Located at the heart of Khimlasa, we are extremely easy to reach. Come dine with family and friends!
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Contact Details Column */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              
              <div className={`p-6 rounded-2xl border ${isDark ? 'bg-stone-900/60 border-stone-800' : 'bg-white border-stone-200'}`}>
                <h4 className="font-display font-bold text-lg text-gold-500 mb-4">Krishna Hotel</h4>
                
                <div className="space-y-4">
                  <div className="flex items-start space-x-3.5">
                    <MapPin className="text-gold-500 w-5 h-5 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold">Address:</p>
                      <p className="text-xs text-stone-400 mt-0.5">
                        Malthon road main bus stand khimlasa , MP 470118
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3.5">
                    <Phone className="text-gold-500 w-5 h-5 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold">Phone & WhatsApp:</p>
                      <p className="text-xs mt-0.5">
                        <a href="tel:7240897614" className="text-emerald-500 hover:underline font-bold block">7240897614</a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3.5">
                    <Clock className="text-gold-500 w-5 h-5 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold">Business Hours:</p>
                      <p className="text-xs text-stone-400 mt-0.5">
                        Monday - Sunday: 11:00 AM - 11:00 PM (Everyday)
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Instant Messenger Buttons */}
              <div className="grid grid-cols-2 gap-4">
                <a
                  href="tel:7240897614"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white p-4 rounded-xl font-bold text-xs text-center flex items-center justify-center space-x-2"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call 7240897614</span>
                </a>
                <a
                  href="https://wa.me/917240897614"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-600 hover:bg-green-700 text-white p-4 rounded-xl font-bold text-xs text-center flex items-center justify-center space-x-2"
                >
                  <span className="text-base">💬</span>
                  <span>WhatsApp Chat</span>
                </a>
              </div>

              <div className={`p-4 rounded-xl border border-dashed text-center ${
                isDark ? 'border-stone-850 text-stone-400' : 'border-stone-250 text-stone-500'
              }`}>
                <p className="text-[10px] uppercase font-bold text-gold-500 mb-1">Local Delivery Availability</p>
                <p className="text-[10px]">
                  Dine-in, drive-through, and delivery are available inside Khimlasa territory. Order packaging is completely environment friendly.
                </p>
              </div>

            </div>

            {/* Simulated Google Map Column */}
            <div className="lg:col-span-7 h-[350px] lg:h-auto min-h-[300px] rounded-3xl overflow-hidden border border-stone-800 shadow-xl relative">
              {/* Note: Standard embedded map */}
              <iframe
                title="Krishna Hotel Google Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14571.491322198083!2d78.3686888!3d24.2185202!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3978ca1ea817c181%3A0xc3fa86392070e28e!2sKhimlasa%2C%20Madhya%20Pradesh%20470118!5e0!3m2!1sen!2sin!4v1700000000000"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="absolute bottom-3 left-3 bg-stone-950/90 text-white px-3 py-2 rounded-lg text-[10px] font-bold shadow-lg flex items-center space-x-1 backdrop-blur-sm border border-stone-800">
                <MapPin className="w-3.5 h-3.5 text-red-500" />
                <span>Malthon road main bus stand khimlasa , MP 470118</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 12) FAQ SECTION */}
      <section id="faq" className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
            <span className="text-red-500 font-black text-xs uppercase tracking-widest block">Common Queries</span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-gold-500">Frequently Asked Questions</h2>
            <p className={`font-sans text-sm ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
              Everything you need to know about Khimlasa’s favourite dining venue.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = faqOpen === idx;
              return (
                <div
                  key={faq.q}
                  className={`border rounded-2xl transition-all ${
                    isDark ? 'bg-stone-900/40 border-stone-800' : 'bg-white border-stone-200'
                  }`}
                >
                  <button
                    onClick={() => setFaqOpen(isOpen ? null : idx)}
                    className="w-full p-5 text-left flex items-center justify-between font-bold text-sm sm:text-base focus:outline-none"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`w-5 h-5 transition-transform text-gold-500 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className={`p-5 pt-0 text-xs sm:text-sm leading-relaxed border-t ${
                          isDark ? 'border-stone-850 text-stone-400' : 'border-stone-150 text-stone-600'
                        }`}>
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* LIVE INTERACTIVE ADMIN / STAFF CONSOLE PANEL */}
      <section className={`py-12 border-t ${isDark ? 'bg-stone-950 border-stone-900' : 'bg-stone-50 border-stone-200'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <button
              onClick={() => {
                const nextShow = !showAdmin;
                setShowAdmin(nextShow);
                setSubmitSuccess(false);
                if (nextShow) {
                  fetchBookings();
                }
              }}
              className={`inline-flex items-center space-x-2 text-xs font-bold px-4 py-2 rounded-full border transition-all ${
                showAdmin 
                  ? 'bg-red-500/10 border-red-500/20 text-red-400' 
                  : 'bg-gold-500/10 border-gold-500/20 text-gold-400 hover:bg-gold-500/20'
              }`}
            >
              <span>{showAdmin ? 'Close Staff Panel' : 'Open Staff Console (Live Bookings)'}</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-ping"></span>
            </button>
            <p className="text-[10px] text-stone-400 mt-1.5">
              * Staff console allows reviewing, editing status, and live monitoring of submitted website inquiries in real-time.
            </p>
          </div>

          <AnimatePresence>
            {showAdmin && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className={`mt-8 p-6 rounded-3xl border ${
                  isDark ? 'bg-stone-900/80 border-stone-850' : 'bg-white border-stone-250 shadow-xl'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
                  <div>
                    <h3 className="font-display font-bold text-lg text-gold-500">Live Booking & Cakes Inquiries Dashboard</h3>
                    <p className="text-[11px] text-stone-400">Manage real-time enquiries submitted by website users.</p>
                  </div>
                  <button
                    onClick={fetchBookings}
                    className="bg-stone-950 text-white dark:bg-stone-800 dark:text-stone-100 hover:opacity-80 px-3.5 py-1.5 rounded-lg text-xs font-semibold border border-stone-700"
                  >
                    Refresh List
                  </button>
                </div>

                {adminLoading ? (
                  <div className="text-center py-8">
                    <p className="text-xs text-stone-400 animate-pulse">Retrieving live inquiries from server...</p>
                  </div>
                ) : adminBookings.length === 0 ? (
                  <div className="text-center py-8 text-stone-500">
                    <p className="text-xs">No active bookings listed on the server.</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-stone-800/10 dark:border-stone-100/10 text-[10px] uppercase text-stone-400">
                          <th className="py-3 px-2">Type</th>
                          <th className="py-3 px-2">Name & Contact</th>
                          <th className="py-3 px-2">Date / Time</th>
                          <th className="py-3 px-2">Details / Notes</th>
                          <th className="py-3 px-2">Status</th>
                          <th className="py-3 px-2 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-800/10 dark:divide-stone-100/10">
                        {adminBookings.map((b) => (
                          <tr key={b.id} className="hover:bg-stone-800/5 dark:hover:bg-stone-100/5">
                            <td className="py-3 px-2 font-bold uppercase text-[10px]">
                              <span className={`px-2 py-1 rounded-md ${
                                b.type === 'party' 
                                  ? 'bg-purple-500/10 text-purple-400' 
                                  : b.type === 'cake' 
                                    ? 'bg-amber-500/10 text-amber-400' 
                                    : b.type === 'table'
                                      ? 'bg-blue-500/10 text-blue-400'
                                      : 'bg-stone-500/10 text-stone-400'
                              }`}>
                                {b.type}
                              </span>
                            </td>
                            <td className="py-3 px-2">
                              <p className="font-bold text-stone-100 dark:text-stone-900">{b.name}</p>
                              <p className="text-[10px] text-stone-400 mt-0.5">{b.phone}</p>
                            </td>
                            <td className="py-3 px-2">
                              {b.type === 'table' || b.type === 'party' ? (
                                <>
                                  <p className="font-bold">{b.date}</p>
                                  <p className="text-[10px] text-stone-400 mt-0.5">{b.time}</p>
                                </>
                              ) : (
                                <span className="opacity-50">—</span>
                              )}
                            </td>
                            <td className="py-3 px-2 max-w-xs">
                              {b.itemDetails && <p className="font-bold text-amber-400 text-[10px] mb-0.5">{b.itemDetails}</p>}
                              <p className="text-stone-400 truncate text-[11px]" title={b.message}>{b.message || '(no message)'}</p>
                            </td>
                            <td className="py-3 px-2">
                              <select
                                value={b.status}
                                onChange={(e) => handleUpdateStatus(b.id, e.target.value)}
                                className={`text-[10px] font-bold p-1 rounded border ${
                                  b.status === 'confirmed' 
                                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                                    : b.status === 'cancelled'
                                      ? 'bg-red-500/10 text-red-400 border-red-500/20'
                                      : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                                }`}
                              >
                                <option value="pending" className="bg-stone-950 text-white">Pending</option>
                                <option value="confirmed" className="bg-stone-950 text-white">Confirmed</option>
                                <option value="completed" className="bg-stone-950 text-white">Completed</option>
                                <option value="cancelled" className="bg-stone-950 text-white">Cancelled</option>
                              </select>
                            </td>
                            <td className="py-3 px-2 text-right">
                              <div className="flex justify-end items-center space-x-2">
                                <a
                                  href={`https://wa.me/917240897614?text=${encodeURIComponent(
                                    `*New Booking / Enquiry on Krishna Hotel Website*\n` +
                                    `---------------------------\n` +
                                    `*Name*: ${b.name}\n` +
                                    `*Phone*: ${b.phone}\n` +
                                    `*Type*: ${b.type.toUpperCase()}\n` +
                                    `${b.type === 'cake' ? `*Cake Details*: ${b.itemDetails || 'N/A'}` : `*Guests*: ${b.guests}`}\n` +
                                    `*Date*: ${b.date || 'N/A'}\n` +
                                    `*Time*: ${b.time || 'N/A'}\n` +
                                    `*Message*: ${b.message || '(no message)'}\n` +
                                    `---------------------------\n` +
                                    `Status: ${b.status.toUpperCase()}`
                                  )}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-emerald-500 hover:text-emerald-400 p-1 rounded hover:bg-stone-800/10 flex items-center space-x-1 text-[10px] border border-emerald-500/20 px-2 py-1 bg-emerald-500/5 font-bold font-sans"
                                  title="Share on WhatsApp"
                                >
                                  <span>💬 Send to Owner</span>
                                </a>
                                <button
                                  onClick={() => handleDeleteBooking(b.id)}
                                  className="text-red-400 hover:text-red-300 p-1 rounded hover:bg-stone-800"
                                  title="Delete Inquiry"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* 13) FOOTER */}
      <footer className={`border-t py-12 ${
        isDark ? 'bg-stone-950 border-stone-900 text-stone-300' : 'bg-white border-stone-200 text-stone-600'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
            
            {/* Column 1 - Brand & Description */}
            <div className="md:col-span-4 space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-gold-500 flex items-center justify-center font-display font-black text-stone-950 text-sm">
                  KH
                </div>
                <div>
                  <h4 className="font-display font-bold text-lg text-gold-500">Krishna Hotel</h4>
                  <p className="text-[10px] uppercase tracking-widest opacity-60">Restaurant & Fast Food</p>
                </div>
              </div>
              <p className="text-xs leading-relaxed text-stone-400">
                The benchmark of pure veg family dining in Khimlasa, Madhya Pradesh. Experience authentic local taste, custom designer birthday cakes, and highly decorated party setups.
              </p>
              <div className="text-xs text-stone-400">
                Rating: <span className="text-gold-500 font-bold">4.2 ★</span> based on Google Maps Local Guide references.
              </div>
            </div>

            {/* Column 2 - Quick Links */}
            <div className="md:col-span-2 space-y-3">
              <h5 className="font-display font-bold text-sm text-gold-500 uppercase tracking-widest">Navigation</h5>
              <ul className="space-y-2 text-xs">
                <li><a href="#" className="hover:text-gold-500 transition-colors">Home</a></li>
                <li><a href="#about" className="hover:text-gold-500 transition-colors">About Us</a></li>
                <li><a href="#menu" className="hover:text-gold-500 transition-colors">Food Menu</a></li>
                <li><a href="#gallery" className="hover:text-gold-500 transition-colors">Photo Gallery</a></li>
                <li><a href="#reviews" className="hover:text-gold-500 transition-colors">Customer Reviews</a></li>
              </ul>
            </div>

            {/* Column 3 - Menu Spheres */}
            <div className="md:col-span-3 space-y-3">
              <h5 className="font-display font-bold text-sm text-gold-500 uppercase tracking-widest">Our Specialties</h5>
              <ul className="space-y-2 text-xs">
                <li><a href="#menu" className="hover:text-gold-500 transition-colors">Aalu & Paneer Patties</a></li>
                <li><a href="#menu" className="hover:text-gold-500 transition-colors">Punjabi Paneer Masala</a></li>
                <li><a href="#menu" className="hover:text-gold-500 transition-colors">Fresh Cream & Doll Cakes</a></li>
                <li><a href="#menu" className="hover:text-gold-500 transition-colors">Dry Fruit & Roohafza Lassi</a></li>
                <li><a href="#menu" className="hover:text-gold-500 transition-colors">Chinese Hakka Noodles & Pasta</a></li>
              </ul>
            </div>

            {/* Column 4 - Contact Info */}
            <div className="md:col-span-3 space-y-3">
              <h5 className="font-display font-bold text-sm text-gold-500 uppercase tracking-widest">Connect Directly</h5>
              <p className="text-xs text-stone-400">Malthon road main bus stand khimlasa , MP 470118</p>
              <p className="text-xs font-bold text-emerald-500">Phone & WhatsApp: 7240897614</p>
              <div className="pt-2">
                <a
                  href="tel:7240897614"
                  className="bg-gold-500 hover:bg-gold-600 text-stone-950 font-bold px-4 py-2 rounded-lg text-xs text-center block"
                >
                  Call Now (7240897614)
                </a>
              </div>
            </div>

          </div>

          <div className="pt-8 border-t border-stone-850/20 dark:border-stone-100/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
            <p>© 2026 Krishna Hotel & Krishna Restaurant & Fast Food, Khimlasa. All Rights Reserved.</p>
            <div className="flex space-x-4">
              <span className="text-[10px] text-emerald-500 border border-emerald-500/20 px-2 py-0.5 rounded bg-emerald-500/5 font-mono">100% Pure Veg</span>
              <span className="text-[10px] text-gold-500 border border-gold-500/20 px-2 py-0.5 rounded bg-gold-500/5 font-mono">Khimlasa MP</span>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
