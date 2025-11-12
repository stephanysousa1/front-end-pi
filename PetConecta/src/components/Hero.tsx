import { Heart, PawPrint } from "lucide-react";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useNavigate } from "react-router-dom";

export function Hero() {
  const navigate = useNavigate();
  return (
    <section className="bg-gradient-to-br from-blue-50 to-yellow-50 py-20">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 bg-secondary/20 px-4 py-2 rounded-full">
              <PawPrint className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary">Adoção responsável</span>
            </div>
            <h1 className="text-4xl md:text-5xl">
              Conectando <span className="text-primary">corações</span> a{" "}
              <span className="text-secondary">patinhas</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Encontre seu novo melhor amigo ou ajude um pet a encontrar um lar cheio de amor.
              Cada adoção é uma vida transformada.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button 
                size="lg" 
                className="bg-primary hover:bg-primary/90"
                onClick={() => navigate("/pets")}
              >
                <Heart className="w-5 h-5 mr-2" />
                Quero Adotar
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-primary text-primary hover:bg-primary hover:text-white"
                onClick={() => navigate("/login")}
              >
                Quero Doar um Pet
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1648799834307-97650bbf7298?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGRvZyUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MTEzNzg2NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Cachorro feliz"
                className="rounded-2xl object-cover w-full h-64 shadow-lg"
              />
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1710997740246-75b30937dd6d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXRlJTIwY2F0JTIwcG9ydHJhaXR8ZW58MXx8fHwxNzYxMDk5OTE5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Gato fofo"
                className="rounded-2xl object-cover w-full h-64 shadow-lg mt-8"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
