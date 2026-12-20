import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageTransition } from '../components/MotionPrimitives';

export default function NotFoundPage() {
  return (
    <PageTransition>
      <section className="flex min-h-[70vh] items-center justify-center px-4 py-20 text-center">
        <div className="glass-card max-w-md rounded-3xl p-8">
          <p className="font-mono text-5xl font-bold gradient-text">404</p>
          <h1 className="mt-4 font-display text-2xl font-bold text-white">
            Page Not Found
          </h1>
          <p className="mt-2 text-sm text-slate-300">
            The route you requested does not exist. Let’s take you back to the
            KraveNet homepage.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </div>
      </section>
    </PageTransition>
  );
}

