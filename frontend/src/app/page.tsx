import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      <div className="text-center max-w-2xl px-4">
        <h1 className="text-3xl sm:text-5xl font-bold text-gray-900 mb-4">
          Secure Blog Platform
        </h1>
        <p className="text-lg sm:text-xl text-gray-600 mb-8">
          A simple platform to write, share, and interact with blog posts.
          Register an account to start creating your own content.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/feed"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg text-lg font-medium hover:bg-blue-700 transition-colors"
          >
            Browse Feed
          </Link>
          <Link
            href="/register"
            className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg text-lg font-medium hover:bg-blue-50 transition-colors"
          >
            Get Started
          </Link>
        </div>
      </div>
    </div>
  );
}
