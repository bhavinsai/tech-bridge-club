import React, { useState } from 'react';
import { BookOpen, Video, FileText, Download, PlayCircle, ExternalLink, Code2 } from 'lucide-react';

export default function Resources() {
  const [activeTab, setActiveTab] = useState('Tutorials');

  const categories = [
    { name: 'Tutorials', icon: Video, color: 'text-rose-400', bg: 'bg-rose-500/10', activeBg: 'bg-rose-500/20 border-rose-500/50' },
    { name: 'Documentation', icon: FileText, color: 'text-blue-400', bg: 'bg-blue-500/10', activeBg: 'bg-blue-500/20 border-blue-500/50' },
    { name: 'E-Books', icon: BookOpen, color: 'text-amber-400', bg: 'bg-amber-500/10', activeBg: 'bg-amber-500/20 border-amber-500/50' },
  ];

  const tutorialsData = [
    { title: 'React JS Full Course for Beginners', author: 'FreeCodeCamp', duration: '12 Hours', link: 'https://www.youtube.com/watch?v=bMknfKXIFA8', thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80' },
    { title: 'Python for Beginners - Full Course', author: 'Programming with Mosh', duration: '6 Hours', link: 'https://www.youtube.com/watch?v=_uQrJ0TkZlc', thumbnail: 'https://images.unsplash.com/photo-1526379095098-d400fd0bfce8?w=800&q=80' },
    { title: 'Data Structures and Algorithms', author: 'NeetCode', duration: '15 Hours', link: 'https://www.youtube.com/watch?v=RBSGKlAvoiM', thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80' },
    { title: 'Full Stack Web Development', author: 'Traversy Media', duration: '10 Hours', link: 'https://www.youtube.com/watch?v=nu_pCVPKzTk', thumbnail: 'https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=800&q=80' },
  ];

  const docsData = [
    { title: 'MDN Web Docs', tech: 'HTML, CSS, JavaScript', author: 'Mozilla Foundation', link: 'https://developer.mozilla.org/' },
    { title: 'React Official Documentation', tech: 'React.js', author: 'Meta', link: 'https://react.dev/' },
    { title: 'Python Official Docs', tech: 'Python', author: 'Python Software Foundation', link: 'https://docs.python.org/3/' },
    { title: 'Tailwind CSS Documentation', tech: 'CSS Framework', author: 'Tailwind Labs', link: 'https://tailwindcss.com/docs' },
  ];

  const ebooksData = [
    { title: 'Eloquent JavaScript', author: 'Marijn Haverbeke', format: 'Web / PDF', size: 'Free Online', link: 'https://eloquentjavascript.net/' },
    { title: 'You Don\'t Know JS', author: 'Kyle Simpson', format: 'GitHub Repository', size: 'Free Online', link: 'https://github.com/getify/You-Dont-Know-JS' },
    { title: 'Pro Git', author: 'Scott Chacon & Ben Straub', format: 'Web / EPUB', size: 'Available to Download', link: 'https://git-scm.com/book/en/v2' },
    { title: 'Automate the Boring Stuff with Python', author: 'Al Sweigart', format: 'Web Book', size: 'Free Online', link: 'https://automatetheboringstuff.com/' },
  ];

  return (
    <div className="max-w-6xl mx-auto p-6 pt-24 min-h-screen">
      <div className="flex flex-col gap-2 mb-12">
        <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-600">
          Learning Resources
        </h1>
        <p className="text-slate-400 text-lg">Curated materials to level up your skills.</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 mb-12 overflow-x-auto pb-4 hide-scrollbar">
        {categories.map(cat => {
          const isActive = activeTab === cat.name;
          return (
            <button 
              key={cat.name} 
              onClick={() => setActiveTab(cat.name)}
              className={`flex items-center gap-3 px-6 py-3 rounded-xl border transition-all duration-300 ${cat.bg} whitespace-nowrap
                ${isActive ? cat.activeBg + ' scale-105 shadow-lg' : 'border-slate-800 hover:border-slate-700 opacity-70 hover:opacity-100'}
              `}
            >
              <cat.icon size={20} className={cat.color} />
              <span className={`font-semibold ${isActive ? 'text-white' : 'text-slate-300'}`}>{cat.name}</span>
            </button>
          )
        })}
      </div>

      {/* Content Area */}
      <div className="w-full transition-all duration-500">
        
        {/* Tutorials Tab */}
        {activeTab === 'Tutorials' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {tutorialsData.map((tutorial, idx) => (
              <a key={idx} href={tutorial.link} target="_blank" rel="noopener noreferrer" className="group flex flex-col sm:flex-row bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-rose-500/50 transition-colors">
                <div className="relative w-full sm:w-48 h-48 sm:h-full overflow-hidden">
                  <img src={tutorial.thumbnail} alt={tutorial.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-transparent transition-colors flex items-center justify-center">
                    <PlayCircle size={48} className="text-white opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all drop-shadow-lg" />
                  </div>
                </div>
                <div className="p-6 flex flex-col justify-between flex-1">
                  <div>
                    <h3 className="text-xl font-bold text-slate-100 mb-2 line-clamp-2">{tutorial.title}</h3>
                    <p className="text-slate-400 font-medium">{tutorial.author}</p>
                  </div>
                  <div className="flex items-center gap-2 mt-4 text-sm text-rose-400 font-semibold bg-rose-500/10 w-fit px-3 py-1.5 rounded-lg">
                    <Video size={16} />
                    {tutorial.duration}
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}

        {/* Documentation Tab */}
        {activeTab === 'Documentation' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {docsData.map((doc, idx) => (
              <a key={idx} href={doc.link} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-6 bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-blue-500/50 transition-colors">
                <div className="w-16 h-16 rounded-2xl bg-blue-500/10 flex flex-shrink-0 items-center justify-center group-hover:bg-blue-500/20 transition-colors">
                  <Code2 size={32} className="text-blue-400" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-slate-100 mb-1 group-hover:text-blue-400 transition-colors">{doc.title}</h3>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 text-sm text-slate-400">
                    <span className="font-medium">{doc.tech}</span>
                    <span className="hidden sm:inline">&bull;</span>
                    <span>By {doc.author}</span>
                  </div>
                </div>
                <ExternalLink size={24} className="text-slate-600 group-hover:text-blue-400 transition-colors" />
              </a>
            ))}
          </div>
        )}

        {/* E-Books Tab */}
        {activeTab === 'E-Books' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ebooksData.map((book, idx) => (
              <a key={idx} href={book.link} target="_blank" rel="noopener noreferrer" className="group flex flex-col justify-between bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-amber-500/50 transition-colors">
                <div className="flex gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center flex-shrink-0 group-hover:bg-amber-500/20 transition-colors">
                    <BookOpen size={24} className="text-amber-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-100 mb-1 leading-tight group-hover:text-amber-400 transition-colors">{book.title}</h3>
                    <p className="text-slate-400">By {book.author}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-slate-800 pt-4">
                  <div className="flex items-center gap-2 text-sm text-slate-400">
                    <FileText size={16} />
                    {book.format}
                  </div>
                  <div className="flex items-center gap-2 text-amber-400 font-semibold bg-amber-500/10 px-4 py-2 rounded-xl group-hover:bg-amber-500 group-hover:text-white transition-colors">
                    <Download size={18} />
                    {book.size}
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
