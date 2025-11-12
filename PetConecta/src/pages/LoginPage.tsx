import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Heart, Home, ArrowLeft } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

export function LoginPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("adopter");
  const [adopterEmail, setAdopterEmail] = useState("");
  const [adopterPassword, setAdopterPassword] = useState("");
  const [donorEmail, setDonorEmail] = useState("");
  const [donorPassword, setDonorPassword] = useState("");
  const { login } = useAuth();

  const handleAdopterLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    await login(adopterEmail, adopterPassword, "adopter");
    navigate("/");
  };

  const handleDonorLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    await login(donorEmail, donorPassword, "donor");
    navigate("/");
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-yellow-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Button
          variant="ghost"
          onClick={() => navigate("/")}
          className="mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Voltar
        </Button>

        <Card>
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="bg-primary rounded-full p-4">
                <Heart className="w-8 h-8 text-white fill-white" />
              </div>
            </div>
            <CardTitle>Bem-vindo ao PetConecta</CardTitle>
            <CardDescription>
              Faça login para adotar um animal ou cadastrar pets para doação
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="adopter" className="flex items-center gap-2">
                  <Heart className="w-4 h-4" />
                  Adotante
                </TabsTrigger>
                <TabsTrigger value="donor" className="flex items-center gap-2">
                  <Home className="w-4 h-4" />
                  Doador
                </TabsTrigger>
              </TabsList>

              {/* Tab Adotante - UC003 */}
              <TabsContent value="adopter">
                <form onSubmit={handleAdopterLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="adopter-email">Email</Label>
                    <Input
                      id="adopter-email"
                      type="email"
                      placeholder="seu.email@exemplo.com"
                      value={adopterEmail}
                      onChange={(e) => setAdopterEmail(e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="adopter-password">Senha</Label>
                    <Input
                      id="adopter-password"
                      type="password"
                      placeholder="••••••••"
                      value={adopterPassword}
                      onChange={(e) => setAdopterPassword(e.target.value)}
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                    Entrar como Adotante
                  </Button>
                  <p className="text-center text-sm text-muted-foreground">
                    Não tem uma conta?{" "}
                    <a href="#" className="text-primary hover:underline">
                      Cadastre-se
                    </a>
                  </p>
                </form>
              </TabsContent>

              {/* Tab Doador - UC003 */}
              <TabsContent value="donor">
                <form onSubmit={handleDonorLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="donor-email">Email</Label>
                    <Input
                      id="donor-email"
                      type="email"
                      placeholder="seu.email@exemplo.com"
                      value={donorEmail}
                      onChange={(e) => setDonorEmail(e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="donor-password">Senha</Label>
                    <Input
                      id="donor-password"
                      type="password"
                      placeholder="••••••••"
                      value={donorPassword}
                      onChange={(e) => setDonorPassword(e.target.value)}
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90">
                    Entrar como Doador
                  </Button>
                  <p className="text-center text-sm text-muted-foreground">
                    Não tem uma conta?{" "}
                    <a href="#" className="text-primary hover:underline">
                      Cadastre-se
                    </a>
                  </p>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
