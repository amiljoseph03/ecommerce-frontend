import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiArrowLeft, FiStar } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { fetchProductById, fetchProducts } from '../services/api';
import { useCart } from '../context/CartContext';

const ProductDetailsPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const loadProduct = async () => {
      setLoading(true);
      const productData = await fetchProductById(id);
      setProduct(productData);
      const relatedData = await fetchProducts({ limit: 4, category: productData.category, page: 1 });
      setRelated(relatedData.products.filter((item) => item._id !== productData._id));
      setLoading(false);
    };

    loadProduct();
  }, [id]);

  if (loading) {
    return <div className="h-96 animate-pulse rounded-3xl bg-slate-900" />;
  }

  if (!product) {
    return <div className="rounded-3xl border border-white/10 bg-slate-900 p-8 text-center text-slate-400">Product not found.</div>;
  }

  return (
    <div className="space-y-8">
      <Link to="/" className="inline-flex items-center gap-2 text-sm text-cyan-300"><FiArrowLeft /> Back to products</Link>
      <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
        <motion.img initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} src={product.image} alt={product.title} className="h-[420px] w-full rounded-3xl object-cover" />
        <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 shadow-xl">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">{product.category}</p>
          <h1 className="mt-3 text-3xl font-semibold">{product.title}</h1>
          <div className="mt-4 flex items-center gap-2 text-amber-300"><FiStar /> {product.rating} / 5</div>
          <p className="mt-4 text-slate-300">{product.description}</p>
          <div className="mt-6 flex items-center justify-between rounded-2xl border border-white/10 bg-slate-800/70 p-4">
            <div>
              <p className="text-sm text-slate-400">Price</p>
              <p className="text-2xl font-semibold">${product.price}</p>
            </div>
            <div>
              <p className="text-sm text-slate-400">Availability</p>
              <p className="text-lg font-medium">{product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}</p>
            </div>
          </div>
          <button onClick={() => addToCart(product)} className="mt-6 w-full rounded-full bg-cyan-400 px-5 py-3 font-semibold text-slate-950">Add to cart</button>
        </div>
      </div>

      <section>
        <h2 className="mb-4 text-2xl font-semibold">Related products</h2>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {related.map((item) => (
            <div key={item._id} className="rounded-3xl border border-white/10 bg-slate-900/70 p-4">
              <img src={item.image} alt={item.title} className="h-40 w-full rounded-2xl object-cover" />
              <h3 className="mt-3 font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-400">{item.description}</p>
              <Link to={`/products/${item._id}`} className="mt-4 inline-flex text-sm text-cyan-300">See product</Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ProductDetailsPage;
