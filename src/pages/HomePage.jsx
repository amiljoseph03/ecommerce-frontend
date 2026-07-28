import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { FiStar } from 'react-icons/fi';
import { fetchProducts } from '../services/api';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

const categories = ['Electronics', 'Fashion', 'Furniture', 'Home'];

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState('newest');
  const [maxPrice, setMaxPrice] = useState(500);
  const [totalPages, setTotalPages] = useState(1);
  const { addToCart } = useCart();

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedSearch(search), 350);
    return () => window.clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      try {
        const data = await fetchProducts({ page, limit: 8, category, search: debouncedSearch, sort });
        setProducts(data.products);
        setTotalPages(data.totalPages);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, [page, category, debouncedSearch, sort]);

  const filteredProducts = useMemo(() => products.filter((product) => product.price <= maxPrice), [products, maxPrice]);
  const featured = useMemo(() => filteredProducts[0], [filteredProducts]);

  return (
    <div className="space-y-8">
      <section className="overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-500/20 via-slate-900 to-slate-800 p-8 shadow-2xl shadow-cyan-500/10">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="mb-3 inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-sm text-cyan-200">New season arrivals</p>
            <h1 className="text-4xl font-semibold sm:text-5xl">Elevated essentials for modern living.</h1>
            <p className="mt-4 max-w-2xl text-lg text-slate-300">Browse premium products, shop effortlessly, and track your favorites in one polished experience.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/dashboard" className="rounded-full bg-cyan-400 px-5 py-3 text-sm font-medium text-slate-950">View dashboard</Link>
              <Link to="/cart" className="rounded-full border border-white/10 px-5 py-3 text-sm font-medium text-slate-100">Go to cart</Link>
            </div>
          </div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl border border-white/10 bg-slate-900/60 p-5">
            {featured ? (
              <>
                <img src={featured.image} alt={featured.title} className="h-64 w-full rounded-2xl object-cover" />
                <div className="mt-4 flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-semibold">{featured.title}</h2>
                    <p className="text-sm text-slate-400">{featured.category}</p>
                  </div>
                  <div className="rounded-full bg-emerald-400/10 px-3 py-1 text-sm text-emerald-300">${featured.price}</div>
                </div>
              </>
            ) : null}
          </motion.div>
        </div>
      </section>

      <section className="rounded-3xl border border-white/10 bg-slate-900/70 p-4 shadow-xl shadow-slate-950/40">
        <div className="mb-4 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-2xl font-semibold">Curated products</h2>
            <p className="text-sm text-slate-400">Flexible filters, live search, and fast pagination.</p>
          </div>
          <div className="flex flex-col gap-3 lg:flex-row">
            <input value={search} onChange={(event) => { setSearch(event.target.value); setPage(1); }} placeholder="Search name or description" className="rounded-full border border-white/10 bg-slate-800 px-4 py-2 text-sm outline-none" />
            <select value={category} onChange={(event) => { setCategory(event.target.value); setPage(1); }} className="rounded-full border border-white/10 bg-slate-800 px-4 py-2 text-sm outline-none">
              <option value="">All categories</option>
              {categories.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
            <select value={sort} onChange={(event) => { setSort(event.target.value); setPage(1); }} className="rounded-full border border-white/10 bg-slate-800 px-4 py-2 text-sm outline-none">
              <option value="newest">Newest</option>
              <option value="price">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Rating</option>
            </select>
            <label className="flex items-center gap-2 rounded-full border border-white/10 bg-slate-800 px-4 py-2 text-sm">
              <span>Max ${maxPrice}</span>
              <input type="range" min="50" max="600" step="50" value={maxPrice} onChange={(event) => setMaxPrice(Number(event.target.value))} className="accent-cyan-400" />
            </label>
          </div>
        </div>

        {loading ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => <div key={index} className="h-80 animate-pulse rounded-3xl bg-slate-800" />)}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-white/10 p-10 text-center text-slate-400">No products match your filters yet.</div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <motion.article key={product._id} layout whileHover={{ y: -4, scale: 1.01 }} className="overflow-hidden rounded-3xl border border-white/10 bg-slate-800/70 shadow-lg shadow-slate-950/30">
                <img src={product.image} alt={product.title} className="h-48 w-full object-cover" />
                <div className="p-4">
                  <div className="mb-2 flex items-center justify-between text-sm text-slate-400">
                    <span>{product.category}</span>
                    <span className="flex items-center gap-1 text-amber-300"><FiStar /> {product.rating}</span>
                  </div>
                  <h3 className="text-lg font-semibold">{product.title}</h3>
                  <p className="mt-2 line-clamp-2 h-12 text-sm text-slate-400">{product.description}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <div>
                      <p className="text-xl font-semibold">${product.price}</p>
                      <p className="text-sm text-slate-400">{product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}</p>
                    </div>
                    <button onClick={() => addToCart(product)} className="rounded-full bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950">Add</button>
                  </div>
                  <Link to={`/products/${product._id}`} className="mt-3 inline-flex text-sm text-cyan-300">View details</Link>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        <div className="mt-6 flex items-center justify-between">
          <button disabled={page === 1} onClick={() => setPage((current) => Math.max(1, current - 1))} className="rounded-full border border-white/10 px-4 py-2 text-sm disabled:opacity-50">Previous</button>
          <span className="text-sm text-slate-400">Page {page} of {totalPages}</span>
          <button disabled={page >= totalPages} onClick={() => setPage((current) => current + 1)} className="rounded-full border border-white/10 px-4 py-2 text-sm disabled:opacity-50">Next</button>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
