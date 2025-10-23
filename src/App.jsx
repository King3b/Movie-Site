import "./App.css";
import Favourite from "./Pages/Favourite";
import Home from "./Pages/Home";
import Navbar from "./components/Navbar";
import { Routes, Route } from "react-router-dom";
import { MovieProvider } from "./components/MovieContext";

function App() {
  return (
    <MovieProvider>
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/faves" element={<Favourite />} />
        </Routes>
      </main>
    </MovieProvider>
  );
}

export default App;
