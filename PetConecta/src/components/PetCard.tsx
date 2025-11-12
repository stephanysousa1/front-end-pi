import { Card, CardContent, CardFooter } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { MapPin, Heart } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useFavorites } from "../contexts/FavoritesContext";
import { useAuth } from "../contexts/AuthContext";

interface PetCardProps {
  id: number;
  name: string;
  age: string;
  gender: string;
  location: string;
  image: string;
  species: string;
  onViewDetails?: () => void;
}

export function PetCard({ id, name, age, gender, location, image, species, onViewDetails }: PetCardProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const { user } = useAuth();

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative">
        <ImageWithFallback
          src={image}
          alt={name}
          className="w-full h-64 object-cover"
        />
        <Badge className="absolute top-3 right-3 bg-secondary text-secondary-foreground">
          {species}
        </Badge>
        {/* Botão de Favoritar - UC001 */}
        {user?.type === "adopter" && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleFavorite(id);
            }}
            className="absolute top-3 left-3 bg-white/90 hover:bg-white rounded-full p-2 transition-colors"
            aria-label={isFavorite(id) ? "Remover dos favoritos" : "Adicionar aos favoritos"}
          >
            <Heart
              className={`w-5 h-5 ${
                isFavorite(id) ? "fill-red-500 text-red-500" : "text-gray-600"
              }`}
            />
          </button>
        )}
      </div>
      <CardContent className="p-4 space-y-2">
        <h3>{name}</h3>
        <div className="flex gap-2 flex-wrap">
          <Badge variant="outline">{age}</Badge>
          <Badge variant="outline">{gender}</Badge>
        </div>
        <div className="flex items-center gap-1 text-sm text-muted-foreground">
          <MapPin className="w-4 h-4" />
          {location}
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button
          onClick={onViewDetails}
          className="w-full bg-primary hover:bg-primary/90"
        >
          Conhecer {name}
        </Button>
      </CardFooter>
    </Card>
  );
}
