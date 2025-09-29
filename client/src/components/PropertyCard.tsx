import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Heart, MapPin, Star } from "lucide-react";
import { Property } from "@shared/schema";
import { useState } from "react";

interface PropertyCardProps {
  property: Property;
  onSelect?: (property: Property) => void;
  onFavorite?: (propertyId: string) => void;
  isFavorited?: boolean;
  showPrice?: boolean;
}

export default function PropertyCard({
  property,
  onSelect,
  onFavorite,
  isFavorited = false,
  showPrice = true,
}: PropertyCardProps) {
  const [imageError, setImageError] = useState(false);
  
  const handleImageError = () => {
    setImageError(true);
  };

  const handleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    onFavorite?.(property.id);
    console.log('Favorite toggled for property:', property.id);
  };

  const handleSelect = () => {
    onSelect?.(property);
    console.log('Property selected:', property.id);
  };

  return (
    <Card className="overflow-hidden hover-elevate cursor-pointer" onClick={handleSelect} data-testid={`card-property-${property.id}`}>
      <div className="relative aspect-[3/2] overflow-hidden">
        {!imageError && property.images[0] ? (
          <img
            src={property.images[0]}
            alt={property.title}
            className="w-full h-full object-cover"
            onError={handleImageError}
            data-testid={`img-property-${property.id}`}
          />
        ) : (
          <div className="w-full h-full bg-muted flex items-center justify-center">
            <MapPin className="w-8 h-8 text-muted-foreground" />
          </div>
        )}
        
        {/* Favorite button */}
        <Button
          size="icon"
          variant="secondary"
          className="absolute top-3 right-3 w-8 h-8"
          onClick={handleFavorite}
          data-testid={`button-favorite-${property.id}`}
        >
          <Heart 
            className={`w-4 h-4 ${
              isFavorited ? "fill-red-500 text-red-500" : "text-muted-foreground"
            }`}
          />
        </Button>

        {/* Price overlay */}
        {showPrice && (
          <div className="absolute bottom-3 left-3">
            <Badge variant="secondary" className="bg-white/90 text-black font-semibold">
              ${property.price}/{property.priceType}
            </Badge>
          </div>
        )}
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <h3 className="font-semibold text-foreground truncate" data-testid={`text-title-${property.id}`}>
              {property.title}
            </h3>
            <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
              <MapPin className="w-3 h-3" />
              <span className="truncate" data-testid={`text-location-${property.id}`}>
                {property.location.city}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1 ml-2">
            <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium">4.8</span>
          </div>
        </div>

        <p className="text-sm text-muted-foreground line-clamp-2 mb-3" data-testid={`text-description-${property.id}`}>
          {property.description}
        </p>

        <div className="flex flex-wrap gap-1">
          {property.amenities.slice(0, 3).map((amenity) => (
            <Badge key={amenity} variant="outline" className="text-xs">
              {amenity}
            </Badge>
          ))}
          {property.amenities.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{property.amenities.length - 3} more
            </Badge>
          )}
        </div>
      </div>
    </Card>
  );
}