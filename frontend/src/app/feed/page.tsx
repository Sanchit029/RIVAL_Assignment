'use client';

import { useState, useEffect } from 'react';
import { getPublicFeed } from '@/lib/api';
import BlogCard from '@/components/BlogCard';

// types for the feed response
interface Blog {
  id: string;
  title: string;
  slug: string;
  content: string;
  createdAt: string;
  user: {
    id: string;
    name?: string;
    email: string;
  };
  _count: {
    likes: number;
    comments: number;
  };
}

interface FeedResponse {
  data: Blog[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

// Public feed page - shows all published blogs
export default function FeedPage() {
  const [feed, setFeed] = useState<FeedResponse | null>(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // fetch feed data whenever page changes
  useEffect(() => {
    setLoading(true);
    getPublicFeed(page)
      .then((data) => {
        setFeed(data);
        setError('');
      })
      .catch((err) => {
        setError(err.message || 'Failed to load feed');
      })
      .finally(() => {
        setLoading(false);
      });
  }, [page]);

  if (loading) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Loading feed...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-500">{error}</p>
      </div>
    );
  }

  if (!feed || feed.data.length === 0) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Public Feed</h1>
        <p className="text-gray-500">No blog posts yet. Be the first to publish!</p>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Public Feed</h1>

      <div className="space-y-6">
        {feed.data.map((blog) => (
          <BlogCard
            key={blog.id}
            title={blog.title}
            slug={blog.slug}
            content={blog.content}
            createdAt={blog.createdAt}
            author={blog.user}
            likeCount={blog._count.likes}
            commentCount={blog._count.comments}
          />
        ))}
      </div>

      {/* Pagination controls */}
      {feed.meta.totalPages > 1 && (
        <div className="flex justify-center gap-4 mt-8">
          <button
            onClick={() => setPage(page - 1)}
            disabled={page <= 1}
            className="px-4 py-2 bg-white border rounded-md disabled:opacity-50 hover:bg-gray-50"
          >
            Previous
          </button>
          <span className="flex items-center text-gray-600">
            Page {feed.meta.page} of {feed.meta.totalPages}
          </span>
          <button
            onClick={() => setPage(page + 1)}
            disabled={page >= feed.meta.totalPages}
            className="px-4 py-2 bg-white border rounded-md disabled:opacity-50 hover:bg-gray-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
