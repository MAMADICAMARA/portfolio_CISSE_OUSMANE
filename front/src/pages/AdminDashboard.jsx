import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AdminDashboard() {
  const [ok, setOk] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('admin_token');
    if (!token) return navigate('/admin/login');

    // simple validation call to /health or an authenticated endpoint could be added
    // for now consider token present as authenticated
    setOk(true);
    setLoading(false);
  }, [navigate]);

  const logout = () => {
    localStorage.removeItem('admin_token');
    navigate('/admin/login');
  };

  if (loading) return <div className="mt-24 text-center">Chargement...</div>;

  return (
    <div className="max-w-4xl mx-auto mt-24 p-6 bg-white/60 backdrop-blur rounded-xl shadow">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Tableau de bord administrateur</h1>
        <div>
          <button onClick={logout} className="px-3 py-1 rounded bg-red-600 text-white">Se déconnecter</button>
        </div>
      </div>

      <section className="space-y-4">
        <div className="p-4 bg-gray-50 rounded">
          <h2 className="font-semibold">Actions rapides</h2>
          <ul className="mt-2 text-sm text-gray-700">
            <li>- Gérer les projets (création, modification, suppression)</li>
            <li>- Gérer les expériences</li>
            <li>- Mettre à jour la section À propos</li>
          </ul>
        </div>

        <div className="p-4 bg-gray-50 rounded">
          <h3 className="font-medium">Remarque</h3>
          <p className="text-sm text-gray-600">Je peux étendre cette interface pour permettre l'upload direct d'images/vidéos via Cloudinary et la création de projets depuis ce tableau de bord. Voulez‑vous que j'implémente cela maintenant ?</p>
        </div>
      </section>
    </div>
  );
}
