export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-4">About Mandarin Master</h1>
          <p className="text-xl text-gray-100">
            Your AI-powered companion for mastering Chinese
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-4xl mx-auto py-16 px-4">
        <div className="bg-white rounded-card shadow-lg p-8 mb-8">
          <h2 className="text-3xl font-bold text-primary mb-4">Our Mission</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Mandarin Master is designed specifically for international students studying
            in China. We combine structured HSK curriculum with cutting-edge AI technology
            to make learning Chinese more effective, engaging, and personalized.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Whether you're just starting with HSK 1 or advancing to HSK 4, our platform
            provides interactive lessons, real-time AI tutoring, and progress tracking
            to help you achieve fluency faster.
          </p>
        </div>

        <div className="bg-white rounded-card shadow-lg p-8 mb-8">
          <h2 className="text-3xl font-bold text-primary mb-4">Features</h2>
          <ul className="space-y-4">
            {[
              {
                title: 'HSK-Aligned Curriculum',
                desc: 'Follow structured lessons covering HSK levels 1-4 with official vocabulary and grammar',
              },
              {
                title: 'AI Grammar Tutor',
                desc: 'Get instant, context-aware answers to your grammar questions using DeepSeek AI',
              },
              {
                title: 'Interactive Lessons',
                desc: 'Practice with audio pronunciations, pinyin, and word-by-word breakdowns',
              },
              {
                title: 'Progress Tracking',
                desc: 'Monitor your learning journey with detailed analytics and personalized recommendations',
              },
              {
                title: 'Practice Conversations',
                desc: 'Engage in AI-powered roleplay scenarios to improve speaking skills',
              },
              {
                title: 'Multi-language Support',
                desc: 'Interface available in English, Chinese, Spanish, and Arabic',
              },
            ].map((feature, idx) => (
              <li key={idx} className="flex items-start">
                <svg
                  className="w-6 h-6 text-accent mr-3 mt-1 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <div>
                  <h3 className="font-bold text-gray-800 mb-1">{feature.title}</h3>
                  <p className="text-gray-600">{feature.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white rounded-card shadow-lg p-8">
          <h2 className="text-3xl font-bold text-primary mb-4">Technology</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Built with modern web technologies including Next.js, React, TailwindCSS,
            and Node.js. Our AI features are powered by DeepSeek, providing intelligent,
            context-aware language learning assistance.
          </p>
          <p className="text-gray-700 leading-relaxed">
            All your progress is securely stored and synchronized across devices, so you
            can continue learning wherever you are.
          </p>
        </div>

        <div className="mt-12 text-center">
          <a href="/register" className="btn-primary text-lg px-8 py-4 inline-block">
            Start Learning Today
          </a>
        </div>
      </section>
    </div>
  );
}
