import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Label } from "./ui/label";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Field } from "./FieldCard";

interface BookingConfirmationScreenProps {
  field: Field | null;
  onBack: () => void;
  onConfirmBooking: () => void;
}

export function BookingConfirmationScreen({ field, onBack, onConfirmBooking }: BookingConfirmationScreenProps) {
  const [paymentMethod, setPaymentMethod] = useState('card');
  
  if (!field) return null;

  const sportIcons = {
    football: '⚽',
    basketball: '🏀',
    tennis: '🎾'
  };

  // Mock booking details
  const bookingDetails = {
    date: 'Today, Oct 6',
    time: '3:00 PM - 4:00 PM',
    duration: '1 hour',
    price: field.pricePerHour,
    tax: Math.round(field.pricePerHour * 0.1),
    total: field.pricePerHour + Math.round(field.pricePerHour * 0.1)
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-500 to-blue-500 px-6 pt-12 pb-6">
        <div className="flex items-center space-x-4">
          <button
            onClick={onBack}
            className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center"
          >
            <span className="text-white">←</span>
          </button>
          <div>
            <h1 className="text-white text-xl font-bold">Booking Summary</h1>
            <p className="text-emerald-100">Review your booking details</p>
          </div>
        </div>
      </div>

      <div className="px-6 py-6 space-y-6">
        {/* Field Summary */}
        <Card className="border-0 shadow-lg">
          <CardContent className="p-4">
            <div className="flex space-x-4">
              <ImageWithFallback
                src={field.image}
                alt={field.name}
                className="w-20 h-20 object-cover rounded-xl"
              />
              <div className="flex-1 space-y-2">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-gray-900">{field.name}</h3>
                    <p className="text-sm text-gray-600">{field.location}</p>
                  </div>
                  <Badge className="bg-emerald-100 text-emerald-700 border-0">
                    <span className="mr-1">{sportIcons[field.sport]}</span>
                    {field.sport.charAt(0).toUpperCase() + field.sport.slice(1)}
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Booking Details */}
        <Card className="border-0 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Booking Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Date</span>
              <span className="font-medium text-gray-900">{bookingDetails.date}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Time</span>
              <span className="font-medium text-gray-900">{bookingDetails.time}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Duration</span>
              <span className="font-medium text-gray-900">{bookingDetails.duration}</span>
            </div>
            <div className="border-t pt-3 mt-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Field rental</span>
                <span className="font-medium text-gray-900">${bookingDetails.price}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Tax & fees</span>
                <span className="font-medium text-gray-900">${bookingDetails.tax}</span>
              </div>
              <div className="flex justify-between text-lg font-bold text-gray-900 border-t pt-2 mt-2">
                <span>Total</span>
                <span className="text-emerald-600">${bookingDetails.total}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Payment Method */}
        <Card className="border-0 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Payment Method</CardTitle>
          </CardHeader>
          <CardContent>
            <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-3">
              <div className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:border-emerald-300 transition-colors">
                <RadioGroupItem value="card" id="card" />
                <Label htmlFor="card" className="flex-1 cursor-pointer">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                      <span className="text-blue-600">💳</span>
                    </div>
                    <div>
                      <div className="font-medium">Credit/Debit Card</div>
                      <div className="text-sm text-gray-600">Visa, Mastercard, Amex</div>
                    </div>
                  </div>
                </Label>
              </div>
              
              <div className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:border-emerald-300 transition-colors">
                <RadioGroupItem value="paypal" id="paypal" />
                <Label htmlFor="paypal" className="flex-1 cursor-pointer">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                      <span className="text-blue-600">🏦</span>
                    </div>
                    <div>
                      <div className="font-medium">PayPal</div>
                      <div className="text-sm text-gray-600">Pay with your PayPal account</div>
                    </div>
                  </div>
                </Label>
              </div>
              
              <div className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:border-emerald-300 transition-colors">
                <RadioGroupItem value="cash" id="cash" />
                <Label htmlFor="cash" className="flex-1 cursor-pointer">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                      <span className="text-green-600">💵</span>
                    </div>
                    <div>
                      <div className="font-medium">Pay at Venue</div>
                      <div className="text-sm text-gray-600">Cash or card on-site</div>
                    </div>
                  </div>
                </Label>
              </div>
            </RadioGroup>
          </CardContent>
        </Card>

        {/* Cancellation Policy */}
        <Card className="border-0 shadow-lg bg-blue-50">
          <CardContent className="p-4">
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-white text-sm">ℹ️</span>
              </div>
              <div className="text-sm">
                <div className="font-medium text-blue-900 mb-1">Cancellation Policy</div>
                <p className="text-blue-700">
                  Free cancellation up to 2 hours before your booking time. 
                  Late cancellations may incur a fee.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Confirm Button */}
        <div className="sticky bottom-6 pt-4">
          <Button
            onClick={onConfirmBooking}
            className="w-full h-14 bg-gradient-to-r from-emerald-500 to-blue-500 hover:from-emerald-600 hover:to-blue-600 rounded-xl shadow-lg"
          >
            Confirm Booking • ${bookingDetails.total}
          </Button>
        </div>
      </div>
    </div>
  );
}