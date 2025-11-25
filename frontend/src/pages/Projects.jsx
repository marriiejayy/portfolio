import { useState, useEffect, useRef } from 'react';
import { 
  FaExternalLinkAlt,
  FaGithub
} from 'react-icons/fa';

function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [visibleProjects, setVisibleProjects] = useState([]);
  const projectsRef = useRef(null);

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'Full-stack online store with user authentication, cart system, and payment integration.',
      image: 'https://raw.githubusercontent.com/yourusername/ecommerce-project/main/screenshots/main.png',
      technologies: ['React', 'FastAPI', 'MySQL', 'Tailwind CSS'],
      category: 'fullstack',
      liveUrl: '#',
      githubUrl: '#',
      featured: true
    },
    {
      id: 2,
      title: 'The rise of Nigerian E-commerce',
      description: 'Responsive E-commerce website with layout and grid.',
      image: 'https://github.com/user-attachments/assets/db886f81-39a8-42d2-a46a-be79144d89d7',
      technologies: ['React', 'Tailwind CSS', 'Vite', 'JavaScript'],
      category: 'frontend',
      liveUrl: '#',
      githubUrl: 'https://github.com/marriiejayy/Tailwind_css/tree/master/day_two/blog-post-layout',
      featured: true
    },
    {
      id: 3,
      title: 'REST API Service',
      description: 'FastAPI backend with authentication, CRUD operations, and database integration.',
      image: 'https://raw.githubusercontent.com/yourusername/api-project/main/docs/api-screenshot.png',
      technologies: ['FastAPI', 'Python', 'MySQL', 'JWT'],
      category: 'backend',
      liveUrl: '#',
      githubUrl: '#',
      featured: false
    },
    {
      id: 4,
      title: 'Task Management App',
      description: 'Drag and drop task manager with real-time updates and team collaboration.',
      image: 'https://raw.githubusercontent.com/yourusername/task-app/main/public/screenshots/dashboard.png',
      technologies: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
      category: 'fullstack',
      liveUrl: '#',
      githubUrl: '#',
      featured: false
    },
    {
      id: 5,
      title: 'Weather Dashboard',
      description: 'Real-time weather application with location detection and forecasts.',
      image: 'https://raw.githubusercontent.com/yourusername/weather-app/main/src/assets/weather-dashboard.png',
      technologies: ['React', 'API Integration', 'Chart.js', 'Geolocation'],
      category: 'frontend',
      liveUrl: '#',
      githubUrl: '#',
      featured: false
    },
    {
      id: 6,
      title: 'Blog API',
      description: 'Content management system with user roles, comments, and file uploads.',
      image: 'https://raw.githubusercontent.com/yourusername/blog-api/main/documentation/admin-panel.png',
      technologies: ['FastAPI', 'MySQL', 'Python', 'Authentication'],
      category: 'backend',
      liveUrl: '#',
      githubUrl: '#',
      featured: false
    }
  ];

  const filters = [
    { id: 'all', name: 'All Projects' },
    { id: 'frontend', name: 'Frontend' },
    { id: 'backend', name: 'Backend' },
    { id: 'fullstack', name: 'Full Stack' },
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisibleProjects(filteredProjects.map(p => p.id));
        }
      },
      { threshold: 0.1 }
    );

    if (projectsRef.current) {
      observer.observe(projectsRef.current);
    }

    return () => {
      if (projectsRef.current) {
        observer.unobserve(projectsRef.current);
      }
    };
  }, [filteredProjects]);

  return (
    <div ref={projectsRef} className="min-h-screen py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">My Projects</h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Here are some of the projects I've built to showcase my skills and learning journey
          </p>
          <div className="w-24 h-1 bg-naija-green mx-auto mt-4"></div>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {filters.map(filter => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeFilter === filter.id
                  ? 'bg-naija-green text-white shadow-lg'
                  : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              {filter.name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map(project => (
            <div
              key={project.id}
              className={`bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden transition-all duration-500 hover:shadow-xl hover:scale-105 ${
                visibleProjects.includes(project.id)
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-10'
              } ${project.featured ? 'ring-2 ring-naija-green' : ''}`}
            >
              {/* Project Image - Full width container */}
              <div className="w-full h-64 bg-gray-200 dark:bg-gray-700 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-64 object-cover"
                  onError={(e) => {
                    // Fallback if image fails to load
                    e.target.src = 'https://via.placeholder.com/400x256/008751/ffffff?text=Project+Image';
                  }}
                />
              </div>

              <div className="p-6">
                {project.featured && (
                  <span className="inline-block bg-naija-green text-white text-xs font-bold px-3 py-1 rounded-full mb-3">
                    Featured
                  </span>
                )}
                
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-3">{project.title}</h3>
                
                <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">{project.description}</p>

                {/* Technologies as simple tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="bg-naija-green/10 text-naija-green text-sm px-3 py-1 rounded-full font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <a
                    href={project.liveUrl}
                    className="flex-1 bg-naija-green hover:bg-green-700 text-white text-center py-2 px-4 rounded-lg font-semibold transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
                  >
                    <FaExternalLinkAlt />
                    Live Demo
                  </a>
                  <a
                    href={project.githubUrl}
                    className="flex-1 border-2 border-gray-300 dark:border-gray-600 hover:border-naija-green text-gray-700 dark:text-gray-300 hover:text-naija-green text-center py-2 px-4 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <FaGithub />
                    Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <h2 className="text-2xl font-bold mb-4">Like what you see?</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            I'm always working on new projects and learning new technologies.
          </p>
          <a
            href="/contact"
            className="inline-block bg-naija-green hover:bg-green-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:scale-105"
          >
            Let's Work Together
          </a>
        </div>
      </div>
    </div>
  );
}

export default Projects;