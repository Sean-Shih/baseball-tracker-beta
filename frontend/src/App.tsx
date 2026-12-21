import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PlayerDetails from "./pages/PlayerDetails";
import Home from './pages/Home';
import PlaceholderPage from './pages/PlaceholderPage';
import AddPlayer from './pages/AddPlayer';
import Players from './pages/Players';
import Favorites from './pages/Favorites';

import AppLayout from './components/layout/AppLayout';
import { ThemeProvider } from './context/ThemeContext';


function App() {

  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}> 
            <Route path="/" element={<Home />} />

            {/* <Route path="/player/:id" element={<PlayerDetails />} /> */}
            <Route path="/players" element={<Players />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/player/:id" element={<PlayerDetails />} />
            <Route path='players/new' element={<AddPlayer />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App
