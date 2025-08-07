import React from 'react';
import { motion } from 'framer-motion';
import { FaTrophy, FaMedal, FaCrown, FaGem, FaLock } from 'react-icons/fa';

interface Reward {
  id: number;
  name: string;
  description: string;
  icon: React.ReactNode;
  unlocked: boolean;
  progress: number;
}

const RewardsSection: React.FC = () => {
  const rewards: Reward[] = [
    {
      id: 1,
      name: "Débutant motivé",
      description: "Complétez 5 quiz",
      icon: <FaTrophy className="text-yellow-500" size={24} />,
      unlocked: true,
      progress: 100
    },
    {
      id: 2,
      name: "Expert en herbe",
      description: "Obtenez 3 scores parfaits",
      icon: <FaMedal className="text-blue-500" size={24} />,
      unlocked: true,
      progress: 100
    },
    {
      id: 3,
      name: "Maître du quiz",
      description: "Complétez 20 quiz",
      icon: <FaCrown className="text-yellow-600" size={24} />,
      unlocked: false,
      progress: 60
    },
    {
      id: 4,
      name: "Champion incontesté",
      description: "Maintenez une série de 7 jours",
      icon: <FaGem className="text-purple-500" size={24} />,
      unlocked: false,
      progress: 30
    }
  ];

  return (
    <section className="py-10">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">Mes Récompenses</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Débloque des badges et récompenses en relevant des défis et en améliorant tes performances aux quiz.</p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {rewards.map((reward, index) => (
            <motion.div
              key={reward.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -10, boxShadow: '0 15px 30px -5px rgba(0, 0, 0, 0.1)' }}
              className={`bg-white rounded-xl shadow-md p-6 relative overflow-hidden 
                ${reward.unlocked ? 'border-2 border-yellow-300' : 'border border-gray-200'}`}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-gray-100 to-transparent rounded-full -mr-16 -mt-16"></div>
              
              <div className="flex flex-col items-center justify-center space-y-4">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center 
                  ${reward.unlocked ? 'bg-gradient-to-br from-yellow-300 to-yellow-500' : 'bg-gray-200'}`}>
                  {reward.unlocked ? (
                    reward.icon
                  ) : (
                    <FaLock className="text-gray-400" size={18} />
                  )}
                </div>
                
                <h3 className="font-bold text-lg text-gray-800">{reward.name}</h3>
                <p className="text-gray-600 text-sm text-center">{reward.description}</p>
                
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <motion.div 
                    className={`h-2 rounded-full ${reward.unlocked ? 'bg-yellow-400' : 'bg-purple-600'}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${reward.progress}%` }}
                    transition={{ delay: 0.3, duration: 1 }}
                  />
                </div>
                
                <span className={`text-sm font-medium ${reward.unlocked ? 'text-yellow-500' : 'text-purple-600'}`}>
                  {reward.unlocked ? 'Débloqué!' : `${reward.progress}% complété`}
                </span>
              </div>
              
              {reward.unlocked && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5 + index * 0.1, type: 'spring', stiffness: 200 }}
                  className="absolute -top-1 -right-1 bg-gradient-to-br from-yellow-400 to-yellow-600 text-white p-1 rounded-bl-lg"
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M10 3L4.5 8.5L2 6" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RewardsSection;
