import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import SplashScreen from './pages/SplashScreen';
import HomePage from './pages/HomePage';
import ProfilePage from './pages/ProfilePage';
import DesktopNavbar from './components/navbar/DesktopNavbar';
import MobileNavbar from './components/navbar/MobileNavbar';
import './index.css';
import PWABadge from './PWABadge';
import MakanMinumPage from './pages/MakanMinumPage';
import FavoritePage from './pages/FavoritePage';
import DetailMenuPage from './pages/DetailMenuPage';

function AppRoot() {
  const [showSplash, setShowSplash] = useState(true);
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const handleSplashComplete = () => setShowSplash(false);
  const handleNavigation = (page) => setCurrentPage(page);

  const handleSelectRecipe = (recipe) => {
    setSelectedRecipe(recipe);
    setCurrentPage('detail');
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'makanminum':
        return <MakanMinumPage onSelectRecipe={handleSelectRecipe} />;
      case 'favorite':
        return <FavoritePage />;
      case 'profile':
        return <ProfilePage />;
      case 'detail':
        return <DetailMenuPage recipe={selectedRecipe} onBack={() => setCurrentPage('makanminum')} />;
      default:
        return <HomePage />;
    }
  };

  if (showSplash) return <SplashScreen onComplete={handleSplashComplete} />;

  return (
    <div className="min-h-screen bg-gray-50">
      <DesktopNavbar currentPage={currentPage} onNavigate={handleNavigation} />
      <main className="min-h-screen">{renderCurrentPage()}</main>
      <MobileNavbar currentPage={currentPage} onNavigate={handleNavigation} />
      <PWABadge />
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppRoot />
  </StrictMode>
);
