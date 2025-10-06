import { Clock, ChefHat, Star, Heart } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function RecipeCard({ recipe }) {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('favorites')) || [];
    setFavorites(stored);
  }, []);

  const toggleFavorite = () => {
    let updated = [...favorites];
    if (updated.find(r => r.id === recipe.id)) {
      updated = updated.filter(r => r.id !== recipe.id);
    } else {
      updated.push(recipe);
    }
    setFavorites(updated);
    localStorage.setItem('favorites', JSON.stringify(updated));
  };

  const isFav = favorites.some(r => r.id === recipe.id);

  return (
    <div className="relative bg-white/15 backdrop-blur-xl border border-white/25 rounded-2xl overflow-hidden shadow-lg hover:shadow-blue-500/15 transition-all duration-500">
      <button
        onClick={toggleFavorite}
        className={`absolute top-3 right-3 p-2 rounded-full bg-white/70 transition ${
          isFav ? 'text-red-500' : 'text-gray-400'
        }`}
      >
        <Heart className="w-4 h-4 fill-current" />
      </button>
      <img src={recipe.image_url} alt={recipe.name} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h3 className="font-semibold text-slate-800 text-lg line-clamp-2 mb-2">
          {recipe.name}
        </h3>
        <div className="flex justify-between text-sm text-slate-600">
          <span className="flex items-center space-x-1">
            <Clock size={14} /> <span>{recipe.ingredients.length} bahan</span>
          </span>
          <span className="flex items-center space-x-1">
            <ChefHat size={14} /> <span>{recipe.steps.length} langkah</span>
          </span>
          <span className="flex items-center space-x-1">
            <Star size={14} className="text-yellow-500" /> <span>4.8</span>
          </span>
        </div>
      </div>
    </div>
  );
}
