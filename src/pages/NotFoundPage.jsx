import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center rounded-3xl border border-white/10 bg-slate-900/70 p-10 text-center">
      <p className="text-6xl font-semibold text-cyan-400">404</p>
      <h1 className="mt-4 text-3xl font-semibold">Page not found</h1>
      <p className="mt-3 max-w-md text-slate-400">The page you requested could not be found. Return home to keep exploring.</p>
      <Link to="/" className="mt-6 rounded-full bg-cyan-400 px-5 py-3 font-semibold text-slate-950">Back home</Link>
    </div>
  );
};

export default NotFoundPage;
