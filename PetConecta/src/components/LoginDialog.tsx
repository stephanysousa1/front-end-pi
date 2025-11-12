import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Heart, Home } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";

interface LoginDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function LoginDialog({ open, onOpenChange }: LoginDialogProps) {
  const [activeTab, setActiveTab] = useState("adopter");
  const [adopterEmail, setAdopterEmail] = useState("");
  const [adopterPassword, setAdopterPassword] = useState("");
  const [donorEmail, setDonorEmail] = useState("");
  const [donorPassword, setDonorPassword] = useState("");
  const { login } = useAuth();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 justify-center">
            <div className="bg-primary rounded-full p-2">
              <Heart className="w-5 h-5 text-white fill-white" />
            </div>
            Bem-vindo ao PetConecta
          </DialogTitle>
          <DialogDescription className="text-center">
            Faça login para adotar um animal ou cadastrar pets para doação
          </DialogDescription>
        </DialogHeader>
        
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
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
          
          <TabsContent value="adopter" className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="adopter-email">Email</Label>
              <Input
                id="adopter-email"
                type="email"
                placeholder="seu.email@exemplo.com"
                className="bg-input-background"
                value={adopterEmail}
                onChange={(e) => setAdopterEmail(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="adopter-password">Senha</Label>
              <Input
                id="adopter-password"
                type="password"
                placeholder="••••••••"
                className="bg-input-background"
                value={adopterPassword}
                onChange={(e) => setAdopterPassword(e.target.value)}
              />
            </div>
            <Button
              className="w-full bg-primary hover:bg-primary/90"
              onClick={async () => {
                await login(adopterEmail, adopterPassword, "adopter");
                onOpenChange(false);
              }}
            >
              Entrar como Adotante
            </Button>
            <p className="text-center text-sm text-muted-foreground">
              Não tem uma conta?{" "}
              <a href="#" className="text-primary hover:underline">
                Cadastre-se
              </a>
            </p>
          </TabsContent>
          
          <TabsContent value="donor" className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="donor-email">Email</Label>
              <Input
                id="donor-email"
                type="email"
                placeholder="seu.email@exemplo.com"
                className="bg-input-background"
                value={donorEmail}
                onChange={(e) => setDonorEmail(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="donor-password">Senha</Label>
              <Input
                id="donor-password"
                type="password"
                placeholder="••••••••"
                className="bg-input-background"
                value={donorPassword}
                onChange={(e) => setDonorPassword(e.target.value)}
              />
            </div>
            <Button
              className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90"
              onClick={async () => {
                await login(donorEmail, donorPassword, "donor");
                onOpenChange(false);
              }}
            >
              Entrar como Doador
            </Button>
            <p className="text-center text-sm text-muted-foreground">
              Não tem uma conta?{" "}
              <a href="#" className="text-primary hover:underline">
                Cadastre-se
              </a>
            </p>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
