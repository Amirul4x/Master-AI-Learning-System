'use client';

import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { authAPI, progressAPI, ProgressStats, UserProgress } from '@/lib/api';
import { useRouter } from 'next/navigation';
import { calculateProgressPercentage } from '@/lib/api';

export default function DashboardPage() {
  const router = useRouter();

  // Fetch current user
  const { data: user, isLoading: userLoading } = useQuery({
    queryKey: ['currentUser'],
    queryFn: authAPI.getCurrentUser,
  });

  // Fetch progress stats
  const { data: stats, isLoading: statsLoading } = useQuery<ProgressStats>({
    queryKey: ['progressStats'],
    queryFn: progressAPI.getStats,
    enabled: !!user,
  });

  // Fetch all progress
  const { data: allProgress, isLoading: progressLoading } = useQuery<
    UserProgress[]
  >({
    queryKey: ['allProgress'],
    queryFn: progressAPI.getAllProgress,
    enabled: !!user,
  });

  // Redirect if not logged in
  if (!userLoading && !user) {
    router.push('/login');
    return null;
  }

  const isLoading = userLoading || statsLoading || progressLoading;

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-primary mb-2">
            Welcome back, {user?.username}! 👋
          </h1>
          <p className="text-gray-600">Track your progress and continue learning</p>
        </div>

        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="bg-white rounded-card p-6 animate-pulse"
              >
                <div className="h-8 bg-gray-200 rounded mb-2"></div>
                <div className="h-12 bg-gray-200 rounded"></div>
              </div>
            ))}
          </div>
        )}

        {!isLoading && stats && (
          <>
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              {/* Lessons Completed */}
              <div className="bg-white rounded-card p-6 shadow-md">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-600 text-sm">Lessons Completed</span>
                  <div className="w-10 h-10 bg-primary-light bg-opacity-20 rounded-full flex items-center justify-center">
                    <svg
                      className="w-6 h-6 text-primary"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                </div>
                <p className="text-3xl font-bold text-gray-800">
                  {stats.totalLessonsCompleted}
                </p>
              </div>

              {/* Lines Mastered */}
              <div className="bg-white rounded-card p-6 shadow-md">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-600 text-sm">Lines Mastered</span>
                  <div className="w-10 h-10 bg-accent-light bg-opacity-20 rounded-full flex items-center justify-center">
                    <svg
                      className="w-6 h-6 text-accent"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z"
                      />
                    </svg>
                  </div>
                </div>
                <p className="text-3xl font-bold text-gray-800">
                  {stats.totalLinesCompleted}
                </p>
              </div>

              {/* Average Score */}
              <div className="bg-white rounded-card p-6 shadow-md">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-600 text-sm">Average Score</span>
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <svg
                      className="w-6 h-6 text-green-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                      />
                    </svg>
                  </div>
                </div>
                <p className="text-3xl font-bold text-gray-800">
                  {stats.averageScore}%
                </p>
              </div>

              {/* Current Streak */}
              <div className="bg-white rounded-card p-6 shadow-md">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-600 text-sm">Current Streak</span>
                  <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                    <svg
                      className="w-6 h-6 text-orange-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z"
                      />
                    </svg>
                  </div>
                </div>
                <p className="text-3xl font-bold text-gray-800">
                  {stats.currentStreak} days
                </p>
              </div>
            </div>

            {/* Recent Progress */}
            <div className="bg-white rounded-card p-6 shadow-md mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                Your Recent Progress
              </h2>

              {allProgress && allProgress.length === 0 && (
                <div className="text-center py-8">
                  <svg
                    className="w-16 h-16 mx-auto mb-4 text-gray-300"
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
                  <p className="text-gray-600 mb-4">
                    You haven't started any lessons yet
                  </p>
                  <Link href="/lessons?hsk=1" className="btn-primary">
                    Start Your First Lesson
                  </Link>
                </div>
              )}

              {allProgress && allProgress.length > 0 && (
                <div className="space-y-4">
                  {allProgress.slice(0, 5).map((progress) => {
                    const percentage = calculateProgressPercentage(
                      progress.linesCompleted.length,
                      10 // Approximate, we don't have total from backend
                    );

                    return (
                      <Link
                        key={`${progress.hskLevel}-${progress.lessonNumber}`}
                        href={`/lesson/${progress.hskLevel}/${progress.lessonNumber}`}
                        className="block p-4 border rounded-lg hover:border-primary transition-colors"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-3">
                            <span
                              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white hsk-badge-${progress.hskLevel}`}
                              style={{
                                background:
                                  progress.hskLevel === 1
                                    ? '#10b981'
                                    : progress.hskLevel === 2
                                    ? '#3b82f6'
                                    : progress.hskLevel === 3
                                    ? '#8b5cf6'
                                    : '#f97316',
                              }}
                            >
                              {progress.lessonNumber}
                            </span>
                            <div>
                              <p className="font-semibold text-gray-800">
                                HSK {progress.hskLevel} - Lesson{' '}
                                {progress.lessonNumber}
                              </p>
                              <p className="text-sm text-gray-500">
                                {progress.linesCompleted.length} lines completed
                              </p>
                            </div>
                          </div>
                          {progress.completed && (
                            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                              ✓ Completed
                            </span>
                          )}
                        </div>
                        <div className="progress-bar">
                          <div
                            className="progress-bar-fill"
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Link
                href="/lessons?hsk=1"
                className="card-hover bg-white rounded-card p-6 text-center border-2 border-transparent hover:border-primary"
              >
                <div className="w-16 h-16 mx-auto mb-4 bg-primary-light bg-opacity-20 rounded-full flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-primary"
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
                <h3 className="text-lg font-bold text-gray-800 mb-2">
                  Browse Lessons
                </h3>
                <p className="text-sm text-gray-600">
                  Explore all available lessons
                </p>
              </Link>

              <Link
                href="/practice"
                className="card-hover bg-white rounded-card p-6 text-center border-2 border-transparent hover:border-primary"
              >
                <div className="w-16 h-16 mx-auto mb-4 bg-accent-light bg-opacity-20 rounded-full flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-accent"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">
                  Practice Speaking
                </h3>
                <p className="text-sm text-gray-600">
                  Chat with AI in Chinese
                </p>
              </Link>

              <Link
                href="/about"
                className="card-hover bg-white rounded-card p-6 text-center border-2 border-transparent hover:border-primary"
              >
                <div className="w-16 h-16 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">
                  Learn More
                </h3>
                <p className="text-sm text-gray-600">
                  About Mandarin Master
                </p>
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
