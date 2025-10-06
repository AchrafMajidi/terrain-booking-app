import { useState } from "react";
import { WelcomeScreen } from "./components/WelcomeScreen";
import { LoginScreen } from "./components/LoginScreen";
import { HomeScreen } from "./components/HomeScreen";
import { FieldDetailsScreen } from "./components/FieldDetailsScreen";
import { BookingConfirmationScreen } from "./components/BookingConfirmationScreen";
import { MyBookingsScreen } from "./components/MyBookingsScreen";
import { ProfileScreen } from "./components/ProfileScreen";
import { BottomNavigation } from "./components/BottomNavigation";
import { Field } from "./components/FieldCard";

type Screen = 'welcome' | 'login' | 'home' | 'field-details' | 'booking-confirmation' | 'bookings' | 'profile';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('welcome');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [selectedField, setSelectedField] = useState<Field | null>(null);
  const [activeTab, setActiveTab] = useState('home');

  const handleGetStarted = () => {
    setCurrentScreen('login');
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
    setCurrentScreen('home');
    setActiveTab('home');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentScreen('welcome');
    setActiveTab('home');
  };

  const handleFieldSelect = (field: Field) => {
    setSelectedField(field);
    setCurrentScreen('field-details');
  };

  const handleBookField = (field: Field) => {
    setSelectedField(field);
    setCurrentScreen('booking-confirmation');
  };

  const handleConfirmBooking = () => {
    // In a real app, this would make an API call to create the booking
    setCurrentScreen('bookings');
    setActiveTab('bookings');
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    if (tab === 'home') {
      setCurrentScreen('home');
    } else if (tab === 'bookings') {
      setCurrentScreen('bookings');
    } else if (tab === 'profile') {
      setCurrentScreen('profile');
    }
  };

  const handleBack = () => {
    if (currentScreen === 'login') {
      setCurrentScreen('welcome');
    } else if (currentScreen === 'field-details') {
      setCurrentScreen('home');
    } else if (currentScreen === 'booking-confirmation') {
      setCurrentScreen('field-details');
    } else if (currentScreen === 'bookings') {
      setCurrentScreen('home');
      setActiveTab('home');
    } else if (currentScreen === 'profile') {
      setCurrentScreen('home');
      setActiveTab('home');
    }
  };

  const renderCurrentScreen = () => {
    switch (currentScreen) {
      case 'welcome':
        return <WelcomeScreen onGetStarted={handleGetStarted} />;
      
      case 'login':
        return <LoginScreen onLogin={handleLogin} onBack={handleBack} />;
      
      case 'home':
        return (
          <HomeScreen 
            onFieldSelect={handleFieldSelect} 
            onBookField={handleBookField}
          />
        );
      
      case 'field-details':
        return (
          <FieldDetailsScreen
            field={selectedField}
            onBack={handleBack}
            onBookNow={handleBookField}
          />
        );
      
      case 'booking-confirmation':
        return (
          <BookingConfirmationScreen
            field={selectedField}
            onBack={handleBack}
            onConfirmBooking={handleConfirmBooking}
          />
        );
      
      case 'bookings':
        return <MyBookingsScreen onBack={handleBack} />;
      
      case 'profile':
        return <ProfileScreen onBack={handleBack} onLogout={handleLogout} />;
      
      default:
        return <WelcomeScreen onGetStarted={handleGetStarted} />;
    }
  };

  return (
    <div className="size-full bg-gray-50 max-w-md mx-auto relative">
      {/* Main Content */}
      <div className={`min-h-screen ${isLoggedIn && ['home', 'bookings', 'profile'].includes(currentScreen) ? 'pb-16' : ''}`}>
        {renderCurrentScreen()}
      </div>

      {/* Bottom Navigation - Only show for main app screens when logged in */}
      {isLoggedIn && ['home', 'bookings', 'profile'].includes(currentScreen) && (
        <BottomNavigation activeTab={activeTab} onTabChange={handleTabChange} />
      )}
    </div>
  );
}