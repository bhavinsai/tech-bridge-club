import React from 'react';
import { ArrowRight, Code, Calendar, BookOpen, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Hero Section */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 pt-32 pb-16">
        <div className="max-w-5xl w-full text-center space-y-8">
          <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-600 animate-pulse-slow">
            Tech Bridge Club
          </h1>
          <p className="text-xl md:text-2xl text-slate-400 font-light max-w-4xl mx-auto leading-relaxed">
            The Tech Bridge Club is an initiative developed to create a strong connection between academic learning and real-world technical exposure for engineering students.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 pt-8">
            <Link to="/projects" className="group flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/25">
              View Projects
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/events" className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 border border-slate-700 hover:border-slate-600">
              Upcoming Events
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-16 mt-16 border-t border-slate-800/50">
            {[
              { icon: Code, label: 'Projects', to: '/projects', color: 'text-blue-400' },
              { icon: Calendar, label: 'Events', to: '/events', color: 'text-purple-400' },
              { icon: BookOpen, label: 'Resources', to: '/resources', color: 'text-green-400' },
              { icon: Users, label: 'About Us', to: '/about', color: 'text-orange-400' },
            ].map((item, i) => (
              <Link key={i} to={item.to} className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-slate-900/50 hover:bg-slate-800 transition-colors border border-slate-800/50 hover:border-slate-700 group">
                <item.icon size={32} className={`${item.color} group-hover:scale-110 transition-transform`} />
                <span className="font-medium text-slate-300">{item.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Abstract Section */}
      <div className="bg-slate-900/50 py-24 border-t border-slate-800/50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="space-y-8 text-lg text-slate-400 leading-relaxed">
            <h2 className="text-3xl font-bold text-slate-100 mb-8">Our Mission & Vision</h2>
            <p>
              The Tech Bridge Club aims to address the gap between theoretical knowledge and practical application by providing a structured environment where students can explore emerging technologies, participate in hands-on projects, and engage in continuous skill development. The club functions as a centralized technical community that promotes learning beyond the classroom through workshops, seminars, coding sessions, and technical events. By encouraging active participation and curiosity-driven learning, the club helps students gain confidence in applying their knowledge to solve real-world problems.
            </p>
            <p>
              The platform also ensures that students from different branches of engineering can collaborate, share ideas, and learn from one another, thereby promoting interdisciplinary growth and innovation. One of the major objectives of the Tech Bridge Club is to prepare students for industry requirements and professional challenges. The club emphasizes project-based learning, where students work on real-time problems, develop solutions, and showcase their outcomes. This approach enhances problem-solving abilities, teamwork, and communication skills, which are essential in today’s competitive job market.
            </p>
            <p>
              The club also provides guidance on internships, certifications, and career pathways, helping students make informed decisions about their future. Through mentorship programs and peer learning, members gain exposure to industry trends, best practices, and technological advancements. Regular updates on hackathons, competitions, and internship opportunities ensure that students remain aware of valuable experiences that can strengthen their resumes and practical knowledge.
            </p>
            <p>
              Overall, the Tech Bridge Club serves as a bridge between students, technology, and industry expectations. Its primary goal is to foster a culture of continuous learning, innovation, and self-improvement among engineering students. By offering a supportive and collaborative environment, the club motivates students to take initiative in building their technical skills and professional profiles. The club is designed to be inclusive, scalable, and adaptable to evolving technological trends, ensuring long-term relevance and impact. Through its activities and learning-driven approach, the Tech Bridge Club contributes to the holistic development of students, enabling them to become skilled, confident, and industry-ready professionals who can successfully meet future technological challenges.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
