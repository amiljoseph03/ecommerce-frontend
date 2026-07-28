import { Link } from 'react-router-dom';
import { FiMinus, FiPlus, FiTrash2 } from 'react-icons/fi';
import { useCart } from '../context/CartContext';

const CartPage = () => {
  const { cartItems, removeFromCart, updateQuantity, clearCart, total, itemCount } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-10 text-center shadow-xl">
        <h1 className="text-3xl font-semibold">Your cart is empty</h1>
        <p className="mt-3 text-slate-400">Pick a few favorites and come back here to review your order.</p>
        <Link to="/" className="mt-6 inline-flex rounded-full bg-cyan-400 px-5 py-3 font-semibold text-slate-950">Shop products</Link>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.2fr_0.6fr]">
      <div className="space-y-4">
        {cartItems.map((item) => (
          <div key={item._id} className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-slate-900/70 p-4 md:flex-row md:items-center">
            <img src={item.image} alt={item.title} className="h-28 w-full rounded-2xl object-cover md:w-28" />
            <div className="flex-1">
              <h2 className="text-xl font-semibold">{item.title}</h2>
              <p className="mt-1 text-sm text-slate-400">{item.category}</p>
              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-2 rounded-full border border-white/10 p-1">
                  <button onClick={() => updateQuantity(item._id, -1)} className="rounded-full p-2 hover:bg-white/10"><FiMinus /></button>
                  <span className="min-w-8 text-center">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item._id, 1)} className="rounded-full p-2 hover:bg-white/10"><FiPlus /></button>
                </div>
                <p className="font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
              </div>
            </div>
            <button onClick={() => removeFromCart(item._id)} className="rounded-full p-2 text-rose-300 hover:bg-rose-500/10"><FiTrash2 /></button>
          </div>
        ))}
      </div>
      <aside className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 shadow-xl">
        <h2 className="text-2xl font-semibold">Order summary</h2>
        <div className="mt-6 space-y-3 text-sm text-slate-400">
          <div className="flex justify-between"><span>Items</span><span>{itemCount}</span></div>
          <div className="flex justify-between"><span>Shipping</span><span>Free</span></div>
          <div className="flex justify-between text-base font-semibold text-slate-100"><span>Total</span><span>${total.toFixed(2)}</span></div>
        </div>
        <button className="mt-6 w-full rounded-full bg-cyan-400 px-5 py-3 font-semibold text-slate-950">Checkout</button>
        <button onClick={clearCart} className="mt-3 w-full rounded-full border border-white/10 px-5 py-3 text-sm">Clear cart</button>
      </aside>
    </div>
  );
};

export default CartPage;
