import { useState, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import { Button } from './ui/button';

export function Hero() {
  const [displayText, setDisplayText] = useState('');
  const fullText = "Hey I am Ankur Banerjee";
  
  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index < fullText.length) {
        setDisplayText(fullText.slice(0, index + 1));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 100);

    return () => clearInterval(timer);
  }, []);

  const scrollToProjects = () => {
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen bg-gray-100 flex items-center justify-center pt-20">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Main Heading with Typewriter Effect */}
          <div className="mb-8">
            <h1 className="text-4xl md:text-6xl font-bold text-orange-600 mb-6 min-h-[1.2em] flex items-center justify-center">
              <span className="hover:scale-105 transition-transform duration-300 cursor-default">
                {displayText}
                <span className="animate-pulse">|</span>
              </span>
            </h1>
          </div>

          {/* Description */}
          <div className="mb-8 space-y-2">
            <p className="text-xl md:text-2xl font-semibold text-gray-800">
              A Frontend focused Developer building the frontend of Websites and web
            </p>
            <p className="text-xl md:text-2xl font-semibold text-gray-800">
              Applications that leads to the success of the overall product
            </p>
          </div>

          {/* CTA Button */}
          <div className="mb-12">
            <Button
              onClick={scrollToProjects}
              className="bg-yellow-400 hover:bg-green-400 text-black font-bold text-xl px-12 py-6 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              View Projects
            </Button>
          </div>

          {/* Scroll Indicator */}
          <div className="animate-bounce">
            <ChevronDown className="w-8 h-8 mx-auto text-gray-600" />
          </div>
        </div>
      </div>
    </section>
  );
}