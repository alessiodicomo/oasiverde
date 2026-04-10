import Link from "next/link";
import { Leaf } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-primary/10 p-2 rounded-lg group-hover:bg-primary/20 transition-colors">
            <Leaf className="w-6 h-6 text-primary" />
          </div>
          <span className="text-xl font-bold text-primary tracking-tight">Oasi Verde Project</span>
        </Link>
        <nav>
          <Link
            href="#contatti"
            className="text-sm font-medium text-white bg-primary px-5 py-2.5 rounded-full hover:bg-primary/90 transition-all shadow-sm"
          >
            Contattaci
          </Link>
        </nav>
      </div>
    </header>
  );
}
