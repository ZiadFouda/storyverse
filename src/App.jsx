import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { GameProvider } from './contexts/GameContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';

const CharacterWorld = lazy(() => import('./pages/CharacterWorld'));
const MapPage = lazy(() => import('./pages/MapPage'));
const World1 = lazy(() => import('./pages/World1'));
const World2 = lazy(() => import('./pages/World2'));
const World3 = lazy(() => import('./pages/World3'));
const World4 = lazy(() => import('./pages/World4'));
const World5 = lazy(() => import('./pages/World5'));
const World6 = lazy(() => import('./pages/World6'));
const World7 = lazy(() => import('./pages/World7'));
const JournalPage = lazy(() => import('./pages/JournalPage'));
const WrapUpPage = lazy(() => import('./pages/WrapUpPage'));
const RewardsPage = lazy(() => import('./pages/RewardsPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const BookPage = lazy(() => import('./pages/BookPage'));
const BattlePage = lazy(() => import('./pages/BattlePage'));
const GamePage = lazy(() => import('./pages/GamePage'));

function RouteLoader() {
  return (
    <div className="min-h-screen bg-[#070b14] flex flex-col items-center justify-center text-white p-4">
      <div className="text-4xl mb-3 animate-bounce">🌟</div>
      <div className="text-sm font-bold text-[#F5C94A] tracking-wide">Loading STORYVERSE...</div>
    </div>
  );
}

function App() {
  return (
    <GameProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Navbar />
        <Suspense fallback={<RouteLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/characters" element={<CharacterWorld />} />
            <Route path="/map" element={<MapPage />} />
            <Route path="/world/1" element={<World1 />} />
            <Route path="/world/2" element={<World2 />} />
            <Route path="/world/3" element={<World3 />} />
            <Route path="/world/4" element={<World4 />} />
            <Route path="/world/5" element={<World5 />} />
            <Route path="/world/6" element={<World6 />} />
            <Route path="/world/7" element={<World7 />} />
            <Route path="/battle/:worldId" element={<BattlePage />} />
            <Route path="/game/:worldId" element={<GamePage />} />
            <Route path="/journal" element={<JournalPage />} />
            <Route path="/wrapup" element={<WrapUpPage />} />
            <Route path="/rewards" element={<RewardsPage />} />
            <Route path="/book" element={<BookPage />} />
            <Route path="/about" element={<AboutPage />} />
          </Routes>
        </Suspense>
        <Footer />
      </BrowserRouter>
    </GameProvider>
  );
}

export default App;
