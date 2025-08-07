import React from 'react';
import { motion } from 'framer-motion';
import { FaClock, FaLightbulb, FaRocket } from 'react-icons/fa';

interface QuizCardProps {
  title: string;
  category: string;
  difficulty: string;
  questions: number;
  time: number;
  image: string;
  popular?: boolean;
}

const QuizCard: React.FC<QuizCardProps> = ({
  title,
  category,
  difficulty,
  questions,
  time,
  image,
  popular = false
}) => {
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 12
      }
    },
    hover: {
      y: -10,
      boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.2), 0 10px 10px -5px rgba(0, 0, 0, 0.1)',
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 15
      }
    }
  };

  const getDifficultyColor = (level: string) => {
    switch(level.toLowerCase()) {
      case 'facile': return 'bg-green-500';
      case 'moyen': return 'bg-yellow-500';
      case 'difficile': return 'bg-red-500';
      default: return 'bg-blue-500';
    }
  };

  return (
    <motion.div 
      className="relative bg-white rounded-2xl overflow-hidden shadow-lg"
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover="hover"
    >
      {popular && (
        <div className="absolute top-4 right-4 z-10 bg-purple-600 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center">
          <FaRocket className="mr-1" />
          Populaire
        </div>
      )}
      
      <div className="relative h-44 overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="absolute bottom-0 left-0 p-4">
          <span className={`${getDifficultyColor(difficulty)} text-white text-xs font-bold px-2 py-1 rounded-full`}>
            {difficulty}
          </span>
        </div>
      </div>
      
      <div className="p-5">
        <h3 className="text-xl font-bold mb-2 text-gray-800">{title}</h3>
        <p className="text-purple-600 font-medium text-sm mb-3">{category}</p>
        
        <div className="flex justify-between items-center text-gray-600 text-sm mt-4">
          <div className="flex items-center">
            <FaLightbulb className="mr-1 text-yellow-500" />
            <span>{questions} questions</span>
          </div>
          <div className="flex items-center">
            <FaClock className="mr-1 text-blue-500" />
            <span>{time} min</span>
          </div>
        </div>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full mt-4 bg-gradient-to-r from-purple-500 to-indigo-600 text-white py-2.5 rounded-lg font-medium"
        >
          Jouer maintenant
        </motion.button>
      </div>
    </motion.div>
  );
};

export default QuizCard;
