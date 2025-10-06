import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Switch } from "./ui/switch";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

interface ProfileScreenProps {
  onBack: () => void;
  onLogout: () => void;
}

export function ProfileScreen({ onBack, onLogout }: ProfileScreenProps) {
  const userData = {
    name: 'Alex Johnson',
    email: 'alex.johnson@email.com',
    phone: '+1 (555) 123-4567',
    joinedDate: 'March 2024',
    totalBookings: 12,
    favoriteSport: 'Football'
  };

  const menuItems = [
    {
      icon: '👤',
      title: 'Edit Profile',
      subtitle: 'Update your personal information',
      action: () => console.log('Edit profile')
    },
    {
      icon: '🏆',
      title: 'My Reviews',
      subtitle: 'View and manage your reviews',
      action: () => console.log('My reviews')
    },
    {
      icon: '❤️',
      title: 'Favorite Fields',
      subtitle: 'Your saved sports venues',
      action: () => console.log('Favorites')
    },
    {
      icon: '🎯',
      title: 'Booking Preferences',
      subtitle: 'Set default filters and preferences',
      action: () => console.log('Preferences')
    },
    {
      icon: '💳',
      title: 'Payment Methods',
      subtitle: 'Manage your payment options',
      action: () => console.log('Payment methods')
    },
    {
      icon: '🔔',
      title: 'Notifications',
      subtitle: 'Manage notification settings',
      action: () => console.log('Notifications')
    },
    {
      icon: '❓',
      title: 'Help & Support',
      subtitle: 'Get help and contact support',
      action: () => console.log('Help')
    },
    {
      icon: '📋',
      title: 'Terms & Privacy',
      subtitle: 'Legal information and policies',
      action: () => console.log('Terms')
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-500 to-blue-500 px-6 pt-12 pb-8">
        <div className="flex items-center space-x-4 mb-6">
          <button
            onClick={onBack}
            className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center"
          >
            <span className="text-white">←</span>
          </button>
          <div>
            <h1 className="text-white text-xl font-bold">Profile</h1>
            <p className="text-emerald-100">Manage your account</p>
          </div>
        </div>

        {/* User Info */}
        <Card className="border-0 shadow-lg bg-white/95 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-start space-x-4">
              <Avatar className="w-16 h-16 border-4 border-white shadow-md">
                <AvatarImage src="" alt={userData.name} />
                <AvatarFallback className="bg-gradient-to-br from-emerald-500 to-blue-500 text-white text-lg font-bold">
                  {userData.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-lg font-bold text-gray-900">{userData.name}</h2>
                    <p className="text-gray-600">{userData.email}</p>
                    <p className="text-sm text-gray-500">Member since {userData.joinedDate}</p>
                  </div>
                  <Button variant="outline" className="text-emerald-600 border-emerald-200 hover:bg-emerald-50">
                    Edit
                  </Button>
                </div>
              </div>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mt-6 pt-4 border-t border-gray-100">
              <div className="text-center">
                <div className="text-2xl font-bold text-emerald-600">{userData.totalBookings}</div>
                <div className="text-sm text-gray-600">Total Bookings</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">⚽</div>
                <div className="text-sm text-gray-600">Favorite Sport</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Menu Items */}
      <div className="px-6 py-6 space-y-3">
        {menuItems.map((item, index) => (
          <Card key={index} className="border-0 shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-0">
              <button
                onClick={item.action}
                className="w-full p-4 text-left flex items-center space-x-4 hover:bg-gray-50 rounded-lg transition-colors"
              >
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-lg">
                  {item.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.subtitle}</p>
                </div>
                <span className="text-gray-400">→</span>
              </button>
            </CardContent>
          </Card>
        ))}

        {/* Quick Settings */}
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4 space-y-4">
            <h3 className="font-semibold text-gray-900">Quick Settings</h3>
            
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-gray-900">Push Notifications</div>
                <div className="text-sm text-gray-600">Get booking reminders and updates</div>
              </div>
              <Switch defaultChecked />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-gray-900">Email Notifications</div>
                <div className="text-sm text-gray-600">Receive booking confirmations via email</div>
              </div>
              <Switch defaultChecked />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-gray-900">Location Services</div>
                <div className="text-sm text-gray-600">Find nearby fields automatically</div>
              </div>
              <Switch defaultChecked />
            </div>
          </CardContent>
        </Card>

        {/* App Info */}
        <Card className="border-0 shadow-sm bg-gray-100">
          <CardContent className="p-4 text-center space-y-2">
            <div className="w-12 h-12 mx-auto bg-gradient-to-br from-emerald-500 to-blue-500 rounded-2xl flex items-center justify-center">
              <span className="text-white text-lg">⚽</span>
            </div>
            <h3 className="font-bold text-gray-900">PlayGround</h3>
            <p className="text-sm text-gray-600">Version 1.0.0</p>
          </CardContent>
        </Card>

        {/* Logout Button */}
        <div className="pt-4">
          <Button
            onClick={onLogout}
            variant="outline"
            className="w-full h-12 border-red-200 text-red-600 hover:bg-red-50 hover:border-red-300 rounded-xl"
          >
            <span className="mr-2">🚪</span>
            Logout
          </Button>
        </div>
      </div>
    </div>
  );
}