'use client';

import { useSearchParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { lessonsAPI, getHSKLevelName, Lesson } from '@/lib/api';

export default function LessonsPage() {
  const searchParams = useSearchParams();
  const hskLevel = searchParams.get('hsk');
  const selectedLevel = hskLevel ? parseInt(hskLevel) : 1;

  // Fetch lessons for selected HSK level
  const { data: lessons, isLoading, error } = useQuery<Lesson[]>({
    queryKey: ['lessons', selectedLevel],
    queryFn: () => lessonsAPI.getLessonsByHSK(selectedLevel),
  });

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-primary mb-4">
            {getHSKLevelName(selectedLevel)}
          </h1>
          <p className="text-gray-600">
            Select a lesson to start learning. Complete all lessons to master this level!
          </p>
        </div>

        {/* HSK Level Selector */}
        <div className="flex space-x-2 mb-8 overflow-x-auto pb-2">
          {[1, 2, 3, 4].map((level) => (
            <Link
              key={level}
              href={`/lessons?hsk=${level}`}
              className={`px-6 py-3 rounded-custom font-medium transition-all whitespace-nowrap ${
                selectedLevel === level
                  ? 'bg-primary text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              HSK {level}
            </Link>
          ))}
        </div>

        {/* Lessons Grid */}
        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="bg-white rounded-card p-6 animate-pulse"
              >
                <div className="h-6 bg-gray-200 rounded mb-4"></div>
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-2/3"></div>
              </div>
            ))}
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-300 text-red-700 px-6 py-4 rounded-lg">
            <p className="font-medium">Failed to load lessons</p>
            <p className="text-sm mt-1">{(error as Error).message}</p>
          </div>
        )}

        {lessons && lessons.length === 0 && (
          <div className="bg-yellow-50 border border-yellow-300 text-yellow-700 px-6 py-8 rounded-card text-center">
            <svg
              className="w-16 h-16 mx-auto mb-4 text-yellow-500"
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
            <h3 className="text-lg font-semibold mb-2">No Lessons Available</h3>
            <p className="mb-4">
              There are no lessons for HSK {selectedLevel} yet. Check back later!
            </p>
            <Link href="/" className="btn-primary inline-block">
              Back to Home
            </Link>
          </div>
        )}

        {lessons && lessons.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {lessons.map((lesson) => (
              <Link
                key={lesson._id}
                href={`/lesson/${selectedLevel}/${lesson.lessonNumber}`}
                className="card-hover bg-white rounded-card p-6 border-2 border-transparent hover:border-primary"
              >
                {/* Lesson Number Badge */}
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-white hsk-badge-${selectedLevel}`}
                    style={{
                      background:
                        selectedLevel === 1
                          ? '#10b981'
                          : selectedLevel === 2
                          ? '#3b82f6'
                          : selectedLevel === 3
                          ? '#8b5cf6'
                          : '#f97316',
                    }}
                  >
                    {lesson.lessonNumber}
                  </div>
                  <span className="text-xs text-gray-500">
                    {lesson.lines.length} lines
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {lesson.title}
                </h3>

                {/* Preview */}
                {lesson.lines.length > 0 && (
                  <p className="text-sm text-gray-600">
                    {lesson.lines[0].chinese}
                  </p>
                )}

                {/* Grammar Points Count */}
                <div className="mt-4 pt-4 border-t flex justify-between items-center text-sm">
                  <span className="text-gray-500">
                    📖 {lesson.grammarPoints.length} grammar points
                  </span>
                  <span className="text-primary font-medium">
                    Start Lesson →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
