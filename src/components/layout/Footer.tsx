import React from 'react';
import { motion } from 'framer-motion';
import { FaTwitter, FaInstagram, FaFacebook, FaYoutube, FaArrowUp } from 'react-icons/fa';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const footerLinks = [
    { title: "À propos", items: ["Notre mission", "L'équipe", "Témoignages", "Carrières"] },
    { title: "Ressources", items: ["Centre d'aide", "Blog", "Tutoriels", "FAQ"] },
    { title: "Légal", items: ["Conditions d'utilisation", "Politique de confidentialité", "Mentions légales", "Cookies"] }
  ];

  const iconVariants = {
    hover: { y: -5, scale: 1.2, color: "#a855f7" }
  };

  return (
    <footer className="bg-gradient-to-b from-purple-900 to-indigo-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">Q</span>
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-indigo-500">
                QuizMaster
              </span>
            </div>
            <p className="text-gray-300 mb-6 pr-4">
              Testez vos connaissances, défiez vos amis et découvrez de nouveaux sujets passionnants avec notre application de quiz.
            </p>
            <div className="flex space-x-4">
              {[FaTwitter, FaInstagram, FaFacebook, FaYoutube].map((Icon, index) => (
                <motion.div 
                  key={index}
                  className="bg-indigo-800 hover:bg-indigo-700 w-10 h-10 rounded-full flex items-center justify-center cursor-pointer transition-colors"
                  whileHover="hover"
                  variants={iconVariants}
                >
                  <Icon size={18} />
                </motion.div>
              ))}
            </div>
          </div>
          
          {/* Footer Links */}
          {footerLinks.map((section, idx) => (
            <div key={idx} className="col-span-1">
              <h3 className="text-lg font-semibold mb-4">{section.title}</h3>
              <ul className="space-y-2">
                {section.items.map((item, index) => (
                  <motion.li 
                    key={index}
                    whileHover={{ x: 5 }}
                    className="text-gray-300 hover:text-white cursor-pointer"
                  >
                    {item}
                  </motion.li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="mt-12 pt-8 border-t border-purple-800 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © 2025 QuizMaster. Tous droits réservés.
          </p>
          <motion.button
            onClick={scrollToTop}
            className="flex items-center space-x-2 bg-purple-800 hover:bg-purple-700 px-4 py-2 rounded-full transition-colors"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaArrowUp size={12} />
            <span className="text-sm font-medium">Retour en haut</span>
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
