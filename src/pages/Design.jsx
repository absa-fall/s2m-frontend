import { useState, useEffect } from "react";
import api from "../api";

const categories = ["Tous", "Logo & Identité", "Affiches", "Flyers", "Cartes", "Bannières", "Autres"];
const whatsapp = "221770554738";

export default function Design() {
  const [filtre, setFiltre] = useState("Tous");
  const [produits, setProduits] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/produits?pole=design")
      .then(res => { setProduits(res.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const commander = (produit) => {
    const lienImage = `http://127.0.0.1:8000${produit.image}`;
    const message = `Bonjour Thiat Boy Design !%0A%0AJe souhaite commander :%0A*${produit.nom}*%0ACategorie : ${produit.categorie}%0A%0AImage du produit : ${lienImage}`;
    window.open(`https://wa.me/${whatsapp}?text=${message}`, "_blank");
  };

  const produitsFiltres = filtre === "Tous" ? produits : produits.filter(p => p.categorie === filtre);

  return (
    <div className="min-h-screen bg-white">
      <header className="bg-slate-900 px-6 py-4 sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/thiatedesign.png" alt="Thiat Boy Design" className="w-10 h-10 object-contain" />
            <div>
              <h1 className="text-white font-black text-lg leading-none">Thiat Boy Design</h1>
              <p className="text-purple-400 text-xs">Rendre votre image inoubliable</p>
            </div>
          </div>
          <a href="/" className="text-white/60 hover:text-white text-sm transition-colors">Accueil</a>
        </div>
      </header>

      <section className="bg-gradient-to-br from-purple-600 to-purple-900 text-white py-16 px-4 text-center">
        <img src="/thiatedesign.png" alt="Thiat Boy Design" className="w-20 h-20 object-contain mx-auto mb-4" />
        <h2 className="text-3xl md:text-4xl font-black mb-4">Nos Réalisations</h2>
        <p className="text-purple-200 text-sm md:text-base max-w-2xl mx-auto">
          Du design graphique stratégique à l'impression numérique haute définition,
          nous transformons vos concepts en supports concrets et percutants.
        </p>
      </section>

      <section className="bg-gray-50 px-4 py-6 border-b">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-3 justify-center">
          {categories.map((cat) => (
            <button key={cat} onClick={() => setFiltre(cat)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                filtre === cat ? "bg-purple-600 text-white shadow-lg" : "bg-white text-slate-600 border border-slate-200 hover:border-purple-400"
              }`}>
              {cat}
            </button>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-10">
        {loading ? (
          <p className="text-center text-slate-400 py-20">Chargement...</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {produitsFiltres.map((produit) => (
              <div key={produit.id} className="bg-white rounded-2xl shadow hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden border border-gray-100">
                <div className="h-48 bg-gray-100 overflow-hidden flex items-center justify-center">
                  {produit.type === "video" ? (
                    <video src={`http://127.0.0.1:8000${produit.image}`} className="w-full h-full object-contain" controls />
                  ) : (
                    <img src={`http://127.0.0.1:8000${produit.image}`} alt={produit.nom} className="w-full h-full object-contain hover:scale-105 transition-transform duration-300" />
                  )}
                </div>
                <div className="p-4">
                  <span className="text-purple-500 text-xs font-semibold">{produit.categorie}</span>
                  <h3 className="text-slate-800 font-bold text-sm mt-1 mb-3">{produit.nom}</h3>
                  <button onClick={() => commander(produit)}
                    className="w-full bg-green-500 hover:bg-green-400 text-white text-xs font-bold py-2.5 rounded-xl transition-all duration-200">
                    Commander via WhatsApp
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="max-w-4xl mx-auto px-4 py-10">
        <h3 className="text-slate-900 text-2xl font-black text-center mb-6">Nos Réalisations Vidéo</h3>
        <div className="flex justify-center">
          <div className="rounded-2xl overflow-hidden shadow-xl w-full max-w-sm">
            <video controls className="w-full" src="/design/IMG_0835.MOV">
              Votre navigateur ne supporte pas la lecture vidéo.
            </video>
          </div>
        </div>
      </section>

      <section className="py-12 px-4 bg-gray-50 text-center">
        <h3 className="text-slate-900 text-xl font-black mb-2">Scannez pour commander</h3>
        <p className="text-slate-500 text-sm mb-6">Scannez ce QR Code pour nous contacter directement</p>
        <div className="bg-white rounded-2xl shadow-xl p-6 inline-block">
          <img src="/qrcode.jpg" alt="QR Code WhatsApp" className="w-40 h-40 object-contain mx-auto" />
          <p className="text-green-600 font-bold text-sm mt-3">+221 77 055 47 38</p>
        </div>
      </section>

      <footer className="bg-slate-900 text-white/30 text-xs text-center py-6 mt-10">
        © 2026 Thiat Boy Design — S2M Group
      </footer>
    </div>
  );
}