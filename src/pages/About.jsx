import React from 'react';
import { Mail, MapPin, Users } from 'lucide-react';

export default function About() {
  return (
    <div className="max-w-4xl mx-auto p-6 pt-24">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-rose-600 mb-6">
          About Tech Bridge Club
        </h1>
        <p className="text-slate-400 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
          We are a community of passionate developers, designers, and innovators dedicated to bridging the gap between theoretical knowledge and practical industry skills.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-16">
        <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800">
          <h3 className="text-2xl font-bold text-slate-100 mb-4">Our Mission</h3>
          <p className="text-slate-400 leading-relaxed">
            To empower students with cutting-edge technological skills through hands-on projects, expert-led workshops, and a supportive collaborative environment.
          </p>
        </div>
        <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800">
          <h3 className="text-2xl font-bold text-slate-100 mb-4">What We Do</h3>
          <ul className="space-y-3 text-slate-400">
            <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-orange-500" /> Weekly coding sessions</li>
            <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-orange-500" /> Hackathons and competitions</li>
            <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-orange-500" /> Networking events with industry pros</li>
            <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-orange-500" /> Open-source contributions</li>
          </ul>
        </div>
      </div>

      <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-8 md:p-12 border border-slate-800 text-center">
        <Users size={48} className="mx-auto text-rose-500 mb-6" />
        <h2 className="text-3xl font-bold text-white mb-6">Join the Community</h2>
        <p className="text-slate-400 mb-8 max-w-xl mx-auto">
          Whether you're a beginner looking to write your first line of code or an advanced developer wanting to build something great, there's a place for you here.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a href="mailto:techbridgeclub@gmail.com" className="flex items-center justify-center gap-2 bg-rose-600 hover:bg-rose-500 text-white px-8 py-4 rounded-xl font-semibold transition-colors">
            <Mail size={20} />
            Contact Us
          </a>
          <button className="flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-white px-8 py-4 rounded-xl font-semibold transition-colors border border-slate-700">
            <MapPin size={20} />
            Find Us on Campus
          </button>
        </div>
      </div>
    </div>
  );
}
