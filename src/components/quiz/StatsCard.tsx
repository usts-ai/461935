import React from 'react';
import { motion } from 'framer-motion';
import { FaTrophy, FaFire, FaMedal, FaChartLine } from 'react-icons/fa';

interface StatsCardProps {
  score: number;
  streak: number;
  rank: number;
  totalQuizzes: number;
}

const StatsCard: React.FC<StatsCardProps> = ({ score, streak, rank, totalQuizzes }) => {
  const statItems = [
    { 
      title: 'Score total', 
      value: score.toLocaleString('fr-FR'), 
      icon: <FaTrophy className="text-yellow-500" />,
      color: 'from-yellow-400 to-yellow-600'
    },
    { 
      title: 'Série actuelle', 
      value: streak, 
      icon: <FaFire className="text-orange-500" />,
      color: 'from-orange-400 to-red-500'
    },
    { 
      title: 'Classement', 
      value: rank, 
      icon: <FaMedal className="text-blue-500" />,
      color: 'from-blue-400 to-indigo-500'
    },
    { 
      title: 'Quiz complétés', 
      value: totalQuizzes, 
      icon: <FaChartLine className="text-green-500" />,
      color: 'from-green-400 to-emerald-500'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-xl shadow-lg p-6 overflow-hidden"
    >
      <h2 className="text-xl font-bold text-gray-800 mb-5">Mes statistiques</h2>
      
      <div className="grid grid-cols-2 gap-4">
        {statItems.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 + 0.2 }}
            className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg p-4 relative overflow-hidden"
            whileHover={{ 
              scale: 1.03,
              boxShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.15)'
            }}
          >
            <div className="absolute -right-3 -top-3 w-16 h-16 opacity-10 rounded-full bg-gradient-to-br ${stat.color}"></div>
            <div className="flex items-center space-x-3 mb-2">
              <div className="p-2 rounded-lg bg-white">
                {stat.icon}
              </div>
              <span className="text-sm text-gray-600">{stat.title}</span>
            </div>
            <div className="ml-2">
              <span className="text-2xl font-bold text-gray-800">{stat.value}</span>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="mt-6 w-full bg-gradient-to-r from-purple-500 to-indigo-600 p-5 rounded-lg text-white relative overflow-hidden"
        whileHover={{ y: -5 }}
        transition={{ type: 'spring', stiffness: 300 }}
      >
        <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-white opacity-10"></div>
        <div className="absolute -left-10 -bottom-10 w-28 h-28 rounded-full bg-white opacity-10"></div>
        
        <h3 className="text-lg font-bold mb-2">Défi quotidien</h3>
        <p className="text-purple-100 mb-4">Complétez un quiz aujourd'hui pour maintenir votre série !</p>
        
        <div className="w-full bg-purple-700 h-2.5 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-gradient-to-r from-yellow-400 to-yellow-200"
            initial={{ width: 0 }}
            animate={{ width: '75%' }}
            transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
          />
        </div>
        <div className="flex justify-between mt-2 text-xs text-purple-200">
          <span>75% complété</span>
          <span>1 quiz restant</span>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default StatsCard;
