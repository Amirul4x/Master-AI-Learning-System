'use client';

import { useState, useEffect } from 'react';
import { authAPI, aiAPI, User } from '@/lib/api';

export default function FloatingAIButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [response, setResponse] = useState('');
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Check if user is logged in - simplified
  useEffect(() => {
    authAPI.getCurrentUser()
      .then(setUser)
      .catch(() => setUser(null));
  }, []);

  const handleAsk = async () => {
    if (!question.trim() || isLoading) return;
    
    setResponse('');
    setIsLoading(true);
    
    try {
      const data = await aiAPI.askHelpBot(question);
      setResponse(data.response);
    } catch (error: any) {
      setResponse(error?.message || 'Failed to get response');
    } finally {
      setIsLoading(false);
    }
  };

  // Don't show if not logged in
  if (!user) return null;

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-16 h-16 bg-accent hover:bg-accent-light text-white rounded-full shadow-2xl flex items-center justify-center z-50 transition-all hover:scale-110 active:scale-95"
        aria-label="AI Help Bot"
      >
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      </button>

      {/* Chat Modal */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-96 max-w-[calc(100vw-3rem)] bg-white rounded-card shadow-2xl z-50 flex flex-col animate-slideUp">
          {/* Header */}
          <div className="bg-accent text-white px-4 py-3 rounded-t-card flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <svg
                className="w-6 h-6"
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
              <span className="font-semibold">AI Help Bot</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="hover:bg-accent-light rounded p-1 transition-colors"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Chat Body */}
          <div className="flex-1 p-4 max-h-96 overflow-y-auto">
            <div className="mb-4 text-sm text-gray-600">
              <p className="font-medium mb-2">Ask me anything about:</p>
              <ul className="list-disc list-inside space-y-1 text-xs">
                <li>Chinese language and culture</li>
                <li>How to use this platform</li>
                <li>HSK exam tips</li>
                <li>Study recommendations</li>
              </ul>
            </div>

            {/* Response */}
            {isLoading && (
              <div className="bg-gray-100 rounded-lg p-3 mb-3">
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 spinner"></div>
                  <span className="text-sm text-gray-600">Thinking...</span>
                </div>
              </div>
            )}

            {response && (
              <div className="bg-primary-light bg-opacity-10 border border-primary rounded-lg p-3 mb-3">
                <p className="text-sm whitespace-pre-wrap">{response}</p>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="border-t p-4">
            <div className="flex space-x-2">
              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAsk()}
                placeholder="Ask your question..."
                className="flex-1 px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-accent focus:ring-2 focus:ring-accent focus:ring-opacity-20 transition-all outline-none text-sm"
                disabled={isLoading}
              />
              <button
                onClick={handleAsk}
                disabled={!question.trim() || isLoading}
                className="bg-accent hover:bg-accent-light text-white px-4 py-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
