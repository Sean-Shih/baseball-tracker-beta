import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PlayerDetails from "./pages/PlayerDetails";
import Home from './pages/Home';
import AppLayout from './components/layout/AppLayout';
import PlaceholderPage from './pages/PlaceholderPage';
import { ThemeProvider } from './context/ThemeContext';
import AddPlayer from './pages/AddPlayer';


function App() {

  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}> 
            <Route path="/" element={<Home />} />

            {/* <Route path="/player/:id" element={<PlayerDetails />} /> */}
            <Route path="/players" element={<PlaceholderPage title="Players" description="Explore and search MLB players." />} />
            <Route path="/favourites" element={<PlaceholderPage title="Favourites" description="View your saved players." />} />
            <Route path="/player/:id" element={<PlayerDetails />} />
            <Route path='players/new' element={<AddPlayer />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App
