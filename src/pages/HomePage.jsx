import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import Reveal from '../components/Reveal';
import Hero from '../components/Hero';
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
  const [activeSlide, setActiveSlide] = useState(0);
  const { addToCart } = useCart();

  const productCardVariants = {
    hidden: { opacity: 0, y: 24, scale: 0.96 },
    visible: { opacity: 1, y: 0, scale: 1 },
  };

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedSearch(search), 350);
    return () => window.clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      try {
        const data = await fetchProducts({
          page,
          limit: 8,
          category,
          search: debouncedSearch,
          sort,
        });
        setProducts(data.products);
        setTotalPages(data.totalPages);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, [page, category, debouncedSearch, sort]);

  const filteredProducts = useMemo(
    () => products.filter((product) => product.price <= maxPrice),
    [products, maxPrice],
  );

  const featuredSlides = useMemo(() => {
    if (!filteredProducts.length) {
      return [];
    }

    return filteredProducts.slice(0, 3).map((product, index) => ({
      title: product.title,
      category: product.category,
      price: product.price,
      image: product.image,
      accent:
        index === 0
          ? 'from-cyan-400/20 to-slate-900'
          : index === 1
            ? 'from-fuchsia-500/20 to-slate-900'
            : 'from-emerald-500/20 to-slate-900',
    }));
  }, [filteredProducts]);

  useEffect(() => {
    if (featuredSlides.length <= 1) {
      return undefined;
    }

    const interval = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % featuredSlides.length);
    }, 4000);

    return () => window.clearInterval(interval);
  }, [featuredSlides.length]);

  const activeFeatured = featuredSlides[activeSlide];

  return (
    <div className="space-y-8">
      <Hero />
      <Reveal
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-cyan-500/20 via-slate-900 to-slate-800 p-8 shadow-2xl shadow-cyan-500/10"
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <motion.div
            className="home-orb home-orb-one"
            animate={{ y: [-10, 22, -10], x: [0, 18, 0], rotate: [0, 8, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="home-orb home-orb-two"
            animate={{
              y: [18, -14, 18],
              x: [10, -20, 10],
              rotate: [6, -10, 6],
            }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>

        <div className="relative grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <motion.p
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="mb-3 inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-sm text-cyan-200"
            >
              New season arrivals
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="text-4xl font-semibold sm:text-5xl"
            >
              Elevated essentials for modern living.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-4 max-w-2xl text-lg text-slate-300"
            >
              Browse premium products, shop effortlessly, and track your
              favorites in one polished experience.
            </motion.p>
            <div className="mt-6 flex flex-wrap gap-3">
              <motion.div
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                <Link
                  to="/dashboard"
                  className="inline-flex rounded-full bg-cyan-400 px-5 py-3 text-sm font-medium text-slate-950"
                >
                  View dashboard
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                <Link
                  to="/cart"
                  className="inline-flex rounded-full border border-white/10 px-5 py-3 text-sm font-medium text-slate-100"
                >
                  Go to cart
                </Link>
              </motion.div>
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.55 }}
            whileHover={{ y: -6, scale: 1.02, rotate: -1 }}
            className="home-float rounded-[1.5rem] border border-white/10 bg-slate-900/60 p-5"
          >
            {activeFeatured ? (
              <div className="space-y-4">
                <motion.div
                  key={activeFeatured.title}
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35 }}
                  className={`rounded-2xl border border-white/10 bg-gradient-to-br ${activeFeatured.accent} p-3`}
                >
                  <img
                    src={activeFeatured.image}
                    alt={activeFeatured.title}
                    className="h-64 w-full rounded-2xl object-cover"
                  />
                </motion.div>
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-semibold">
                      {activeFeatured.title}
                    </h2>
                    <p className="text-sm text-slate-400">
                      {activeFeatured.category}
                    </p>
                  </div>
                  <div className="rounded-full bg-emerald-400/10 px-3 py-1 text-sm text-emerald-300">
                    ${activeFeatured.price}
                  </div>
                </div>
                <div className="flex items-center justify-center gap-2">
                  {featuredSlides.map((slide, index) => (
                    <button
                      key={slide.title}
                      onClick={() => setActiveSlide(index)}
                      className={`h-2 rounded-full transition-all ${index === activeSlide ? 'w-7 bg-cyan-300' : 'w-2 bg-slate-600'}`}
                      aria-label={`Show slide ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
            ) : null}
          </motion.div>
        </div>
      </Reveal>

      <Reveal
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-4 shadow-xl shadow-slate-950/40"
      >
        <div className="mb-4 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-2xl font-semibold">Curated products</h2>
            <p className="text-sm text-slate-400">
              Flexible filters, live search, and fast pagination.
            </p>
          </div>
          <div className="flex flex-col gap-3 lg:flex-row">
            <motion.input
              whileFocus={{ scale: 1.01 }}
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
              placeholder="Search name or description"
              className="rounded-full border border-white/10 bg-slate-800 px-4 py-2 text-sm outline-none"
            />
            <motion.select
              whileFocus={{ scale: 1.01 }}
              value={category}
              onChange={(event) => {
                setCategory(event.target.value);
                setPage(1);
              }}
              className="rounded-full border border-white/10 bg-slate-800 px-4 py-2 text-sm outline-none"
            >
              <option value="">All categories</option>
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </motion.select>
            <motion.select
              whileFocus={{ scale: 1.01 }}
              value={sort}
              onChange={(event) => {
                setSort(event.target.value);
                setPage(1);
              }}
              className="rounded-full border border-white/10 bg-slate-800 px-4 py-2 text-sm outline-none"
            >
              <option value="newest">Newest</option>
              <option value="price">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Rating</option>
            </motion.select>
            <motion.label
              whileHover={{ y: -2, scale: 1.01 }}
              className="flex items-center gap-2 rounded-full border border-white/10 bg-slate-800 px-4 py-2 text-sm"
            >
              <span>Max ${maxPrice}</span>
              <input
                type="range"
                min="50"
                max="600"
                step="50"
                value={maxPrice}
                onChange={(event) => setMaxPrice(Number(event.target.value))}
                className="accent-cyan-400"
              />
            </motion.label>
          </div>
        </div>

        {loading ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                className="h-80 animate-pulse rounded-[1.5rem] bg-slate-800"
              />
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="rounded-[1.5rem] border border-dashed border-white/10 p-10 text-center text-slate-400">
            No products match your filters yet.
          </div>
        ) : (
          <motion.div
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
            }}
            initial="hidden"
            animate="visible"
            className="grid gap-6 md:grid-cols-2 xl:grid-cols-4"
          >
            {filteredProducts.map((product) => (
              <motion.article
                key={product._id}
                variants={productCardVariants}
                layout
                whileHover={{ y: -8, scale: 1.02, rotate: -0.5 }}
                transition={{ type: 'spring', stiffness: 180, damping: 20 }}
                className="home-card group overflow-hidden rounded-[1.5rem] border border-white/10 bg-slate-800/70 shadow-lg shadow-slate-950/30"
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-48 w-full object-cover transition duration-500 group-hover:scale-110"
                />
                <div className="p-4">
                  <div className="mb-2 flex items-center justify-between text-sm text-slate-400">
                    <span>{product.category}</span>
                    <span className="flex items-center gap-1 text-amber-300">
                      <FiStar /> {product.rating}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold">{product.title}</h3>
                  <p className="mt-2 line-clamp-2 h-12 text-sm text-slate-400">
                    {product.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <div>
                      <p className="text-xl font-semibold">${product.price}</p>
                      <p className="text-sm text-slate-400">
                        {product.stock > 0
                          ? `${product.stock} in stock`
                          : 'Out of stock'}
                      </p>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => addToCart(product)}
                      className="rounded-full bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950"
                    >
                      Add
                    </motion.button>
                  </div>
                  <motion.div whileHover={{ x: 4 }}>
                    <Link
                      to={`/products/${product._id}`}
                      className="mt-3 inline-flex text-sm text-cyan-300"
                    >
                      View details
                    </Link>
                  </motion.div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        )}

        <div className="mt-6 flex items-center justify-between gap-3">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            disabled={page === 1}
            onClick={() => setPage((current) => Math.max(1, current - 1))}
            className="rounded-full border border-white/10 px-4 py-2 text-sm disabled:opacity-50"
          >
            Previous
          </motion.button>
          <span className="text-sm text-slate-400">
            Page {page} of {totalPages}
          </span>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            disabled={page >= totalPages}
            onClick={() => setPage((current) => current + 1)}
            className="rounded-full border border-white/10 px-4 py-2 text-sm disabled:opacity-50"
          >
            Next
          </motion.button>
        </div>
      </Reveal>
    </div>
  );
};

export default HomePage;
