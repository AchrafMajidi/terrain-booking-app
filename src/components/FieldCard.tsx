import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export interface Field {
  id: string;
  name: string;
  sport: 'football';
  rating: number;
  pricePerHour: number;
  image: string;
  location: string;
  distance: string;
}

interface FieldCardProps {
  field: Field;
  onBook: (field: Field) => void;
  onViewDetails: (field: Field) => void;
}

const sportIcons = {
  football: '⚽'
};

const sportColors = {
  football: 'bg-emerald-100 text-emerald-700'
};

export function FieldCard({ field, onBook, onViewDetails }: FieldCardProps) {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={i < rating ? 'text-yellow-400' : 'text-gray-300'}>
        ★
      </span>
    ));
  };

  return (
    <Card 
      className="overflow-hidden shadow-lg border-0 hover:shadow-xl transition-shadow cursor-pointer"
      onClick={() => onViewDetails(field)}
    >
      <div className="relative">
        <ImageWithFallback
          src={field.image}
          alt={field.name}
          className="w-full h-40 object-cover"
        />
        <div className="absolute top-3 left-3">
          <Badge className={`${sportColors[field.sport]} border-0`}>
            <span className="mr-1">{sportIcons[field.sport]}</span>
            {field.sport.charAt(0).toUpperCase() + field.sport.slice(1)}
          </Badge>
        </div>
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-lg px-2 py-1">
          <span className="text-sm font-medium text-gray-800">{field.distance}</span>
        </div>
      </div>
      
      <CardContent className="p-4">
        <div className="space-y-3">
          <div>
            <h3 className="font-semibold text-gray-900">{field.name}</h3>
            <p className="text-sm text-gray-600">{field.location}</p>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="flex items-center">
                {renderStars(field.rating)}
              </div>
              <span className="text-sm text-gray-600">({field.rating})</span>
            </div>
            <div className="text-right">
              <span className="font-bold text-emerald-600">${field.pricePerHour}</span>
              <span className="text-sm text-gray-600">/hour</span>
            </div>
          </div>
          
          <Button 
            onClick={(e) => {
              e.stopPropagation();
              onBook(field);
            }}
            className="w-full bg-gradient-to-r from-emerald-500 to-blue-500 hover:from-emerald-600 hover:to-blue-600 rounded-lg shadow-md"
          >
            Book Now
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}