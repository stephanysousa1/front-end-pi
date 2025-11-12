import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Button } from "./ui/button";
import { Filter, X } from "lucide-react";

export interface FilterOptions {
  species: string;
  gender: string;
  location: string;
}

interface PetFiltersProps {
  filters: FilterOptions;
  onFilterChange: (filters: FilterOptions) => void;
  onClearFilters: () => void;
}

export function PetFilters({ filters, onFilterChange, onClearFilters }: PetFiltersProps) {
  const hasActiveFilters = filters.species || filters.gender || filters.location;

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-primary" />
          Filtrar Pets
        </h3>
        {hasActiveFilters && (
          <Button
            onClick={onClearFilters}
            variant="ghost"
            size="sm"
            className="text-muted-foreground hover:text-foreground"
          >
            <X className="w-4 h-4 mr-1" />
            Limpar
          </Button>
        )}
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {/* Filtro de Espécie */}
        <div className="space-y-2">
          <label className="text-sm">Espécie</label>
          <Select
            value={filters.species}
            onValueChange={(value) =>
              onFilterChange({ ...filters, species: value === "all" ? "" : value })
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Todas" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas</SelectItem>
              <SelectItem value="Cachorro">Cachorro</SelectItem>
              <SelectItem value="Gato">Gato</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Filtro de Sexo */}
        <div className="space-y-2">
          <label className="text-sm">Sexo</label>
          <Select
            value={filters.gender}
            onValueChange={(value) =>
              onFilterChange({ ...filters, gender: value === "all" ? "" : value })
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Todos" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos</SelectItem>
              <SelectItem value="Macho">Macho</SelectItem>
              <SelectItem value="Fêmea">Fêmea</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Filtro de Localização */}
        <div className="space-y-2">
          <label className="text-sm">Localização</label>
          <Select
            value={filters.location}
            onValueChange={(value) =>
              onFilterChange({ ...filters, location: value === "all" ? "" : value })
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Todas" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas</SelectItem>
              <SelectItem value="São Paulo, SP">São Paulo, SP</SelectItem>
              <SelectItem value="Rio de Janeiro, RJ">Rio de Janeiro, RJ</SelectItem>
              <SelectItem value="Belo Horizonte, MG">Belo Horizonte, MG</SelectItem>
              <SelectItem value="Curitiba, PR">Curitiba, PR</SelectItem>
              <SelectItem value="Porto Alegre, RS">Porto Alegre, RS</SelectItem>
              <SelectItem value="Salvador, BA">Salvador, BA</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}
