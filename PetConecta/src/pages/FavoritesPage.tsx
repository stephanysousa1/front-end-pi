import { useState } from "react";
import { useFavorites } from "../contexts/FavoritesContext";
import { useAuth } from "../contexts/AuthContext";
import { PetCard } from "../components/PetCard";
import { PetDetailsDialog, Pet } from "../components/PetDetailsDialog";
import { Button } from "../components/ui/button";
import { ArrowLeft, Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";

export function FavoritesPage() {
  const navigate = useNavigate();
  const { favorites } = useFavorites();
  const { isAuthenticated, user } = useAuth();
  const [selectedPet, setSelectedPet] = useState<Pet | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

  // Mock data - em produção viria de uma API
  const allPets: Pet[] = [
    {
      id: 1,
      name: "Thor",
      age: "2 anos",
      gender: "Macho",
      location: "São Paulo, SP",
      species: "Cachorro",
      size: "Grande",
      breed: "Golden Retriever",
      description: "Thor é um cachorro muito carinhoso e brincalhão.",
      healthStatus: "Saudável, vacinado e castrado",
      image: "https://images.unsplash.com/photo-1648799834307-97650bbf7298?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGRvZyUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MTEzNzg2NHww&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      id: 2,
      name: "Luna",
      age: "1 ano",
      gender: "Fêmea",
      location: "Rio de Janeiro, RJ",
      species: "Gato",
      size: "Pequeno",
      breed: "Siamês",
      description: "Luna é uma gatinha tranquila e independente.",
      healthStatus: "Saudável, vacinada e castrada",
      image: "https://images.unsplash.com/photo-1710997740246-75b30937dd6d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXRlJTIwY2F0JTIwcG9ydHJhaXR8ZW58MXx8fHwxNzYxMDk5OTE5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      id: 3,
      name: "Max",
      age: "6 meses",
      gender: "Macho",
      location: "Belo Horizonte, MG",
      species: "Cachorro",
      size: "Médio",
      breed: "Vira-lata",
      description: "Max é um filhote cheio de energia!",
      healthStatus: "Saudável e vacinado",
      image: "https://images.unsplash.com/photo-1643260218499-ffb487553b6d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwdXBweSUyMHBsYXlpbmd8ZW58MXx8fHwxNzYxMTQ4MDQ0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      id: 4,
      name: "Mia",
      age: "3 meses",
      gender: "Fêmea",
      location: "Curitiba, PR",
      species: "Gato",
      size: "Pequeno",
      breed: "Persa",
      description: "Mia é uma gatinha muito dócil e carinhosa.",
      healthStatus: "Saudável e vacinada",
      image: "https://images.unsplash.com/photo-1609854893786-d94a8a934644?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraXR0ZW4lMjBjdXRlfGVufDF8fHx8MTc2MTA3NTc1MHww&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      id: 5,
      name: "Bob",
      age: "4 anos",
      gender: "Macho",
      location: "Porto Alegre, RS",
      species: "Cachorro",
      size: "Médio",
      breed: "Beagle",
      description: "Bob é calmo e educado.",
      healthStatus: "Saudável, vacinado e castrado",
      image: "https://images.unsplash.com/photo-1415369629372-26f2fe60c467?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXQlMjBhZG9wdGlvbnxlbnwxfHx8fDE3NjExMjIyMjV8MA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      id: 6,
      name: "Nina",
      age: "5 anos",
      gender: "Fêmea",
      location: "Salvador, BA",
      species: "Cachorro",
      size: "Pequeno",
      breed: "Poodle",
      description: "Nina é uma cachorrinha muito amorosa.",
      healthStatus: "Saudável, vacinada e castrada",
      image: "https://images.unsplash.com/photo-1703720030633-34bbdcc6abc0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjByZXNjdWV8ZW58MXx8fHwxNzYxMTUxNjk5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
  ];

  const favoritePets = allPets.filter((pet) => favorites.includes(pet.id));

  const handleViewPetDetails = (pet: Pet) => {
    setSelectedPet(pet);
    setDetailsOpen(true);
  };

  if (!isAuthenticated || user?.type !== "adopter") {
    return (
      <main className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center space-y-4 p-8">
          <Heart className="w-16 h-16 mx-auto text-muted-foreground" />
          <h2>Acesso Restrito</h2>
          <p className="text-muted-foreground">
            Você precisa estar logado como adotante para ver seus favoritos
          </p>
          <div className="flex gap-4 justify-center pt-4">
            <Button onClick={() => navigate("/login")}>
              Fazer Login
            </Button>
            <Button variant="outline" onClick={() => navigate("/")}>
              Voltar ao Início
            </Button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="py-8 bg-white border-b">
        <div className="container mx-auto px-4">
          <Button
            variant="ghost"
            onClick={() => navigate("/")}
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>
          <div className="flex items-center gap-3">
            <Heart className="w-8 h-8 text-primary fill-primary" />
            <div>
              <h1>Meus Favoritos</h1>
              <p className="text-muted-foreground">
                Pets que você salvou para adoção futura
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-8">
        <div className="container mx-auto px-4">
          {favoritePets.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-lg">
              <Heart className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="mb-2">Nenhum favorito ainda</h3>
              <p className="text-muted-foreground mb-6">
                Comece a favoritar pets que você gostaria de adotar
              </p>
              <Button onClick={() => navigate("/pets")}>
                Ver Pets Disponíveis
              </Button>
            </div>
          ) : (
            <>
              <div className="mb-4 text-muted-foreground">
                {favoritePets.length} {favoritePets.length === 1 ? "pet favoritado" : "pets favoritados"}
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {favoritePets.map((pet) => (
                  <PetCard
                    key={pet.id}
                    {...pet}
                    onViewDetails={() => handleViewPetDetails(pet)}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <PetDetailsDialog
        pet={selectedPet}
        open={detailsOpen}
        onOpenChange={setDetailsOpen}
      />
    </main>
  );
}
