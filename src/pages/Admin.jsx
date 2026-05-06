import { useState, useEffect } from "react";
import api from "../api";

const MOT_DE_PASSE_INITIAL = "Admin123";

export default function Admin() {
  const [connecte, setConnecte] = useState(false);
  const [mdp, setMdp] = useState("");
  const [erreur, setErreur] = useState("");
  const [motDePasse, setMotDePasse] = useState(MOT_DE_PASSE_INITIAL);
  const [nouveauMdp, setNouveauMdp] = useState("");
  const [confirmerMdp, setConfirmerMdp] = useState("");
  const [showChangerMdp, setShowChangerMdp] = useState(false);
  const [onglet, setOnglet] = useState("optique");
  const [produits, setProduits] = useState([]);
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState(null);
  const [produitSelectionne, setProduitSelectionne] = useState(null);
  const [form, setForm] = useState({ nom: "", fichier: null, previewUrl: "", categorie: "", type: "image" });
  const [success, setSuccess] = useState("");

  const chargerProduits = (pole) => {
    setLoading(true);
    api.get(`/produits?pole=${pole}`)
      .then(res => {
        setProduits(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    if (connecte) chargerProduits(onglet);
  }, [connecte, onglet]);

  const login = () => {
    if (mdp === motDePasse) {
      setConnecte(true);
      setErreur("");
    } else {
      setErreur("Mot de passe incorrect !");
    }
  };

  const changerMotDePasse = () => {
    if (nouveauMdp.length < 6) {
      setErreur("Minimum 6 caractères !");
      return;
    }
    if (nouveauMdp !== confirmerMdp) {
      setErreur("Les mots de passe ne correspondent pas !");
      return;
    }
    setMotDePasse(nouveauMdp);
    setNouveauMdp("");
    setConfirmerMdp("");
    setShowChangerMdp(false);
    setErreur("");
    alert("Mot de passe changé avec succès !");
  };

  const supprimerProduit = (id) => {
    if (confirm("Supprimer ce produit ?")) {
      api.delete(`/produits/${id}`)
        .then(() => {
          chargerProduits(onglet);
          setSuccess("Produit supprimé !");
          setTimeout(() => setSuccess(""), 3000);
        })
        .catch(() => alert("Erreur lors de la suppression"));
    }
  };

  const modifierProduit = (produit) => {
    setProduitSelectionne(produit);
    setForm({
      nom: produit.nom,
      fichier: null,
      previewUrl: `http://127.0.0.1:8000${produit.image}`,
      categorie: produit.categorie,
      type: produit.type || "image"
    });
    setMode("modifier");
  };

  const ajouterProduit = () => {
    setProduitSelectionne(null);
    setForm({ nom: "", fichier: null, previewUrl: "", categorie: "", type: "image" });
    setMode("ajouter");
  };

  const handleFichier = (e) => {
    const fichier = e.target.files[0];
    if (!fichier) return;
    const url = URL.createObjectURL(fichier);
    const isVideo = fichier.type.startsWith("video/");
    setForm(prev => ({
      ...prev,
      fichier,
      previewUrl: url,
      type: isVideo ? "video" : "image"
    }));
  };

  const sauvegarder = () => {
    if (!form.nom || !form.categorie) {
      alert("Remplissez tous les champs !");
      return;
    }

    const formData = new FormData();
    formData.append("nom", form.nom);
    formData.append("categorie", form.categorie);
    formData.append("pole", onglet);
    formData.append("type", form.type);
    if (form.fichier) {
      formData.append("fichier", form.fichier);
    }

    if (mode === "ajouter") {
      api.post("/produits", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      })
        .then(() => {
          chargerProduits(onglet);
          setMode(null);
          setSuccess("Produit ajouté avec succès !");
          setTimeout(() => setSuccess(""), 3000);
        })
        .catch((err) => {
          console.error(err);
          alert("Erreur lors de l'ajout");
        });
    } else {
      formData.append("_method", "PUT");
      api.post(`/produits/${produitSelectionne.id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" }
      })
        .then(() => {
          chargerProduits(onglet);
          setMode(null);
          setSuccess("Produit modifié avec succès !");
          setTimeout(() => setSuccess(""), 3000);
        })
        .catch((err) => {
          console.error(err);
          alert("Erreur lors de la modification");
        });
    }
  };

  if (!connecte) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 flex items-center justify-center px-4">
        <div className="w-full max-w-md bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 shadow-2xl">
          <div className="text-center mb-8">
            <img src="/logo1.png" alt="S2M" className="w-20 h-20 object-contain mx-auto mb-4" />
            <h1 className="text-white text-2xl font-bold">Espace Admin</h1>
            <p className="text-blue-300 text-sm mt-1">S2M Group — Accès restreint</p>
          </div>
          <div className="space-y-4">
            <div>
              <label className="text-blue-200 text-sm font-medium block mb-2">Mot de passe</label>
              <input
                type="password"
                value={mdp}
                onChange={(e) => setMdp(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && login()}
                placeholder="••••••••"
                className="w-full bg-white/10 border border-white/20 text-white placeholder-white/40 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-400 transition-all"
              />
            </div>
            {erreur && <p className="text-red-400 text-sm">{erreur}</p>}
            <button
              onClick={login}
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3 rounded-xl transition-all"
            >
              Se connecter
            </button>
            <a href="/" className="block text-center text-white/40 text-sm hover:text-white/60 transition-colors">
              Retour au site
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-slate-900 px-6 py-4 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo1.png" alt="S2M" className="w-10 h-10 object-contain" />
            <div>
              <h1 className="text-white font-black text-lg leading-none">Admin S2M Group</h1>
              <p className="text-blue-400 text-xs">Panneau de gestion</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowChangerMdp(!showChangerMdp)}
              className="bg-blue-600 hover:bg-blue-500 text-white text-xs px-3 py-2 rounded-lg transition-colors"
            >
              Changer mot de passe
            </button>
            <button
              onClick={() => setConnecte(false)}
              className="bg-red-600 hover:bg-red-500 text-white text-xs px-3 py-2 rounded-lg transition-colors"
            >
              Déconnexion
            </button>
          </div>
        </div>
      </header>

      {showChangerMdp && (
        <div className="bg-blue-50 border-b border-blue-200 px-6 py-4">
          <div className="max-w-md mx-auto space-y-3">
            <h3 className="text-slate-800 font-bold">Changer le mot de passe</h3>
            <input
              type="password"
              value={nouveauMdp}
              onChange={(e) => setNouveauMdp(e.target.value)}
              placeholder="Nouveau mot de passe"
              className="w-full border border-slate-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-blue-400"
            />
            <input
              type="password"
              value={confirmerMdp}
              onChange={(e) => setConfirmerMdp(e.target.value)}
              placeholder="Confirmer le mot de passe"
              className="w-full border border-slate-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-blue-400"
            />
            {erreur && <p className="text-red-500 text-sm">{erreur}</p>}
            <button
              onClick={changerMotDePasse}
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-2 rounded-xl text-sm transition-all"
            >
              Sauvegarder
            </button>
          </div>
        </div>
      )}

      {success && (
        <div className="bg-green-50 border-b border-green-200 px-6 py-3 text-center">
          <p className="text-green-700 font-semibold text-sm">{success}</p>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 py-8">

        <div className="flex gap-3 mb-8 flex-wrap">
          {["optique", "design", "prestige"].map((pole) => (
            <button
              key={pole}
              onClick={() => { setOnglet(pole); setMode(null); }}
              className={`px-6 py-2 rounded-full font-semibold text-sm transition-all capitalize ${
                onglet === pole
                  ? "bg-blue-600 text-white shadow-lg"
                  : "bg-white text-slate-600 border border-slate-200 hover:border-blue-400"
              }`}
            >
              {pole === "optique" ? "Ndiaye Optique" : pole === "design" ? "Thiat Boy Design" : "Ndiaye Prestige"}
            </button>
          ))}
        </div>

        {mode && (
          <div className="bg-white rounded-2xl shadow p-6 mb-8 border border-gray-100">
            <h3 className="text-slate-900 font-black text-lg mb-4">
              {mode === "ajouter" ? "Ajouter un produit" : "Modifier le produit"}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="text-slate-600 text-sm font-medium block mb-1">Nom du produit</label>
                <input
                  type="text"
                  value={form.nom}
                  onChange={(e) => setForm({ ...form, nom: e.target.value })}
                  placeholder="Ex: Monture Élégante"
                  className="w-full border border-slate-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-blue-400"
                />
              </div>
              <div>
                <label className="text-slate-600 text-sm font-medium block mb-1">Catégorie</label>
                <select
                  value={form.categorie}
                  onChange={(e) => setForm({ ...form, categorie: e.target.value })}
                  className="w-full border border-slate-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-blue-400"
                >
                  <option value="">Sélectionner une catégorie</option>
                  {onglet === "optique" && <>
                    <option value="Lunettes de vue">Lunettes de vue</option>
                    <option value="Lunettes solaires">Lunettes solaires</option>
                  </>}
                  {onglet === "design" && <>
                    <option value="Logo & Identité">Logo & Identité</option>
                    <option value="Affiches">Affiches</option>
                    <option value="Flyers">Flyers</option>
                    <option value="Cartes">Cartes</option>
                    <option value="Bannières">Bannières</option>
                    <option value="Autres">Autres</option>
                  </>}
                  {onglet === "prestige" && <>
                    <option value="Costumes">Costumes</option>
                    <option value="Boubous">Boubous</option>
                  </>}
                </select>
              </div>
            </div>

            <div className="mb-4">
              <label className="text-slate-600 text-sm font-medium block mb-1">Image ou Vidéo</label>
              <input
                type="file"
                accept="image/*,video/*"
                onChange={handleFichier}
                className="w-full border border-slate-200 rounded-xl px-4 py-2 text-sm bg-white"
              />
            </div>

            {form.previewUrl && (
              <div className="mb-4">
                <p className="text-slate-500 text-xs mb-2">Aperçu :</p>
                <div className="w-40 h-40 rounded-xl overflow-hidden border border-gray-200 bg-gray-100 flex items-center justify-center">
                  {form.type === "video" ? (
                    <video src={form.previewUrl} className="w-full h-full object-contain" controls />
                  ) : (
                    <img src={form.previewUrl} alt="preview" className="w-full h-full object-contain" />
                  )}
                </div>
              </div>
            )}

            <div className="flex gap-3">
              <button
                onClick={sauvegarder}
                className="bg-green-500 hover:bg-green-400 text-white font-semibold px-6 py-2 rounded-xl text-sm transition-all"
              >
                Sauvegarder
              </button>
              <button
                onClick={() => setMode(null)}
                className="bg-gray-200 hover:bg-gray-300 text-slate-700 font-semibold px-6 py-2 rounded-xl text-sm transition-all"
              >
                Annuler
              </button>
            </div>
          </div>
        )}

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-slate-900 font-black text-xl">{produits.length} produit(s)</h2>
          <button
            onClick={ajouterProduit}
            className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-5 py-2 rounded-xl text-sm transition-all"
          >
            Ajouter un produit
          </button>
        </div>

        {loading ? (
          <div className="text-center py-20">
            <p className="text-slate-400">Chargement...</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {produits.map((produit) => (
              <div key={produit.id} className="bg-white rounded-2xl shadow hover:shadow-lg transition-all overflow-hidden border border-gray-100">
                <div className="h-36 bg-gray-100 overflow-hidden flex items-center justify-center">
                  {produit.type === "video" ? (
                    <video src={`http://127.0.0.1:8000${produit.image}`} className="w-full h-full object-contain" />
                  ) : (
                    <img src={`http://127.0.0.1:8000${produit.image}`} alt={produit.nom} className="w-full h-full object-contain" />
                  )}
                </div>
                <div className="p-3">
                  <span className="text-blue-500 text-xs font-semibold">{produit.categorie}</span>
                  <h3 className="text-slate-800 font-bold text-xs mt-1 mb-3 leading-tight">{produit.nom}</h3>
                  <div className="flex gap-2">
                    <button
                      onClick={() => modifierProduit(produit)}
                      className="flex-1 bg-blue-100 hover:bg-blue-200 text-blue-700 text-xs font-bold py-1.5 rounded-lg transition-all"
                    >
                      Modifier
                    </button>
                    <button
                      onClick={() => supprimerProduit(produit.id)}
                      className="flex-1 bg-red-100 hover:bg-red-200 text-red-700 text-xs font-bold py-1.5 rounded-lg transition-all"
                    >
                      Supprimer
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}