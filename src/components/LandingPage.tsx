import { motion } from 'framer-motion';
import { Brain, Mic, BarChart3, MessageSquare, ChevronRight, Sparkles, Shield, Target } from 'lucide-react';
import { interviewCategories } from '../data/questions';

interface LandingPageProps {
  onSelectCategory: (categoryId: string) => void;
  onStartQuick: () => void;
}

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export default function LandingPage({ onSelectCategory, onStartQuick }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white overflow-hidden">
      {/* Animated background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[150px]" />
      </div>

      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 flex items-center justify-between px-6 md:px-12 py-6"
      >
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-[#0a0a0f] animate-pulse" />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
            InterviewAI
          </span>
        </div>
        <button
          onClick={onStartQuick}
          className="hidden sm:flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 transition-all text-sm font-medium border border-white/10 hover:border-white/20"
        >
          <Sparkles className="w-4 h-4" />
          Quick Start
        </button>
      </motion.header>

      {/* Hero */}
      <section className="relative z-10 px-6 md:px-12 pt-12 pb-20 md:pt-20 md:pb-32">
        <motion.div
          initial="initial"
          animate="animate"
          variants={stagger}
          className="max-w-5xl mx-auto text-center"
        >
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-sm font-medium mb-8">
            <Sparkles className="w-4 h-4" />
            AI-Powered Interview Practice
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="text-4xl sm:text-5xl md:text-7xl font-bold leading-tight mb-6"
          >
            Ace Your Next
            <br />
            <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Interview
            </span>{' '}
            with AI
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Practice with our AI mock interviewer that analyzes your responses in real-time.
            Get instant feedback on tone, keywords, structure, and receive a comprehensive score.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onStartQuick}
              className="w-full sm:w-auto group flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 transition-all text-lg font-semibold shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40"
            >
              Start Mock Interview
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <a
              href="#categories"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-all text-lg font-medium border border-white/10"
            >
              Choose Category
            </a>
          </motion.div>
        </motion.div>

        {/* Feature cards */}
        <motion.div
          initial="initial"
          animate="animate"
          variants={stagger}
          className="max-w-5xl mx-auto mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {[
            { icon: <Mic className="w-6 h-6" />, title: 'Voice Recognition', desc: 'Speak naturally with real-time speech-to-text', color: 'from-purple-500 to-purple-700' },
            { icon: <Brain className="w-6 h-6" />, title: 'NLP Analysis', desc: 'AI analyzes tone, keywords & structure', color: 'from-blue-500 to-blue-700' },
            { icon: <BarChart3 className="w-6 h-6" />, title: 'Smart Scoring', desc: 'Get detailed scores across multiple dimensions', color: 'from-cyan-500 to-cyan-700' },
            { icon: <MessageSquare className="w-6 h-6" />, title: 'Instant Feedback', desc: 'Actionable tips to improve your answers', color: 'from-green-500 to-green-700' },
          ].map((feature, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="group relative p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] hover:border-white/[0.12] transition-all duration-300"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Categories */}
      <section id="categories" className="relative z-10 px-6 md:px-12 pb-20 md:pb-32">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Choose Your Focus</h2>
            <p className="text-gray-400 text-lg">Select a category to practice targeted interview questions</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {interviewCategories.map((cat, i) => (
              <motion.button
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                onClick={() => onSelectCategory(cat.id)}
                className="group relative text-left p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] hover:border-white/[0.12] transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <span className="text-4xl">{cat.icon}</span>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-1 group-hover:text-purple-300 transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-gray-500 text-sm">{cat.description}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-600 group-hover:text-purple-400 group-hover:translate-x-1 transition-all mt-1" />
                </div>
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${cat.color} opacity-0 group-hover:opacity-5 transition-opacity`} />
              </motion.button>
            ))}
          </div>
        </motion.div>
      </section>

      {/* How it works */}
      <section className="relative z-10 px-6 md:px-12 pb-20 md:pb-32">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-gray-400 text-lg">Three simple steps to interview excellence</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { step: '01', icon: <Target className="w-6 h-6" />, title: 'Choose & Listen', desc: 'Select a category and listen to AI-generated interview questions tailored to your focus area.' },
              { step: '02', icon: <Mic className="w-6 h-6" />, title: 'Respond', desc: 'Answer using voice or text. Our speech recognition captures your response in real-time.' },
              { step: '03', icon: <Shield className="w-6 h-6" />, title: 'Get Scored', desc: 'Receive comprehensive analysis including tone, keywords, structure, and actionable feedback.' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative p-8 rounded-2xl bg-white/[0.03] border border-white/[0.06]"
              >
                <span className="text-6xl font-bold text-white/[0.03] absolute top-4 right-6">{item.step}</span>
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 border border-purple-500/20 flex items-center justify-center mb-5 text-purple-400">
                  {item.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-gray-500 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 px-6 md:px-12 py-8 border-t border-white/[0.06]">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <Brain className="w-4 h-4" />
            <span>InterviewAI — AI-Powered Mock Interview Platform</span>
          </div>
          <p className="text-gray-600 text-sm">Built with React + NLP + Speech Recognition</p>
        </div>
      </footer>
    </div>
  );
}
