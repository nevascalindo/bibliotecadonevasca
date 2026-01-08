import React, { useState, useMemo, useEffect } from 'react';
import { Search, Filter, Download, Calendar, HardDrive, Package, X, ChevronLeft, ChevronRight } from 'lucide-react';
import fitgirlData from './dataFITGIRLREPACK.json';
import dodiData from './dataDODIREPACK.json';
import onlineData from './dataONLINEFIXME.json';
import logo from './LOGO.png';

const GameStore = () => {
  const [games] = useState([...fitgirlData.d, ...dodiData.d, ...onlineData.d]); 
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRepack, setSelectedRepack] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  const [showSearch, setShowSearch] = useState(false);
  const [showFilters, setShowFilters] = useState(false);  
  const [headerVisible, setHeaderVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [showHomePage, setShowHomePage] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const gamesPerPage = 50;

  // Controle de scroll do header
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY < 10) {
        setHeaderVisible(true);
      } else if (currentScrollY > lastScrollY) {
        setHeaderVisible(false);
      } else {
        setHeaderVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  // Extrair repacks únicos
  const repacks = useMemo(() => {
    const unique = [...new Set(games.map(g => g.c).filter(Boolean))];
    return ['all', ...unique];
  }, [games]);

  // Filtrar e ordenar jogos
  const filteredGames = useMemo(() => {
    let filtered = games;
    
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      filtered = games.filter(game => 
        game._n.toLowerCase().includes(searchLower)
      );
    }
    
    if (selectedRepack !== 'all') {
      filtered = filtered.filter(game => game.c === selectedRepack);
    }

    filtered.sort((a, b) => {
      if (sortBy === 'name') return a._n.localeCompare(b._n);
      if (sortBy === 'date') return new Date(b.d) - new Date(a.d);
      if (sortBy === 'size') {
        const sizeA = parseFloat(a.t);
        const sizeB = parseFloat(b.t);
        return sizeB - sizeA;
      }
      return 0;
    });

    return filtered;
  }, [games, searchTerm, selectedRepack, sortBy]);

  // Calcular paginação
  const totalPages = Math.ceil(filteredGames.length / gamesPerPage);
  const startIndex = (currentPage - 1) * gamesPerPage;
  const endIndex = startIndex + gamesPerPage;
  const currentGames = filteredGames.slice(startIndex, endIndex);

  // Reset página quando filtros mudarem
  useEffect(() => {
    setCurrentPage(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [searchTerm, selectedRepack, sortBy]);

  // Mudar página
  const goToPage = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Gerar números de páginas para mostrar
  const getPageNumbers = () => {
    const pages = [];
    const maxPagesToShow = 5;
    
    if (totalPages <= maxPagesToShow) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) pages.push(i);
        pages.push('...');
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push('...');
        for (let i = totalPages - 3; i <= totalPages; i++) pages.push(i);
      } else {
        pages.push(1);
        pages.push('...');
        pages.push(currentPage - 1);
        pages.push(currentPage);
        pages.push(currentPage + 1);
        pages.push('...');
        pages.push(totalPages);
      }
    }
    
    return pages;
  };

  // Página inicial
  if (showHomePage) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center" style={{ fontFamily: "'Saira', 'Inter', system-ui, sans-serif" }}>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Saira:wght@100;200;300;400;500;600;700&display=swap');
          
          * {
            font-weight: 200;
          }

          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes pulse {
            0%, 100% {
              opacity: 1;
            }
            50% {
              opacity: 0.7;
            }
          }

          .fade-in-up {
            animation: fadeInUp 1s ease-out;
          }

          .pulse-slow {
            animation: pulse 3s ease-in-out infinite;
          }
        `}</style>

        <div className="text-center px-4 fade-in-up">
          <h1 className="text-5xl text-white mb-4" style={{ fontWeight: 300 }}>
            Biblioteca do
          </h1>
          <img 
            src={logo}
            alt="Logo" 
            className="mx-auto h-48 mb-8 pulse-slow"
          />
          <button
            onClick={() => setShowHomePage(false)}
            className="bg-white hover:bg-zinc-200 text-black px-8 py-4 rounded-lg text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            style={{ fontWeight: 400 }}
          >
            Entrar no Site
          </button>

          <div className="mt-8 text-zinc-600 text-sm">
            {games.length.toLocaleString()} jogos disponíveis
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black" style={{ fontFamily: "'Saira', 'Inter', system-ui, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Saira:wght@100;200;300;400;500;600;700&display=swap');
        
        * {
          font-weight: 200;
        }
        
        .hover-shine {
          transition: all 0.3s ease;
        }
        
        .hover-shine:hover {
          color: #e0e0e0;
          text-shadow: 0 0 20px rgba(255, 255, 255, 0.3);
        }

        .smooth-transition {
          transition: all 0.3s ease;
        }

        .slide-in {
          animation: slideIn 0.3s ease;
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

      {/* Header */}
      <header 
        className={`bg-black backdrop-blur-xl border-b-2 border-white fixed top-0 left-0 right-0 z-50 smooth-transition ${
          headerVisible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 
              className="text-2xl text-white hover-shine cursor-pointer"
              onClick={() => setShowHomePage(true)}
            >
              Biblioteca do Nevasca
            </h1>

            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  setShowSearch(!showSearch);
                  setShowFilters(false);
                }}
                className="p-3 hover:bg-zinc-900 rounded-lg text-white smooth-transition hover-shine"
                title="Buscar"
              >
                <Search className="w-5 h-5" />
              </button>
              
              <button
                onClick={() => {
                  setShowFilters(!showFilters);
                  setShowSearch(false);
                }}
                className="p-3 hover:bg-zinc-900 rounded-lg text-white smooth-transition hover-shine"
                title="Filtros"
              >
                <Filter className="w-5 h-5" />
              </button>
            </div>
          </div>

          {showSearch && (
            <div className="mt-4 slide-in">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-zinc-500 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Buscar jogos..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  autoFocus
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-lg pl-12 pr-12 py-3 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-600 focus:border-zinc-600 smooth-transition"
                />
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm('')}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-zinc-500 hover:text-white smooth-transition"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>
              <div className="mt-2 text-zinc-400 text-sm">
                {filteredGames.length.toLocaleString()} {filteredGames.length === 1 ? 'jogo encontrado' : 'jogos encontrados'}
              </div>
            </div>
          )}

          {showFilters && (
            <div className="mt-4 space-y-3 slide-in">
              <div>
                <label className="block text-zinc-400 text-sm mb-2">Ordenar por</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-zinc-600 cursor-pointer smooth-transition"
                >
                  <option value="name" className="bg-zinc-800">Nome A-Z</option>
                  <option value="date" className="bg-zinc-800">Mais Recente</option>
                  <option value="size" className="bg-zinc-800">Maior Tamanho</option>
                </select>
              </div>

              <div>
                <label className="block text-zinc-400 text-sm mb-2">Repack</label>
                <select
                  value={selectedRepack}
                  onChange={(e) => setSelectedRepack(e.target.value)}
                  className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-zinc-600 cursor-pointer smooth-transition"
                >
                  {repacks.map(repack => (
                    <option key={repack} value={repack} className="bg-zinc-800">
                      {repack === 'all' ? 'Todos Repacks' : repack}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}
        </div>
      </header>

      <div className="h-20"></div>

      {/* Grid de Jogos */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {filteredGames.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🎮</div>
            <p className="text-zinc-400 text-lg hover-shine">Nenhum jogo encontrado</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {currentGames.map((game, index) => (
                <div
                  key={startIndex + index}
                  className="bg-black rounded-xl overflow-hidden border border-white hover:border-zinc-400 smooth-transition hover:shadow-2xl hover:shadow-white/10"
                >
                  <div className="p-4">
                    <h3 className="text-white text-lg mb-3 line-clamp-2 hover-shine cursor-default min-h-[3.5rem]">
                      {game._n}
                    </h3>

                    <div className="space-y-2 mb-4">
                      {game.c && (
                        <div className="flex items-center gap-2 text-sm text-zinc-400 hover-shine">
                          <Package className="w-4 h-4 flex-shrink-0" />
                          <span className="truncate">{game.c}</span>
                        </div>
                      )}
                      {game.t && (
                        <div className="flex items-center gap-2 text-sm text-zinc-400 hover-shine">
                          <HardDrive className="w-4 h-4 flex-shrink-0" />
                          <span>{game.t}</span>
                        </div>
                      )}
                      {game.d && (
                        <div className="flex items-center gap-2 text-sm text-zinc-400 hover-shine">
                          <Calendar className="w-4 h-4 flex-shrink-0" />
                          <span>{game.d}</span>
                        </div>
                      )}
                    </div>

                    <a
                      href={game._u}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 w-full bg-white hover:bg-zinc-200 text-zinc-900 py-3 rounded-lg smooth-transition hover:shadow-lg"
                    >
                      <Download className="w-4 h-4" />
                      Download
                    </a>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Paginação */}
            {totalPages > 1 && (
              <div className="mt-12 flex items-center justify-center gap-2 flex-wrap">
                <button
                  onClick={() => goToPage(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="p-2 border border-white rounded-lg text-white hover:bg-zinc-900 disabled:opacity-30 disabled:cursor-not-allowed smooth-transition"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                {getPageNumbers().map((page, index) => (
                  page === '...' ? (
                    <span key={`ellipsis-${index}`} className="px-3 py-2 text-zinc-500">
                      ...
                    </span>
                  ) : (
                    <button
                      key={page}
                      onClick={() => goToPage(page)}
                      className={`px-4 py-2 border rounded-lg smooth-transition ${
                        currentPage === page
                          ? 'bg-white text-black border-white'
                          : 'border-white text-white hover:bg-zinc-900'
                      }`}
                    >
                      {page}
                    </button>
                  )
                ))}

                <button
                  onClick={() => goToPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="p-2 border border-white rounded-lg text-white hover:bg-zinc-900 disabled:opacity-30 disabled:cursor-not-allowed smooth-transition"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}

            <div className="text-center mt-6 text-zinc-500 text-sm">
              Página {currentPage} de {totalPages} • Mostrando {startIndex + 1}-{Math.min(endIndex, filteredGames.length)} de {filteredGames.length.toLocaleString()} jogos
            </div>
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-16 py-8 border-t-2 border-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-white text-sm mb-4 hover-shine">
            Biblioteca do Nevasca - Feito por:
          </p>
          <img 
            src={logo}
            alt="Logo" 
            className="mx-auto h-12 opacity-80 hover:opacity-100 smooth-transition"
          />
        </div>
      </footer>
    </div>
  );
};

export default GameStore;