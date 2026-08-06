import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  XCircle, 
  ChevronRight, 
  Play, 
  RotateCcw, 
  Award, 
  BrainCircuit,
  BarChart,
  Lightbulb
} from 'lucide-react';
import { questions } from './data';

type GameState = 'start' | 'playing' | 'results';

export default function App() {
  const [gameState, setGameState] = useState<GameState>('start');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const totalQuestions = questions.length;
  const currentQuestion = questions[currentQuestionIndex];

  const handleStart = () => {
    setGameState('playing');
    setCurrentQuestionIndex(0);
    setScore(0);
    setSelectedAnswer(null);
    setIsAnswerSubmitted(false);
  };

  const handleSelectOption = (index: number) => {
    if (isAnswerSubmitted) return;
    setSelectedAnswer(index);
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) return;
    
    setIsAnswerSubmitted(true);
    if (selectedAnswer === currentQuestion.correctAnswer) {
      setScore(prev => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setIsAnswerSubmitted(false);
    } else {
      setGameState('results');
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'Medium': return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'Challenging': return 'bg-rose-100 text-rose-800 border-rose-200';
      default: return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      <main className="max-w-3xl mx-auto px-4 py-8 md:py-16 min-h-screen flex flex-col justify-center">
        
        <AnimatePresence mode="wait">
          
          {/* --- START SCREEN --- */}
          {gameState === 'start' && (
            <motion.div
              key="start-screen"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 p-8 md:p-12 text-center border border-slate-100"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-indigo-50 text-indigo-600 mb-8">
                <BrainCircuit size={40} strokeWidth={1.5} />
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-4">
                Tech & Computing Fundamentals Quiz
              </h1>
              <p className="text-lg text-slate-500 mb-10 max-w-xl mx-auto leading-relaxed">
                Test your knowledge across {totalQuestions} questions covering Number Systems, Conversions, AR/VR, IoT, Cloud Computing, and Blockchain.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10 max-w-lg mx-auto text-left">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <div className="text-slate-400 mb-1"><BarChart size={20} /></div>
                  <div className="font-semibold text-slate-700">3 Levels</div>
                  <div className="text-sm text-slate-500">Easy to Challenging</div>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <div className="text-slate-400 mb-1"><BrainCircuit size={20} /></div>
                  <div className="font-semibold text-slate-700">{totalQuestions} Questions</div>
                  <div className="text-sm text-slate-500">Comprehensive</div>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <div className="text-slate-400 mb-1"><Lightbulb size={20} /></div>
                  <div className="font-semibold text-slate-700">Detailed</div>
                  <div className="text-sm text-slate-500">Explanations provided</div>
                </div>
              </div>

              <button
                onClick={handleStart}
                className="inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all active:scale-[0.98] shadow-lg shadow-indigo-200"
              >
                Start Quiz
                <Play fill="currentColor" size={20} />
              </button>
            </motion.div>
          )}

          {/* --- PLAYING SCREEN --- */}
          {gameState === 'playing' && (
            <motion.div
              key="playing-screen"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="w-full"
            >
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-semibold tracking-wider text-slate-400 uppercase">
                    Question {currentQuestionIndex + 1} of {totalQuestions}
                  </span>
                  <span className="text-sm font-semibold tracking-wider text-indigo-600 uppercase">
                    Score: {score}
                  </span>
                </div>
                <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-indigo-600 rounded-full"
                    initial={{ width: `${((currentQuestionIndex) / totalQuestions) * 100}%` }}
                    animate={{ width: `${((currentQuestionIndex + 1) / totalQuestions) * 100}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </div>

              <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 p-6 md:p-10 border border-slate-100">
                <div className="mb-8 flex flex-col items-start gap-4">
                  <span className={`px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-lg border ${getDifficultyColor(currentQuestion.difficulty)}`}>
                    {currentQuestion.difficulty}
                  </span>
                  <h2 className="text-2xl md:text-3xl font-bold text-slate-900 leading-tight">
                    {currentQuestion.text}
                  </h2>
                </div>

                <div className="space-y-3 mb-8">
                  {currentQuestion.options.map((option, index) => {
                    const isSelected = selectedAnswer === index;
                    const isCorrect = isAnswerSubmitted && index === currentQuestion.correctAnswer;
                    const isWrong = isAnswerSubmitted && isSelected && index !== currentQuestion.correctAnswer;
                    
                    let buttonStyle = "border-slate-200 bg-white hover:border-indigo-300 hover:bg-slate-50 text-slate-700";
                    if (isSelected && !isAnswerSubmitted) {
                      buttonStyle = "border-indigo-600 bg-indigo-50 text-indigo-900 ring-1 ring-indigo-600";
                    } else if (isCorrect) {
                      buttonStyle = "border-emerald-500 bg-emerald-50 text-emerald-900 ring-1 ring-emerald-500";
                    } else if (isWrong) {
                      buttonStyle = "border-rose-500 bg-rose-50 text-rose-900 ring-1 ring-rose-500";
                    } else if (isAnswerSubmitted) {
                      buttonStyle = "border-slate-100 bg-slate-50 text-slate-400 opacity-60";
                    }

                    return (
                      <button
                        key={index}
                        onClick={() => handleSelectOption(index)}
                        disabled={isAnswerSubmitted}
                        className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-center justify-between ${buttonStyle}`}
                      >
                        <span className="text-lg font-medium pr-4">{option}</span>
                        {isCorrect && <CheckCircle2 className="text-emerald-500 shrink-0" />}
                        {isWrong && <XCircle className="text-rose-500 shrink-0" />}
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence>
                  {isAnswerSubmitted && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="overflow-hidden"
                    >
                      <div className={`p-5 rounded-xl mb-8 ${
                        selectedAnswer === currentQuestion.correctAnswer 
                          ? 'bg-emerald-50 border border-emerald-100 text-emerald-900' 
                          : 'bg-rose-50 border border-rose-100 text-rose-900'
                      }`}>
                        <div className="font-bold mb-2 flex items-center gap-2">
                          {selectedAnswer === currentQuestion.correctAnswer ? (
                            <><CheckCircle2 size={20} className="text-emerald-600" /> Correct!</>
                          ) : (
                            <><XCircle size={20} className="text-rose-600" /> Incorrect</>
                          )}
                        </div>
                        <p className="text-sm opacity-90 leading-relaxed">
                          <span className="font-semibold block mb-1">Explanation:</span>
                          {currentQuestion.explanation}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex justify-end">
                  {!isAnswerSubmitted ? (
                    <button
                      onClick={handleSubmitAnswer}
                      disabled={selectedAnswer === null}
                      className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:hover:bg-indigo-600 text-white px-8 py-3.5 rounded-xl font-semibold text-lg transition-all active:scale-[0.98] shadow-md shadow-indigo-200"
                    >
                      Check Answer
                    </button>
                  ) : (
                    <button
                      onClick={handleNextQuestion}
                      className="bg-slate-900 hover:bg-slate-800 text-white px-8 py-3.5 rounded-xl font-semibold text-lg transition-all flex items-center gap-2 active:scale-[0.98] shadow-md"
                    >
                      {currentQuestionIndex < totalQuestions - 1 ? 'Next Question' : 'See Results'}
                      <ChevronRight size={20} />
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {/* --- RESULTS SCREEN --- */}
          {gameState === 'results' && (
            <motion.div
              key="results-screen"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 p-8 md:p-12 text-center border border-slate-100"
            >
              <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-indigo-50 text-indigo-600 mb-8 border-8 border-indigo-100">
                <Award size={48} strokeWidth={1.5} />
              </div>
              <h2 className="text-3xl font-extrabold text-slate-900 mb-2">Quiz Completed!</h2>
              <p className="text-lg text-slate-500 mb-8">Here's how you performed.</p>

              <div className="bg-slate-50 rounded-2xl p-8 mb-10 border border-slate-100 max-w-sm mx-auto">
                <div className="text-6xl font-black text-indigo-600 mb-2">
                  {Math.round((score / totalQuestions) * 100)}%
                </div>
                <div className="text-slate-600 font-medium text-lg">
                  {score} out of {totalQuestions} correct
                </div>
              </div>

              <button
                onClick={handleStart}
                className="inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all active:scale-[0.98] shadow-lg shadow-indigo-200"
              >
                <RotateCcw size={20} />
                Restart Quiz
              </button>
            </motion.div>
          )}

        </AnimatePresence>
      </main>
    </div>
  );
}
