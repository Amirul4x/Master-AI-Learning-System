"use client";
import Link from 'next/link';

export default function HSK1Page() {
  return (
    <div className="min-h-screen py-12 px-4 bg-gray-50">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow p-6">
        <h1 className="text-3xl font-bold mb-3 text-primary">HSK 1 — Full Syllabus</h1>
        <p className="text-gray-700 mb-6">This is the dedicated HSK 1 page with all lessons, audio and extras. Use this page for deep navigation and sharing.</p>

        <div className="mb-4 flex gap-3">
          <Link href="/lesson/1/1" className="btn-accent px-4 py-2">Start Lesson 1</Link>
          <Link href="/ai-chat" className="btn-outline px-4 py-2">Practice with AI</Link>
        </div>

        <h2 className="text-xl font-semibold mb-3">Lessons</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15].map(n => (
            <Link key={n} href={`/lesson/1/${n}`} className="bg-accent text-white rounded-md py-3 px-2 text-center">Lesson {n}</Link>
          ))}
        </div>
      </div>
    </div>
  );
}
