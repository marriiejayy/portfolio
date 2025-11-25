import { useState, useEffect, useRef } from 'react';
import { 
  FaReact, 
  FaJs, 
  FaHtml5, 
  FaPython,
  FaDatabase,
  FaGitAlt,
  FaNodeJs,
  FaCode,
  FaRocket,
  FaLightbulb
} from 'react-icons/fa';
import { 
  SiTailwindcss, 
  SiFastapi, 
  SiMysql
} from 'react-icons/si';

function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [animatedSkills, setAnimatedSkills] = useState([]);
  const skillsRef = useRef(null);

  const skills = [
    // Frontend Skills
    { 
      name: 'React', 
      level: 85, 
      category: 'frontend', 
      icon: <FaReact className="text-blue-500 text-2xl" /> 
    },
    { 
      name: 'JavaScript', 
      level: 80, 
      category: 'frontend', 
      icon: <FaJs className="text-yellow-500 text-2xl" /> 
    },
    { 
      name: 'HTML/CSS', 
      level: 90, 
      category: 'frontend', 
      icon: <FaHtml5 className="text-orange-500 text-2xl" /> 
    },
    { 
      name: 'Tailwind CSS', 
      level: 88, 
      category: 'frontend', 
      icon: <SiTailwindcss className="text-cyan-500 text-2xl" /> 
    },
    
    // Backend Skills
    { 
      name: 'Python', 
      level: 75, 
      category: 'backend', 
      icon: <FaPython className="text-blue-600 text-2xl" /> 
    },
    { 
      name: 'FastAPI', 
      level: 70, 
      category: 'backend', 
      icon: <SiFastapi className="text-green-500 text-2xl" /> 
    },
    { 
      name: 'Node.js', 
      level: 65, 
      category: 'backend', 
      icon: <FaNodeJs className="text-green-600 text-2xl" /> 
    },
    
    // Database Skills
    { 
      name: 'MySQL', 
      level: 72, 
      category: 'database', 
      icon: <SiMysql className="text-blue-700 text-2xl" /> 
    },
    { 
      name: 'SQL', 
      level: 75, 
      category: 'database', 
      icon: <FaDatabase className="text-gray-600 text-2xl" /> 
    },
    
    // Tools
    { 
      name: 'Git', 
      level: 80, 
      category: 'tools', 
      icon: <FaGitAlt className="text-orange-600 text-2xl" /> 
    },
    { 
      name: 'VS Code', 
      level: 90, 
      category: 'tools', 
      icon: <FaCode className="text-blue-500 text-2xl" /> 
    },
  ];

  const categories = [
    { id: 'all', name: 'All Skills' },
    { id: 'frontend', name: 'Frontend' },
    { id: 'backend', name: 'Backend' },
    { id: 'database', name: 'Database' },
    { id: 'tools', name: 'Tools' },
  ];

  const filteredSkills = activeCategory === 'all' 
    ? skills 
    : skills.filter(skill => skill.category === activeCategory);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const timer = setTimeout(() => {
            setAnimatedSkills(filteredSkills.map(skill => skill.name));
          }, 300);
          return () => clearTimeout(timer);
        }
      },
      { threshold: 0.2 }
    );

    if (skillsRef.current) {
      observer.observe(skillsRef.current);
    }

    return () => {
      if (skillsRef.current) {
        observer.unobserve(skillsRef.current);
      }
    };
  }, [filteredSkills]);

  return (
    <div ref={skillsRef} className="min-h-screen py-16 px-4 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Skills & Technologies</h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Here are the technologies I work with to bring ideas to life
          </p>
          <div className="w-24 h-1 bg-naija-green mx-auto mt-4"></div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-naija-green text-white shadow-lg'
                  : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map(skill => (
            <div
              key={skill.name}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Skill Header */}
              <div className="flex items-center gap-4 mb-4">
                <div>{skill.icon}</div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 dark:text-white">
                    {skill.name}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 capitalize">
                    {skill.category}
                  </p>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 mb-2">
                <div
                  className="bg-gradient-to-r from-naija-green to-green-500 h-3 rounded-full transition-all duration-1000 ease-out"
                  style={{
                    width: animatedSkills.includes(skill.name) ? `${skill.level}%` : '0%'
                  }}
                ></div>
              </div>

              {/* Percentage */}
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-300">Proficiency</span>
                <span className="text-lg font-bold text-naija-green">
                  {animatedSkills.includes(skill.name) ? `${skill.level}%` : '0%'}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Learning Journey */}
        <div className="mt-16 bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold mb-6 text-center">Learning Journey</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { phase: 'Started', tech: 'HTML/CSS', year: '2022', icon: <FaCode className="text-4xl text-naija-green mb-4" /> },
              { phase: 'Advanced', tech: 'JavaScript & React', year: '2023', icon: <FaRocket className="text-4xl text-naija-green mb-4" /> },
              { phase: 'Full-Stack', tech: 'Python & FastAPI', year: '2024', icon: <FaLightbulb className="text-4xl text-naija-green mb-4" /> },
            ].map((journey, index) => (
              <div key={index} className="text-center p-6 bg-gray-50 dark:bg-gray-700 rounded-lg">
                {journey.icon}
                <h3 className="text-xl font-bold mb-2">{journey.phase}</h3>
                <p className="text-naija-green font-semibold">{journey.tech}</p>
                <p className="text-gray-600 dark:text-gray-300">{journey.year}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Skills;