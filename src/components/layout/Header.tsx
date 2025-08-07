import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaBars, FaTimes, FaMedal, FaUser, FaCog } from 'react-icons/fa';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      if (offset > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const navVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0 },
  };

  const mobileMenuVariants = {
    closed: { opacity: 0, x: "100%" },
    open: {
      opacity: 1,
      x: 0,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 20,
      },
    },
  };

  return (
    <header className={`fixed w-full top-0 z-50 ${scrolled ? 'bg-purple-900 shadow-lg' : 'bg-transparent'} transition-all duration-300`}>
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="flex items-center"
        >
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">Q</span>
            </div>
            <span className="text-xl md:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-indigo-500">
              QuizMaster
            </span>
          </div>
        </motion.div>
        
        {/* Desktop Menu */}
        <motion.nav 
          className="hidden md:flex"
          initial="hidden"
          animate="visible"
          variants={navVariants}
        >
          <ul className="flex space-x-8">
            {['Accueil', 'Catégories', 'Classement', 'Mon Profil'].map((item, index) => (
              <motion.li 
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.05, color: '#a855f7' }}
                className="text-white cursor-pointer font-medium"
              >
                {item}
              </motion.li>
            ))}
          </ul>
        </motion.nav>
        
        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <motion.button
            onClick={() => setIsOpen(!isOpen)}
            whileTap={{ scale: 0.9 }}
            className="text-white focus:outline-none"
          >
            {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </motion.button>
        </div>
      </div>
      
      {/* Mobile Menu Overlay */}
      <motion.div
        initial="closed"
        animate={isOpen ? "open" : "closed"}
        variants={mobileMenuVariants}
        className="fixed top-0 right-0 h-full w-4/5 bg-gradient-to-br from-purple-900 to-indigo-800 z-50 md:hidden"
      >
        <div className="flex flex-col h-full">
          <div className="flex justify-end p-4">
            <motion.button
              onClick={() => setIsOpen(false)}
              whileTap={{ scale: 0.9 }}
              className="text-white focus:outline-none"
            >
              <FaTimes size={24} />
            </motion.button>
          </div>
          
          <div className="flex flex-col px-8 pt-8 pb-12 space-y-6">
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center">
                <FaUser className="text-purple-700 text-xl" />
              </div>
              <div>
                <p className="text-white text-lg font-medium">Joueur123</p>
                <p className="text-purple-200 text-sm">Niveau 8</p>
              </div>
            </div>
            
            <motion.div
              whileTap={{ scale: 0.97 }}
              className="flex items-center space-x-4 py-4 border-b border-purple-700"
            >
              <FaUser size={20} className="text-purple-300" />
              <span className="text-white text-lg">Mon Profil</span>
            </motion.div>
            
            <motion.div
              whileTap={{ scale: 0.97 }}
              className="flex items-center space-x-4 py-4 border-b border-purple-700"
            >
              <FaMedal size={20} className="text-purple-300" />
              <span className="text-white text-lg">Classement</span>
            </motion.div>
            
            <motion.div
              whileTap={{ scale: 0.97 }}
              className="flex items-center space-x-4 py-4 border-b border-purple-700"
            >
              <FaCog size={20} className="text-purple-300" />
              <span className="text-white text-lg">Paramètres</span>
            </motion.div>
          </div>
          
          <div className="mt-auto p-6">
            <motion.button
              whileTap={{ scale: 0.95 }}
              className="w-full py-3 bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-medium rounded-lg"
            >
              Déconnexion
            </motion.button>
          </div>
        </div>
      </motion.div>
    </header>
  );
};

export default Header;
