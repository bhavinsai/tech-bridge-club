import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, Clock, X, Loader2, AlertCircle } from 'lucide-react';
import { auth, db } from '../firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export default function Events() {
  const [user, setUser] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [formData, setFormData] = useState({ year: '1st Year', section: '', rollNo: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const now = new Date();
  // Using dates around the current time to simulate an active window
  const activeHackathonStart = new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000); // Started 2 days ago
  const activeHackathonEnd = new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000); // Ends in 3 days

  const events = [
    { 
      id: 1, 
      title: 'Tech Bridge Hackathon 2026', 
      date: 'Nov 12 - Nov 14, 2026', 
      time: '9:00 AM (48 Hours)', 
      location: 'Main Campus Center', 
      type: 'Hackathon',
      isHackathon: true,
      registrationStart: activeHackathonStart,
      registrationEnd: activeHackathonEnd
    },
    { id: 2, title: 'Intro to React Workshop', date: 'Oct 15, 2026', time: '5:00 PM', location: 'Room 101', type: 'Workshop' },
    { id: 3, title: 'AI Ethics Panel', date: 'Nov 05, 2026', time: '4:00 PM', location: 'Virtual', type: 'Panel' },
  ];

  const handleRegisterClick = (event) => {
    if (!user) {
      alert('Please Sign In with Google (using the button in the Navbar) before registering for this event.');
      return;
    }
    setSelectedEvent(event);
    setSubmitSuccess(false);
    setSubmitError('');
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setFormData({ year: '1st Year', section: '', rollNo: '' });
    setSelectedEvent(null);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!formData.section || !formData.rollNo) {
      setSubmitError('Please fill out all fields.');
      return;
    }

    setIsSubmitting(true);
    setSubmitError('');

    try {
      await addDoc(collection(db, 'hackathon_registrations'), {
        eventId: selectedEvent.id,
        eventTitle: selectedEvent.title,
        userId: user.uid,
        userName: user.displayName,
        userEmail: user.email,
        year: formData.year,
        section: formData.section.toUpperCase(),
        rollNo: formData.rollNo.toUpperCase(),
        registeredAt: serverTimestamp()
      });
      setSubmitSuccess(true);
    } catch (error) {
      console.error('Error submitting registration:', error);
      setSubmitError('Failed to submit registration. Make sure your Firebase config is set up correctly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6 pt-24 min-h-screen">
      <div className="flex flex-col gap-2 mb-12">
        <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
          Upcoming Events
        </h1>
        <p className="text-slate-400 text-lg">Join us at our next gathering.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {events.map(event => {
          let buttonText = "RSVP Now";
          let buttonDisabled = false;
          let buttonClasses = "bg-slate-800 hover:bg-purple-600 text-white";

          if (event.isHackathon) {
            const isBeforeStart = now < event.registrationStart;
            const isAfterEnd = now > event.registrationEnd;

            if (isBeforeStart) {
              buttonText = "Registration Opens Soon";
              buttonDisabled = true;
              buttonClasses = "bg-slate-800/50 text-slate-500 cursor-not-allowed";
            } else if (isAfterEnd) {
              buttonText = "Registration Closed";
              buttonDisabled = true;
              buttonClasses = "bg-rose-900/20 text-rose-500 border border-rose-900/50 cursor-not-allowed";
            } else {
              buttonText = "Register Now";
              buttonClasses = "bg-purple-600 hover:bg-purple-500 text-white shadow-lg shadow-purple-500/25";
            }
          }

          return (
            <div key={event.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-purple-500/50 transition-colors group flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <span className={`${event.isHackathon ? 'bg-pink-500/10 text-pink-400' : 'bg-purple-500/10 text-purple-400'} text-xs font-semibold px-3 py-1 rounded-full`}>
                    {event.type}
                  </span>
                  {event.isHackathon && !buttonDisabled && (
                    <span className="flex items-center gap-1 text-xs font-medium text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-md">
                      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></span>
                      Open
                    </span>
                  )}
                </div>
                <h3 className="text-2xl font-semibold mb-4 text-slate-200 group-hover:text-white transition-colors">{event.title}</h3>
                
                <div className="space-y-3 text-sm text-slate-400">
                  <div className="flex items-center gap-3">
                    <Calendar size={18} className="text-purple-400" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock size={18} className="text-purple-400" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin size={18} className="text-purple-400" />
                    <span>{event.location}</span>
                  </div>
                </div>
              </div>
              
              <button 
                onClick={() => event.isHackathon ? handleRegisterClick(event) : alert("Regular RSVP functionality coming soon!")}
                disabled={buttonDisabled}
                className={`w-full mt-8 py-3 rounded-xl font-medium transition-colors ${buttonClasses}`}
              >
                {buttonText}
              </button>
            </div>
          );
        })}
      </div>

      {/* Registration Modal */}
      {isModalOpen && selectedEvent && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-md overflow-hidden shadow-2xl relative animate-in fade-in zoom-in duration-200">
            <button 
              onClick={handleModalClose}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-colors"
            >
              <X size={20} />
            </button>
            
            <div className="p-6 md:p-8">
              <h2 className="text-2xl font-bold text-white mb-2">Register</h2>
              <p className="text-slate-400 text-sm mb-6">You are registering for <strong className="text-purple-400">{selectedEvent.title}</strong>.</p>
              
              {submitSuccess ? (
                <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-6 text-center">
                  <div className="w-12 h-12 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Calendar className="text-emerald-400" size={24} />
                  </div>
                  <h3 className="text-lg font-bold text-emerald-400 mb-2">Registration Complete!</h3>
                  <p className="text-slate-300 text-sm mb-6">Your spot is secured. We've recorded your details and will contact you soon.</p>
                  <button 
                    onClick={handleModalClose}
                    className="w-full bg-slate-800 hover:bg-slate-700 text-white font-medium py-3 rounded-xl transition-colors"
                  >
                    Close
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  {submitError && (
                    <div className="flex items-start gap-3 bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm p-3 rounded-xl">
                      <AlertCircle size={18} className="shrink-0 mt-0.5" />
                      <p>{submitError}</p>
                    </div>
                  )}
                  
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-300 ml-1">Academic Year</label>
                    <select 
                      value={formData.year}
                      onChange={(e) => setFormData({...formData, year: e.target.value})}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all appearance-none"
                    >
                      <option>1st Year</option>
                      <option>2nd Year</option>
                      <option>3rd Year</option>
                      <option>4th Year</option>
                    </select>
                  </div>
                  
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-300 ml-1">Section</label>
                    <input 
                      type="text" 
                      placeholder="e.g., CSE-A"
                      value={formData.section}
                      onChange={(e) => setFormData({...formData, section: e.target.value})}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-300 ml-1">Roll Number</label>
                    <input 
                      type="text" 
                      placeholder="Enter your roll no"
                      value={formData.rollNo}
                      onChange={(e) => setFormData({...formData, rollNo: e.target.value})}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                    />
                  </div>

                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-purple-600 hover:bg-purple-500 disabled:bg-purple-600/50 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-xl transition-all shadow-lg shadow-purple-500/25 mt-4 flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={20} className="animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      'Confirm Registration'
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
