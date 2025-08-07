import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Header from '../../components/layout/Header';
import Footer from '../../components/layout/Footer';
import QuizCard from '../../components/quiz/QuizCard';
import StatsCard from '../../components/quiz/StatsCard';
import RewardsSection from '../../components/quiz/RewardsSection';
import Question from '../../components/quiz/Question';
import { featuredQuizzes, categoryQuizzes, sampleQuestions, categories, userStats } from '../../data/quizData';
import { FaSearch, FaArrowRight, FaRocket, FaChevronUp, FaChevronDown } from 'react-icons/fa';

const HomePage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showAllCategories, setShowAllCategories] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);

  const handleAnswerQuestion = (isCorrect: boolean) => {
    if (isCorrect) setScore(score + 1);
    
    setTimeout(() => {
      if (currentQuestionIndex < sampleQuestions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
      } else {
        setIsPlaying(false);
        setCurrentQuestionIndex(0);
      }
    }, 500);
  };

  const visibleCategories = showAllCategories ? categories : categories.slice(0, 4);
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-indigo-50 to-white">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pb-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900 to-indigo-900 z-0"></div>
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&q=80&w=1200')] bg-cover bg-center"></div>
        
        <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-t from-indigo-50 to-transparent"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <motion.div 
              className="text-center md:text-left md:w-1/2 mb-8 md:mb-0"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-purple-200">
                  Testez vos connaissances
                </span>
                <br />
                <motion.span 
                  className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-indigo-300"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                >
                  avec des quiz captivants
                </motion.span>
              </h1>
              <p className="text-purple-100 text-lg md:text-xl mb-6 md:max-w-lg">
                Découvrez des milliers de questions, gagnez des points et défiez vos amis dans une expérience ludique et éducative !
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center md:justify-start">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-medium rounded-lg flex items-center justify-center"
                  onClick={() => setIsPlaying(true)}
                >
                  Commencer maintenant
                  <FaArrowRight className="ml-2" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 bg-white text-purple-900 font-medium rounded-lg"
                >
                  Explorer les catégories
                </motion.button>
              </div>
            </motion.div>
            
            <motion.div 
              className="md:w-1/2 relative"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              {isPlaying ? (
                <div className="max-w-lg mx-auto">
                  <Question 
                    question={sampleQuestions[currentQuestionIndex].text}
                    options={sampleQuestions[currentQuestionIndex].options}
                    correctAnswer={sampleQuestions[currentQuestionIndex].correctAnswer}
                    onAnswer={handleAnswerQuestion}
                  />
                </div>
              ) : (
                <div className="relative w-full max-w-md mx-auto">
                  <div className="absolute inset-0 bg-purple-600 rounded-lg transform rotate-3 -z-10"></div>
                  <div className="bg-white p-5 md:p-6 rounded-lg shadow-xl">
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-xs font-medium text-purple-800 bg-purple-100 px-3 py-1 rounded-full">Quiz du jour</span>
                      <span className="text-xs font-medium text-yellow-800 bg-yellow-100 px-3 py-1 rounded-full flex items-center">
                        <FaRocket className="mr-1" /> Populaire
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Culture générale</h3>
                    <p className="text-gray-600 mb-4">Testez vos connaissances sur divers sujets avec ce quiz varié et captivant.</p>
                    <div className="flex justify-between text-sm text-gray-500 mb-5">
                      <span>10 questions</span>
                      <span>5 minutes</span>
                      <span>Niveau: Facile</span>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      className="w-full py-3 bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-medium rounded-lg"
                      onClick={() => setIsPlaying(true)}
                    >
                      Jouer maintenant
                    </motion.button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Stats Section */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">Quiz recommandés pour vous</h2>
              </motion.div>
              
              <motion.div 
                className="grid grid-cols-1 sm:grid-cols-2 gap-6"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                {featuredQuizzes.map((quiz) => (
                  <motion.div key={quiz.id} variants={itemVariants}>
                    <QuizCard 
                      title={quiz.title}
                      category={quiz.category}
                      difficulty={quiz.difficulty}
                      questions={quiz.questions}
                      time={quiz.time}
                      image={quiz.image}
                      popular={quiz.popular}
                    />
                  </motion.div>
                ))}
              </motion.div>
            </div>
            
            <div>
              <StatsCard 
                score={userStats.score}
                streak={userStats.streak}
                rank={userStats.rank}
                totalQuizzes={userStats.totalQuizzes}
              />
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="mt-6 bg-white rounded-xl shadow-lg p-6"
              >
                <h3 className="text-lg font-bold text-gray-800 mb-4">Progression de niveau</h3>
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-700 font-bold">
                    {userStats.level}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">Progression</span>
                      <span className="font-medium">{Math.round((userStats.nextLevel.current / userStats.nextLevel.required) * 100)}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <motion.div
                        className="h-2.5 rounded-full bg-gradient-to-r from-purple-500 to-indigo-600"
                        initial={{ width: 0 }}
                        animate={{ width: `${(userStats.nextLevel.current / userStats.nextLevel.required) * 100}%` }}
                        transition={{ delay: 0.6, duration: 1 }}
                      />
                    </div>
                  </div>
                </div>
                <div className="text-sm text-center text-gray-500">
                  <span>{userStats.nextLevel.current} / {userStats.nextLevel.required} points pour atteindre le niveau {userStats.level + 1}</span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Categories Section */}
      <section className="py-12 bg-gradient-to-br from-purple-50 to-indigo-50">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-between items-center mb-8"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Parcourir par catégorie</h2>
            <div className="relative">
              <input
                type="text"
                placeholder="Rechercher..."
                className="py-2 pl-10 pr-4 bg-white rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            </div>
          </motion.div>
          
          <motion.div
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-4 mb-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {visibleCategories.map((category, index) => (
              <motion.div 
                key={index} 
                variants={itemVariants}
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category.name)}
                className={`py-3 px-4 rounded-lg cursor-pointer flex items-center justify-between
                  ${selectedCategory === category.name ? 'bg-purple-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}
              >
                <div className="flex items-center">
                  <div className={`w-3 h-3 rounded-full ${category.color} mr-3`}></div>
                  <span className="font-medium">{category.name}</span>
                </div>
                <span className="text-xs px-2 py-1 rounded-full bg-opacity-20 
                  ${selectedCategory === category.name ? 'bg-white text-purple-600' : 'bg-purple-100 text-purple-700'}">
                  {category.count}
                </span>
              </motion.div>
            ))}
          </motion.div>
          
          {categories.length > 4 && (
            <div className="text-center mb-8">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowAllCategories(!showAllCategories)}
                className="text-purple-600 font-medium flex items-center mx-auto"
              >
                {showAllCategories ? (
                  <>
                    Voir moins <FaChevronUp className="ml-1" />
                  </>
                ) : (
                  <>
                    Voir toutes les catégories <FaChevronDown className="ml-1" />
                  </>
                )}
              </motion.button>
            </div>
          )}
          
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {categoryQuizzes.map((quiz) => (
              <motion.div key={quiz.id} variants={itemVariants}>
                <QuizCard 
                  title={quiz.title}
                  category={quiz.category}
                  difficulty={quiz.difficulty}
                  questions={quiz.questions}
                  time={quiz.time}
                  image={quiz.image}
                  popular={quiz.popular}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
      
      {/* Rewards Section */}
      <RewardsSection />
      
      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-br from-purple-900 to-indigo-800 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1200')] bg-cover bg-center mix-blend-overlay"></div>
        
        <div className="absolute top-0 left-0 right-0 h-10 bg-gradient-to-b from-indigo-50 to-transparent"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-3xl md:text-4xl font-bold text-white mb-4"
            >
              Prêt à tester vos connaissances ?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-purple-200 text-lg mb-8"
            >
              Rejoignez notre communauté de quiz passionnés et commencez à gagner des récompenses dès aujourd'hui !
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-white text-purple-900 font-medium rounded-lg"
              >
                S'inscrire gratuitement
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-transparent border border-white text-white font-medium rounded-lg"
              >
                En savoir plus
              </motion.button>
            </motion.div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default HomePage;
