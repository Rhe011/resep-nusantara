import { ArrowLeft, Heart } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function DetailMenuPage({ recipe, onBack }) {
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem('favorites')) || [];
    const found = favs.some((item) => item.id === recipe.id);
    setIsFavorite(found);
  }, [recipe.id]);

  const toggleFavorite = () => {
    const favs = JSON.parse(localStorage.getItem('favorites')) || [];
    let updatedFavs;
    if (isFavorite) {
      updatedFavs = favs.filter((item) => item.id !== recipe.id);
    } else {
      updatedFavs = [...favs, recipe];
    }
    localStorage.setItem('favorites', JSON.stringify(updatedFavs));
    setIsFavorite(!isFavorite);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-slate-700 hover:text-blue-600 mb-6"
      >
        <ArrowLeft size={20} />
        <span>Kembali</span>
      </button>

      <div className="rounded-2xl overflow-hidden shadow-lg bg-white">
        <img
          src={recipe.image_url}
          alt={recipe.name}
          className="w-full h-64 object-cover"
        />
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-3xl font-bold text-slate-800">{recipe.name}</h1>
            <button
              onClick={toggleFavorite}
              className={`p-2 rounded-full border transition ${
                isFavorite
                  ? 'bg-red-100 border-red-400 text-red-500'
                  : 'bg-gray-100 border-gray-300 text-gray-400 hover:text-red-400'
              }`}
            >
              <Heart fill={isFavorite ? 'currentColor' : 'none'} size={22} />
            </button>
          </div>

          <h2 className="text-xl font-semibold mb-2 text-slate-800">Bahan-bahan</h2>
          <ul className="list-disc list-inside space-y-1 mb-6 text-slate-700">
            {recipe.ingredients.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>

          <h2 className="text-xl font-semibold mb-2 text-slate-800">Langkah-langkah</h2>
          <ol className="list-decimal list-inside space-y-2 text-slate-700">
            {recipe.steps.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
