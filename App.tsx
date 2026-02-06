
import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import SmokeEffect from './components/SmokeEffect';
import FloatingAction from './components/FloatingAction';

const App: React.FC = () => {
  // Simple scroll triggered animation observer
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen selection:bg-red-500 selection:text-white">
      {/* <SmokeEffect /> */}
      <Navbar />
      
      <main>
        <Hero />
        
        <div className="reveal">
          <About />
        </div>

        <section className="py-24 bg-[#111] overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
             <div className="text-center group reveal">
                <div className="w-16 h-16 bg-red-600/10 rounded-full flex items-center justify-center mx-auto mb-6 text-red-500 group-hover:bg-red-600 group-hover:text-white transition-all">
                   <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.99 7.99 0 0120 13a7.99 7.99 0 01-2.343 5.657z" /></svg>
                </div>
                <h3 className="text-xl font-bold uppercase mb-2">Authentic Flavor</h3>
                <p className="text-white/40 text-sm">Real wood smoke in every bite.</p>
             </div>
             <div className="text-center group reveal">
                <div className="w-16 h-16 bg-red-600/10 rounded-full flex items-center justify-center mx-auto mb-6 text-red-500 group-hover:bg-red-600 group-hover:text-white transition-all">
                   <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <h3 className="text-xl font-bold uppercase mb-2">Always Fresh</h3>
                <p className="text-white/40 text-sm">Daily selected premium cuts.</p>
             </div>
             <div className="text-center group reveal">
                <div className="w-16 h-16 bg-red-600/10 rounded-full flex items-center justify-center mx-auto mb-6 text-red-500 group-hover:bg-red-600 group-hover:text-white transition-all">
                   <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" /></svg>
                </div>
                <h3 className="text-xl font-bold uppercase mb-2">Top Service</h3>
                <p className="text-white/40 text-sm">Friendly vibes, local pride.</p>
             </div>
             <div className="text-center group reveal">
                <div className="w-16 h-16 bg-red-600/10 rounded-full flex items-center justify-center mx-auto mb-6 text-red-500 group-hover:bg-red-600 group-hover:text-white transition-all">
                   <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.701 2.701 0 00-1.5-.454M9 16v2m3-6v6m3-3v3M9 9h.01M12 12h.01M15 15h.01M18 18h.01" /></svg>
                </div>
                <h3 className="text-xl font-bold uppercase mb-2">Big Portions</h3>
                <p className="text-white/40 text-sm">Satisfying hunger since day one.</p>
             </div>
          </div>
        </section>

        <div className="reveal">
          <Menu />
        </div>

        <div className="reveal">
          <Gallery />
        </div>

        <div className="reveal">
          <Contact />
        </div>
      </main>

      <Footer />
      <FloatingAction />

      <style>{`
        .reveal {
          opacity: 0;
          transform: translateY(30px);
          transition: all 1s ease-out;
        }
        .reveal-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </div>
  );
};

export default App;
