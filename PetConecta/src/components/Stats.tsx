import { Heart, Home, Users, Award } from "lucide-react";

export function Stats() {
  const stats = [
    {
      icon: Heart,
      value: "1.234+",
      label: "Adoções realizadas",
      color: "text-primary",
    },
    {
      icon: Home,
      value: "456",
      label: "Pets disponíveis",
      color: "text-secondary",
    },
    {
      icon: Users,
      value: "2.890+",
      label: "Famílias felizes",
      color: "text-primary",
    },
    {
      icon: Award,
      value: "98%",
      label: "Taxa de sucesso",
      color: "text-secondary",
    },
  ];

  return (
    <section className="py-16 bg-primary text-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center space-y-3">
              <div className="flex justify-center">
                <div className="bg-white/10 rounded-full p-4">
                  <stat.icon className="w-8 h-8" />
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-3xl">{stat.value}</p>
                <p className="text-sm text-white/80">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
