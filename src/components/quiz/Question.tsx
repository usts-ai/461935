import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface QuestionProps {
  question: string;
  options: string[];
  correctAnswer: number;
  onAnswer: (isCorrect: boolean) => void;
}

const Question: React.FC<QuestionProps> = ({
  question,
  options,
  correctAnswer,
  onAnswer
}) => {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  
  const handleOptionSelect = (index: number) => {
    if (answered) return;
    
    setSelectedOption(index);
    setAnswered(true);
    
    const isCorrect = index === correctAnswer;
    setTimeout(() => {
      onAnswer(isCorrect);
    }, 1500);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const getOptionClasses = (index: number) => {
    if (!answered) return 'border-gray-200 hover:border-purple-400 hover:bg-purple-50';
    
    if (index === correctAnswer) return 'border-green-500 bg-green-50';
    
    if (index === selectedOption && index !== correctAnswer) {
      return 'border-red-500 bg-red-50';
    }
    
    return 'border-gray-200 opacity-50';
  };

  return (
    <motion.div
      className="bg-white rounded-xl shadow-lg p-6 md:p-8"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-6">{question}</h2>
      
      <motion.div
        className="space-y-3"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {options.map((option, index) => (
          <motion.div 
            key={index}
            variants={itemVariants}
            onClick={() => handleOptionSelect(index)}
            className={`p-4 border-2 rounded-lg cursor-pointer transition-all duration-300 ${getOptionClasses(index)}`}
          >
            <div className="flex items-center">
              <div className={`w-6 h-6 rounded-full border-2 mr-3 flex items-center justify-center
                ${selectedOption === index ? 'border-purple-600 bg-purple-600' : 'border-gray-400'}
                ${answered && index === correctAnswer ? 'border-green-500 bg-green-500' : ''}
                ${answered && selectedOption === index && index !== correctAnswer ? 'border-red-500 bg-red-500' : ''}`}
              >
                {(selectedOption === index || (answered && index === correctAnswer)) && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-2 h-2 bg-white rounded-full"
                  />
                )}
              </div>
              <span className="text-gray-700">{option}</span>
            </div>
            
            {answered && index === correctAnswer && (
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="ml-9 mt-2 text-sm text-green-600"
              >
                Bonne réponse !
              </motion.p>
            )}
            
            {answered && selectedOption === index && index !== correctAnswer && (
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="ml-9 mt-2 text-sm text-red-600"
              >
                Mauvaise réponse !
              </motion.p>
            )}
          </motion.div>
        ))}
      </motion.div>
      
      {answered && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-6 flex justify-end"
        >
          <motion.div
            className="text-right"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ 
              type: "spring",
              stiffness: 200,
              damping: 10,
              delay: 1
            }}
          >
            <p className="text-gray-500 mb-2">
              {selectedOption === correctAnswer ? 'Bien joué !' : 'Continuez à apprendre !'}
            </p>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default Question;
