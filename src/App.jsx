import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { GameProvider } from './contexts/GameContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import CharacterWorld from './pages/CharacterWorld';
import MapPage from './pages/MapPage';
import World1 from './pages/World1';
import World2 from './pages/World2';
import World3 from './pages/World3';
import World4 from './pages/World4';
import World5 from './pages/World5';
import World6 from './pages/World6';
import JournalPage from './pages/JournalPage';
import WrapUpPage from './pages/WrapUpPage';
import RewardsPage from './pages/RewardsPage';
import AboutPage from './pages/AboutPage';
import BattlePage from './pages/BattlePage';
import GamePage from './pages/GamePage';

function App() {
  return (
    <GameProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Navbar />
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
          <Route path="/battle/:worldId" element={<BattlePage />} />
          <Route path="/game/:worldId" element={<GamePage />} />
          <Route path="/journal" element={<JournalPage />} />
          <Route path="/wrapup" element={<WrapUpPage />} />
          <Route path="/rewards" element={<RewardsPage />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
      </BrowserRouter>
    </GameProvider>
  );
}

export default App;
