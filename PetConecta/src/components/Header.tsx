import { Heart, LogIn, LogOut, User, Menu, X } from "lucide-react";
import { Button } from "./ui/button";
import { useAuth } from "../contexts/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

export function Header() {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const getUserTypeName = () => {
    if (!user) return "";
    return user.type === "adopter" ? "Adotante" : "Doador";
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="border-b bg-white sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-primary rounded-full p-2">
              <Heart className="w-6 h-6 text-white fill-white" />
            </div>
            <span className="text-primary">PetConecta</span>
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-foreground hover:text-primary transition-colors">
              Início
            </Link>
            <Link to="/pets" className="text-foreground hover:text-primary transition-colors">
              Pets Disponíveis
            </Link>
            {isAuthenticated && user?.type === "adopter" && (
              <Link to="/favorites" className="text-foreground hover:text-primary transition-colors">
                Favoritos
              </Link>
            )}
            {isAuthenticated && user?.type === "donor" && (
              <Link to="/donor-dashboard" className="text-foreground hover:text-primary transition-colors">
                Meus Pets
              </Link>
            )}
            <a href="#sobre" className="text-foreground hover:text-primary transition-colors">
              Sobre
            </a>
          </nav>

          {/* User Menu / Login Button */}
          <div className="flex items-center gap-2">
            {isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="gap-2">
                    <User className="w-4 h-4" />
                    <span className="hidden sm:inline">{user?.email}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm">{user?.email}</p>
                      <p className="text-xs text-muted-foreground">{getUserTypeName()}</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {user?.type === "adopter" && (
                    <DropdownMenuItem onClick={() => navigate("/favorites")} className="cursor-pointer">
                      <Heart className="w-4 h-4 mr-2" />
                      Meus Favoritos
                    </DropdownMenuItem>
                  )}
                  {user?.type === "donor" && (
                    <DropdownMenuItem onClick={() => navigate("/donor-dashboard")} className="cursor-pointer">
                      <Heart className="w-4 h-4 mr-2" />
                      Meus Pets
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="cursor-pointer">
                    <LogOut className="w-4 h-4 mr-2" />
                    Sair
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button onClick={() => navigate("/login")} className="bg-primary hover:bg-primary/90">
                <LogIn className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Entrar</span>
              </Button>
            )}

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden pt-4 pb-2 space-y-2 border-t mt-4">
            <Link
              to="/"
              className="block py-2 text-foreground hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Início
            </Link>
            <Link
              to="/pets"
              className="block py-2 text-foreground hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Pets Disponíveis
            </Link>
            {isAuthenticated && user?.type === "adopter" && (
              <Link
                to="/favorites"
                className="block py-2 text-foreground hover:text-primary transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Favoritos
              </Link>
            )}
            {isAuthenticated && user?.type === "donor" && (
              <Link
                to="/donor-dashboard"
                className="block py-2 text-foreground hover:text-primary transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Meus Pets
              </Link>
            )}
            <a
              href="#sobre"
              className="block py-2 text-foreground hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Sobre
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
