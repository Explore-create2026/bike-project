import {ArrowLeft, Search} from 'lucide-react';
import {Link} from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="bg-[#080808] min-h-[75vh] flex items-center justify-center px-4 py-20">
      <div className="max-w-lg text-center space-y-5">
        <p className="font-mono text-sm text-[#FF6B22] tabular-nums">404</p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-white text-balance">
          Showroom Page Not Found
        </h1>
        <p className="text-sm sm:text-base text-[#A1A1AA]">
          The page or motorcycle link you requested does not exist or may have been moved from our demo showroom catalogue.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-3 bg-[#FF6B22] hover:bg-[#ff7d3b] text-white text-sm font-semibold rounded-md transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/bikes"
            className="inline-flex items-center gap-2 px-5 py-3 bg-[#111111] hover:bg-[#1a1a1d] border border-white/15 text-white text-sm font-semibold rounded-md transition-colors"
          >
            <Search className="w-4 h-4" />
            <span>Browse All Bikes</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
