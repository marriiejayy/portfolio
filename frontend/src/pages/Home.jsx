import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { FaCode, FaLaptopCode, FaServer, FaLightbulb, FaRocket } from 'react-icons/fa';

function Home() {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const heroRef = useRef(null);

  const titles = ['AI Developer','Full-Stack Developer', 'Frontend Developer', 'Backend Developer', 'Python Enthusiast', 'Problem Solver'];
  const typingSpeed = 100;
  const erasingSpeed = 50;
  const pauseTime = 2000;

  useEffect(() => {
    let timeout;

    const currentTitle = titles[currentIndex];

    if (!isDeleting) {
      // Typing phase
      if (displayText.length < currentTitle.length) {
        timeout = setTimeout(() => {
          setDisplayText(currentTitle.slice(0, displayText.length + 1));
        }, typingSpeed);
      } else {
        // Finished typing, wait then start deleting
        timeout = setTimeout(() => {
          setIsDeleting(true);
        }, pauseTime);
      }
    } else {
      // Deleting phase
      if (displayText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayText(currentTitle.slice(0, displayText.length - 1));
        }, erasingSpeed);
      } else {
        // Finished deleting, move to next title
        setIsDeleting(false);
        setCurrentIndex((currentIndex + 1) % titles.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayText, currentIndex, isDeleting, titles]);

  return (
    <div ref={heroRef} className="min-h-screen flex items-center justify-center">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <div className="w-32 h-32 mx-auto mb-8 rounded-full bg-gradient-to-r from-naija-green to-green-600 p-1 animate-float">
          <div className="w-full h-full bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center">
            <FaCode className="text-4xl text-naija-green" />
          </div>
        </div>

        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Hi, I am  <span className="text-naija-green">Mariam</span>
        </h1>

        <div className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-6 h-8">
          {displayText}
          <span className="animate-pulse">|</span>
        </div>

        <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
          I create beautiful, functional web applications using React, Tailwind CSS, 
          and FastAPI. I am passionate about clean code and user experience.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            to="/projects"
            className="bg-naija-green hover:bg-green-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl flex items-center gap-2"
          >
            <FaRocket />
            View My Work
          </Link>
          <Link
            to="/contact"
            className="border-2 border-naija-green text-naija-green dark:text-green-400 dark:border-green-400 hover:bg-naija-green hover:text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center gap-2"
          >
            <FaLightbulb />
            Get In Touch
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 max-w-2xl mx-auto">
          {[
            { number: '10+', label: 'Projects', icon: <FaLaptopCode className="text-2xl text-naija-green" /> },
            { number: '5+', label: 'Technologies', icon: <FaCode className="text-2xl text-naija-green" /> },
            { number: '2+', label: 'Years Learning', icon: <FaLightbulb className="text-2xl text-naija-green" /> },
            { number: '100%', label: 'Passionate', icon: <FaServer className="text-2xl text-naija-green" /> },
          ].map((stat, index) => (
            <div key={index} className="text-center p-4 rounded-lg bg-white dark:bg-gray-800 shadow-lg">
              <div className="flex justify-center mb-2">{stat.icon}</div>
              <div className="text-2xl font-bold text-naija-green">{stat.number}</div>
              <div className="text-gray-600 dark:text-gray-300">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;