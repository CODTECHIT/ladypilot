/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { 
  MapPin, Signal, Wifi, Battery, ChevronLeft, ArrowRight, User, 
  Bike, Clock, Tag, Wallet, Menu, SlidersHorizontal, House, 
  Briefcase, Search, Phone, MessageCircle, XCircle, Share, 
  CheckCircle, IndianRupee, Banknote, Smartphone, CreditCard, 
  Plus, Bell, TrendingUp, HelpCircle, Settings, LogOut, Star,
  Zap, Navigation, Mail, Lock, Eye, EyeOff, MoreVertical
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types & Constants ---

type ScreenId = 
  | 'C1' | 'C2' | 'C3' | 'C4' | 'C5' | 'C6' | 'C7' | 'C8' | 'C9' | 'C10' 
  | 'C11' | 'C12' | 'C13' | 'C14' | 'C15' | 'C16' | 'C17' | 'C18' | 'C19'
  | 'D1' | 'D2' | 'D3' | 'D4' | 'D5' | 'D6' | 'D7' | 'D8' | 'D9' | 'D10';

type Role = 'customer' | 'captain';

// --- Components ---

const StatusBar = ({ light = false, role = 'customer' as Role }) => (
  <div className={`h-[44px] px-5 flex justify-between items-center z-50 sticky top-0 ${light ? 'text-white' : 'text-black'}`}>
    <span className="text-[13px] font-semibold">9:41</span>
    <div className="flex items-center gap-1">
      <Signal size={16} />
      <Wifi size={16} />
      <Battery size={16} />
    </div>
  </div>
);

const BackHeader = ({ title, onBack, dark = false }: { title: string, onBack: () => void, dark?: boolean }) => (
  <div className={`h-[56px] px-4 flex items-center gap-3 ${dark ? 'text-white' : 'text-black'}`}>
    <button 
      onClick={onBack}
      className="w-9 h-9 rounded-full bg-primary-bg flex items-center justify-center text-primary active:scale-90 transition-transform"
    >
      <ChevronLeft size={24} />
    </button>
    <h1 className="text-[17px] font-semibold">{title}</h1>
  </div>
);

const PrimaryButton = ({ label, onClick, className = '' }: { label: string | React.ReactNode, onClick: () => void, className?: string }) => (
  <button 
    onClick={onClick}
    className={`w-full h-[52px] bg-primary text-white font-semibold rounded-[50px] shadow-lg active:bg-primary-dark active:scale-[0.98] transition-all tracking-[0.3px] flex items-center justify-center gap-2 ${className}`}
  >
    {label}
  </button>
);

const RoleSwitcher = ({ activeRole, onChange }: { activeRole: Role, onChange: (role: Role) => void }) => (
  <div className="bg-primary-bg rounded-[50px] p-1 flex">
    <button 
      onClick={() => onChange('customer')}
      className={`h-10 px-6 rounded-[50px] flex items-center gap-2 text-sm transition-all duration-300 ${activeRole === 'customer' ? 'bg-primary text-white font-semibold' : 'text-gray-800 font-medium'}`}
    >
      <User size={16} />
      Customer
    </button>
    <button 
      onClick={() => onChange('captain')}
      className={`h-10 px-6 rounded-[50px] flex items-center gap-2 text-sm transition-all duration-300 ${activeRole === 'captain' ? 'bg-primary text-white font-semibold' : 'text-gray-800 font-medium'}`}
    >
      <Bike size={16} />
      Captain
    </button>
  </div>
);

// --- Screen Components ---

const SplashScreen = ({ onComplete, role, setRole }: { onComplete: () => void, role: Role, setRole: (role: Role) => void }) => {
  useEffect(() => {
    const timer = setTimeout(onComplete, 2500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="h-full w-full bg-gradient-to-b from-primary-dark to-primary flex flex-col items-center justify-center relative">
      <div className="flex flex-col items-center">
        <motion.div 
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative"
        >
          <MapPin size={64} color="white" className="drop-shadow-2xl" />
        </motion.div>
        <motion.h1 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-[36px] font-bold text-white mt-4 tracking-[-0.5px]"
        >
          Lady Pilot
        </motion.h1>
        <motion.p 
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-white text-[15px] mt-2"
        >
          {role === 'captain' ? 'Captain Portal' : 'Your ride, on demand'}
        </motion.p>
      </div>

      <div className="absolute bottom-20 flex flex-col items-center">
        <div className="w-[160px] h-[3px] bg-white/20 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ duration: 2, ease: "linear" }}
            className="h-full bg-white"
          />
        </div>
        <div className="mt-6">
          <RoleSwitcher activeRole={role} onChange={setRole} />
        </div>
      </div>
    </div>
  );
};

const OnboardingScreen = ({ onNext, onLogin }: { onNext: () => void, onLogin: () => void }) => {
  const [slide, setSlide] = useState(0);
  const slides = [
    {
      title: "Get started with Lady Pilot",
      subtitle: "Book affordable rides in seconds, wherever you are",
      Illustration: () => (
        <div className="relative w-full h-full flex items-center justify-center">
          <div className="w-16 h-16 bg-primary rounded-full mb-20" />
          <div className="absolute w-32 h-16 bg-primary-light rounded-lg mt-20" />
          <MapPin className="absolute top-20 text-primary" size={40} />
        </div>
      )
    },
    {
      title: "Track your ride live",
      subtitle: "Watch your captain navigate to you in real time",
      Illustration: () => (
        <div className="relative w-full h-full flex items-center justify-center">
          <div className="w-48 h-64 bg-white border-4 border-gray-200 rounded-3xl" />
          <div className="absolute w-full h-[2px] bg-primary/20 rotate-45" />
          <Bike className="absolute text-primary" size={48} />
        </div>
      )
    },
    {
      title: "Pay your way",
      subtitle: "Cash, UPI, or Lady Pilot wallet — you choose",
      Illustration: () => (
        <div className="relative w-full h-full flex items-center justify-center">
          <div className="w-56 h-32 bg-primary rounded-2xl flex items-center justify-around">
            <IndianRupee color="white" />
            <Smartphone color="white" />
            <Wallet color="white" />
          </div>
        </div>
      )
    }
  ];

  const handleNext = () => {
    if (slide < slides.length - 1) setSlide(s => s + 1);
    else onNext();
  };

  return (
    <div className="h-full bg-white flex flex-col">
      <div className="flex justify-end p-4">
        <button onClick={onNext} className="text-[16px] font-medium text-gray-700">Skip</button>
      </div>
      
      <div className="h-[320px] bg-primary-bg rounded-b-[40px] flex items-center justify-center overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div 
            key={slide}
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -50, opacity: 0 }}
            className="w-full h-full"
          >
            {slides[slide].Illustration()}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex-1 px-8 pt-8 text-center flex flex-col items-center">
        <motion.h2 
          key={`t-${slide}`}
          initial={{ y: 20, opacity: 0 }} 
          animate={{ y: 0, opacity: 1 }}
          className="text-2xl font-bold text-black"
        >
          {slides[slide].title}
        </motion.h2>
        <motion.p 
          key={`s-${slide}`}
          initial={{ y: 20, opacity: 0 }} 
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-gray-900 mt-3 text-sm"
        >
          {slides[slide].subtitle}
        </motion.p>
        
        <div className="flex gap-2 mt-6">
          {slides.map((_, i) => (
            <div key={i} className={`w-2 h-2 rounded-full transition-all duration-300 ${i === slide ? 'bg-primary w-4' : 'bg-gray-300'}`} />
          ))}
        </div>
      </div>

      <div className="p-5 pb-10">
        <PrimaryButton label="Continue →" onClick={handleNext} />
        <p className="text-center mt-4 text-[13px] text-gray-900">
          Already have an account? <button onClick={onLogin} className="text-primary font-semibold">Login</button>
        </p>
      </div>
    </div>
  );
};

const PhoneEntryScreen = ({ onNext }: { onNext: () => void }) => (
  <div className="h-full bg-white flex flex-col">
    <BackHeader title="Enter your number" onBack={() => {}} />
    <div className="flex-1 px-5 pt-6">
      <h2 className="text-2xl font-bold text-black mt-6 tracking-tight">Welcome to Lady Pilot</h2>
      <p className="text-gray-900 mt-2 text-sm">Enter your phone number to continue</p>
      
      <div className="flex gap-2 mt-8">
        <div className="w-[72px] h-[52px] border-[1.5px] border-gray-300 rounded-xl flex items-center justify-center gap-1 font-semibold">
          🇮🇳 +91
        </div>
        <input 
          type="tel" 
          placeholder="Phone number" 
          className="flex-1 h-[52px] border-[1.5px] border-gray-300 rounded-xl px-4 text-[15px] focus:border-primary outline-none transition-colors"
        />
      </div>

      <div className="mt-8">
        <PrimaryButton label="Send OTP" onClick={onNext} />
      </div>
      
      <p className="text-center mt-6 text-[12px] text-gray-700 max-w-[280px] mx-auto">
        By continuing you agree to our <span className="text-primary font-semibold cursor-pointer">Terms of Service & Privacy Policy</span>
      </p>
    </div>
  </div>
);

const OTPVerificationScreen = ({ onVerify }: { onVerify: () => void }) => (
  <div className="h-full bg-white flex flex-col">
    <BackHeader title="Verify number" onBack={() => {}} />
    <div className="flex-1 px-5 pt-6">
      <h2 className="text-2xl font-bold text-black mt-6">Enter OTP</h2>
      <p className="text-gray-900 mt-2 text-sm">We sent a 6-digit code to +91 98765 43210</p>
      <button className="text-primary font-semibold text-[13px] mt-1 underline">Change number</button>
      
      <div className="flex justify-center gap-3 mt-10">
        {['3', '5', '7', '9', '9', '8'].map((d, i) => (
          <div key={i} className="w-12 h-14 border-[1.5px] border-primary bg-primary-bg rounded-xl flex items-center justify-center text-2xl font-bold text-black">
            {d}
          </div>
        ))}
      </div>

      <p className="text-center mt-6 text-[13px] text-gray-700">
        Resend OTP in <span className="text-primary font-semibold">28s</span>
      </p>

      <div className="mt-8">
        <PrimaryButton label="Verify OTP" onClick={onVerify} />
      </div>
    </div>
  </div>
);

const SignUpScreen = ({ onSignUp, onSwitchMode }: { onSignUp: () => void, onSwitchMode: () => void }) => (
  <div className="h-full bg-white flex flex-col overflow-y-auto app-container">
    <BackHeader title="Create Account" onBack={() => {}} />
    <div className="px-5 pt-4 pb-10">
      <h2 className="text-[22px] font-bold text-black">User Sign Up 👤</h2>
      
      <div className="mt-6 flex flex-col gap-3.5">
        <div className="flex gap-2.5">
          <div className="w-1/2 relative">
            <input type="text" placeholder="First name" className="w-full h-[52px] border-[1.5px] border-gray-300 rounded-xl px-4 text-sm focus:border-primary outline-none" />
          </div>
          <div className="w-1/2">
            <input type="text" placeholder="Last name" className="w-full h-[52px] border-[1.5px] border-gray-300 rounded-xl px-4 text-sm focus:border-primary outline-none" />
          </div>
        </div>
        
        <div className="relative">
          <Phone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" />
          <input type="tel" placeholder="Phone Number" className="w-full h-[52px] border-[1.5px] border-gray-300 rounded-xl pl-11 pr-4 text-sm focus:border-primary outline-none" />
        </div>
        
        <div className="relative">
          <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" />
          <input type="email" placeholder="Email" className="w-full h-[52px] border-[1.5px] border-gray-300 rounded-xl pl-11 pr-4 text-sm focus:border-primary outline-none" />
        </div>
        
        <div className="relative">
          <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" />
          <input type="password" placeholder="Password" className="w-full h-[52px] border-[1.5px] border-gray-300 rounded-xl pl-11 pr-12 text-sm focus:border-primary outline-none" />
          <Eye size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600" />
        </div>
      </div>

      <div className="mt-8">
        <PrimaryButton label="Sign Up" onClick={onSignUp} />
      </div>

      <p className="text-center mt-5 text-[13px] text-gray-900">
        Already have an account? <span className="text-primary font-semibold cursor-pointer">Login</span>
      </p>

      <div className="flex items-center gap-4 my-6">
        <div className="flex-1 h-[1px] bg-gray-200" />
        <span className="text-xs font-semibold text-gray-400">OR</span>
        <div className="flex-1 h-[1px] bg-gray-200" />
      </div>

      <div className="bg-gray-100 rounded-2xl p-5">
        <button 
          onClick={onSwitchMode}
          className="w-full h-[52px] border-2 border-primary text-primary font-semibold rounded-[50px] active:scale-[0.98] transition-transform"
        >
          Sign Up as Captain
        </button>
        <p className="text-[11px] text-gray-800 text-center mt-4">
          This site is protected by reCAPTCHA and the Google 
          <span className="text-primary font-semibold block">Privacy Policy and Terms of Service apply.</span>
        </p>
      </div>
    </div>
  </div>
);

const EmailVerifyScreen = ({ onNext }: { onNext: () => void }) => (
  <div className="h-full bg-white flex flex-col items-center">
    <div className="w-full"><BackHeader title="← Go Back" onBack={() => {}} /></div>
    <div className="flex-1 px-5 pt-10 text-center">
      <p className="text-[16px] text-gray-900">Hi Rahul</p>
      <h2 className="text-2xl font-bold text-black mt-1">Verify Your Email</h2>
      
      <div className="mt-10 relative inline-block">
        <div className="w-[100px] h-[100px] bg-primary-bg rounded-full flex items-center justify-center">
          <Mail size={48} className="text-primary" />
        </div>
        <div className="absolute top-0 right-0 w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center">
          <Star size={20} className="fill-yellow-500 text-yellow-500" />
        </div>
      </div>

      <div className="mt-8 bg-primary-bg rounded-full px-5 py-3 flex items-center gap-2 inline-flex">
        <Mail size={16} className="text-primary" />
        <span className="text-[13px] font-semibold text-primary overflow-hidden text-ellipsis max-w-[200px]">
          mohammadasifkhan619@gmail.com
        </span>
      </div>

      <p className="text-[13px] text-gray-900 mt-6 leading-relaxed">
        Click on the Send Verification Email button to send <br /> 
        email verification link to activate your account.
      </p>

      <div className="mt-10 w-full">
        <PrimaryButton label="Send Verification Email" onClick={onNext} />
      </div>
    </div>
  </div>
);

const LocationPermissionScreen = ({ onAllow }: { onAllow: () => void }) => (
  <div className="h-full bg-white flex flex-col justify-center px-8">
    <div className="flex flex-col items-center">
      <div className="w-[200px] h-[200px] bg-primary-bg rounded-full flex items-center justify-center overflow-hidden relative">
        <div className="absolute inset-0 map-grid opacity-30" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
          <MapPin size={48} className="text-primary fill-primary/20" />
          <div className="w-4 h-4 bg-primary/20 rounded-full animate-ping absolute top-0" />
        </div>
        <House size={20} className="absolute top-10 left-10 text-gray-400" />
        <House size={20} className="absolute bottom-12 right-12 text-gray-400" />
      </div>

      <h2 className="text-2xl font-bold text-black mt-8 text-center">Allow Location Access</h2>
      <p className="text-sm text-gray-900 mt-3 text-center leading-relaxed">
        We need your location to find rides near you and show accurate pickup points
      </p>

      <div className="mt-10 w-full space-y-3">
        <PrimaryButton label="Allow Location" onClick={onAllow} />
        <button className="w-full h-11 bg-primary-bg text-primary font-semibold rounded-[50px] active:scale-[0.98] transition-transform">
          Maybe Later
        </button>
      </div>
    </div>
  </div>
);

const BottomNav = ({ active, onNavigate }: { active: ScreenId, onNavigate: (s: ScreenId) => void }) => {
  const tabs = [
    { id: 'C8', label: 'Home', icon: House },
    { id: 'C16', label: 'Rides', icon: Clock },
    { id: 'C19', label: 'Offers', icon: Tag },
    { id: 'C17', label: 'Wallet', icon: Wallet },
    { id: 'C18', label: 'Profile', icon: User },
  ];

  return (
    <div className="h-[72px] pb-4 bg-white border-t border-gray-100 flex items-center justify-around z-50">
      {tabs.map((tab) => {
        const isActive = active === tab.id;
        const Icon = tab.icon;
        return (
          <button 
            key={tab.id} 
            onClick={() => onNavigate(tab.id as ScreenId)}
            className="flex flex-col items-center gap-1.5 relative px-2 transition-all duration-200 active:scale-90"
            id={`nav-item-${tab.id.toLowerCase()}`}
          >
            <Icon size={24} className={isActive ? 'text-primary' : 'text-gray-500'} strokeWidth={isActive ? 2.5 : 2} />
            <span className={`text-[11px] font-bold ${isActive ? 'text-primary' : 'text-gray-800'}`}>{tab.label}</span>
            {isActive && <motion.div layoutId="nav-pill" className="absolute -bottom-1 w-1 h-[3px] bg-primary rounded-full" />}
          </button>
        );
      })}
    </div>
  );
};

const HomeScreen = ({ onSearch }: { onSearch: () => void }) => (
  <div className="h-full relative flex flex-col">
    <div className="flex-1 relative overflow-hidden h-[58%]">
      <MockMap>
        {/* Pins */}
        <div className="absolute top-[210px] left-[162px] flex flex-col items-center">
          <div className="w-8 h-8 rounded-full bg-green-700 flex items-center justify-center shadow-lg border-2 border-white">
            <MapPin size={16} color="white" />
          </div>
        </div>
        <div className="absolute top-[385px] left-[292px] flex flex-col items-center">
          <div className="w-8 h-8 rounded-full bg-red-700 flex items-center justify-center shadow-lg border-2 border-white">
            <MapPin size={16} color="white" />
          </div>
        </div>
      </MockMap>

      {/* Top Bar */}
      <div className="absolute top-14 left-0 right-0 px-4">
        <div className="bg-white/95 backdrop-blur-md rounded-2xl p-2.5 flex items-center justify-between shadow-lg">
          <Menu size={22} className="text-black ml-2" />
          <span className="text-[17px] font-bold text-primary">Lady Pilot</span>
          <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-white text-[13px] font-bold mr-1">RS</div>
        </div>
      </div>
    </div>

    {/* Bottom Sheet */}
    <div className="bg-white rounded-t-[32px] shadow-2xl-top p-5 flex flex-col pb-8 z-10">
      <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mb-4" />
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-black">Find a trip</h3>
        <button className="p-2 bg-primary-bg rounded-lg text-primary"><SlidersHorizontal size={20} /></button>
      </div>

      <div className="mt-4 flex flex-col">
        <div className="h-[52px] bg-gray-100 rounded-xl px-4 flex items-center gap-3 relative cursor-pointer active:bg-gray-200 transition-colors">
          <div className="w-2.5 h-2.5 rounded-full bg-green-600 shrink-0" />
          <span className="text-sm font-medium text-black truncate">Gittikhadan Police Station, Nagpur</span>
        </div>
        <div className="h-4 w-0 border-l-2 border-dashed border-gray-300 ml-[20px]" />
        <div 
          onClick={onSearch}
          className="h-[52px] bg-gray-100 rounded-xl px-4 flex items-center gap-3 cursor-pointer active:bg-gray-200 transition-colors"
        >
          <div className="w-2.5 h-2.5 rounded-full bg-red-600 shrink-0" />
          <span className="text-sm font-medium text-gray-900 truncate">Search Destination</span>
        </div>
      </div>

      <div className="mt-6">
        <p className="text-[13px] font-bold text-gray-800 uppercase tracking-widest mb-3 px-1">Recently Visited</p>
        <div className="space-y-4">
          {[
            { name: "Shabana Bakery", addr: "Nagpur, Maharashtra", icon: Clock },
            { name: "VR Mall", addr: "Nagpur, Maharashtra", icon: ShoppingBag }
          ].map((loc, i) => (
            <div key={loc.name} onClick={onSearch} className="flex items-center gap-3 cursor-pointer group">
              <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 group-active:bg-primary-bg group-active:text-primary transition-colors">
                <loc.icon size={18} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-black">{loc.name}</p>
                <p className="text-[12px] text-gray-800">{loc.addr}</p>
              </div>
              <ChevronRight size={18} className="text-gray-400" />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <PrimaryButton label="Search" onClick={onSearch} />
      </div>
    </div>
  </div>
);

const SearchDestinationScreen = ({ onSelect }: { onSelect: () => void }) => (
  <div className="h-full bg-white flex flex-col">
    <StatusBar />
    <div className="p-4 flex flex-col gap-3 shadow-sm bg-white">
      <div className="flex items-center gap-2">
        <ChevronLeft size={24} className="text-black" />
        <div className="flex-1 flex flex-col gap-2">
          <div className="h-11 bg-gray-100 rounded-lg px-3 flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-green-600 shrink-0" />
            <span className="text-sm text-black font-medium">Gittikhadan Police Station</span>
          </div>
          <div className="h-11 bg-primary-bg border-[1.5px] border-primary rounded-lg px-3 flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-red-600 shrink-0" />
            <input autoFocus placeholder="Where to?" className="bg-transparent border-none outline-none text-sm w-full font-medium" />
          </div>
        </div>
      </div>
    </div>

    <div className="flex-1 p-5 overflow-y-auto app-container">
      <p className="text-[13px] font-semibold text-gray-800 uppercase tracking-widest mb-3">Saved Places</p>
      <div className="flex gap-3 mb-6">
        <div className="flex-1 bg-gray-100 p-3 rounded-xl flex items-center gap-2.5 cursor-pointer" onClick={onSelect}>
          <div className="w-9 h-9 rounded-full bg-primary-bg flex items-center justify-center text-primary"><House size={18} /></div>
          <span className="text-[13px] font-semibold">Home</span>
        </div>
        <div className="flex-1 bg-gray-100 p-3 rounded-xl flex items-center gap-2.5 cursor-pointer" onClick={onSelect}>
          <div className="w-9 h-9 rounded-full bg-primary-bg flex items-center justify-center text-primary"><Briefcase size={18} /></div>
          <span className="text-[13px] font-semibold">Work</span>
        </div>
      </div>

      <p className="text-[13px] font-semibold text-gray-800 uppercase tracking-widest mb-3">Recent</p>
      <div className="space-y-4">
        {[
          "Shabana Bakery, Nagpur",
          "VR Mall, Nagpur",
          "Jubilee Bakery, Nagpur",
          "Gittikhadan Police Station"
        ].map((loc, i) => (
          <div key={i} className="flex items-center gap-3 pb-3 border-b border-gray-100 cursor-pointer" onClick={onSelect}>
            <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-gray-400"><Clock size={18} /></div>
            <div className="flex-1">
              <p className="text-sm font-medium text-black">{loc}</p>
              <p className="text-xs text-gray-900">Nagpur, Maharashtra</p>
            </div>
            <ArrowRight size={16} className="text-gray-400" />
          </div>
        ))}
      </div>
    </div>
  </div>
);

// --- High-Fidelity Vehicle Illustrations ---

// --- Realistic Map ---

const GoogleMapEmbed = ({ className = "" }: { className?: string }) => (
  <div className={`absolute inset-0 bg-gray-100 ${className}`}>
    <iframe 
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.411652136054!2d78.47209357597148!3d17.385044302996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb99daeaeb2801%3A0x6a05e94b2dbd637c!2sHyderabad%2C%20Telangana%2C%20India!5e0!3m2!1sen!2sus!4v1714310000000!5m2!1sen!2sus"
      width="100%" 
      height="100%" 
      style={{ border: 0 }} 
      allowFullScreen 
      loading="lazy" 
      referrerPolicy="no-referrer-when-downgrade"
      className="grayscale brightness-110 contrast-100 opacity-60 pointer-events-none"
    />
  </div>
);

const MockMap = ({ children, className = "", useStatic = false }: { children?: React.ReactNode, className?: string, useStatic?: boolean }) => (
  <div className={`absolute inset-0 bg-[#E8EEE0] overflow-hidden ${className}`}>
    {useStatic ? <GoogleMapEmbed /> : (
      <>
        <GoogleMapEmbed />
        <svg width="100%" height="100%" viewBox="0 0 400 600" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 z-10 pointer-events-none opacity-40">
          {/* Main Roads */}
          <path d="M170 0 V600" stroke="white" strokeWidth="20" fill="none" />
          <path d="M0 135 H400" stroke="white" strokeWidth="20" fill="none" />
          <path d="M0 285 H400" stroke="white" strokeWidth="20" fill="none" />
          <path d="M300 0 V600" stroke="white" strokeWidth="20" fill="none" />
          
          {/* Road Overlays for cleaner connections */}
          <circle cx="170" cy="135" r="10" fill="white" />
          <circle cx="170" cy="285" r="10" fill="white" />
          <circle cx="300" cy="135" r="10" fill="white" />
          <circle cx="300" cy="285" r="10" fill="white" />
        </svg>
      </>
    )}
    <div className="relative z-20 h-full w-full">
      {children}
    </div>
  </div>
);

// --- High-Fidelity Vehicle Illustrations ---

const VehicleIllustration = ({ type, size = 48, className = "" }: { type: 'bike' | 'auto' | 'car', size?: number, className?: string }) => {
  const images = {
    bike: "https://images.unsplash.com/photo-1558981403-c5f91cbba527?auto=format&fit=crop&q=80&w=200&h=200",
    auto: "https://images.unsplash.com/photo-1566847438217-76e82d383f84?auto=format&fit=crop&q=80&w=200&h=200",
    car: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=200&h=200"
  };

  return (
    <div className={`relative overflow-hidden rounded-lg ${className}`} style={{ width: size, height: size }}>
      <img 
        src={images[type]} 
        alt={type} 
        className="w-full h-full object-cover"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-primary/10 rounded-lg" />
    </div>
  );
};


const ChooseRideScreen = ({ onConfirm }: { onConfirm: () => void }) => (

  <div className="h-full relative flex flex-col">
    <div className="flex-1 relative overflow-hidden h-[45%]">
      <MockMap>
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 600">
          <motion.path 
            d="M 170 225 L 170 285 L 300 285 L 300 400" 
            fill="transparent" 
            stroke="#4B2D83" 
            strokeWidth="5" 
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5 }}
          />
        </svg>
        <div className="absolute top-[225px] left-[170px] w-8 h-8 rounded-full bg-green-700 flex items-center justify-center border-2 border-white shadow-md z-10" style={{ transform: 'translate(-50%, -50%)' }}><MapPin size={16} color="white" /></div>
        <div className="absolute top-[400px] left-[300px] w-8 h-8 rounded-full bg-red-700 flex items-center justify-center border-2 border-white shadow-md z-10" style={{ transform: 'translate(-50%, -50%)' }}><MapPin size={16} color="white" /></div>
      </MockMap>
      
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2">
        <div className="bg-white rounded-full px-4 py-2 shadow-lg flex items-center gap-2 border border-gray-100">
          <Clock size={14} className="text-primary" />
          <span className="text-sm font-bold">30 min</span>
          <span className="text-gray-300">•</span>
          <Navigation size={14} className="text-primary" />
          <span className="text-sm font-bold">2.5 km</span>
        </div>
      </div>
    </div>

    <div className="bg-white rounded-t-[32px] shadow-2xl-top p-5 flex flex-col z-10">
      <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mb-4" />
      <h3 className="text-lg font-bold mb-4">Select a Ride</h3>
      
      <div className="space-y-2.5">
        {[
          { id: 'bike', label: 'Bike', desc: 'Fast, affordable solo rides', price: '₹51', type: 'bike' as const, selected: true },
          { id: 'auto', label: 'Auto', desc: 'Covered, budget-friendly', price: '₹69', type: 'auto' as const },
          { id: 'car', label: 'Car', desc: 'Premium & comfortable', price: '₹109', type: 'car' as const }
        ].map((r) => (
          <div 
            key={r.id} 
            className={`flex items-center p-3.5 rounded-2xl border-[1.5px] transition-all cursor-pointer ${r.selected ? 'border-primary bg-primary-bg/30 border-l-[6px]' : 'border-gray-200'}`}
          >
            <div className="w-16 h-12 bg-white rounded-xl flex items-center justify-center shrink-0 shadow-sm">
              <VehicleIllustration type={r.type} size={48} />
            </div>
            <div className="ml-3.5 flex-1">
              <p className="text-[15px] font-bold text-black">{r.label}</p>
              <p className="text-xs text-gray-800 mt-0.5">{r.desc}</p>
            </div>
            <span className="text-[16px] font-bold text-black">{r.price}</span>
          </div>
        ))}
      </div>

      <div className="mt-5">
        <PrimaryButton label="Confirm Ride" onClick={onConfirm} />
      </div>
    </div>
  </div>
);

const FindingDriverScreen = ({ onCancel, onDriverAssigned }: { onCancel: () => void, onDriverAssigned: () => void }) => {
  useEffect(() => {
    const timer = setTimeout(onDriverAssigned, 5000); // Demo: assign driver after 5s
    return () => clearTimeout(timer);
  }, [onDriverAssigned]);

  return (
    <div className="h-full relative flex flex-col">
      <div className="flex-1 relative flex items-center justify-center overflow-hidden">
        <MockMap className="flex items-center justify-center">
          <motion.div 
            animate={{ scale: [1, 2, 1], opacity: [0.5, 0.1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute w-[200px] h-[200px] bg-primary/20 rounded-full"
          />
          <motion.div 
            animate={{ scale: [1, 1.5, 1], opacity: [0.6, 0.2, 0.6] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            className="absolute w-[120px] h-[120px] bg-primary/30 rounded-full"
          />
          <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white relative z-10 shadow-2xl border-4 border-white/50">
            <Search size={28} className="animate-pulse" />
          </div>
        </MockMap>
      </div>


      <div className="bg-white rounded-t-[32px] p-5 pb-10 shadow-2xl-top">
        <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mb-4" />
        <h3 className="text-lg font-bold">Finding your ride...</h3>
        <p className="text-[13px] text-gray-500 mt-1">Searching for nearby captains</p>
        
        <div className="flex justify-center gap-2 mt-6">
          {[0, 1, 2].map(i => (
            <motion.div 
              key={i}
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.2 }}
              className="w-2.5 h-2.5 bg-primary rounded-full"
            />
          ))}
        </div>

        <div className="mt-6 bg-gray-50 rounded-xl p-4 flex items-center justify-between">
          <div className="flex items-center gap-2 truncate pr-4">
            <div className="w-2 h-2 rounded-full bg-green-600 shrink-0" />
            <span className="text-[13px] font-medium truncate">Gittikhadan</span>
            <div className="w-2 h-[1px] bg-gray-300" />
            <div className="w-2 h-2 rounded-full bg-red-600 shrink-0" />
            <span className="text-[13px] font-medium truncate">Shabana Bakery</span>
          </div>
          <div className="bg-primary-bg px-2.5 py-1 rounded-full">
            <span className="text-[13px] font-bold text-primary">₹51</span>
          </div>
        </div>

        <button 
          onClick={onCancel}
          className="w-full h-[52px] bg-red-50 text-red-600 font-semibold rounded-[50px] mt-4 active:scale-[0.98] transition-transform"
        >
          Cancel Search
        </button>
      </div>
    </div>
  );
};

const DriverAssignedScreen = ({ onChat, onArrive }: { onChat: () => void, onArrive: () => void }) => (
  <div className="h-full relative flex flex-col">
    <div className="flex-1 relative overflow-hidden h-[48%]">
      <MockMap>
        <div className="absolute top-[280px] left-[200px] flex flex-col items-center">
          <motion.div 
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="relative"
          >
            <VehicleIllustration type="bike" size={60} className="drop-shadow-2xl" />
            <div className="absolute -bottom-2 w-full h-2 bg-black/10 blur-sm rounded-full" />
          </motion.div>
        </div>
        <div className="absolute top-[280px] left-[170px] w-6 h-6 rounded-full bg-green-700 flex items-center justify-center border-2 border-white shadow-md"><MapPin size={12} color="white" /></div>
      </MockMap>
    </div>


    <div className="bg-white rounded-t-[32px] p-5 pb-8 shadow-2xl-top z-10">
      <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mb-4" />
      <div className="flex justify-between items-start">
        <div className="flex flex-col items-center">
          <div className="w-[52px] h-[52px] bg-primary rounded-full flex items-center justify-center text-white text-lg font-bold">AC</div>
          <p className="text-[16px] font-bold mt-2">Asif Captain</p>
          <div className="flex items-center gap-1 mt-1">
            <Star size={14} className="fill-yellow-500 text-yellow-500" />
            <span className="text-[13px] font-bold">4.8</span>
          </div>
        </div>

        <div className="flex flex-col items-end">
          <div className="bg-black text-white rounded-xl px-3.5 py-2 flex items-center gap-2">
            <span className="text-xs font-medium opacity-70 uppercase tracking-tighter">OTP</span>
            <span className="text-lg font-bold">357998</span>
          </div>
          <div className="w-[100px] h-16 bg-gray-100 rounded-xl mt-2 flex items-center justify-center">
            <VehicleIllustration type="bike" size={64} />
          </div>
          <p className="text-[11px] font-bold text-gray-800 mt-1 uppercase">ER 1000</p>
        </div>
      </div>

      <div className="h-[1px] bg-gray-100 my-4" />

      <div className="h-11 bg-gray-100 rounded-full flex items-center px-3.5 gap-3">
        <MessageCircle size={18} className="text-gray-400" />
        <input placeholder="Send a message..." className="bg-transparent border-none outline-none text-[13px] flex-1" />
        <button onClick={onChat} className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-white"><Phone size={18} /></button>
      </div>

      <div className="h-[1px] bg-gray-100 my-4" />

      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-green-600 shrink-0" />
          <p className="text-[13px] font-medium truncate">Gittikhadan Police Station</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-red-600 shrink-0" />
          <p className="text-[13px] font-medium truncate">Shabana Bakery</p>
        </div>
      </div>

      <div className="mt-4 bg-gray-50 rounded-xl p-3 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <IndianRupee size={16} className="text-primary" />
          <span className="text-sm font-bold">₹51</span>
        </div>
        <div className="flex items-center gap-2">
          <Banknote size={16} className="text-gray-800" />
          <span className="text-[13px] text-gray-800 font-bold">Cash</span>
        </div>
      </div>

      <button onClick={onArrive} className="w-full h-12 bg-red-50 text-red-600 font-bold rounded-[50px] mt-4 flex items-center justify-center gap-2">
        <XCircle size={18} /> Cancel Ride
      </button>
    </div>
  </div>
);

const LiveTrackingScreen = ({ onEnd }: { onEnd: (cancelled?: boolean) => void }) => (
  <div className="h-full relative flex flex-col">
    <div className="flex-1 relative overflow-hidden h-[60%]">
      <MockMap>
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 600">
          <path 
            d="M 170 285 L 300 285 L 300 400" 
            fill="transparent" 
            stroke="#4B2D83" 
            strokeWidth="5" 
            strokeLinecap="round"
            strokeDasharray="1,10"
            strokeOpacity="0.3"
          />
          <motion.path 
            d="M 170 285 L 240 285" 
            fill="transparent" 
            stroke="#4B2D83" 
            strokeWidth="5" 
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          />
        </svg>

        <motion.div 
          initial={{ left: '170px', top: '285px' }}
          animate={{ left: '240px', top: '285px' }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute w-14 h-14 rounded-full bg-white flex items-center justify-center border-2 border-primary shadow-xl z-20"
          style={{ transform: 'translate(-50%, -50%)' }}
        >
          <VehicleIllustration type="bike" size={40} />
        </motion.div>

        <div className="absolute top-[400px] left-[300px] w-8 h-8 rounded-full bg-red-700 flex items-center justify-center border-2 border-white shadow-lg z-10" style={{ transform: 'translate(-50%, -50%)' }}><MapPin size={16} color="white" /></div>
      </MockMap>
    </div>


    {/* Top Info */}
    <div className="absolute top-14 left-4 right-4 bg-white/95 backdrop-blur-md rounded-2xl p-3 flex items-center gap-3 shadow-lg">
      <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white text-[13px] font-bold">AC</div>
      <div className="flex-1">
        <p className="text-[14px] font-bold text-black">Asif Captain</p>
        <p className="text-[12px] font-semibold text-green-600">Arriving in 4 mins</p>
      </div>
      <button className="w-9 h-9 rounded-full bg-primary-bg flex items-center justify-center text-primary"><Phone size={18} /></button>
    </div>

    <button className="absolute top-14 right-4 hidden">SOS</button>

      <div className="absolute bottom-0 w-full bg-white rounded-t-[32px] p-5 pb-10 shadow-2xl-top">
      <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mb-4" />
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <MapPin size={20} className="text-red-600" />
          <p className="text-[15px] font-bold truncate max-w-[200px]">Shabana Bakery</p>
        </div>
        <p className="text-lg font-bold text-primary" onClick={() => onEnd(false)}>₹51</p>
      </div>
      <div className="h-[1px] bg-gray-100 my-4 border-dashed border-t" />
      <div className="flex gap-3">
        <button className="flex-1 h-11 bg-primary-bg text-primary font-bold rounded-[50px] flex items-center justify-center gap-2">
          <Share size={16} /> Share Trip
        </button>
        <button onClick={() => onEnd(true)} className="flex-1 h-11 border-2 border-red-500 text-red-500 font-bold rounded-[50px]">
          Cancel Ride
        </button>
      </div>
    </div>
  </div>
);

const TripCompletedScreen = ({ onFinish }: { onFinish: () => void }) => (
  <div className="h-full bg-white flex flex-col overflow-y-auto app-container pt-0">
    <div className="bg-primary h-[220px] rounded-b-[32px] flex flex-col items-center justify-center relative overflow-hidden">
      <StatusBar light />
      <h2 className="text-2xl font-bold text-white mt-10 z-10">Trip Completed!</h2>
      <motion.div 
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className="mt-4 z-10"
      >
        <CheckCircle size={56} color="white" />
      </motion.div>
      <div className="absolute inset-0 bg-white/5 animate-pulse rounded-full scale-150" />
    </div>

    <div className="px-5 pt-6 pb-10 flex-1">
      <div className="bg-gray-50 rounded-2xl p-4 shadow-sm">
        <div className="flex items-center gap-2">
          <MapPin size={16} className="text-green-600" />
          <span className="text-[13px] font-medium truncate">Gittikhadan</span>
          <ArrowRight size={12} className="text-gray-300" />
          <MapPin size={16} className="text-red-600" />
          <span className="text-[13px] font-medium truncate">Shabana Bakery</span>
        </div>
        <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-gray-200">
          <div className="text-center">
            <p className="text-base font-bold">2.5 km</p>
            <p className="text-[11px] text-gray-800 mt-0.5 font-bold">Distance</p>
          </div>
          <div className="text-center border-x border-gray-200 px-2">
            <p className="text-base font-bold">12 mins</p>
            <p className="text-[11px] text-gray-800 mt-0.5 font-bold">Duration</p>
          </div>
          <div className="text-center">
            <p className="text-base font-bold text-primary">₹51</p>
            <p className="text-[11px] text-gray-800 mt-0.5 font-bold">Fare</p>
          </div>
        </div>
      </div>

      <h3 className="text-[17px] font-bold text-center mt-8">Rate your Captain</h3>
      <div className="flex justify-center gap-2 mt-4">
        {[1, 2, 3, 4, 5].map(i => (
          <Star key={i} size={36} className={`${i <= 5 ? 'fill-yellow-500 text-yellow-500' : 'text-gray-200'}`} />
        ))}
      </div>

      <div className="flex flex-wrap justify-center gap-2 mt-6">
        {['Polite', 'Safe Driver', 'On Time', 'Clean Vehicle'].map(tag => (
          <div key={tag} className="px-4 py-2 rounded-full border-[1.5px] border-primary text-primary text-[13px] font-semibold bg-white cursor-pointer active:bg-primary active:text-white transition-colors">
            {tag}
          </div>
        ))}
      </div>

      <div className="mt-8">
        <PrimaryButton label="Submit & Continue" onClick={onFinish} />
      </div>
    </div>
  </div>
);

const PaymentScreen = ({ onPay }: { onPay: () => void }) => (
  <div className="h-full bg-white flex flex-col">
    <BackHeader title="Payment" onBack={() => {}} />
    <div className="p-5">
      <div className="bg-primary rounded-[20px] p-6 text-white text-center shadow-xl">
        <p className="text-[13px] font-medium opacity-70">Total Fare</p>
        <p className="text-[40px] font-bold leading-none mt-2">₹51</p>
        <p className="text-xs opacity-70 mt-3 font-medium">Gittikhadan → Shabana Bakery</p>
      </div>

      <p className="text-sm font-bold text-black mt-8 mb-4">Pay with</p>
      
      <div className="space-y-2.5">
        {[
          { id: 'cash', label: 'Cash', sub: 'Pay at destination', icon: Banknote, color: 'bg-green-100 text-green-700', selected: true },
          { id: 'upi', label: 'UPI', sub: 'Google Pay, PhonePe', icon: Smartphone, color: 'bg-primary-bg text-primary' },
          { id: 'wallet', label: 'Lady Pilot Wallet', sub: 'Balance: ₹250', icon: Wallet, color: 'bg-yellow-100 text-yellow-700' },
          { id: 'card', label: 'Debit/Credit Card', sub: 'Add new card', icon: CreditCard, color: 'bg-gray-100 text-gray-700' }
        ].map(m => (
          <div key={m.id} className={`flex items-center p-3.5 rounded-2xl border-[1.5px] cursor-pointer transition-all ${m.selected ? 'border-primary bg-primary-bg/20' : 'border-gray-200'}`}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${m.color}`}>
              <m.icon size={22} />
            </div>
            <div className="ml-3.5 flex-1">
              <p className="text-[15px] font-bold leading-none">{m.label}</p>
              <p className="text-xs text-gray-800 mt-1 font-bold">{m.sub}</p>
            </div>
            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${m.selected ? 'border-primary' : 'border-gray-300'}`}>
              {m.selected && <div className="w-2.5 h-2.5 bg-primary rounded-full" />}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8">
        <PrimaryButton label="Pay ₹51" onClick={onPay} />
      </div>
    </div>
  </div>
);

const ChatScreen = ({ onBack, isDriver = false }: { onBack: () => void, isDriver?: boolean }) => (
  <div className="h-full bg-gray-50 flex flex-col">
    <div className="bg-primary pt-14 pb-3 px-4 flex items-center gap-3 text-white sticky top-0 z-20">
      <button onClick={onBack}><ChevronLeft size={24} /></button>
      <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center font-bold text-[15px]">
        {isDriver ? 'RS' : 'AC'}
      </div>
      <div className="flex-1">
        <p className="text-[15px] font-bold leading-none">{isDriver ? 'Rahul Sharma' : 'Asif Captain'}</p>
        <p className="text-[11px] opacity-70 mt-0.5">Online</p>
      </div>
      <Phone size={20} className="mr-1" />
    </div>

    <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3.5 app-container">
      <div className="self-end max-w-[80%]">
        <div className="bg-primary text-white p-3 rounded-[18px] rounded-tr-[4px] text-sm shadow-sm">
          Hello captain! Where are you?
        </div>
        <p className="text-[10px] text-gray-600 text-right mt-1 font-bold">3:20 PM</p>
      </div>

      <div className="self-start max-w-[80%]">
        <div className="bg-white text-black p-3 rounded-[18px] rounded-tl-[4px] text-sm shadow-sm border border-gray-100">
          I am on the way sir.
        </div>
        <p className="text-[10px] text-gray-400 mt-1 font-medium">3:21 PM</p>
      </div>

      <div className="self-start max-w-[80%]">
        <div className="bg-white text-black p-3 rounded-[18px] rounded-tl-[4px] text-sm shadow-sm border border-gray-100">
          I'll reach there in 5 minutes
        </div>
        <p className="text-[10px] text-gray-400 mt-1 font-medium">3:21 PM</p>
      </div>

      <div className="self-end max-w-[80%]">
        <div className="bg-primary text-white p-3 rounded-[18px] rounded-tr-[4px] text-sm shadow-sm">
          Okay 👍
        </div>
        <p className="text-[10px] text-gray-400 text-right mt-1 font-medium">3:22 PM</p>
      </div>
    </div>

    <div className="bg-white border-t border-gray-100 p-3 pb-8 flex items-center gap-3">
      <div className="flex-1 h-11 bg-gray-100 rounded-full px-4 flex items-center">
        <input placeholder="Type a message..." className="bg-transparent border-none outline-none text-sm w-full" />
      </div>
      <button className="w-11 h-11 bg-primary rounded-full flex items-center justify-center text-white shadow-lg">
        <ArrowRight size={20} />
      </button>
    </div>
  </div>
);

const RideHistoryScreen = ({ onBack, setScreen }: { onBack: () => void, setScreen?: (s: ScreenId) => void }) => (
  <div className="h-full bg-white flex flex-col">
    <div className="p-5 border-b border-gray-100 flex items-center justify-between pt-14">
      <h2 className="text-xl font-bold text-black">My Rides</h2>
      <MoreVertical size={20} className="text-gray-400" />
    </div>

    <div className="flex gap-2.5 overflow-x-auto px-5 py-3 app-container shrink-0">
      {['All', 'Completed', 'Cancelled', 'Upcoming'].map((f, i) => (
        <div key={f} className={`h-8 px-5 rounded-full flex items-center text-[13px] font-medium whitespace-nowrap ${i === 0 ? 'bg-primary text-white shadow-md' : 'bg-gray-100 text-gray-900 border border-gray-200'}`}>
          {f}
        </div>
      ))}
    </div>

    <div className="flex-1 overflow-y-auto app-container pb-24">
      <div className="bg-gray-100 px-5 py-2.5 text-[13px] font-bold text-gray-800 uppercase tracking-widest flex items-center justify-between">
        Today <ChevronRight size={16} className="rotate-90 text-gray-800" />
      </div>
      
      <div className="p-5 border-b border-gray-100">
        <div className="flex justify-between items-start">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-1.5 text-gray-900 text-[12px] font-bold">
              <Clock size={14} className="text-gray-900" /> 2:59 PM • 5 Aug, 2025
            </div>
            <div className="mt-4 space-y-3 relative">
              <div className="absolute left-[3.5px] top-[12px] bottom-[12px] w-0 border-l-2 border-dashed border-gray-300" />
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-green-600 z-10" />
                <p className="text-[13px] font-bold text-black">Gittikhadan Police Station, Nagpur</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-red-600 z-10" />
                <p className="text-[13px] font-bold text-black">Shabana Bakery, Nagpur</p>
              </div>
            </div>
          </div>
          <p className="text-[16px] font-bold text-primary">₹51</p>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <div className="bg-green-100 text-green-700 text-[11px] font-bold px-3 py-1 rounded-full uppercase">Completed</div>
          <button className="text-primary font-bold text-[13px] transition-opacity active:opacity-50">View Details</button>
        </div>
      </div>

      <div className="bg-gray-100 px-5 py-2.5 text-[13px] font-bold text-gray-800 uppercase tracking-widest">Yesterday</div>
      
      {[
        { time: '5:42 PM', date: '4 Aug', price: '₹221', type: 'Car', status: 'Completed' },
        { time: '4:26 PM', date: '4 Aug', price: '₹148', type: 'Auto', status: 'Completed' }
      ].map((r, i) => (
        <div key={i} className="p-5 border-b border-gray-100">
          <div className="flex justify-between items-start">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-1.5 text-gray-900 text-[12px] font-bold">
                <Clock size={14} className="text-gray-900" /> {r.time} • {r.date}, 2025
              </div>
              <div className="mt-3 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-primary"><MapPin size={16} /></div>
                <div>
                  <p className="text-[13px] font-bold text-black">{r.type} Trip</p>
                  <p className="text-[11px] text-gray-900 font-bold">2 destinations visited</p>
                </div>
              </div>
            </div>
            <p className="text-[16px] font-bold text-black">{r.price}</p>
          </div>
        </div>
      ))}
      
      <div className="p-5 border-b border-gray-100 bg-red-50/30">
        <div className="flex justify-between">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-1.5 text-gray-900 text-[12px] font-bold">
              <Clock size={14} className="text-gray-900" /> 8:14 PM • 2 Aug, 2025
            </div>
            <p className="text-[13px] font-bold text-black mt-3">Bike Ride Cancelled</p>
          </div>
          <p className="text-[16px] font-bold text-gray-600 underline">₹0</p>
        </div>
        <div className="mt-2 bg-red-100 text-red-700 text-[10px] font-bold px-2 py-0.5 rounded inline-block">CANCELLED</div>
      </div>
    </div>
  </div>
);

const WalletScreen = () => (
  <div className="h-full bg-gray-50 flex flex-col">
    <div className="p-5 flex items-center justify-between bg-white sticky top-0 z-10 shadow-sm pt-14">
      <h2 className="text-xl font-bold text-black">Wallet</h2>
      <button className="text-primary font-bold text-sm">Send Money</button>
    </div>

    <div className="p-5 flex-1 overflow-y-auto app-container pb-24">
      <div className="bg-gradient-to-br from-primary to-primary-light p-6 rounded-[24px] text-white shadow-xl">
        <p className="text-[13px] opacity-70 font-medium">Lady Pilot Wallet Balance</p>
        <p className="text-[36px] font-bold mt-2">₹250.00</p>
        <div className="flex gap-3 mt-6">
          <button className="flex-1 h-10 bg-white text-primary font-bold rounded-full text-[13px] active:scale-[0.98] transition-transform">Add Money</button>
          <button className="flex-1 h-10 bg-white/20 text-white font-bold rounded-full text-[13px] active:scale-[0.98] transition-transform">Transaction History</button>
        </div>
      </div>

      <div className="mt-8">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-[16px] font-bold">Recent Transactions</h3>
          <button className="text-primary text-[13px] font-bold underline">View All</button>
        </div>
        
        <div className="space-y-3">
          {[
            { title: 'Ride to Shabana Bakery', date: '5 Aug, 2:59 PM', amount: '-₹51', debit: true, icon: MapPin, iconBg: 'bg-primary-bg text-primary' },
            { title: 'Money Added', date: '3 Aug, 11:00 AM', amount: '+₹200', debit: false, icon: Plus, iconBg: 'bg-green-100 text-green-700' },
            { title: 'Ride to VR Mall', date: '2 Aug, 5:42 PM', amount: '-₹109', debit: true, icon: MapPin, iconBg: 'bg-primary-bg text-primary' }
          ].map((t, i) => (
            <div key={i} className="bg-white p-3.5 rounded-2xl flex items-center gap-3 border border-gray-100 shadow-sm">
              <div className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 ${t.iconBg}`}>
                <t.icon size={20} />
              </div>
              <div className="flex-1 overflow-hidden">
                <p className="text-[14px] font-bold text-black truncate">{t.title}</p>
                <p className="text-[11px] text-gray-800 mt-0.5 font-medium">{t.date}</p>
              </div>
              <p className={`text-[15px] font-bold ${t.debit ? 'text-red-500' : 'text-green-600'}`}>{t.amount}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const ProfileScreen = ({ logout, setScreen }: { logout: () => void, setScreen?: (s: ScreenId) => void }) => (
  <div className="h-full bg-gray-50 flex flex-col overflow-y-auto app-container">
    <div className="bg-primary pt-14 pb-20 px-5 flex flex-col items-center">
      <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-primary text-[26px] font-bold shadow-2xl relative">
        RS
        <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-green-500 border-4 border-primary rounded-full" />
      </div>
      <h2 className="text-[20px] font-bold text-white mt-3">Rahul Sharma</h2>
      <p className="text-white/80 text-sm mt-1">+91 98765 43210</p>
      <div className="mt-4 bg-white/20 text-white px-4 py-1.5 rounded-full text-[13px] font-medium border border-white/30 truncate">
        Edit Profile
      </div>
    </div>

    <div className="px-5 -mt-10">
      <div className="bg-white rounded-2xl p-4 shadow-xl flex justify-around">
        <div className="text-center">
          <p className="text-xl font-bold text-black">12</p>
          <p className="text-[12px] text-gray-900 font-medium mt-0.5">Rides</p>
        </div>
        <div className="w-[1px] h-8 bg-gray-200 self-center" />
        <div className="text-center">
          <p className="text-xl font-bold text-black flex items-center justify-center gap-1">4.9 <Star size={18} className="fill-yellow-500 text-yellow-500" /></p>
          <p className="text-[12px] text-gray-900 font-medium mt-0.5">Rating</p>
        </div>
        <div className="w-[1px] h-8 bg-gray-200 self-center" />
        <div className="text-center">
          <p className="text-xl font-bold text-primary">₹340</p>
          <p className="text-[12px] text-gray-900 font-medium mt-0.5">Saved</p>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-2 pb-24">
        {[
          { label: 'My Rides', icon: Clock, id: 'C16' },
          { label: 'Saved Places', icon: MapPin },
          { label: 'Payment Methods', icon: CreditCard },
          { label: 'Offers & Coupons', icon: Tag, id: 'C19' },
          { label: 'Help & Support', icon: HelpCircle },
          { label: 'Settings', icon: Settings }
        ].map(item => (
          <div 
            key={item.label} 
            onClick={() => setScreen && (item.id === 'C16' || item.id === 'C19') && setScreen(item.id as ScreenId)}
            className="bg-white p-4 rounded-2xl flex items-center gap-4 shadow-sm active:scale-[0.98] transition-transform cursor-pointer border border-gray-50"
          >
            <div className="w-10 h-10 rounded-full bg-primary-bg flex items-center justify-center text-primary shrink-0">
              <item.icon size={20} />
            </div>
            <span className="text-[15px] font-semibold text-black flex-1">{item.label}</span>
            <ChevronRight size={18} className="text-gray-300" />
          </div>
        ))}
        
        <button 
          onClick={logout}
          className="bg-red-50 p-4 rounded-2xl flex items-center gap-4 mt-2 active:scale-[0.98] transition-all"
        >
          <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-red-500 shrink-0">
            <LogOut size={20} />
          </div>
          <span className="text-[15px] font-bold text-red-500">Logout</span>
        </button>
      </div>
    </div>
  </div>
);

const CaptainSplashScreen = ({ onComplete }: { onComplete: () => void }) => {
  useEffect(() => {
    const t = setTimeout(onComplete, 2000);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="h-full bg-gradient-to-b from-primary-dark to-primary flex flex-col items-center justify-center relative">
       <div className="flex flex-col items-center">
          <div className="relative">
            <MapPin size={64} color="white" />
          </div>
          <h1 className="text-[36px] font-bold text-white mt-4 tracking-[-0.5px]">Lady Pilot</h1>
          <p className="text-white/70 text-[15px] mt-2 font-medium bg-white/10 px-4 py-1 rounded-full border border-white/20">Captain Portal</p>
       </div>
       <div className="absolute bottom-20 w-[160px] h-[3px] bg-white/20 rounded-full overflow-hidden">
          <motion.div initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 2 }} className="h-full bg-white" />
       </div>
    </div>
  );
};

const DocumentUploadScreen = ({ onSubmit }: { onSubmit: () => void }) => (
  <div className="h-full bg-white flex flex-col overflow-y-auto app-container">
    <BackHeader title="Upload Documents" onBack={() => {}} />
    <div className="px-5 pt-4">
      <h2 className="text-2xl font-bold text-black tracking-tight">Complete your profile</h2>
      <p className="text-gray-600 mt-1 text-sm">Upload the following documents to start riding</p>
      
      <div className="mt-4 flex gap-1">
        <div className="flex-1 h-1 bg-primary rounded-full" />
        <div className="flex-1 h-1 bg-primary rounded-full" />
        <div className="flex-1 h-1 bg-gray-200 rounded-full" />
        <div className="flex-1 h-1 bg-gray-200 rounded-full" />
      </div>

      <div className="mt-8 flex flex-col gap-3">
        {[
          { title: 'Driving License', status: 'Uploaded', done: true },
          { title: 'Aadhaar Card', status: 'Uploaded', done: true },
          { title: 'Vehicle RC', status: 'Tap to upload', done: false },
          { title: 'Insurance', status: 'Tap to upload', done: false },
          { title: 'Profile Photo', status: 'Tap to upload', done: false }
        ].map((doc, i) => (
          <div key={i} className={`p-4 rounded-2xl flex items-center gap-4 border-[1.5px] transition-all cursor-pointer ${doc.done ? 'bg-green-50 border-green-200' : 'bg-white border-gray-200 shadow-sm'}`}>
            <div className={`w-[52px] h-[52px] rounded-xl flex items-center justify-center shrink-0 ${doc.done ? 'bg-green-100' : 'bg-gray-100'}`}>
              {doc.done ? <CheckCircle size={24} className="text-green-600" /> : <Tag size={24} className="text-gray-400 rotate-45" />}
            </div>
            <div className="flex-1">
              <p className="text-[15px] font-bold text-black leading-none">{doc.title}</p>
              <p className={`text-[12px] mt-2 font-semibold ${doc.done ? 'text-green-600' : 'text-gray-400'}`}>{doc.status}</p>
            </div>
            <button className={`w-8 h-8 rounded-full border-[1.5px] flex items-center justify-center ${doc.done ? 'border-green-600 text-green-600' : 'border-primary text-primary'}`}>
              {doc.done ? <CheckCircle size={16} /> : <Plus size={16} />}
            </button>
          </div>
        ))}
      </div>

      <div className="mt-8 pb-10">
        <PrimaryButton label="Submit Documents" onClick={onSubmit} />
      </div>
    </div>
  </div>
);

const ApprovalPendingScreen = ({ onNotify }: { onNotify: () => void }) => (
  <div className="h-full bg-white flex flex-col items-center justify-center px-8 text-center">
    <div className="w-[120px] h-[120px] bg-primary-bg rounded-full flex items-center justify-center relative">
      <Clock size={56} className="text-primary" />
      <motion.div animate={{ rotate: 360 }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }} className="absolute inset-0 rounded-full border-4 border-dotted border-primary opacity-20" />
    </div>

    <h2 className="text-2xl font-bold text-black mt-8">Documents Under Review</h2>
    <p className="text-sm text-gray-600 mt-3 leading-relaxed">
      We are verifying your documents. This usually takes 24-48 hours.
    </p>

    <div className="mt-10 w-full bg-gray-50 rounded-2xl p-6 text-left">
      <div className="space-y-0">
        <div className="flex items-center gap-3">
          <CheckCircle size={20} className="text-green-600 shrink-0" />
          <p className="text-sm font-bold text-black">Documents Submitted</p>
        </div>
        <div className="w-[2px] h-6 bg-green-200 ml-[9px]" />
        <div className="flex items-center gap-3">
          <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 1.5, repeat: Infinity }} className="w-5 h-5 rounded-full bg-primary flex items-center justify-center z-10 shrink-0">
            <div className="w-2 h-2 bg-white rounded-full" />
          </motion.div>
          <p className="text-sm font-bold text-primary">Under Review</p>
        </div>
        <div className="w-[2px] h-6 bg-gray-200 ml-[9px]" />
        <div className="flex items-center gap-3">
          <div className="w-5 h-5 rounded-full bg-gray-200 z-10 shrink-0" />
          <p className="text-sm font-medium text-gray-400">Account Activated</p>
        </div>
      </div>
    </div>

    <button onClick={onNotify} className="w-full h-11 bg-primary-bg text-primary font-bold rounded-full mt-10 active:scale-[0.98] transition-transform">
      Notify Me When Approved
    </button>
  </div>
);

const CaptainBottomNav = ({ active, onNavigate }: { active: ScreenId, onNavigate: (s: ScreenId) => void }) => {
  const tabs = [
    { id: 'D4', label: 'Home', icon: MapPin },
    { id: 'D9', label: 'Earnings', icon: TrendingUp },
    { id: 'C16', label: 'History', icon: Clock },
    { id: 'C18', label: 'Profile', icon: User },
  ];

  return (
    <div className="h-[64px] bg-white border-t border-gray-100 flex items-center justify-around z-50">
      {tabs.map((tab) => {
        const isActive = active === tab.id;
        const Icon = tab.icon;
        return (
          <button 
            key={tab.id} 
            onClick={() => onNavigate(tab.id as ScreenId)}
            className="flex flex-col items-center gap-1 relative px-2"
          >
            <Icon size={22} className={isActive ? 'text-primary' : 'text-gray-300'} />
            <span className={`text-[10px] font-medium ${isActive ? 'text-primary' : 'text-gray-400'}`}>{tab.label}</span>
            {isActive && <div className="absolute -bottom-1 w-1 h-[3px] bg-primary rounded-full" />}
          </button>
        );
      })}
    </div>
  );
};

const CaptainHomeScreen = ({ onOnlineToggle, online }: { onOnlineToggle: () => void, online: boolean }) => (
  <div className="h-full relative flex flex-col">
    <div className="flex-1 relative overflow-hidden h-[70%]">
      <MockMap>
        {/* Current Location Dot */}
        <div className="absolute top-[285px] left-[170px]">
          <div className="relative" style={{ transform: 'translate(-50%, -50%)' }}>
            <div className="w-5 h-5 bg-blue-600 rounded-full border-2 border-white shadow-lg relative z-10" />
            <div className="absolute -inset-2 bg-blue-600/30 rounded-full animate-ping" />
          </div>
        </div>
      </MockMap>


      {/* Top Bar */}
      <div className="absolute top-14 left-4 right-4 space-y-3">
        <div className="bg-white/95 backdrop-blur-md rounded-2xl p-4 flex items-center gap-3 shadow-lg">
          <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white text-lg font-bold">AC</div>
          <div className="flex-1">
            <p className="text-[15px] font-bold text-black">Asif Captain</p>
            <p className="text-sm font-bold text-gray-900">8956742601</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] uppercase font-heavy text-black tracking-tight">Earnings</p>
            <p className="text-lg font-bold text-primary leading-none">₹0</p>
          </div>
        </div>

        <div className="bg-white/95 backdrop-blur-md rounded-2xl p-4 grid grid-cols-3 gap-2 shadow-lg text-center">
          <div>
            <p className="text-lg font-bold">6</p>
            <p className="text-[10px] text-gray-900 whitespace-nowrap">Accepted</p>
          </div>
          <div className="border-x border-gray-100">
            <p className="text-lg font-bold">25</p>
            <p className="text-[10px] text-gray-900 whitespace-nowrap">Km Done</p>
          </div>
          <div>
            <p className="text-lg font-bold">7</p>
            <p className="text-[10px] text-gray-900 whitespace-nowrap">Cancelled</p>
          </div>
        </div>

        <div className="bg-white/95 backdrop-blur-md rounded-2xl p-4 flex items-center justify-between shadow-lg">
          <div>
            <p className="text-sm font-bold text-black">MH 31 ER 1000</p>
            <p className="text-xs text-gray-800 text-black">Black LX 4</p>
          </div>
          <VehicleIllustration type="bike" size={48} className="opacity-80" />
        </div>
      </div>

      {/* Online Toggle */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
        <button 
          onClick={onOnlineToggle}
          className={`w-48 h-14 rounded-full shadow-2xl flex items-center justify-center gap-3 transition-colors duration-500 ${online ? 'bg-primary text-white' : 'bg-gray-100 text-gray-400 border border-gray-200'}`}
        >
          <motion.div 
            animate={online ? { opacity: [0.3, 1, 0.3] } : {}}
            transition={{ duration: 1, repeat: Infinity }}
            className={`w-2.5 h-2.5 rounded-full ${online ? 'bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.8)]' : 'bg-gray-300'}`}
          />
          <span className="text-[17px] font-bold">{online ? 'Go Offline' : 'Go Online'}</span>
        </button>
      </div>
    </div>
  </div>
);

const RideRequestPopup = ({ onAccept, onDecline }: { onAccept: () => void, onDecline: () => void }) => {
  const [timer, setTimer] = useState(15);

  useEffect(() => {
    const t = setInterval(() => setTimer(prev => prev > 0 ? prev - 1 : 0), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="absolute inset-0 bg-black/40 z-50 flex flex-col justify-end">
      <motion.div 
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        className="bg-white rounded-t-[32px] p-5 pb-10"
      >
        <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mb-4" />
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-bold">New Ride Request</h3>
          <div className="w-12 h-12 rounded-full border-[3.5px] border-primary flex items-center justify-center relative">
            <span className="text-[15px] font-bold text-primary">{timer}</span>
            <svg className="absolute inset-0 w-full h-full -rotate-90">
              <circle cx="21" cy="21" r="19" fill="none" stroke="#EDE8F5" strokeWidth="3.5" />
              <motion.circle 
                cx="21" cy="21" r="19" fill="none" stroke="currentColor" strokeWidth="3.5"
                className="text-primary"
                initial={{ pathLength: 1 }}
                animate={{ pathLength: timer / 15 }}
                transition={{ duration: 1, ease: "linear" }}
              />
            </svg>
          </div>
        </div>

        <div className="bg-primary-bg rounded-2xl p-5 text-center">
          <VehicleIllustration type="bike" size={80} className="mx-auto mb-2" />
          <p className="text-[36px] font-bold text-primary leading-none">₹51</p>
          <p className="text-[13px] text-gray-900 mt-1 uppercase font-bold">Bike Ride</p>
          <div className="flex justify-center gap-2 mt-3">
             <div className="bg-white px-3 py-1.5 rounded-full text-[11px] font-bold shadow-sm text-black">12 mins</div>
             <div className="bg-white px-3 py-1.5 rounded-full text-[11px] font-bold shadow-sm text-black">2.5 km</div>
          </div>
        </div>

        <div className="mt-6 space-y-4">
          <div className="flex gap-3">
            <MapPin size={18} className="text-green-600 shrink-0" />
            <p className="text-sm font-bold text-black">Gittikhadan Police Station, Nagpur</p>
          </div>
          <div className="flex gap-3">
            <MapPin size={18} className="text-red-600 shrink-0" />
            <p className="text-sm font-bold text-black">Shabana Bakery, Nagpur</p>
          </div>
        </div>

        <div className="flex gap-3 mt-8">
          <button onClick={onDecline} className="flex-1 h-14 bg-red-100 text-red-600 font-bold rounded-full text-[16px]">Decline</button>
          <button onClick={onAccept} className="flex-1 h-14 bg-primary text-white font-bold rounded-full text-[16px]">Accept</button>
        </div>
      </motion.div>
    </div>
  );
};

const NavigateToPickupScreen = ({ onArrived }: { onArrived: () => void }) => (
  <div className="h-full relative flex flex-col">
    <div className="flex-1 relative">
      <MockMap>
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 600">
          <motion.path 
            d="M 300 135 L 300 220 L 170 220 L 170 285" 
            fill="transparent" 
            stroke="#16a34a" 
            strokeWidth="5" 
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2 }}
          />
        </svg>
        <div className="absolute top-[285px] left-[170px] w-8 h-8 rounded-full bg-green-700 flex items-center justify-center border-2 border-white shadow-lg z-10" style={{ transform: 'translate(-50%, -50%)' }}><MapPin size={16} color="white" /></div>
        <div className="absolute top-14 left-4 right-4 bg-white/95 rounded-2xl p-3 shadow-lg flex items-center gap-3">
          <Navigation size={20} className="text-green-600" />
          <p className="text-sm font-bold text-green-700">Navigating to Pickup</p>
        </div>
      </MockMap>
    </div>


    <div className="bg-white rounded-t-[32px] p-5 pb-10 shadow-2xl-top">
      <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mb-4" />
      <h3 className="text-lg font-bold mb-4">Head to pickup</h3>
      
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 bg-primary-bg rounded-full flex items-center justify-center text-primary font-bold">RS</div>
          <div>
            <p className="text-[15px] font-bold">Rahul Sharma</p>
            <div className="flex items-center gap-1">
              <Star size={12} className="fill-yellow-500 text-yellow-500" />
              <span className="text-[11px] font-bold text-gray-500">4.9</span>
            </div>
          </div>
        </div>
        <button className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white shadow-lg"><Phone size={18} /></button>
      </div>

      <div className="bg-gray-50 rounded-xl p-3 flex items-center gap-3 mb-6">
        <MapPin size={18} className="text-green-600" />
        <p className="text-[13px] font-medium truncate">Gittikhadan Police Station</p>
      </div>

      <p className="text-center text-green-600 font-bold mb-4">Arriving in 6 mins</p>
      <PrimaryButton label="I've Arrived" onClick={onArrived} />
    </div>
  </div>
);

const OTPConfirmationScreen = ({ onStart }: { onStart: () => void }) => {
  const [otp, setOtp] = useState(['', '', '', '']);
  
  return (
    <div className="h-full bg-white flex flex-col p-5">
      <BackHeader title="Start Trip" onBack={() => {}} />
      <div className="flex-1 flex flex-col items-center pt-8">
        <div className="w-[72px] h-[72px] bg-primary-bg rounded-full flex items-center justify-center text-primary text-2xl font-bold">RS</div>
        <h2 className="text-[18px] font-bold mt-3">Rahul Sharma</h2>
        <p className="text-sm text-gray-900 font-bold mt-1">Ask customer for OTP to start trip</p>

        <div className="flex gap-3.5 mt-12">
          {['3', '5', '7', '9'].map((v, i) => (
             <div key={i} className={`w-16 h-20 border-2 rounded-2xl flex items-center justify-center text-3xl font-bold ${v ? 'border-primary bg-primary-bg' : 'border-gray-200'}`}>
               {v}
             </div>
          ))}
        </div>

        <div className="mt-12 w-full">
          <PrimaryButton label="Start Trip" onClick={onStart} />
        </div>
      </div>
    </div>
  );
};

const TripInProgressScreen = ({ onEnd }: { onEnd: () => void }) => (
  <div className="h-full relative flex flex-col">
    <div className="bg-primary pt-14 pb-4 px-4 text-white relative z-20">
       <p className="text-[15px] font-bold">Trip in Progress</p>
       <p className="text-[13px] text-white/70 mt-0.5">Shabana Bakery • 2.5 km</p>
       <div className="absolute right-4 top-14 w-9 h-9 bg-red-600 rounded-full flex items-center justify-center text-[11px] font-bold shadow-lg">SOS</div>
    </div>

    <div className="flex-1 relative">
      <MockMap>
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 600">
          <motion.path 
            d="M 170 285 L 300 285 L 300 400" 
            fill="transparent" 
            stroke="#ef4444" 
            strokeWidth="5" 
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5 }}
          />
        </svg>
        <div className="absolute top-[400px] left-[300px] w-8 h-8 rounded-full bg-red-700 flex items-center justify-center border-2 border-white shadow-lg z-10" style={{ transform: 'translate(-50%, -50%)' }}><MapPin size={16} color="white" /></div>
      </MockMap>
    </div>


    <div className="bg-white rounded-t-[32px] p-5 pb-10 shadow-2xl-top">
      <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mb-4" />
      <div className="flex items-center gap-3 mb-6">
          <div className="w-11 h-11 bg-primary-bg rounded-full flex items-center justify-center text-primary font-bold">RS</div>
          <div className="flex-1">
            <p className="text-[15px] font-bold">Rahul Sharma</p>
            <div className="w-full h-1.5 bg-gray-200 rounded-full mt-2 overflow-hidden">
               <motion.div initial={{ width: "20%" }} animate={{ width: "70%" }} transition={{ duration: 5, repeat: Infinity }} className="h-full bg-primary" />
            </div>
            <p className="text-[11px] text-gray-900 mt-1 font-bold tracking-tighter uppercase">1.8 km remaining</p>
          </div>
      </div>

      <div className="space-y-2 mb-6">
          <div className="flex gap-3">
            <MapPin size={16} className="text-green-600" />
            <p className="text-[13px] font-bold text-black">Gittikhadan Police Station</p>
          </div>
          <div className="flex gap-3">
            <MapPin size={16} className="text-red-600" />
            <p className="text-[13px] font-bold text-black">Shabana Bakery</p>
          </div>
      </div>

      <button onClick={onEnd} className="w-full h-[52px] bg-red-600 text-white font-bold rounded-full">End Trip</button>
    </div>
  </div>
);

const EarningsDashboardScreen = () => (
  <div className="h-full bg-gray-50 flex flex-col">
    <div className="p-5 flex items-center justify-between">
      <h2 className="text-xl font-bold text-black">Earnings</h2>
      <Bell size={20} className="text-gray-400" />
    </div>

    <div className="px-5 mb-5 flex justify-center">
       <div className="bg-gray-200 p-1 rounded-full flex items-center gap-1">
          {['Today', 'This Week', 'This Month'].map((p, i) => (
             <div key={p} className={`h-8 px-4 rounded-full flex items-center text-[12px] font-bold transition-all ${i === 0 ? 'bg-primary text-white shadow-md' : 'text-gray-900 border border-transparent'}`}>{p}</div>
          ))}
       </div>
    </div>

    <div className="px-5">
      <div className="bg-gradient-to-br from-primary-dark to-primary p-6 rounded-[24px] text-white shadow-2xl">
        <p className="text-[13px] opacity-70 font-medium tracking-tight">Today's Earnings</p>
        <p className="text-[40px] font-bold mt-2">₹0</p>
        <p className="text-[13px] opacity-70 mt-1 uppercase font-bold tracking-tight">0 rides completed</p>
        
        <div className="grid grid-cols-2 gap-px bg-white/10 rounded-2xl mt-5 overflow-hidden">
           {[
             { val: '0', l: 'Rides' }, { val: '0 km', l: 'Distance' },
             { val: '₹0', l: 'Tips' }, { val: '0', l: 'Cancelled' }
           ].map((s, i) => (
              <div key={i} className="bg-primary/20 p-4 text-center border-white/5 border-b border-r">
                <p className="text-lg font-bold">{s.val}</p>
                <p className="text-[10px] opacity-60 font-bold uppercase">{s.l}</p>
              </div>
           ))}
        </div>
      </div>

      <div className="mt-8 bg-white rounded-2xl p-5 shadow-sm border border-gray-100 pb-8">
        <div className="flex justify-between items-center mb-6">
           <h3 className="text-sm font-bold">This Week</h3>
           <TrendingUp size={16} className="text-green-500" />
        </div>
        <div className="h-[80px] flex items-end justify-between px-2">
           {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map(d => (
              <div key={d} className="flex flex-col items-center gap-2">
                 <div className="w-[32px] h-1 bg-primary/10 rounded-t-sm" />
                 <span className="text-[11px] font-bold text-gray-800">{d}</span>
              </div>
           ))}
        </div>
      </div>
    </div>
  </div>
);

// --- Main App Component ---

const ShoppingBag = ({ size, className, color }: { size?: number, className?: string, color?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size || 24} 
    height={size || 24} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke={color || "currentColor"} 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>
  </svg>
);

const ChevronRight = ({ size, className, color }: { size?: number, className?: string, color?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size || 24} 
    height={size || 24} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke={color || "currentColor"} 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="m9 18 6-6-6-6"/>
  </svg>
);

const OffersScreen = () => (
  <div className="h-full bg-white flex flex-col overflow-y-auto app-container">
    <div className="bg-primary pt-14 pb-8 px-6 text-white rounded-b-[40px] shadow-lg">
      <h2 className="text-3xl font-bold">Offers 🎉</h2>
      <p className="text-white mt-2 font-medium">Best deals just for you</p>
    </div>

    <div className="p-6 space-y-6 pb-24">
      <div className="bg-gradient-to-br from-orange-400 to-red-500 rounded-3xl p-5 text-white shadow-xl relative overflow-hidden group">
        <div className="relative z-10">
          <p className="text-[13px] font-bold uppercase tracking-wider opacity-100">Flash Deal</p>
          <h3 className="text-2xl font-bold mt-1">Get 50% OFF</h3>
          <p className="text-sm mt-1 opacity-100 font-medium">On your first 3 bike rides today</p>
          <button className="bg-white text-orange-600 px-6 py-2.5 rounded-full mt-4 text-[13px] font-bold active:scale-95 transition-transform shadow-md">
            Apply Code: BIKE50
          </button>
        </div>
        <Bike size={120} className="absolute -right-6 -bottom-6 text-white/20 rotate-12 group-hover:scale-110 transition-transform" />
      </div>

      <div>
        <p className="text-[13px] font-bold text-gray-800 uppercase tracking-widest mb-4">Current Promos</p>
        <div className="space-y-4">
          {[
            { title: "Weekly Pass", desc: "Flat ₹20 off on all auto rides", code: "AUTO20", color: "bg-blue-50 text-blue-700" },
            { title: "Refer & Earn", desc: "Get ₹100 credit for every friend", code: "FRIEND100", color: "bg-green-50 text-green-700" }
          ].map((promo) => (
            <div key={promo.title} className="flex border-[1.5px] border-gray-200 rounded-2xl p-4 gap-4 items-center active:bg-gray-50 transition-colors cursor-pointer">
              <div className={`w-12 h-12 rounded-xl ${promo.color} flex items-center justify-center`}>
                <Tag size={22} />
              </div>
              <div className="flex-1">
                <p className="text-[15px] font-bold text-black">{promo.title}</p>
                <p className="text-[13px] text-gray-800 font-medium">{promo.desc}</p>
              </div>
              <div className="text-center">
                <p className="text-[11px] font-bold text-primary uppercase">{promo.code}</p>
                <button className="text-xs font-bold text-gray-700 mt-1 uppercase">Copy</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const RideCancelledScreen = ({ onFinish }: { onFinish: () => void }) => (
  <div className="h-full bg-white flex flex-col items-center justify-center p-8 text-center">
    <div className="w-24 h-24 bg-red-50 rounded-full flex items-center justify-center text-red-500 mb-6">
      <XCircle size={48} />
    </div>
    <h2 className="text-2xl font-bold text-black">Ride Cancelled</h2>
    <p className="text-black mt-2 text-sm font-medium">We're sorry to see you go. Hope to ride with you soon!</p>
    <div className="mt-10 w-full">
      <PrimaryButton label="Back to Home" onClick={onFinish} />
    </div>
  </div>
);

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenId>('C1');
  const [role, setRole] = useState<Role>('customer');
  const [isOnline, setIsOnline] = useState(false);
  const [showRequest, setShowRequest] = useState(false);

  const navigate = (screen: ScreenId) => {
    setCurrentScreen(screen);
    if (screen === 'D4') setShowRequest(false);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'C1': return <SplashScreen onComplete={() => navigate(role === 'captain' ? 'D1' : 'C2')} role={role} setRole={setRole} />;
      case 'C2': return <OnboardingScreen onNext={() => navigate('C3')} onLogin={() => navigate('C3')} />;
      case 'C3': return <PhoneEntryScreen onNext={() => navigate('C4')} />;
      case 'C4': return <OTPVerificationScreen onVerify={() => navigate(role === 'captain' ? 'D4' : 'C5')} />;
      case 'C5': return <SignUpScreen onSignUp={() => navigate('C6')} onSwitchMode={() => { setRole('captain'); navigate('D1'); }} />;
      case 'C6': return <EmailVerifyScreen onNext={() => navigate('C7')} />;
      case 'C7': return <LocationPermissionScreen onAllow={() => navigate('C8')} />;
      case 'C8': return <HomeScreen onSearch={() => navigate('C9')} />;
      case 'C9': return <SearchDestinationScreen onSelect={() => navigate('C10')} />;
      case 'C10': return <ChooseRideScreen onConfirm={() => navigate('C11')} />;
      case 'C11': return <FindingDriverScreen onCancel={() => navigate('C10')} onDriverAssigned={() => navigate('C12')} />;
      case 'C12': return <DriverAssignedScreen onChat={() => navigate('D10')} onArrive={() => navigate('C13')} />;
      case 'C13': return <LiveTrackingScreen onEnd={(cancelled) => navigate(cancelled ? 'C15' : 'C14')} />;
      case 'C14': return <TripCompletedScreen onFinish={() => navigate('C8')} />;
      case 'C15': return <RideCancelledScreen onFinish={() => navigate('C8')} />;
      case 'C16': return <RideHistoryScreen onBack={() => navigate('C8')} setScreen={navigate} />;
      case 'C17': return <WalletScreen />;
      case 'C18': return <ProfileScreen logout={() => { setRole('customer'); navigate('C1'); }} setScreen={navigate} />;
      case 'C19': return <OffersScreen />;
      case 'D1': return <CaptainSplashScreen onComplete={() => navigate('D2')} />;
      case 'D2': return <DocumentUploadScreen onSubmit={() => navigate('D3')} />;
      case 'D3': return <ApprovalPendingScreen onNotify={() => navigate('D4')} />;
      case 'D4': return (
        <>
          <CaptainHomeScreen online={isOnline} onOnlineToggle={() => {
            const next = !isOnline;
            setIsOnline(next);
            if (next) setTimeout(() => setShowRequest(true), 1500);
          }} />
          {showRequest && <RideRequestPopup onAccept={() => { setShowRequest(false); navigate('D6'); }} onDecline={() => setShowRequest(false)} />}
        </>
      );
      case 'D6': return <NavigateToPickupScreen onArrived={() => navigate('D7')} />;
      case 'D7': return <OTPConfirmationScreen onStart={() => navigate('D8')} />;
      case 'D8': return <TripInProgressScreen onEnd={() => navigate('C14')} />;
      case 'D9': return <EarningsDashboardScreen />;
      case 'D10': return <ChatScreen onBack={() => navigate(role === 'captain' ? 'D6' : 'C12')} isDriver={role === 'captain'} />;
      default: return <div className="p-10 text-center">Screen {currentScreen} Placeholder</div>;
    }
  };

  const currentRole = role === 'captain' && currentScreen.startsWith('C') ? 'customer' : role;

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 lg:p-10 font-sans">
      {/* Desktop Shell Background Deco */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-20">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-primary-light blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[50%] h-[50%] rounded-full bg-primary blur-[100px]" />
      </div>

      {/* Mobile App Frame */}
      <div className="relative w-[390px] h-[844px] bg-white rounded-[40px] shadow-2xl overflow-hidden border-[8px] border-[#1A1A2E] app-container">
        {['C1', 'C8', 'C9', 'C10', 'C11', 'C12', 'C13', 'D4', 'D5', 'D6', 'D8'].includes(currentScreen) === false && <StatusBar light={['C1', 'D1', 'C14', 'C18', 'D10'].includes(currentScreen)} role={role} />}
        <div className={`${['C8', 'C9', 'C10', 'C11', 'C12', 'C13', 'D4', 'D5', 'D6', 'D8', 'D10'].includes(currentScreen) ? 'h-full' : 'h-[800px]'} overflow-y-auto app-container flex flex-col`}>
          <div className="flex-1 relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentScreen}
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-30%', opacity: 0 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
                className="h-full w-full"
              >
                {renderScreen()}
              </motion.div>
            </AnimatePresence>
          </div>
          {['C8', 'C16', 'C17', 'C18', 'C19'].includes(currentScreen) && role === 'customer' && <BottomNav active={currentScreen} onNavigate={navigate} />}
          {['D4', 'D9', 'C16', 'C18', 'C19'].includes(currentScreen) && role === 'captain' && <CaptainBottomNav active={currentScreen} onNavigate={navigate} />}
        </div>
      </div>
    </div>
  );
}
