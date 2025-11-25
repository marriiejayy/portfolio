import { FaGithub, FaLinkedin, FaTwitter, FaHeart } from 'react-icons/fa';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-600 dark:text-gray-300 mb-4 md:mb-0 flex items-center gap-2">
            © {currentYear} | Adesina Mariam |AI Developer
          </div>

          <div className="flex gap-4">
            {[
              { name: 'GitHub', icon: <FaGithub className="text-lg" />, url: 'https://github.com/marriiejayy?tab=repositories' },
              { name: 'LinkedIn', icon: <FaLinkedin className="text-lg" />, url: 'https://www.linkedin.com/in/adesina-mariam-b991aa295/' },
              { name: 'Twitter', icon: <FaTwitter className="text-lg" />, url: 'https://twitter.com' },
            ].map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center hover:bg-naija-green hover:text-white transition-all duration-300"
                aria-label={social.name}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;