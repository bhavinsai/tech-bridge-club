import React from 'react';
import { ExternalLink, Code } from 'lucide-react';

export default function Projects() {
  const projects = [
    { title: 'Campus Navigation App', desc: 'A mobile app to help students find their classes easily using AR.', tags: ['React Native', 'Firebase', 'ARKit'] },
    { title: 'Club Management System', desc: 'Web portal for club members to RSVP, manage roles, and share resources.', tags: ['Next.js', 'Tailwind', 'PostgreSQL'] },
    { title: 'AI Study Assistant', desc: 'Discord bot that helps students summarize notes and generate quizzes.', tags: ['Python', 'OpenAI', 'Discord.js'] },
  ];

  return (
    <div className="max-w-6xl mx-auto p-6 pt-24">
      <div className="flex flex-col gap-2 mb-12">
        <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-600">
          Our Projects
        </h1>
        <p className="text-slate-400 text-lg">Check out what we've been building.</p>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {projects.map((project, idx) => (
          <div key={idx} className="group relative bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:-translate-y-1 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/10">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
            <h3 className="text-3xl font-bold mb-4 text-slate-100">{project.title}</h3>
            <p className="text-slate-400 mb-8 leading-relaxed">{project.desc}</p>
            
            <div className="flex flex-wrap gap-2 mb-8">
              {project.tags.map(tag => (
                <span key={tag} className="bg-slate-800 text-slate-300 text-sm px-4 py-1.5 rounded-full border border-slate-700">
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex gap-4">
              <button className="flex items-center gap-2 text-sm font-semibold bg-white text-slate-950 px-5 py-2.5 rounded-xl hover:bg-slate-200 transition-colors">
                <Code size={18} />
                View Source
              </button>
              <button className="flex items-center gap-2 text-sm font-semibold bg-slate-800 text-white px-5 py-2.5 rounded-xl hover:bg-slate-700 transition-colors">
                <ExternalLink size={18} />
                Live Demo
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
