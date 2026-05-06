export default function Dashboard() {
  return (
    <div className="min-h-screen bg-white">

      <header className="bg-slate-900 px-6 py-4 sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo1.png" alt="S2M" className="w-12 h-12 object-contain" />
            <div>
              <h1 className="text-white font-black text-xl leading-none">S2M Group</h1>
              <p className="text-blue-400 text-xs">Société Mobile Multimédia</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="/optique" className="text-white/70 hover:text-white text-sm transition-colors">Optique</a>
            <a href="/design" className="text-white/70 hover:text-white text-sm transition-colors">Design</a>
            <a href="/prestige" className="text-white/70 hover:text-white text-sm transition-colors">Prestige</a>
          </nav>
          <div className="md:hidden flex flex-col gap-1 cursor-pointer">
            <span className="w-6 h-0.5 bg-white"></span>
            <span className="w-6 h-0.5 bg-white"></span>
            <span className="w-6 h-0.5 bg-white"></span>
          </div>
        </div>
      </header>

      <section className="relative w-full">
        <img src="/proprietaire.jpg" alt="S2M Group" className="w-full object-cover" style={{ maxHeight: "100vh" }} />
        <div className="absolute top-6 left-6 z-10 flex items-center gap-3 bg-black/40 backdrop-blur-md px-4 py-3 rounded-2xl">
          <img src="/logo1.png" alt="S2M" className="w-14 h-14 object-contain" />
          <div>
            <p className="text-white font-black text-xl leading-none">S2M Group</p>
            <p className="text-blue-300 text-sm">Société Mobile Multimédia</p>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h3 className="text-3xl font-black text-slate-900 mb-3">Nos Pôles d'Excellence</h3>
            <p className="text-slate-500">Découvrez nos trois univers de service</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <div className="h-48 bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center">
                <img src="/optique.png" alt="Ndiaye Optique" className="w-36 h-36 object-contain drop-shadow-lg" />
              </div>
              <div className="p-6">
                <p className="text-blue-500 text-xs font-bold uppercase tracking-widest mb-2">Pôle Accessoires</p>
                <h4 className="text-slate-900 text-xl font-black mb-3">Ndiaye Optique Plus</h4>
                <p className="text-slate-500 text-xs italic mb-3">"Précision, protection et style."</p>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  Une sélection rigoureuse de montures, verres optiques et montres de haute qualité.
                </p>
                <a href="/optique" className="block w-full bg-blue-600 hover:bg-blue-500 text-white text-center py-3 rounded-xl font-semibold transition-all duration-200 hover:shadow-lg">
                  Découvrir
                </a>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <div className="h-48 bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center">
                <img src="/thiatedesign.png" alt="Thiat Boy Design" className="w-36 h-36 object-contain drop-shadow-lg" />
              </div>
              <div className="p-6">
                <p className="text-purple-500 text-xs font-bold uppercase tracking-widest mb-2">Pôle Design & Impression</p>
                <h4 className="text-slate-900 text-xl font-black mb-3">Thiat Boy Design</h4>
                <p className="text-slate-500 text-xs italic mb-3">"Rendre votre image inoubliable."</p>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  Du design graphique stratégique à l'impression numérique haute définition.
                </p>
                <a href="/design" className="block w-full bg-purple-600 hover:bg-purple-500 text-white text-center py-3 rounded-xl font-semibold transition-all duration-200 hover:shadow-lg">
                  Découvrir
                </a>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <div className="h-48 bg-gradient-to-br from-yellow-500 to-orange-600 flex items-center justify-center">
                <img src="/prestige.png" alt="Ndiaye Prestige" className="w-36 h-36 object-contain drop-shadow-lg" />
              </div>
              <div className="p-6">
                <p className="text-yellow-600 text-xs font-bold uppercase tracking-widest mb-2">Pôle Mode</p>
                <h4 className="text-slate-900 text-xl font-black mb-3">Ndiaye Prestige-Création</h4>
                <p className="text-slate-500 text-xs italic mb-3">"Élégance, culture et savoir-faire artisanal."</p>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  Des costumes et créations uniques qui marient les étoffes nobles au design contemporain.
                </p>
                <a href="/prestige" className="block w-full bg-yellow-500 hover:bg-yellow-400 text-white text-center py-3 rounded-xl font-semibold transition-all duration-200 hover:shadow-lg">
                  Découvrir
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="bg-slate-900 py-16 px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <h3 className="text-white text-2xl font-black mb-3">Une question ? Contactez-nous</h3>
          <p className="text-white/50 text-sm mb-8">Notre équipe est disponible pour vous accompagner</p>
          <a
            href="https://wa.me/221770554738?text=Bonjour%20S2M%20Group%2C%20je%20voudrais%20plus%20d'informations."
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 bg-green-500 hover:bg-green-400 text-white font-bold px-8 py-4 rounded-2xl transition-all duration-200 hover:shadow-lg hover:shadow-green-500/30 hover:scale-105"
          >
            Contacter via WhatsApp
          </a>
        </div>
      </section>

      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-md mx-auto text-center">
          <h3 className="text-slate-900 text-2xl font-black mb-3">Scannez pour nous contacter</h3>
          <p className="text-slate-500 text-sm mb-8">
            Scannez ce QR Code avec votre téléphone pour nous rejoindre directement sur WhatsApp
          </p>
          <div className="bg-white rounded-2xl shadow-xl p-6 inline-block">
            <img src="/qrcode.jpg" alt="QR Code WhatsApp S2M Group" className="w-48 h-48 object-contain mx-auto" />
            <p className="text-green-600 font-bold text-sm mt-4">+221 77 055 47 38</p>
          </div>
          <div className="mt-6">
            <a
              href="https://wa.me/221770554738"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-400 text-white font-bold px-6 py-3 rounded-xl transition-all"
            >
              Ouvrir WhatsApp
            </a>
          </div>
        </div>
      </section>

      <footer className="bg-slate-950 text-white/30 text-xs text-center py-6">
        © 2026 S2M Group — Tous droits réservés
      </footer>

    </div>
  );
}