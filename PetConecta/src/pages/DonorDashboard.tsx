import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { ArrowLeft, Plus, Upload, PawPrint } from "lucide-react";
import { toast } from "sonner@2.0.3";

export function DonorDashboard() {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [petName, setPetName] = useState("");
  const [petAge, setPetAge] = useState("");
  const [petGender, setPetGender] = useState("");
  const [petSpecies, setPetSpecies] = useState("");
  const [petBreed, setPetBreed] = useState("");
  const [petSize, setPetSize] = useState("");
  const [petLocation, setPetLocation] = useState("");
  const [petDescription, setPetDescription] = useState("");
  const [petHealthStatus, setPetHealthStatus] = useState("");

  if (!isAuthenticated || user?.type !== "donor") {
    return (
      <main className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center space-y-4 p-8">
          <PawPrint className="w-16 h-16 mx-auto text-muted-foreground" />
          <h2>Acesso Restrito</h2>
          <p className="text-muted-foreground">
            Você precisa estar logado como doador para acessar esta página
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // UC009 - Manter Pet (Cadastrar)
    toast.success("Pet cadastrado com sucesso!");
    // Limpar formulário
    setPetName("");
    setPetAge("");
    setPetGender("");
    setPetSpecies("");
    setPetBreed("");
    setPetSize("");
    setPetLocation("");
    setPetDescription("");
    setPetHealthStatus("");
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
          <div>
            <h1>Painel do Doador</h1>
            <p className="text-muted-foreground">
              Gerencie seus pets cadastrados para adoção
            </p>
          </div>
        </div>
      </section>

      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Formulário de Cadastro - UC009 */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Plus className="w-5 h-5" />
                    Cadastrar Novo Pet
                  </CardTitle>
                  <CardDescription>
                    Preencha as informações do pet para disponibilizá-lo para adoção
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Informações Básicas */}
                    <div className="space-y-4">
                      <h3>Informações Básicas</h3>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="pet-name">Nome do Pet *</Label>
                          <Input
                            id="pet-name"
                            value={petName}
                            onChange={(e) => setPetName(e.target.value)}
                            placeholder="Ex: Thor"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="pet-age">Idade *</Label>
                          <Input
                            id="pet-age"
                            value={petAge}
                            onChange={(e) => setPetAge(e.target.value)}
                            placeholder="Ex: 2 anos"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="pet-species">Espécie *</Label>
                          <Select value={petSpecies} onValueChange={setPetSpecies} required>
                            <SelectTrigger id="pet-species">
                              <SelectValue placeholder="Selecione" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Cachorro">Cachorro</SelectItem>
                              <SelectItem value="Gato">Gato</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="pet-gender">Sexo *</Label>
                          <Select value={petGender} onValueChange={setPetGender} required>
                            <SelectTrigger id="pet-gender">
                              <SelectValue placeholder="Selecione" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Macho">Macho</SelectItem>
                              <SelectItem value="Fêmea">Fêmea</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="pet-breed">Raça</Label>
                          <Input
                            id="pet-breed"
                            value={petBreed}
                            onChange={(e) => setPetBreed(e.target.value)}
                            placeholder="Ex: Golden Retriever"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="pet-size">Porte *</Label>
                          <Select value={petSize} onValueChange={setPetSize} required>
                            <SelectTrigger id="pet-size">
                              <SelectValue placeholder="Selecione" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Pequeno">Pequeno</SelectItem>
                              <SelectItem value="Médio">Médio</SelectItem>
                              <SelectItem value="Grande">Grande</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>

                    {/* Localização */}
                    <div className="space-y-2">
                      <Label htmlFor="pet-location">Localização *</Label>
                      <Input
                        id="pet-location"
                        value={petLocation}
                        onChange={(e) => setPetLocation(e.target.value)}
                        placeholder="Ex: São Paulo, SP"
                        required
                      />
                    </div>

                    {/* UC011 - Descrever Pet */}
                    <div className="space-y-2">
                      <Label htmlFor="pet-description">Descrição do Pet</Label>
                      <Textarea
                        id="pet-description"
                        value={petDescription}
                        onChange={(e) => setPetDescription(e.target.value)}
                        placeholder="Conte sobre a personalidade, comportamento e características do pet..."
                        rows={4}
                      />
                      <p className="text-xs text-muted-foreground">
                        Descreva o temperamento, afinidade com crianças/outros animais, necessidades especiais, etc.
                      </p>
                    </div>

                    {/* Estado de Saúde */}
                    <div className="space-y-2">
                      <Label htmlFor="pet-health">Estado de Saúde</Label>
                      <Textarea
                        id="pet-health"
                        value={petHealthStatus}
                        onChange={(e) => setPetHealthStatus(e.target.value)}
                        placeholder="Informações sobre vacinação, castração, histórico de saúde..."
                        rows={2}
                      />
                    </div>

                    {/* UC010 - Adicionar Fotos */}
                    <div className="space-y-2">
                      <Label htmlFor="pet-photos">Fotos do Pet</Label>
                      <div className="border-2 border-dashed rounded-lg p-8 text-center hover:bg-slate-50 transition-colors cursor-pointer">
                        <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                        <p className="text-sm text-muted-foreground mb-1">
                          Clique para adicionar fotos ou arraste aqui
                        </p>
                        <p className="text-xs text-muted-foreground">
                          PNG, JPG até 5MB (máximo 5 fotos)
                        </p>
                      </div>
                    </div>

                    <Button type="submit" className="w-full">
                      <Plus className="w-4 h-4 mr-2" />
                      Cadastrar Pet
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar com Informações */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Seus Pets Cadastrados</CardTitle>
                  <CardDescription>
                    Pets que você cadastrou para adoção
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8">
                    <PawPrint className="w-12 h-12 mx-auto mb-3 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">
                      Nenhum pet cadastrado ainda
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Dicas</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm text-muted-foreground">
                  <p>• Seja detalhado na descrição do pet</p>
                  <p>• Adicione fotos de qualidade</p>
                  <p>• Informe sobre vacinação e castração</p>
                  <p>• Mencione o temperamento do animal</p>
                  <p>• Seja honesto sobre necessidades especiais</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
