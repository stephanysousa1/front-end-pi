import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { MapPin, Heart, MessageCircle, Calendar, Info } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useFavorites } from "../contexts/FavoritesContext";
import { useAuth } from "../contexts/AuthContext";
import { toast } from "sonner@2.0.3";

export interface Pet {
  id: number;
  name: string;
  age: string;
  gender: string;
  location: string;
  species: string;
  image: string;
  size?: string;
  breed?: string;
  description?: string;
  healthStatus?: string;
}

interface PetDetailsDialogProps {
  pet: Pet | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function PetDetailsDialog({ pet, open, onOpenChange }: PetDetailsDialogProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const { isAuthenticated, user } = useAuth();

  if (!pet) return null;

  const handleAdoptionRequest = () => {
    // UC006 - Solicitar Adoção
    if (!isAuthenticated || user?.type !== "adopter") {
      toast.error("Você precisa estar logado como adotante para solicitar adoção");
      return;
    }

    // Simular registro de solicitação (UC006 - Fluxo Básico passo 3)
    toast.success(`Solicitação de adoção para ${pet.name} enviada com sucesso!`);
  };

  const handleWhatsAppContact = () => {
    // UC006 - Extensão - Contato via WhatsApp
    if (!isAuthenticated || user?.type !== "adopter") {
      toast.error("Você precisa estar logado como adotante");
      return;
    }

    const message = `Olá! Tenho interesse em adotar o(a) ${pet.name}.`;
    const phoneNumber = "5511999999999"; // Mock - número do responsável
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
    toast.success("Redirecionando para WhatsApp...");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            Conheça {pet.name}
          </DialogTitle>
          <DialogDescription>
            Veja todas as informações sobre este pet disponível para adoção
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Imagem do Pet */}
          <div className="relative rounded-lg overflow-hidden">
            <ImageWithFallback
              src={pet.image}
              alt={pet.name}
              className="w-full h-80 object-cover"
            />
            <Badge className="absolute top-3 right-3 bg-secondary text-secondary-foreground">
              {pet.species}
            </Badge>
          </div>

          {/* Informações Básicas */}
          <div className="space-y-3">
            <h3 className="flex items-center gap-2">
              <Info className="w-5 h-5 text-primary" />
              Informações
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Idade</p>
                <Badge variant="outline">{pet.age}</Badge>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Sexo</p>
                <Badge variant="outline">{pet.gender}</Badge>
              </div>
              {pet.size && (
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Porte</p>
                  <Badge variant="outline">{pet.size}</Badge>
                </div>
              )}
              {pet.breed && (
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Raça</p>
                  <Badge variant="outline">{pet.breed}</Badge>
                </div>
              )}
            </div>

            {/* Localização */}
            <div className="flex items-center gap-2 text-muted-foreground pt-2">
              <MapPin className="w-4 h-4" />
              <span className="text-sm">{pet.location}</span>
            </div>
          </div>

          {/* Descrição - UC011 */}
          {pet.description && (
            <div className="space-y-2">
              <h3>Sobre {pet.name}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {pet.description}
              </p>
            </div>
          )}

          {/* Estado de Saúde */}
          {pet.healthStatus && (
            <div className="space-y-2">
              <h3>Estado de Saúde</h3>
              <p className="text-muted-foreground text-sm">
                {pet.healthStatus}
              </p>
            </div>
          )}

          {/* Ações */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Button
              onClick={handleAdoptionRequest}
              className="flex-1 bg-primary hover:bg-primary/90"
            >
              <Heart className="w-4 h-4 mr-2" />
              Solicitar Adoção
            </Button>
            <Button
              onClick={() => toggleFavorite(pet.id)}
              variant={isFavorite(pet.id) ? "default" : "outline"}
              className={isFavorite(pet.id) ? "bg-secondary hover:bg-secondary/90" : ""}
            >
              <Heart
                className={`w-4 h-4 mr-2 ${isFavorite(pet.id) ? "fill-current" : ""}`}
              />
              {isFavorite(pet.id) ? "Favoritado" : "Favoritar"}
            </Button>
            <Button
              onClick={handleWhatsAppContact}
              variant="outline"
              className="border-green-600 text-green-600 hover:bg-green-50"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              WhatsApp
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
