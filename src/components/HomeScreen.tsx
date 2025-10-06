import { useState } from "react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import { FieldCard, Field } from "./FieldCard";

interface HomeScreenProps {
  onFieldSelect: (field: Field) => void;
  onBookField: (field: Field) => void;
}

export function HomeScreen({ onFieldSelect, onBookField }: HomeScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  
  // Mock data for nearby football fields
  const mockFields: Field[] = [
    {
      id: '1',
      name: 'Central Park Football Field',
      sport: 'football',
      rating: 4,
      pricePerHour: 25,
      image: 'https://images.unsplash.com/photo-1635272340267-84d197fe6ded?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb290YmFsbCUyMHNvY2NlciUyMGZpZWxkJTIwZ3JlZW4lMjBncmFzc3xlbnwxfHx8fDE3NTk3NTA5MzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      location: 'Central Park, NY',
      distance: '0.5 mi'
    },
    {
      id: '2',
      name: 'Elite Sports Complex',
      sport: 'football',
      rating: 5,
      pricePerHour: 35,
      image: 'https://images.unsplash.com/photo-1723231462004-069caa209740?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjBmaWVsZCUyMGFlcmlhbCUyMHZpZXd8ZW58MXx8fHwxNTk3NTA5MzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      location: 'West Side Athletics',
      distance: '1.2 mi'
    },
    {
      id: '3',
      name: 'Riverside Football Pitch',
      sport: 'football',
      rating: 4,
      pricePerHour: 28,
      image: 'https://images.unsplash.com/photo-1635272340267-84d197fe6ded?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb290YmFsbCUyMHNvY2NlciUyMGZpZWxkJTIwZ3JlZW4lMjBncmFzc3xlbnwxfHx8fDE3NTk3NTA5MzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      location: 'Riverside Park',
      distance: '2.1 mi'
    },
    {
      id: '4',
      name: 'Champions Football Ground',
      sport: 'football',
      rating: 5,
      pricePerHour: 32,
      image: 'https://images.unsplash.com/photo-1723231462004-069caa209740?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjBmaWVsZCUyMGFlcmlhbCUyMHZpZXd8ZW58MXx8fHwxNTk3NTA5MzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      location: 'Downtown Sports Hub',
      distance: '2.8 mi'
    }
  ];

  const filteredFields = mockFields.filter(field => {
    const matchesSearch = field.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         field.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-500 to-blue-500 px-6 pt-12 pb-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-white text-2xl font-bold">Find Fields</h1>
              <p className="text-emerald-100">Book your perfect sports venue</p>
            </div>
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              <span className="text-white">📍</span>
            </div>
          </div>
          
          {/* Search Bar */}
          <div className="relative">
            <Input
              placeholder="Search by location or field name"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-12 pl-12 pr-4 rounded-xl border-0 bg-white/95 backdrop-blur-sm shadow-lg"
            />
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
              🔍
            </div>
          </div>
        </div>
      </div>

      {/* Sport Header */}
      <div className="px-6 py-4 bg-white border-b border-gray-100">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
            <span className="text-emerald-600 text-lg">⚽</span>
          </div>
          <div>
            <h2 className="font-semibold text-gray-900">Football Fields</h2>
            <p className="text-sm text-gray-600">Find the perfect pitch for your game</p>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="px-6 py-4 bg-white border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-gray-900 font-medium">{filteredFields.length} football fields available</span>
            <span className="text-gray-500 text-sm ml-2">near you</span>
          </div>
          <Button variant="ghost" className="text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50">
            <span className="mr-1">⚙️</span>
            Filters
          </Button>
        </div>
      </div>

      {/* Fields List */}
      <ScrollArea className="flex-1">
        <div className="px-6 py-4 space-y-4">
          {filteredFields.map((field) => (
            <FieldCard
              key={field.id}
              field={field}
              onBook={onBookField}
              onViewDetails={onFieldSelect}
            />
          ))}
          
          {filteredFields.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No football fields found</h3>
              <p className="text-gray-600">Try adjusting your search terms</p>
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}