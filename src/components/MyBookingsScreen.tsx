import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface Booking {
  id: string;
  fieldName: string;
  fieldImage: string;
  sport: 'football';
  location: string;
  date: string;
  time: string;
  price: number;
  status: 'confirmed' | 'pending' | 'completed' | 'cancelled';
}

interface MyBookingsScreenProps {
  onBack: () => void;
}

export function MyBookingsScreen({ onBack }: MyBookingsScreenProps) {
  const [activeTab, setActiveTab] = useState('upcoming');

  const sportIcons = {
    football: '⚽'
  };

  const statusColors = {
    confirmed: 'bg-emerald-100 text-emerald-700',
    pending: 'bg-yellow-100 text-yellow-700',
    completed: 'bg-blue-100 text-blue-700',
    cancelled: 'bg-gray-100 text-gray-700'
  };

  // Mock bookings data
  const upcomingBookings: Booking[] = [
    {
      id: '1',
      fieldName: 'Central Park Football Field',
      fieldImage: 'https://images.unsplash.com/photo-1635272340267-84d197fe6ded?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb290YmFsbCUyMHNvY2NlciUyMGZpZWxkJTIwZ3JlZW4lMjBncmFzc3xlbnwxfHx8fDE3NTk3NTA5MzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      sport: 'football',
      location: 'Central Park, NY',
      date: 'Today',
      time: '3:00 PM - 4:00 PM',
      price: 25,
      status: 'confirmed'
    },
    {
      id: '2',
      fieldName: 'Elite Sports Complex',
      fieldImage: 'https://images.unsplash.com/photo-1723231462004-069caa209740?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjBmaWVsZCUyMGFlcmlhbCUyMHZpZXd8ZW58MXx8fHwxNTk3NTA5MzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      sport: 'football',
      location: 'West Side Athletics',
      date: 'Tomorrow',
      time: '6:00 PM - 7:00 PM',
      price: 35,
      status: 'pending'
    },
    {
      id: '3',
      fieldName: 'Riverside Football Pitch',
      fieldImage: 'https://images.unsplash.com/photo-1635272340267-84d197fe6ded?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb290YmFsbCUyMHNvY2NlciUyMGZpZWxkJTIwZ3JlZW4lMjBncmFzc3xlbnwxfHx8fDE3NTk3NTA5MzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      sport: 'football',
      location: 'Riverside Park',
      date: 'Oct 8',
      time: '10:00 AM - 11:00 AM',
      price: 28,
      status: 'confirmed'
    }
  ];

  const pastBookings: Booking[] = [
    {
      id: '4',
      fieldName: 'Champions Football Ground',
      fieldImage: 'https://images.unsplash.com/photo-1723231462004-069caa209740?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjBmaWVsZCUyMGFlcmlhbCUyMHZpZXd8ZW58MXx8fHwxNTk3NTA5MzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      sport: 'football',
      location: 'Downtown Sports Hub',
      date: 'Oct 4',
      time: '2:00 PM - 3:00 PM',
      price: 32,
      status: 'completed'
    },
    {
      id: '5',
      fieldName: 'Metro Football Stadium',
      fieldImage: 'https://images.unsplash.com/photo-1635272340267-84d197fe6ded?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb290YmFsbCUyMHNvY2NlciUyMGZpZWxkJTIwZ3JlZW4lMjBncmFzc3xlbnwxfHx8fDE3NTk3NTA5MzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      sport: 'football',
      location: 'Metro Sports Complex',
      date: 'Sep 30',
      time: '7:00 PM - 8:00 PM',
      price: 30,
      status: 'cancelled'
    }
  ];

  const BookingCard = ({ booking }: { booking: Booking }) => (
    <Card className="border-0 shadow-md hover:shadow-lg transition-shadow">
      <CardContent className="p-0">
        <div className="flex">
          <ImageWithFallback
            src={booking.fieldImage}
            alt={booking.fieldName}
            className="w-24 h-24 object-cover rounded-l-lg"
          />
          <div className="flex-1 p-4 space-y-2">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-semibold text-gray-900">{booking.fieldName}</h3>
                <p className="text-sm text-gray-600 flex items-center">
                  <span className="mr-1">{sportIcons[booking.sport]}</span>
                  {booking.location}
                </p>
              </div>
              <Badge className={`${statusColors[booking.status]} border-0 text-xs`}>
                {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
              </Badge>
            </div>
            
            <div className="flex items-center justify-between text-sm">
              <div className="text-gray-600">
                <span className="mr-3">📅 {booking.date}</span>
                <span>🕐 {booking.time}</span>
              </div>
              <span className="font-bold text-emerald-600">${booking.price}</span>
            </div>
            
            {booking.status === 'confirmed' && activeTab === 'upcoming' && (
              <div className="flex space-x-2 pt-1">
                <Button variant="outline" size="sm" className="text-xs px-3 py-1 h-7">
                  Reschedule
                </Button>
                <Button variant="outline" size="sm" className="text-xs px-3 py-1 h-7 text-red-600 border-red-200 hover:bg-red-50">
                  Cancel
                </Button>
              </div>
            )}
            
            {booking.status === 'completed' && (
              <Button variant="outline" size="sm" className="text-xs px-3 py-1 h-7 w-fit">
                Leave Review
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );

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
            <h1 className="text-white text-xl font-bold">My Bookings</h1>
            <p className="text-emerald-100">Manage your reservations</p>
          </div>
        </div>
      </div>

      <div className="px-6 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-white border border-gray-200 rounded-xl p-1 shadow-sm">
            <TabsTrigger 
              value="upcoming" 
              className="rounded-lg data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-500 data-[state=active]:to-blue-500 data-[state=active]:text-white"
            >
              Upcoming ({upcomingBookings.length})
            </TabsTrigger>
            <TabsTrigger 
              value="past"
              className="rounded-lg data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-500 data-[state=active]:to-blue-500 data-[state=active]:text-white"
            >
              Past ({pastBookings.length})
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="upcoming" className="mt-6 space-y-4">
            {upcomingBookings.length > 0 ? (
              upcomingBookings.map((booking) => (
                <BookingCard key={booking.id} booking={booking} />
              ))
            ) : (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">📅</div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No upcoming bookings</h3>
                <p className="text-gray-600 mb-4">Book your next football field to get started</p>
                <Button className="bg-gradient-to-r from-emerald-500 to-blue-500 hover:from-emerald-600 hover:to-blue-600">
                  Browse Fields
                </Button>
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="past" className="mt-6 space-y-4">
            {pastBookings.length > 0 ? (
              pastBookings.map((booking) => (
                <BookingCard key={booking.id} booking={booking} />
              ))
            ) : (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🏆</div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No past bookings</h3>
                <p className="text-gray-600">Your booking history will appear here</p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}