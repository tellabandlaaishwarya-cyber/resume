import React, { useState, useEffect } from 'react';
import { 
  X, 
  Play, 
  Plus, 
  Check, 
  Info, 
  Star, 
  Search, 
  Film, 
  Tv, 
  Flame, 
  TrendingUp, 
  Volume2, 
  VolumeX,
  Sparkles,
  ChevronRight
} from 'lucide-react';

interface NetflixPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Movie {
  id: string;
  title: string;
  overview: string;
  category: 'trending' | 'topRated' | 'action' | 'scifi';
  rating: number;
  year: number;
  duration: string;
  genre: string;
  backdropUrl: string;
  posterUrl: string;
  badge?: string;
}

const SAMPLE_CATALOG: Movie[] = [
  {
    id: 'm1',
    title: 'Interstellar: Beyond Dimensions',
    overview: 'When Earth becomes uninhabitable in the future, a farmer and ex-NASA pilot is tasked with piloting a spacecraft along with a team of researchers to find a new planet for humans.',
    category: 'trending',
    rating: 8.7,
    year: 2024,
    duration: '2h 49m',
    genre: 'Sci-Fi • Adventure • Drama',
    backdropUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=1200&auto=format&fit=crop',
    posterUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=600&auto=format&fit=crop',
    badge: '#1 in Trending Today'
  },
  {
    id: 'm2',
    title: 'Cyberpunk Syndicate',
    overview: 'In a neon-drenched metropolis governed by rogue AI syndicates, an augmented data detective uncovers an algorithmic conspiracy threatening human consciousness.',
    category: 'trending',
    rating: 8.4,
    year: 2025,
    duration: '2h 15m',
    genre: 'Cyberpunk • Action • AI Thriller',
    backdropUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1200&auto=format&fit=crop',
    posterUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=600&auto=format&fit=crop',
    badge: 'Trending'
  },
  {
    id: 'm3',
    title: 'Inception Protocol',
    overview: 'A skilled thief with the ability to enter people\'s dreams and steal their deepest secrets is offered a chance to have his criminal history erased as payment for the implantation of another person\'s idea.',
    category: 'topRated',
    rating: 8.8,
    year: 2023,
    duration: '2h 28m',
    genre: 'Action • Mystery • Sci-Fi',
    backdropUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=1200&auto=format&fit=crop',
    posterUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=600&auto=format&fit=crop',
    badge: 'Top Rated'
  },
  {
    id: 'm4',
    title: 'Artificial Echoes',
    overview: 'A brilliant computer programmer creates an artificial neural intelligence that evolves beyond human comprehension, questioning the nature of life and digital reality.',
    category: 'scifi',
    rating: 8.5,
    year: 2025,
    duration: '1h 58m',
    genre: 'AI • Thriller • Drama',
    backdropUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop',
    posterUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop',
    badge: 'New'
  },
  {
    id: 'm5',
    title: 'Shadow Velocity',
    overview: 'An elite tactical driver is pulled into an underground syndicate racing against time and automated enforcement drones across futuristic highways.',
    category: 'action',
    rating: 7.9,
    year: 2024,
    duration: '2h 05m',
    genre: 'Action • Racing • Suspense',
    backdropUrl: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=1200&auto=format&fit=crop',
    posterUrl: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=600&auto=format&fit=crop',
    badge: 'Popular'
  },
  {
    id: 'm6',
    title: 'The Algorithmic Mind',
    overview: 'A deep-dive docuseries exploring the mathematical architecture of neural networks, competitive coding championships, and the pioneers of modern AI.',
    category: 'topRated',
    rating: 8.9,
    year: 2024,
    duration: '6 Episodes',
    genre: 'Documentary • Technology • AI',
    backdropUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1200&auto=format&fit=crop',
    posterUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=600&auto=format&fit=crop',
    badge: 'Critic Choice'
  }
];

export const NetflixPreviewModal: React.FC<NetflixPreviewModalProps> = ({ isOpen, onClose }) => {
  const [activeMovie, setActiveMovie] = useState<Movie>(SAMPLE_CATALOG[0]);
  const [selectedMovieForDetail, setSelectedMovieForDetail] = useState<Movie | null>(null);
  const [myList, setMyList] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('netflix_my_list');
      return saved ? JSON.parse(saved) : ['m1', 'm3'];
    } catch {
      return ['m1', 'm3'];
    }
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'trending' | 'topRated' | 'action' | 'scifi' | 'myList'>('all');
  const [isMuted, setIsMuted] = useState(true);
  const [isPlayingTrailer, setIsPlayingTrailer] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('netflix_my_list', JSON.stringify(myList));
    } catch (e) {
      console.error(e);
    }
  }, [myList]);

  if (!isOpen) return null;

  const toggleMyList = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (myList.includes(id)) {
      setMyList(myList.filter(item => item !== id));
    } else {
      setMyList([...myList, id]);
    }
  };

  const filteredMovies = SAMPLE_CATALOG.filter(movie => {
    const matchesSearch = movie.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          movie.genre.toLowerCase().includes(searchQuery.toLowerCase());
    if (!matchesSearch) return false;

    if (activeTab === 'all') return true;
    if (activeTab === 'myList') return myList.includes(movie.id);
    return movie.category === activeTab;
  });

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/90 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 lg:p-6 animate-in fade-in duration-200">
      
      {/* Modal Container */}
      <div className="relative w-full max-w-6xl bg-zinc-950 text-white rounded-3xl overflow-hidden shadow-2xl border border-zinc-800 flex flex-col max-h-[92vh]">
        
        {/* Top Navbar */}
        <div className="sticky top-0 z-30 flex items-center justify-between px-4 sm:px-6 py-3.5 bg-zinc-950/90 backdrop-blur-md border-b border-zinc-800">
          
          {/* Brand */}
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="text-2xl sm:text-3xl font-black tracking-tighter text-red-600 font-sans">
                NETFLIX
              </span>
              <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-md bg-red-600/20 text-red-400 border border-red-600/40">
                Clone by Aishwarya
              </span>
            </div>

            {/* Navigation Tabs */}
            <div className="hidden md:flex items-center gap-4 text-xs font-semibold text-zinc-400">
              <button 
                onClick={() => setActiveTab('all')} 
                className={`hover:text-white transition-colors ${activeTab === 'all' ? 'text-white font-bold' : ''}`}
              >
                Home
              </button>
              <button 
                onClick={() => setActiveTab('trending')} 
                className={`hover:text-white transition-colors ${activeTab === 'trending' ? 'text-white font-bold' : ''}`}
              >
                Trending
              </button>
              <button 
                onClick={() => setActiveTab('topRated')} 
                className={`hover:text-white transition-colors ${activeTab === 'topRated' ? 'text-white font-bold' : ''}`}
              >
                Top Rated
              </button>
              <button 
                onClick={() => setActiveTab('scifi')} 
                className={`hover:text-white transition-colors ${activeTab === 'scifi' ? 'text-white font-bold' : ''}`}
              >
                Sci-Fi & AI
              </button>
              <button 
                onClick={() => setActiveTab('myList')} 
                className={`hover:text-white transition-colors flex items-center gap-1 ${activeTab === 'myList' ? 'text-white font-bold' : ''}`}
              >
                <span>My List</span>
                <span className="px-1.5 py-0.2 rounded-full bg-zinc-800 text-[10px] text-zinc-300">
                  {myList.length}
                </span>
              </button>
            </div>
          </div>

          {/* Right Tools: Search & Close */}
          <div className="flex items-center gap-3">
            <div className="relative hidden sm:block">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Titles, genres..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 pr-3 py-1.5 rounded-full bg-zinc-900 border border-zinc-700 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-red-500 w-40 sm:w-52"
              />
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors"
              title="Close Preview"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto flex-1 p-4 sm:p-6 space-y-8">
          
          {/* Hero Movie Billboard */}
          {activeMovie && (
            <div className="relative rounded-3xl overflow-hidden min-h-[320px] sm:min-h-[420px] flex items-end p-6 sm:p-10 border border-zinc-800 shadow-2xl">
              
              {/* Background Image with Gradients */}
              <img
                src={activeMovie.backdropUrl}
                alt={activeMovie.title}
                className="absolute inset-0 w-full h-full object-cover object-center scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/40 to-transparent" />

              {/* Billboard Details */}
              <div className="relative z-10 max-w-2xl space-y-3">
                {activeMovie.badge && (
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-600 text-white text-xs font-extrabold tracking-wider uppercase shadow-lg shadow-red-600/40">
                    <Flame className="w-3.5 h-3.5" />
                    <span>{activeMovie.badge}</span>
                  </div>
                )}

                <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
                  {activeMovie.title}
                </h1>

                <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-zinc-300 font-semibold">
                  <span className="flex items-center gap-1 text-emerald-400 font-bold">
                    <Star className="w-4 h-4 fill-emerald-400" />
                    {activeMovie.rating} Rating
                  </span>
                  <span>•</span>
                  <span>{activeMovie.year}</span>
                  <span>•</span>
                  <span>{activeMovie.duration}</span>
                  <span>•</span>
                  <span className="text-zinc-400">{activeMovie.genre}</span>
                </div>

                <p className="text-xs sm:text-sm text-zinc-300 line-clamp-3 leading-relaxed">
                  {activeMovie.overview}
                </p>

                {/* Hero Actions */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    onClick={() => setIsPlayingTrailer(!isPlayingTrailer)}
                    className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-white hover:bg-zinc-200 text-zinc-950 text-sm font-bold shadow-lg transition-transform hover:scale-105"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>{isPlayingTrailer ? 'Stop Preview' : 'Play Trailer'}</span>
                  </button>

                  <button
                    onClick={() => toggleMyList(activeMovie.id)}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-800/80 hover:bg-zinc-700/80 text-white text-sm font-semibold border border-zinc-700 backdrop-blur-md transition-colors"
                  >
                    {myList.includes(activeMovie.id) ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-400" />
                        <span>In My List</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4" />
                        <span>Add to List</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => setSelectedMovieForDetail(activeMovie)}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-800/80 hover:bg-zinc-700/80 text-zinc-300 hover:text-white text-sm font-semibold border border-zinc-700 backdrop-blur-md transition-colors"
                  >
                    <Info className="w-4 h-4" />
                    <span>More Details</span>
                  </button>

                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    className="p-2.5 rounded-full bg-zinc-800/80 hover:bg-zinc-700 text-zinc-300 hover:text-white border border-zinc-700 transition-colors ml-auto hidden sm:flex"
                    title={isMuted ? 'Unmute' : 'Mute'}
                  >
                    {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </button>
                </div>

                {isPlayingTrailer && (
                  <div className="p-3 rounded-xl bg-red-950/80 border border-red-800 text-xs text-red-200 flex items-center justify-between animate-in fade-in">
                    <span className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-red-400 animate-spin" />
                      <span>Simulating interactive video stream (TMDB API metadata connected)...</span>
                    </span>
                    <button 
                      onClick={() => setIsPlayingTrailer(false)}
                      className="text-white hover:underline font-bold"
                    >
                      Close Stream
                    </button>
                  </div>
                )}

              </div>
            </div>
          )}

          {/* Project Architecture & Engineering Notes Banner */}
          <div className="p-4 sm:p-5 rounded-2xl bg-zinc-900/90 border border-zinc-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold text-red-400 uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Frontend Architecture Highlights</span>
              </div>
              <p className="text-xs sm:text-sm text-zinc-300">
                Built with dynamic TMDB API ingestion, responsive grid/carousel breakpoints, asynchronous data hydration, and client-side bookmark persistence.
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="px-2.5 py-1 rounded-lg bg-zinc-800 text-zinc-300 text-xs font-mono">
                TMDB REST API
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-zinc-800 text-zinc-300 text-xs font-mono">
                LocalStorage
              </span>
            </div>
          </div>

          {/* Movies Catalog Grid */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg sm:text-xl font-extrabold text-white flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-red-500" />
                <span>Explore Catalog ({filteredMovies.length} Titles)</span>
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
              {filteredMovies.map((movie) => {
                const inList = myList.includes(movie.id);
                return (
                  <div
                    key={movie.id}
                    onClick={() => setActiveMovie(movie)}
                    className="group relative rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800 cursor-pointer hover:scale-105 hover:z-20 hover:border-red-500/80 transition-all duration-300 shadow-md"
                  >
                    {/* Poster */}
                    <div className="aspect-[2/3] w-full overflow-hidden relative">
                      <img
                        src={movie.posterUrl}
                        alt={movie.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-80" />
                      
                      {/* Rating pill */}
                      <div className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-xs text-[10px] font-bold text-emerald-400 flex items-center gap-1 border border-zinc-700">
                        <Star className="w-2.5 h-2.5 fill-emerald-400" />
                        {movie.rating}
                      </div>

                      {/* Add to list quick button */}
                      <button
                        onClick={(e) => toggleMyList(movie.id, e)}
                        className={`absolute top-2 right-2 p-1.5 rounded-full ${
                          inList ? 'bg-emerald-600 text-white' : 'bg-black/70 text-zinc-300 hover:text-white'
                        } border border-zinc-700 transition-colors`}
                        title={inList ? 'Remove from My List' : 'Add to My List'}
                      >
                        {inList ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                      </button>
                    </div>

                    {/* Movie Info */}
                    <div className="p-3 space-y-1">
                      <h3 className="text-xs font-bold text-white truncate group-hover:text-red-400 transition-colors">
                        {movie.title}
                      </h3>
                      <div className="flex items-center justify-between text-[10px] text-zinc-400">
                        <span>{movie.year}</span>
                        <span className="truncate max-w-[70px]">{movie.category}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 bg-zinc-900 border-t border-zinc-800 flex items-center justify-between text-xs text-zinc-400">
          <span>Project by <strong>Tellabandla Aishwarya</strong> • B.Tech AI & DS</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-white font-medium transition-colors"
          >
            Back to Portfolio
          </button>
        </div>

      </div>

      {/* Movie Details Dialog */}
      {selectedMovieForDetail && (
        <div className="fixed inset-0 z-60 bg-black/80 flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-zinc-900 border border-zinc-700 rounded-3xl p-6 space-y-4 shadow-2xl animate-in zoom-in-95">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xl font-bold text-white">{selectedMovieForDetail.title}</h3>
                <p className="text-xs text-red-400 font-semibold">{selectedMovieForDetail.genre}</p>
              </div>
              <button 
                onClick={() => setSelectedMovieForDetail(null)}
                className="p-1.5 rounded-full bg-zinc-800 hover:bg-zinc-700 text-zinc-300"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
              {selectedMovieForDetail.overview}
            </p>

            <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
              <div className="p-2.5 rounded-xl bg-zinc-800 border border-zinc-700">
                <span className="text-zinc-400 block text-[10px] uppercase">IMDb Score</span>
                <span className="text-base font-bold text-emerald-400">{selectedMovieForDetail.rating} / 10</span>
              </div>
              <div className="p-2.5 rounded-xl bg-zinc-800 border border-zinc-700">
                <span className="text-zinc-400 block text-[10px] uppercase">Duration</span>
                <span className="text-base font-bold text-white">{selectedMovieForDetail.duration}</span>
              </div>
            </div>

            <button
              onClick={() => setSelectedMovieForDetail(null)}
              className="w-full py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs"
            >
              Done
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
