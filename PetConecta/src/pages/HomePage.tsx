import { Hero } from "../components/Hero";
import { Stats } from "../components/Stats";
import { Button } from "../components/ui/button";
import { Heart, PawPrint, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";

export function HomePage() {
  const navigate = useNavigate();

  return (
    <main>
      <Hero onLoginClick={() => navigate("/login")} />
      <Stats />

      {/* Seção Como Funciona */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 space-y-4">
            <h2>Como Funciona</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              O PetConecta facilita a conexão entre pets que precisam de um lar e pessoas dispostas a adotar
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <article className="text-center space-y-4">
              <div className="bg-primary/10 rounded-full p-6 w-20 h-20 mx-auto flex items-center justify-center">
                <Users className="w-10 h-10 text-primary" />
              </div>
              <h3>Cadastre-se</h3>
              <p className="text-muted-foreground">
                Crie sua conta como adotante ou doador em poucos minutos
              </p>
            </article>

            <article className="text-center space-y-4">
              <div className="bg-secondary/10 rounded-full p-6 w-20 h-20 mx-auto flex items-center justify-center">
                <PawPrint className="w-10 h-10 text-secondary" />
              </div>
              <h3>Encontre seu Pet</h3>
              <p className="text-muted-foreground">
                Navegue pelos pets disponíveis e encontre o companheiro ideal
              </p>
            </article>

            <article className="text-center space-y-4">
              <div className="bg-primary/10 rounded-full p-6 w-20 h-20 mx-auto flex items-center justify-center">
                <Heart className="w-10 h-10 text-primary" />
              </div>
              <h3>Adote com Amor</h3>
              <p className="text-muted-foreground">
                Entre em contato e inicie o processo de adoção responsável
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Seção Call to Action */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-yellow-50">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <h2>Faça Parte Dessa História</h2>
            <p className="text-lg text-muted-foreground">
              Seja você um adotante procurando um novo companheiro ou alguém que quer ajudar
              um pet a encontrar um lar, o PetConecta está aqui para conectar corações.
            </p>
            <div className="flex flex-wrap gap-4 justify-center pt-4">
              <Button
                onClick={() => navigate("/pets")}
                className="px-8 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
              >
                Ver Pets Disponíveis
              </Button>
              <Button
                onClick={() => navigate("/login")}
                variant="outline"
                className="px-8 py-3"
              >
                Cadastrar Meu Pet
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Seção Sobre */}
      <section id="sobre" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2>Sobre o PetConecta</h2>
            <p className="text-muted-foreground leading-relaxed">
              O PetConecta nasceu com a missão de facilitar a adoção responsável de animais. 
              Conectamos pessoas que querem adotar com pets que precisam de um lar amoroso, 
              criando uma ponte entre corações que se completam.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Nossa plataforma oferece ferramentas para doadores cadastrarem seus pets com 
              informações detalhadas, e para adotantes encontrarem o companheiro perfeito através 
              de filtros inteligentes e um processo transparente de adoção.
            </p>
          </div>
        </div>
      </section>

      {/* Seção Contato */}
      <section id="contato" className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <h2>Entre em Contato</h2>
            <p className="text-muted-foreground">
              Tem dúvidas ou sugestões? Estamos aqui para ajudar!
            </p>
            <div className="space-y-4 pt-4">
              <p className="text-muted-foreground">
                <strong>Email:</strong> contato@petconecta.com.br
              </p>
              <p className="text-muted-foreground">
                <strong>Telefone:</strong> (11) 9999-9999
              </p>
              <p className="text-muted-foreground">
                <strong>WhatsApp:</strong> (11) 9 9999-9999
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
