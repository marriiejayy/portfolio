import { useState, useEffect, useRef } from 'react';
import { FaDownload, FaCertificate, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

function About() {
  const [isVisible, setIsVisible] = useState(false);
  const aboutRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (aboutRef.current) {
      observer.observe(aboutRef.current);
    }

    return () => {
      if (aboutRef.current) {
        observer.unobserve(aboutRef.current);
      }
    };
  }, []);

  const downloadResume = () => {
    const link = document.createElement('a');
    link.href = '/resume.pdf';
    link.download = 'Developer_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div ref={aboutRef} className="min-h-screen py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Me</h1>
          <div className="w-24 h-1 bg-naija-green mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className={`space-y-6 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
          }`}>
            <div className="relative">
              <div className="w-80 h-80 mx-auto rounded-2xl bg-gradient-to-br from-naija-green to-green-600 p-2">
                <div className="w-full h-full bg-gray-200 dark:bg-gray-700 rounded-2xl overflow-hidden">
                  {/* Use direct path from public folder */}
                  <img 
                    src="/images/profile.jpg" 
                    alt="Adesina Mariam"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 text-center">
              {[
                { value: '2+', label: 'Years Exp' },
                { value: '10+', label: 'Projects' },
                { value: '5+', label: 'Technologies' },
              ].map((stat, index) => (
                <div key={index} className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-lg">
                  <div className="text-2xl font-bold text-naija-green">{stat.value}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className={`space-y-6 transition-all duration-700 delay-300 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
          }`}>
            <h2 className="text-3xl font-bold mb-4">Full-Stack Developer</h2>
            
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              Hello! I'm a passionate full-stack developer with expertise in modern web technologies. 
              I love creating efficient, scalable solutions that provide excellent user experiences.
            </p>

            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              My journey in web development started with a curiosity about how websites work, 
              and it has evolved into a passion for building applications that solve real-world problems.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
              {[
                { label: 'Name', value: 'Adesina Mariam', icon: <div className="w-4 h-4 bg-naija-green rounded-full"></div> },
                { label: 'Email', value: 'madesina011@example.com', icon: <FaEnvelope className="text-naija-green" /> },
                { label: 'Location', value: 'Ogun State, Nigeria', icon: <FaMapMarkerAlt className="text-naija-green" /> },
              ].map((info, index) => (
                <div key={index} className="flex items-center gap-3">
                  {info.icon}
                  <div>
                    <span className="font-semibold text-gray-800 dark:text-white">{info.label}:</span>
                    <span className="text-gray-600 dark:text-gray-300 ml-2">{info.value}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <button
                onClick={downloadResume}
                className="bg-naija-green hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 flex items-center gap-2 justify-center"
              >
                <FaDownload />
                Download Resume
              </button>
              <button className="border-2 border-naija-green text-naija-green hover:bg-naija-green hover:text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center gap-2 justify-center">
                <FaCertificate />
                View Certificates
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;