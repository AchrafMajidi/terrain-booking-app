import { useState } from "react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card, CardContent } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Field } from "./FieldCard";

interface FieldDetailsScreenProps {
  field: Field | null;
  onBack: () => void;
  onBookNow: (field: Field) => void;
}

export function FieldDetailsScreen({ field, onBack, onBookNow }: FieldDetailsScreenProps) {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedTime, setSelectedTime] = useState('');

  if (!field) return null;

  const sportIcons = {
    football: '⚽'
  };

  const sportColors = {
    football: 'bg-emerald-100 text-emerald-700'
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={i < rating ? 'text-yellow-400' : 'text-gray-300'}>
        ★
      </span>
    ));
  };

  // Mock available time slots
  const timeSlots = [
    { time: '9:00 AM', available: true },
    { time: '10:00 AM', available: true },
    { time: '11:00 AM', available: false },
    { time: '12:00 PM', available: true },
    { time: '1:00 PM', available: true },
    { time: '2:00 PM', available: false },
    { time: '3:00 PM', available: true },
    { time: '4:00 PM', available: true },
    { time: '5:00 PM', available: true },
    { time: '6:00 PM', available: false },
    { time: '7:00 PM', available: true },
    { time: '8:00 PM', available: true }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Image */}
      <div className="relative">
        <ImageWithFallback
          src={field.image}
          alt={field.name}
          className="w-full h-64 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20"></div>
        
        {/* Back Button */}
        <button
          onClick={onBack}
          className="absolute top-6 left-6 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg"
        >
          ←
        </button>
        
        {/* Sport Badge */}
        <div className="absolute top-6 right-6">
          <Badge className={`${sportColors[field.sport]} border-0 shadow-lg`}>
            <span className="mr-1">{sportIcons[field.sport]}</span>
            {field.sport.charAt(0).toUpperCase() + field.sport.slice(1)}
          </Badge>
        </div>
      </div>

      <div className="px-6 py-6 space-y-6">
        {/* Field Info */}
        <div className="space-y-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{field.name}</h1>
            <p className="text-gray-600 flex items-center mt-1">
              <span className="mr-1">📍</span>
              {field.location} • {field.distance}
            </p>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="flex items-center">
                {renderStars(field.rating)}
              </div>
              <span className="text-gray-600">({field.rating}.0)</span>
              <span className="text-gray-400">•</span>
              <span className="text-gray-600">124 reviews</span>
            </div>
            <div className="text-right">
              <span className="text-2xl font-bold text-emerald-600">${field.pricePerHour}</span>
              <span className="text-gray-600">/hour</span>
            </div>
          </div>
        </div>

        {/* Features */}
        <Card className="border-0 shadow-md">
          <CardContent className="p-4">
            <h3 className="font-semibold text-gray-900 mb-3">Facilities</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center space-x-2">
                <span className="text-emerald-600">✓</span>
                <span className="text-gray-700">Parking Available</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-emerald-600">✓</span>
                <span className="text-gray-700">Changing Rooms</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-emerald-600">✓</span>
                <span className="text-gray-700">Equipment Rental</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-emerald-600">✓</span>
                <span className="text-gray-700">Night Lighting</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Date Selection */}
        <div className="space-y-3">
          <h3 className="font-semibold text-gray-900">Select Date</h3>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            min={new Date().toISOString().split('T')[0]}
            className="w-full p-3 border border-gray-200 rounded-xl focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none"
          />
        </div>

        {/* Time Slots */}
        <div className="space-y-3">
          <h3 className="font-semibold text-gray-900">Available Time Slots</h3>
          <div className="grid grid-cols-3 gap-3">
            {timeSlots.map((slot) => (
              <button
                key={slot.time}
                disabled={!slot.available}
                onClick={() => setSelectedTime(slot.time)}
                className={`p-3 rounded-lg border text-sm font-medium transition-colors ${
                  !slot.available
                    ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed'
                    : selectedTime === slot.time
                    ? 'bg-emerald-500 text-white border-emerald-500'
                    : 'bg-white text-gray-700 border-gray-200 hover:border-emerald-300 hover:bg-emerald-50'
                }`}
              >
                {slot.time}
              </button>
            ))}
          </div>
        </div>

        {/* Book Now Button */}
        <div className="sticky bottom-6 pt-4">
          <Button
            onClick={() => onBookNow(field)}
            disabled={!selectedTime}
            className="w-full h-14 bg-gradient-to-r from-emerald-500 to-blue-500 hover:from-emerald-600 hover:to-blue-600 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl shadow-lg"
          >
            {selectedTime ? `Book for ${selectedTime}` : 'Select a time slot'}
          </Button>
        </div>
      </div>
    </div>
  );
}