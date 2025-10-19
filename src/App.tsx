import { NavLink, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import Cart from './pages/Cart';
import About from './pages/About';

function Navbar() {
  const base = 'px-3 py-2 rounded-xl text-sm font-medium hover:bg-gray-100 transition';
  const active = 'bg-gray-900 text-white hover:bg-gray-900';
  return (
    <header className="border-b">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-4">
        <div className="text-xl font-bold">🧵 SilkRoad</div>
        <nav className="flex gap-1">
          <NavLink to="/" end className={({isActive}) => `${base} ${isActive?active:''}`}>Home</NavLink>
          <NavLink to="/catalog" className={({isActive}) => `${base} ${isActive?active:''}`}>Catalog</NavLink>
          <NavLink to="/cart" className={({isActive}) => `${base} ${isActive?active:''}`}>Cart</NavLink>
          <NavLink to="/about" className={({isActive}) => `${base} ${isActive?active:''}`}>About</NavLink>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="mt-10 border-t">
      <div className="max-w-6xl mx-auto px-4 py-6 text-sm text-gray-500 flex justify-between">
        <span>© {new Date().getFullYear()} SilkRoad</span>
        <span>Made with ❤️ in Romania</span>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
