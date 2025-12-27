import React, { useState } from 'react';
import { Music, Download, Save, X, Play } from 'lucide-react';
import './App.css';

function App() {
  const [bpm, setBpm] = useState(130);
  const [showPreview, setShowPreview] = useState(true);
  const [selectedGenres, setSelectedGenres] = useState(['Dembow']);
  const [selectedSounds, setSelectedSounds] = useState(['Melodies']);

  const genres = ['Afrobeats', 'Amapiano', 'Dembow', 'Reggae', 'Baile Funk', 'Bouyon', 'Drill', 'Jersey Club'];
  const soundTypes = ['Drums', 'Melodies', '808 & Bass'];

  const samplePacks = [
    { name: 'AFRO\nGOLD', label: 'DISCOVER PACK' },
    { name: 'AFRO\nTRAP DRUMS', label: 'DISCOVER PACK' },
    { name: 'REGGAETON\nBUNDLE', label: 'DISCOVER PACK' },
    { name: 'AMAPIANO\nGOLD', label: 'DISCOVER PACK' },
    { name: 'ISLAND\nBUNDLE', subtitle: 'DECKS & DANCEHALL', label: 'DISCOVER PACK' }
  ];

  const toggleGenre = (genre) => {
    setSelectedGenres(prev => 
      prev.includes(genre) ? prev.filter(g => g !== genre) : [...prev, genre]
    );
  };

  const toggleSound = (sound) => {
    setSelectedSounds(prev => 
      prev.includes(sound) ? prev.filter(s => s !== sound) : [...prev, sound]
    );
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="border-b border-gray-800">
        <nav className="container mx-auto px-4 py-4 flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="flex gap-0.5">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="w-1 bg-blue-500 rounded-sm" style={{ height: `${12 + i * 4}px` }}></div>
                ))}
              </div>
              <span className="text-xl font-bold">Afroplug</span>
            </div>
            <div className="hidden md:flex gap-6">
              <a href="#" className="hover:text-gray-300 transition-colors">Marketplace</a>
              <a href="#" className="hover:text-gray-300 transition-colors">Samples</a>
              <a href="#" className="hover:text-gray-300 transition-colors">Blog</a>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="px-4 py-2 border border-gray-700 rounded-full hover:border-gray-500 transition-colors text-sm">
              <span>AI Studio</span>
              <span className="ml-2 text-red-500">Credits</span>
            </button>
            <button className="p-2 hover:bg-gray-800 rounded-full transition-colors">
              <div className="w-6 h-6 bg-gray-700 rounded-full"></div>
            </button>
            <button className="p-2 hover:bg-gray-800 rounded-full transition-colors">
              <Music className="w-6 h-6" />
            </button>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {/* Left Column */}
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Craft Unique, Royalty-Free<br />Afro Loops in Seconds
            </h1>
            
            <div className="mb-6">
              <h2 className="text-xl font-semibold mb-2">Afroplug AI Generator</h2>
              <p className="text-gray-400 mb-2">
                AI-powered premium Afro sample generation.<br />
                Built by a leader in Afro music production.
              </p>
              <p className="text-gray-400">
                Unique by design. Royalty-free by default.
              </p>
            </div>

            {/* Genre Selection */}
            <div className="mb-8">
              <h3 className="text-sm font-semibold mb-3 text-gray-400">GENRE</h3>
              <div className="flex flex-wrap gap-2">
                {genres.map(genre => (
                  <button
                    key={genre}
                    onClick={() => toggleGenre(genre)}
                    className={`px-4 py-2 rounded-full border transition-all duration-200 ${
                      selectedGenres.includes(genre)
                        ? 'bg-red-600 border-red-600 text-white'
                        : 'border-gray-700 hover:border-gray-500 text-gray-300'
                    }`}
                  >
                    {genre}
                  </button>
                ))}
              </div>
            </div>

            {/* Sound Type Selection */}
            <div className="mb-8">
              <h3 className="text-sm font-semibold mb-3 text-gray-400">SOUND TYPE</h3>
              <div className="flex flex-wrap gap-2">
                {soundTypes.map(sound => (
                  <button
                    key={sound}
                    onClick={() => toggleSound(sound)}
                    className={`px-4 py-2 rounded-full border transition-all duration-200 ${
                      selectedSounds.includes(sound)
                        ? 'bg-red-600 border-red-600 text-white'
                        : 'border-gray-700 hover:border-gray-500 text-gray-300'
                    }`}
                  >
                    {sound}
                  </button>
                ))}
              </div>
            </div>

            {/* BPM Slider */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-sm font-semibold text-gray-400">BPM</h3>
                <span className="text-2xl font-bold">{bpm}</span>
              </div>
              <input
                type="range"
                min="60"
                max="180"
                value={bpm}
                onChange={(e) => setBpm(parseInt(e.target.value))}
                className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer slider"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>60</span>
                <span>180</span>
              </div>
            </div>

            {/* Generate Button */}
            <button className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-4 rounded-full mb-2 transition-all duration-200 transform hover:scale-[1.02]">
              GENERATE FREE PREVIEW
            </button>
            <p className="text-center text-sm text-gray-500">
              Preview only · 15 seconds · Unique every time
            </p>
          </div>

          {/* Right Column - Preview Modal */}
          <div className="lg:sticky lg:top-4 h-fit">
            {showPreview && (
              <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold">Dembow Loop Preview</h3>
                  <button 
                    onClick={() => setShowPreview(false)} 
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Waveform Visualization */}
                <div className="bg-gray-950 rounded-lg p-6 mb-4">
                  <svg viewBox="0 0 400 100" className="w-full h-32">
                    {[...Array(80)].map((_, i) => {
                      const height = Math.random() * 60 + 20;
                      const y = (100 - height) / 2;
                      return (
                        <rect
                          key={i}
                          x={i * 5}
                          y={y}
                          width="3"
                          height={height}
                          fill="#3b82f6"
                          opacity={0.8}
                        />
                      );
                    })}
                  </svg>
                </div>

                <div className="flex gap-4 text-sm text-gray-400 mb-4">
                  <span>Key: A minor</span>
                  <span>Tempo: 130 BPM</span>
                  <span>Length: 4 Bars</span>
                </div>

                <div className="flex gap-3">
                  <button className="flex-1 bg-gray-800 hover:bg-gray-700 text-white py-3 rounded-full transition-colors flex items-center justify-center gap-2">
                    <Save className="w-4 h-4" />
                    <span className="text-sm font-semibold">SAVE TO LIBRARY</span>
                  </button>
                  <button className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 rounded-full transition-colors flex items-center justify-center gap-2">
                    <Download className="w-4 h-4" />
                    <span className="text-sm font-semibold">DOWNLOAD LOOP</span>
                  </button>
                </div>
                <p className="text-center text-xs text-gray-500 mt-2">1 credit per download</p>
              </div>
            )}

            {/* Dembow Essentials Pack */}
            <div className="mt-6 bg-gray-900 rounded-lg p-6 border border-gray-800">
              <h3 className="text-sm font-semibold mb-4 text-gray-400">LOVE THIS VIBE?</h3>
              <p className="mb-4 text-gray-200">Discover our Dembow Sample Packs</p>
              
              <div className="flex gap-4 items-center mb-4">
                <div className="w-24 h-24 rounded bg-linear-to-br from-red-900 to-red-700 flex items-center justify-center shrink-0">
                  <span className="text-xs font-bold text-center leading-tight">DEMBOW<br/>ESSENTIALS</span>
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Dembow Essentials</h4>
                  <p className="text-sm text-gray-400">
                    Hard drums, shakers & percs<br />
                    Used by Afro & Caribbean grooves
                  </p>
                </div>
              </div>
              
              <button className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-full transition-all duration-200 transform hover:scale-[1.02]">
                DISCOVER PACK
              </button>
            </div>
          </div>
        </div>

        {/* Your Library Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-4">Your Library</h2>
          <p className="text-gray-400 mb-6">Saved loops · Generated sounds · Downloads</p>
          
          <div className="bg-gray-900 rounded-lg p-6 border border-gray-800 flex items-center justify-between hover:bg-gray-800 cursor-pointer transition-colors">
            <div className="flex items-center gap-6">
              <div className="w-32 h-20 bg-gray-950 rounded flex items-center justify-center">
                <Play className="w-8 h-8 text-blue-500" />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">Your Library</h3>
                <p className="text-sm text-gray-400">Saved loops · Generated sounds · Downloads</p>
              </div>
            </div>
            <div className="text-gray-400 text-2xl">→</div>
          </div>
        </section>

        {/* Sample Packs Section */}
        <section>
          <h2 className="text-3xl font-bold mb-2">WANT MORE?</h2>
          <p className="text-gray-400 mb-8">Explore all Afroplug Sample Packs</p>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {samplePacks.map((pack, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="bg-linear-to-br from-yellow-600 to-orange-800 rounded-lg aspect-square flex flex-col items-center justify-center mb-3 relative overflow-hidden group-hover:scale-105 transition-transform duration-200 p-4">
                  <h3 className="text-xl md:text-2xl font-bold text-center whitespace-pre-line">{pack.name}</h3>
                  {pack.subtitle && (
                    <p className="absolute bottom-4 text-xs text-center px-2">{pack.subtitle}</p>
                  )}
                </div>
                <button className="w-full bg-red-600 hover:bg-red-700 text-white text-xs md:text-sm font-semibold py-2 rounded-full transition-colors">
                  {pack.label}
                </button>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-800 mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="flex gap-0.5">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="w-1 bg-blue-500 rounded-sm" style={{ height: `${12 + i * 4}px` }}></div>
                ))}
              </div>
              <span className="text-xl font-bold">Afroplug</span>
            </div>
            <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400">
              <a href="#" className="hover:text-white transition-colors">Support</a>
              <a href="#" className="hover:text-white transition-colors">Licenses</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Afroplug.com</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;