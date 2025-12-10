import React, { useState } from 'react';
import { CheckCircle, XCircle, Trophy, ArrowRight, RefreshCcw, Star } from 'lucide-react';
import { QuizQuestion } from '../types';

const questions: QuizQuestion[] = [
  {
    id: 1,
    question: "_____ there a theme park 80 years ago?",
    questionZh: "80年前這裡有一個主題公園嗎？",
    options: ["Was", "Were"],
    correctAnswer: "Was",
    explanation: "Singular noun (a theme park) uses 'Was'. (單數名詞用 Was)"
  },
  {
    id: 2,
    question: "_____ there any buses in the city?",
    questionZh: "城市裡有一些公車嗎？",
    options: ["Was", "Were"],
    correctAnswer: "Were",
    explanation: "Plural noun (buses) uses 'Were'. (複數名詞用 Were)"
  },
  {
    id: 3,
    question: "Did _____ have air-conditioners?",
    questionZh: "有人有空調嗎？",
    options: ["anybody", "nobody"],
    correctAnswer: "anybody",
    explanation: "We use 'anybody' in questions. (疑問句中使用 anybody)"
  },
  {
    id: 4,
    question: "No, _____ had a mobile phone back then.",
    questionZh: "不，那時候沒有人有手機。",
    options: ["anybody", "nobody"],
    correctAnswer: "nobody",
    explanation: "We use 'nobody' for negative statements. (否定陳述用 nobody)"
  },
  {
    id: 5,
    question: "_____ there an airport near the farm?",
    questionZh: "農場附近有一個機場嗎？",
    options: ["Was", "Were"],
    correctAnswer: "Was",
    explanation: "Singular noun (an airport) uses 'Was'. (單數名詞用 Was)"
  },
  {
    id: 6,
    question: "_____ there any tall buildings in the rainforest?",
    questionZh: "雨林區那時候有高樓大廈嗎？",
    options: ["Was", "Were"],
    correctAnswer: "Were",
    explanation: "Plural noun (buildings) uses 'Were'. (複數名詞用 Were)"
  },
  {
    id: 7,
    question: "Did _____ see the little bunny?",
    questionZh: "有人看到那隻小兔子嗎？",
    options: ["anybody", "nobody"],
    correctAnswer: "anybody",
    explanation: "We use 'anybody' in questions. (疑問句中使用 anybody)"
  },
  {
    id: 8,
    question: "_____ there a train station in Bunnyburrow?",
    questionZh: "兔窩鎮有一個火車站嗎？",
    options: ["Was", "Were"],
    correctAnswer: "Was",
    explanation: "Singular noun (a train station) uses 'Was'. (單數名詞用 Was)"
  },
  {
    id: 9,
    question: "No, _____ wanted to eat the frozen pawpsicle.",
    questionZh: "不，沒有人想吃那個冰棒。",
    options: ["anybody", "nobody"],
    correctAnswer: "nobody",
    explanation: "We use 'nobody' for negative statements. (否定陳述用 nobody)"
  },
  {
    id: 10,
    question: "_____ there any computers 100 years ago?",
    questionZh: "100年前有電腦嗎？",
    options: ["Was", "Were"],
    correctAnswer: "Were",
    explanation: "Plural noun (computers) uses 'Were'. (複數名詞用 Were)"
  },
  {
    id: 11,
    question: "Did _____ hear the lion roar?",
    questionZh: "有人聽到獅子的吼叫聲嗎？",
    options: ["anybody", "nobody"],
    correctAnswer: "anybody",
    explanation: "We use 'anybody' in questions. (疑問句中使用 anybody)"
  },
  {
    id: 12,
    question: "_____ there much traffic in the morning?",
    questionZh: "早上的交通流量大嗎？",
    options: ["Was", "Were"],
    correctAnswer: "Was",
    explanation: "Uncountable noun (traffic) uses 'Was'. (不可數名詞用 Was)"
  },
  {
    id: 13,
    question: "No, _____ was at the police station.",
    questionZh: "不，沒有人在警察局。",
    options: ["anybody", "nobody"],
    correctAnswer: "nobody",
    explanation: "We use 'nobody' for negative statements. (否定陳述用 nobody)"
  },
  {
    id: 14,
    question: "_____ there any friendly animals?",
    questionZh: "那裡有一些友善的動物嗎？",
    options: ["Was", "Were"],
    correctAnswer: "Were",
    explanation: "Plural noun (animals) uses 'Were'. (複數名詞用 Were)"
  },
  {
    id: 15,
    question: "_____ there a donut on the desk?",
    questionZh: "桌上有一個甜甜圈嗎？",
    options: ["Was", "Were"],
    correctAnswer: "Was",
    explanation: "Singular noun (a donut) uses 'Was'. (單數名詞用 Was)"
  }
];

const Quiz: React.FC = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const handleAnswer = (option: string) => {
    if (selectedOption) return; // Prevent double clicking

    setSelectedOption(option);
    const correct = option === questions[currentQuestion].correctAnswer;
    setIsCorrect(correct);

    if (correct) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
      setIsCorrect(null);
    } else {
      setShowResult(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
    setSelectedOption(null);
    setIsCorrect(null);
  };

  if (showResult) {
    return (
      <div className="max-w-xl mx-auto text-center animate-fade-in p-8 bg-white rounded-3xl shadow-xl border-b-8 border-yellow-200 mt-8">
        <div className="mb-6 flex justify-center">
          <div className="bg-yellow-100 p-6 rounded-full animate-bounce-short">
            <Trophy className="text-yellow-500 w-24 h-24" strokeWidth={1.5} />
          </div>
        </div>
        <h2 className="text-4xl font-black text-purple-900 mb-2 brand-font">Good Job!</h2>
        <p className="text-2xl text-gray-500 font-bold mb-6">做得好！</p>
        
        <div className="bg-gray-50 rounded-2xl p-6 mb-8 inline-block w-full">
            <p className="text-gray-400 font-bold uppercase tracking-widest text-sm mb-2">Final Score</p>
            <p className="text-6xl font-black text-purple-600 leading-none">{score} <span className="text-2xl text-gray-400">/ {questions.length}</span></p>
        </div>

        <button
          onClick={restartQuiz}
          className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-4 px-8 rounded-2xl text-xl shadow-lg shadow-purple-200 transition-transform active:scale-95 flex items-center justify-center gap-2"
        >
          <RefreshCcw size={24} strokeWidth={2.5} /> Try Again / 再試一次
        </button>
      </div>
    );
  }

  const question = questions[currentQuestion];

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white rounded-3xl shadow-sm overflow-hidden border-2 border-indigo-50">
        {/* Progress Bar */}
        <div className="bg-gray-100 h-3 w-full">
          <div 
            className="bg-orange-500 h-full transition-all duration-500 rounded-r-full"
            style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
          ></div>
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex justify-between items-center mb-6">
            <span className="text-gray-400 font-black text-sm uppercase tracking-widest bg-gray-100 px-3 py-1 rounded-lg">Question {currentQuestion + 1} / {questions.length}</span>
            <span className="text-indigo-600 font-black text-lg">Score: {score}</span>
          </div>

          <div className="min-h-[160px] flex flex-col justify-center mb-6">
            <h3 className="text-3xl sm:text-4xl font-black text-gray-800 mb-3 brand-font leading-tight">
                {question.question}
            </h3>
            <p className="text-gray-500 text-xl font-bold">
                {question.questionZh}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            {question.options.map((option) => (
              <button
                key={option}
                onClick={() => handleAnswer(option)}
                disabled={selectedOption !== null}
                className={`p-6 rounded-2xl border-b-4 text-2xl font-black transition-all flex justify-between items-center ${
                  selectedOption === option 
                    ? isCorrect
                      ? 'bg-green-100 border-green-500 text-green-700 translate-y-[2px] border-b-2'
                      : 'bg-red-100 border-red-500 text-red-700 translate-y-[2px] border-b-2'
                    : selectedOption !== null && option === question.correctAnswer
                      ? 'bg-green-50 border-green-200 text-green-600'
                      : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-indigo-50 hover:border-indigo-300 hover:text-indigo-700 active:translate-y-[2px] active:border-b-2'
                }`}
              >
                {option}
                {selectedOption === option && (
                  isCorrect ? <CheckCircle size={32} strokeWidth={3} className="text-green-500"/> : <XCircle size={32} strokeWidth={3} className="text-red-500"/>
                )}
              </button>
            ))}
          </div>

          {selectedOption && (
            <div className="animate-fade-in bg-blue-50 p-5 rounded-2xl border border-blue-100 mb-6 flex gap-4 items-start">
              <div className="bg-blue-100 p-2 rounded-full shrink-0">
                <CheckCircle size={24} className="text-blue-600" />
              </div>
              <div>
                <p className="text-blue-900 font-black text-lg mb-1">Explanation</p>
                <p className="text-blue-700 font-medium text-lg leading-relaxed">{question.explanation}</p>
              </div>
            </div>
          )}

          <div className="flex justify-end h-14">
            {selectedOption && (
              <button
                onClick={nextQuestion}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xl py-3 px-8 rounded-2xl shadow-lg shadow-indigo-200 transition-all flex items-center gap-2 animate-bounce-short"
              >
                {currentQuestion === questions.length - 1 ? 'Finish' : 'Next'} <ArrowRight size={24} strokeWidth={3} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quiz;