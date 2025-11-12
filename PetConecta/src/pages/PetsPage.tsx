import { useState, useMemo } from "react";
import { PetCard } from "../components/PetCard";
import { PetDetailsDialog, Pet } from "../components/PetDetailsDialog";
import { PetFilters, FilterOptions } from "../components/PetFilters";
import { Button } from "../components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

export function PetsPage() {
  const navigate = useNavigate();
  const [selectedPet, setSelectedPet] = useState<Pet | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [filters, setFilters] = useState<FilterOptions>({
    species: "",
    gender: "",
    location: "",
  });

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
      description: "Thor é um cachorro muito carinhoso e brincalhão. Adora crianças e se dá bem com outros animais. Está com todas as vacinas em dia e é castrado. Precisa de espaço para brincar e gastar energia.",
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
      description: "Luna é uma gatinha tranquila e independente. Gosta de carinho mas no tempo dela. É muito curiosa e adora explorar. Ideal para apartamentos.",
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
      description: "Max é um filhote cheio de energia! Muito brincalhão e sociável. Está aprendendo comandos básicos e é muito inteligente. Precisa de uma família ativa.",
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
      description: "Mia é uma gatinha muito dócil e carinhosa. Adora colo e ronronar. É perfeita para quem procura um companheiro tranquilo e amoroso.",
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
      description: "Bob é calmo e educado. Já é adulto e tem um comportamento muito equilibrado. Ótimo para famílias com crianças e idosos. É obediente e companheiro.",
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
      description: "Nina é uma cachorrinha muito amorosa. Foi resgatada das ruas e busca um lar definitivo. É grata e carinhosa com quem cuida dela. Ótima companheira.",
      healthStatus: "Saudável, vacinada e castrada",
      image: "https://images.unsplash.com/photo-1703720030633-34bbdcc6abc0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjByZXNjdWV8ZW58MXx8fHwxNzYxMTUxNjk5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
  ];

  // UC005 - Filtrar Pet
  const filteredPets = useMemo(() => {
    return allPets.filter((pet) => {
      if (filters.species && pet.species !== filters.species) return false;
      if (filters.gender && pet.gender !== filters.gender) return false;
      if (filters.location && pet.location !== filters.location) return false;
      return true;
    });
  }, [filters]);

  const handleViewPetDetails = (pet: Pet) => {
    setSelectedPet(pet);
    setDetailsOpen(true);
  };

  const handleClearFilters = () => {
    setFilters({ species: "", gender: "", location: "" });
  };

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
          <div className="space-y-2">
            <h1>Pets Disponíveis para Adoção</h1>
            <p className="text-muted-foreground max-w-2xl">
              Encontre seu novo melhor amigo entre os pets que estão esperando por um lar cheio de amor
            </p>
          </div>
        </div>
      </section>

      <section className="py-8">
        <div className="container mx-auto px-4">
          {/* UC005 - Filtros */}
          <div className="mb-8">
            <PetFilters
              filters={filters}
              onFilterChange={setFilters}
              onClearFilters={handleClearFilters}
            />
          </div>

          {filteredPets.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-lg">
              <p className="text-muted-foreground mb-4">
                Nenhum pet encontrado com os filtros selecionados.
              </p>
              <Button onClick={handleClearFilters} variant="outline">
                Limpar filtros
              </Button>
            </div>
          ) : (
            <>
              <div className="mb-4 text-muted-foreground">
                {filteredPets.length} {filteredPets.length === 1 ? "pet encontrado" : "pets encontrados"}
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPets.map((pet) => (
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
