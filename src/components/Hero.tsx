import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center">
      {/* Background Image Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1542314831-c6a4d14eff4c?auto=format&fit=crop&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-primary/70 backdrop-blur-[2px]"></div>
      </div>

      <div className="container relative z-10 mx-auto px-4 text-center max-w-4xl">
        <span className="inline-block py-1 px-3 rounded-full bg-accent/20 text-accent-hover text-sm font-semibold tracking-wider mb-6 backdrop-blur-md border border-accent/30">
          Allestimenti Estivi di Eccellenza
        </span>
        <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight tracking-tight">
          Creiamo spazi estivi <span className="text-accent">indimenticabili.</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto leading-relaxed">
          Progettiamo e realizziamo aree relax, centri estivi e grandi spazi ricreativi all'aperto. 
          La cura dei dettagli e il comfort dei tuoi ospiti sono la nostra priorità.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="#servizi"
            className="w-full sm:w-auto px-8 py-4 bg-accent hover:bg-accent-hover text-white rounded-full font-semibold transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            Scopri i nostri spazi
          </Link>
          <Link
            href="#contatti"
            className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/30 rounded-full font-semibold transition-all backdrop-blur-md"
          >
            Parla con noi
          </Link>
        </div>
      </div>
    </section>
  );
}
