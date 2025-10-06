import { useState, useEffect } from 'react';
import { ResepMakanan } from '../data/makanan';
import { ResepMinuman } from '../data/minuman';
import RecipeCard from '../components/shared/RecipeCard';

export default function MakanMinumPage({ onSelectRecipe }) {  // ⬅️ Tambah prop baru
  const semuaMakanan = Object.values(ResepMakanan.resep).map(r => ({ ...r, jenis: 'makanan' }));
  const semuaMinuman = Object.values(ResepMinuman.resep).map(r => ({ ...r, jenis: 'minuman' }));
  const allRecipes = [...semuaMakanan, ...semuaMinuman];

  const [filterJenis, setFilterJenis] = useState('semua');
  const [filteredRecipes, setFilteredRecipes] = useState(allRecipes);
  const [currentPage, setCurrentPage] = useState(1);
  const recipesPerPage = 6;

  useEffect(() => {
    if (filterJenis === 'semua') setFilteredRecipes(allRecipes);
    else setFilteredRecipes(allRecipes.filter(r => r.jenis === filterJenis));
    setCurrentPage(1);
  }, [filterJenis]);

  const indexOfLast = currentPage * recipesPerPage;
  const indexOfFirst = indexOfLast - recipesPerPage;
  const currentRecipes = filteredRecipes.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredRecipes.length / recipesPerPage);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 pb-20 md:pb-8">
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl md:text-5xl font-bold text-slate-800">
            Resep Makan & Minum
          </h1>
          <div className="space-x-2">
            <button onClick={() => setFilterJenis('semua')} className={`px-3 py-1 rounded-full ${filterJenis==='semua' ? 'bg-blue-500 text-white' : 'bg-gray-100'}`}>Semua</button>
            <button onClick={() => setFilterJenis('makanan')} className={`px-3 py-1 rounded-full ${filterJenis==='makanan' ? 'bg-blue-500 text-white' : 'bg-gray-100'}`}>Makanan</button>
            <button onClick={() => setFilterJenis('minuman')} className={`px-3 py-1 rounded-full ${filterJenis==='minuman' ? 'bg-blue-500 text-white' : 'bg-gray-100'}`}>Minuman</button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
          {currentRecipes.map((recipe) => (
            <div key={recipe.id} onClick={() => onSelectRecipe(recipe)} className="cursor-pointer">
              <RecipeCard recipe={recipe} />
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center items-center mt-10 space-x-4">
          <button
            onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 bg-gray-200 rounded-full disabled:opacity-50"
          >
            Prev
          </button>
          <span className="font-medium text-slate-700">
            Hal {currentPage} / {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="px-4 py-2 bg-gray-200 rounded-full disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </main>
    </div>
  );
}
