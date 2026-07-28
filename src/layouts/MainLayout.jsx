import { Link, NavLink } from 'react-router-dom';
import { FiShoppingCart, FiMenu, FiX, FiSearch, FiBarChart2 } from 'react-icons/fi';
import { useState } from 'react';
import { useCart } from '../context/CartContext';

const MainLayout = ({ children }) => {
  const { itemCount } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
          <Link to="/" className="text-xl font-semibold tracking-wide">
            <span className="text-cyan-400">Nova</span> Commerce
          </Link>
          <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 md:flex">
            <FiSearch className="text-cyan-400" />
            <input className="w-56 bg-transparent text-sm outline-none" placeholder="Search products" />
          </div>
          <nav className="hidden items-center gap-6 md:flex">
            <NavLink to="/" className="text-sm text-slate-300 transition hover:text-cyan-400">Home</NavLink>
            <NavLink to="/dashboard" className="text-sm text-slate-300 transition hover:text-cyan-400">Dashboard</NavLink>
            <NavLink to="/cart" className="relative flex items-center gap-2 rounded-full bg-cyan-500/20 px-3 py-2 text-sm text-cyan-200">
              <FiShoppingCart />
              Cart
              <span className="rounded-full bg-cyan-400 px-2 py-0.5 text-xs text-slate-950">{itemCount}</span>
            </NavLink>
          </nav>
          <button className="rounded-full border border-white/10 p-2 md:hidden" onClick={() => setMenuOpen((state) => !state)}>
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
        {menuOpen && (
          <div className="border-t border-white/10 bg-slate-950/95 px-4 py-4 md:hidden">
            <div className="mb-3 flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2">
              <FiSearch className="text-cyan-400" />
              <input className="w-full bg-transparent text-sm outline-none" placeholder="Search products" />
            </div>
            <div className="flex flex-col gap-3 text-sm">
              <NavLink to="/" onClick={() => setMenuOpen(false)}>Home</NavLink>
              <NavLink to="/dashboard" onClick={() => setMenuOpen(false)}>Dashboard</NavLink>
              <NavLink to="/cart" onClick={() => setMenuOpen(false)}>Cart</NavLink>
            </div>
          </div>
        )}
      </header>
      <main className="mx-auto max-w-7xl px-4 py-6 lg:px-8">{children}</main>
      <footer className="border-t border-white/10 bg-slate-950/80 px-4 py-6 text-center text-sm text-slate-400">
        Designed for modern commerce experiences.
      </footer>
    </div>
  );
};

export default MainLayout;
