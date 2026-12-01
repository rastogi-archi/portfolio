import { Toaster } from 'react-hot-toast';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Journey from './components/Journey';
import Education from './components/Education';
import TechStack from './components/TechStack';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';

const sections = [
  ['home', Hero],
  ['about', About],
  ['experience', Journey],
  ['education', Education],
  ['tech-stack', TechStack],
  ['projects', Projects],
  ['achievements', Achievements],
  ['contact', Contact],
];

const App = () => {
  return (
    <div className="min-h-screen bg-[#071426] font-sans text-[#eff6ff] selection:bg-blue-300 selection:text-[#071426]">
      <Navbar />

      <main>
        {sections.map(([id, Component]) => (
          <div
            key={id}
            id={id}
            className="scroll-mt-24"
          >
            <Component />
          </div>
        ))}
      </main>

      <Footer />

      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#10243d',
            color: '#eff6ff',
            border: '1px solid #23415f',
            borderRadius: '12px',
          },
        }}
      />
    </div>
  );
};

export default App;