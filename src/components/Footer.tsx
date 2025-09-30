import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-champion-dark border-t border-white/5 py-16">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="text-center md:text-left space-y-3">
            <h3 className="text-3xl font-light text-white tracking-wide">CHAMPION</h3>
            <p className="text-sm text-champion-gray/50 font-light">O perfume dos campeões</p>
          </div>

          <ul className="flex gap-12 text-sm font-light">
            <li>
              <Link href="/" className="text-champion-gray/60 hover:text-white transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link href="/sobre" className="text-champion-gray/60 hover:text-white transition-colors">
                Sobre
              </Link>
            </li>
            <li>
              <Link href="/comprar" className="text-champion-gray/60 hover:text-white transition-colors">
                Em breve
              </Link>
            </li>
          </ul>
        </div>

        <div className="text-center mt-16 pt-8 border-t border-white/5">
          <p className="text-xs text-champion-gray/40 font-light tracking-wide">
            © {new Date().getFullYear()} Champion. Projeto acadêmico.
          </p>
        </div>
      </div>
    </footer>
  );
}
