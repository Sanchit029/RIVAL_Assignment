'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { getMyBlogs, deleteBlog } from '@/lib/api';

interface Blog {
  id: string;
  title: string;
  slug: string;
  isPublished: boolean;
  createdAt: string;
  _count: {
    likes: number;
    comments: number;
  };
}

// Dashboard page - shows user's blogs and lets them manage them
export default function DashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // redirect to login if not authenticated
  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  // fetch user's blogs
  useEffect(() => {
    if (user) {
      getMyBlogs()
        .then((data) => {
          setBlogs(data);
        })
        .catch((err) => {
          setError(err.message || 'Failed to load blogs');
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [user]);

  // handle blog deletion
  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this blog?')) return;

    try {
      await deleteBlog(id);
      // remove the blog from state
      setBlogs(blogs.filter((blog) => blog.id !== id));
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : 'Failed to delete blog');
    }
  };

  if (authLoading || loading) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Loading...</p>
      </div>
    );
  }

  if (!user) return null; // will redirect

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">My Blogs</h1>
        <Link
          href="/dashboard/new"
          className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700"
        >
          New Blog
        </Link>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 p-3 rounded-md mb-4">{error}</div>
      )}

      {blogs.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg border">
          <p className="text-gray-500 mb-4">You haven&apos;t written any blogs yet.</p>
          <Link
            href="/dashboard/new"
            className="text-blue-600 hover:underline"
          >
            Write your first blog
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {blogs.map((blog) => (
            <div
              key={blog.id}
              className="bg-white rounded-lg border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <h2 className="text-lg font-medium text-gray-800">
                  {blog.title}
                </h2>
                <div className="flex items-center gap-3 mt-1 text-sm text-gray-500">
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs ${
                      blog.isPublished
                        ? 'bg-green-100 text-green-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}
                  >
                    {blog.isPublished ? 'Published' : 'Draft'}
                  </span>
                  <span>{blog._count.likes} likes</span>
                  <span>{blog._count.comments} comments</span>
                  <span>
                    {new Date(blog.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {blog.isPublished && (
                  <Link
                    href={`/blog/${blog.slug}`}
                    className="text-sm text-blue-600 hover:underline"
                  >
                    View
                  </Link>
                )}
                <Link
                  href={`/dashboard/edit/${blog.id}`}
                  className="text-sm text-gray-600 hover:text-gray-900 px-3 py-1 border rounded-md"
                >
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(blog.id)}
                  className="text-sm text-red-500 hover:text-red-700 px-3 py-1 border border-red-200 rounded-md"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
