"use client";
import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import AIChatButton from '@/components/AIChatButton';
import HSKModal from '@/components/HSKModal';
import HSKDrawer from '@/components/HSKDrawer';

export default function HomePage() {
  const [showHSK1TOC, setShowHSK1TOC] = useState(false);
  const tocRef = useRef<HTMLDivElement | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [accordionOpen, setAccordionOpen] = useState(false);

  useEffect(() => {
    if (showHSK1TOC && tocRef.current) {
      // scroll the TOC into view smoothly
      tocRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [showHSK1TOC]);

  return (
    <div className="min-h-screen">
      {/* Floating AI Chat Button */}
      <AIChatButton />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-shadow animate-fadeIn">
            Master Chinese with AI
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-100 animate-slideUp">
            Learn Mandarin the smart way with personalized AI tutoring and
            interactive lessons
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slideUp">
            <Link href="/register" className="btn-accent text-lg px-8 py-4">
              Start Learning Free
            </Link>
            <Link
              href="/about"
              className="bg-white text-primary px-8 py-4 rounded-custom font-medium hover:bg-gray-100 transition-all"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* HSK Level Buttons */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4 text-primary">
            Choose Your Level
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Select your HSK proficiency level and start learning with structured
            lessons designed for international students
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* HSK 1 (toggle TOC) */}
            <div
              className={`card-hover bg-white rounded-card p-6 text-center border-2 transition-all ${
                showHSK1TOC ? 'border-primary shadow-md' : 'border-transparent hover:border-primary'
              }`}
            >
              <button
                type="button"
                onClick={() => setShowHSK1TOC((s) => !s)}
                className="w-full h-full flex flex-col items-center justify-center gap-3 text-left"
                aria-expanded={showHSK1TOC}
                aria-controls="hsk1-toc"
              >
                <div className="w-20 h-20 mb-2 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-4xl font-bold text-green-700">1</span>
                </div>
                <div className="w-full">
                  <h3 className="text-2xl font-bold mb-1 text-primary">HSK 1</h3>
                  <p className="text-gray-600 mb-2">Beginner</p>
                  <p className="text-sm text-gray-500">150 words • Basic greetings and expressions</p>
                </div>
              </button>

              {/* Demo controls: open other UX options */}
              <div className="mt-3 flex flex-wrap gap-2 justify-center">
                <button type="button" onClick={() => setModalOpen(true)} className="text-sm px-3 py-1 bg-primary text-white rounded">Open Modal</button>
                <button type="button" onClick={() => setDrawerOpen(true)} className="text-sm px-3 py-1 bg-accent text-white rounded">Open Drawer</button>
                <Link href="/hsk/1" className="text-sm px-3 py-1 border rounded">Go to Page</Link>
                <button type="button" onClick={() => setAccordionOpen((s) => !s)} className="text-sm px-3 py-1 border rounded">Toggle Accordion</button>
                <button type="button" onClick={() => setShowHSK1TOC((s) => !s)} className="text-sm px-3 py-1 border rounded">Show Inline</button>
              </div>

              {/* Inline accordion (small) inside the card */}
              {accordionOpen && (
                <div className="mt-3 bg-gray-50 p-3 rounded text-left text-sm">
                  <strong className="block mb-2">Lessons</strong>
                  <div className="grid grid-cols-3 gap-2">
                    {[1,2,3,4,5,6].map(n => (
                      <Link key={n} href={`/lesson/1/${n}`} className="text-center py-1 px-2 bg-white border rounded">{n}</Link>
                    ))}
                  </div>
                </div>
              )}

            </div>

            {/* HSK 2 */}
            <Link
              href="/lessons?hsk=2"
              className="card-hover bg-white rounded-card p-8 text-center border-2 border-transparent hover:border-primary"
            >
              <div className="w-20 h-20 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-4xl font-bold text-blue-700">2</span>
              </div>
              <h3 className="text-2xl font-bold mb-2 text-primary">HSK 2</h3>
              <p className="text-gray-600 mb-4">Elementary</p>
              <p className="text-sm text-gray-500">
                300 words • Simple conversations
              </p>
            </Link>

            {/* HSK 3 */}
            <Link
              href="/lessons?hsk=3"
              className="card-hover bg-white rounded-card p-8 text-center border-2 border-transparent hover:border-primary"
            >
              <div className="w-20 h-20 mx-auto mb-4 bg-purple-100 rounded-full flex items-center justify-center">
                <span className="text-4xl font-bold text-purple-700">3</span>
              </div>
              <h3 className="text-2xl font-bold mb-2 text-primary">HSK 3</h3>
              <p className="text-gray-600 mb-4">Intermediate I</p>
              <p className="text-sm text-gray-500">
                600 words • Daily communication
              </p>
            </Link>

            {/* HSK 4 */}
            <Link
              href="/lessons?hsk=4"
              className="card-hover bg-white rounded-card p-8 text-center border-2 border-transparent hover:border-primary"
            >
              <div className="w-20 h-20 mx-auto mb-4 bg-orange-100 rounded-full flex items-center justify-center">
                <span className="text-4xl font-bold text-orange-700">4</span>
              </div>
              <h3 className="text-2xl font-bold mb-2 text-primary">HSK 4</h3>
              <p className="text-gray-600 mb-4">Intermediate II</p>
              <p className="text-sm text-gray-500">
                1200 words • Fluent conversations
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* HSK-1 Detailed Panel (shows when HSK-1 is toggled) */}
      {showHSK1TOC && (
        <section ref={tocRef} id="hsk1-toc" className="py-12 px-4 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
              {/* Left: Course summary */}
              <div className="lg:col-span-1 bg-white p-6 rounded-lg shadow-sm border">
                <h3 className="text-2xl font-bold text-primary mb-2">HSK 1 — Course Overview</h3>
                <p className="text-gray-700 mb-4">This beginner course introduces you to essential Mandarin vocabulary, basic grammar, pinyin and simple conversations. Perfect for absolute beginners.</p>

                <ul className="text-sm text-gray-600 space-y-2 mb-4">
                  <li>• 15 short lessons</li>
                  <li>• ~10–20 mins per lesson</li>
                  <li>• Audio, pinyin and translations</li>
                  <li>• Small quizzes and practice</li>
                </ul>

                <div className="flex gap-3">
                  <Link href="/lesson/1/1" className="btn-accent px-4 py-2 text-sm">
                    Start Lesson 1
                  </Link>
                  <Link href="/ai-chat" className="btn-outline px-4 py-2 text-sm">
                    Practice with AI
                  </Link>
                </div>
              </div>

              {/* Right: Lesson grid */}
              <div className="lg:col-span-2">
                <div className="bg-white p-4 rounded-lg shadow-sm border">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-lg font-semibold">目录 — Lessons (HSK 1)</h4>
                    <button onClick={() => setShowHSK1TOC(false)} className="text-sm text-gray-600 hover:text-primary">Close</button>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                    {[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15].map((n) => (
                      <Link
                        key={n}
                        href={`/lesson/1/${n}`}
                        className="flex flex-col items-center justify-center gap-1 bg-accent hover:bg-accent-light text-white rounded-md py-3 px-2 text-sm font-semibold transition"
                      >
                        <span>Lesson</span>
                        <span className="text-xl font-bold">{n}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Modal & Drawer instances for demo */}
      <HSKModal open={modalOpen} onClose={() => setModalOpen(false)} title="HSK 1 — Modal">
        <div>
          <p className="mb-3">Quick overview inside a modal.</p>
          <div className="grid grid-cols-3 gap-2">
            {[1,2,3,4,5].map(n => (
              <Link key={n} href={`/lesson/1/${n}`} className="bg-accent text-white rounded py-2 text-center">Lesson {n}</Link>
            ))}
          </div>
        </div>
      </HSKModal>

      <HSKDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <div>
          <p className="mb-3">Slide-in drawer with lesson quick links.</p>
          <div className="grid grid-cols-3 gap-2">
            {[1,2,3,4,5,6].map(n => (
              <Link key={n} href={`/lesson/1/${n}`} className="bg-primary text-white rounded py-2 text-center">{n}</Link>
            ))}
          </div>
        </div>
      </HSKDrawer>

      {/* Features */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-primary">
            Why Mandarin Master?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* AI Tutor */}
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-accent rounded-full flex items-center justify-center">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">AI-Powered Learning</h3>
              <p className="text-gray-600">
                Get instant answers to grammar questions with our DeepSeek AI
                tutor
              </p>
            </div>

            {/* Interactive Lessons */}
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-primary rounded-full flex items-center justify-center">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Structured Curriculum</h3>
              <p className="text-gray-600">
                Follow HSK-aligned lessons with audio, pinyin, and translations
              </p>
            </div>

            {/* Track Progress */}
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-accent rounded-full flex items-center justify-center">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Track Your Progress</h3>
              <p className="text-gray-600">
                Monitor your learning journey with detailed analytics and
                personalized recommendations
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Start Learning?</h2>
          <p className="text-xl mb-8 text-gray-100">
            Join thousands of students mastering Chinese with AI
          </p>
          <Link href="/register" className="btn-accent text-lg px-8 py-4">
            Create Free Account
          </Link>
        </div>
      </section>
    </div>
  );
}
