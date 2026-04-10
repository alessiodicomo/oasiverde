import { Mail, Leaf } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contatti" className="bg-primary text-gray-300 py-16 border-t border-primary/20">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <Leaf className="w-8 h-8 text-accent" />
              <span className="text-2xl font-bold text-white tracking-tight">Oasi Verde Project</span>
            </div>
            <p className="text-gray-400 max-w-sm leading-relaxed">
              Il tuo partner di fiducia per allestimenti estivi strutturati e professionali. 
              Garantiamo serietà, puntualità e un'estetica impeccabile per ogni tuo spazio.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold text-lg mb-6">Contatti Direzione</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <a href="mailto:direzione@oasiverdeproject.it" className="hover:text-white transition-colors">
                  direzione@oasiverdeproject.it
                </a>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-gray-800 text-sm text-gray-500 flex flex-col md:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} Oasi Verde Project. Tutti i diritti riservati.</p>
          <p>Allestimenti Istituzionali</p>
        </div>
      </div>
    </footer>
  );
}
