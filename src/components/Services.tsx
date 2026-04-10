import { Users, Tent, Trees } from "lucide-react";

export default function Services() {
  const services = [
    {
      title: "Aree Relax Famiglie",
      description: "Creiamo spazi sicuri e accoglienti dedicati al benessere delle famiglie, con sedute confortevoli e zone d'ombra ottimali.",
      icon: Users,
    },
    {
      title: "Eventi Outdoor",
      description: "Forniamo infrastrutture e arredi per grandi eventi all'aperto, assicurando un impatto visivo elegante e funzionale.",
      icon: Tent,
    },
    {
      title: "Gestione Spazi Estivi",
      description: "Curiamo la predisposizione di centri estivi e parchi ricreativi, ottimizzando gli spazi per il gioco e il riposo in sicurezza.",
      icon: Trees,
    },
  ];

  return (
    <section id="servizi" className="py-24 bg-sand">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">I Nostri Spazi</h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div 
                key={index} 
                className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex flex-col items-center text-center group"
              >
                <div className="w-16 h-16 bg-primary/5 text-primary rounded-2xl flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-primary mb-4">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
