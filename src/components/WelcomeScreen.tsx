import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface WelcomeScreenProps {
  onGetStarted: () => void;
}

export function WelcomeScreen({ onGetStarted }: WelcomeScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-blue-50 flex flex-col items-center justify-center p-6">
      <div className="text-center space-y-8 max-w-sm mx-auto">
        {/* App Logo/Name */}
        <div className="space-y-4">
          <div className="w-24 h-24 mx-auto bg-gradient-to-br from-emerald-500 to-blue-500 rounded-3xl flex items-center justify-center shadow-lg">
            <span className="text-white text-3xl">⚽</span>
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
            PlayGround
          </h1>
          <p className="text-gray-600 text-lg">
            Find and book the perfect football field near you
          </p>
        </div>

        {/* Illustration */}
        <div className="relative">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1758798480119-409a9e9925ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZW9wbGUlMjBwbGF5aW5nJTIwc3BvcnRzJTIwb3V0ZG9vcnxlbnwxfHx8fDE3NTk2NjcwMTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="People playing sports"
            className="w-full h-48 object-cover rounded-2xl shadow-lg"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
        </div>

        {/* Features */}
        <div className="space-y-4 text-left">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center">
              <span className="text-emerald-600">⚽</span>
            </div>
            <span className="text-gray-700">Find quality football fields & pitches</span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-blue-600">📍</span>
            </div>
            <span className="text-gray-700">Discover nearby locations</span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center">
              <span className="text-emerald-600">⚡</span>
            </div>
            <span className="text-gray-700">Book instantly with real-time availability</span>
          </div>
        </div>

        {/* Get Started Button */}
        <Button
          onClick={onGetStarted}
          className="w-full bg-gradient-to-r from-emerald-500 to-blue-500 hover:from-emerald-600 hover:to-blue-600 text-white py-4 rounded-xl shadow-lg"
        >
          Get Started
        </Button>
      </div>
    </div>
  );
}