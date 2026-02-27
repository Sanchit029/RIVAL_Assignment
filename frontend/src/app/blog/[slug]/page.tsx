'use client';

import { useState, useEffect, use } from 'react';
import { getPublicBlog, getLikeStatus } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import LikeButton from '@/components/LikeButton';
import CommentSection from '@/components/CommentSection';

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
  comments: {
    id: string;
    content: string;
    createdAt: string;
    user: {
      id: string;
      name?: string;
      email: string;
    };
  }[];
}

// Blog detail page - shows a single published blog
export default function BlogPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const [blog, setBlog] = useState<Blog | null>(null);
  const [liked, setLiked] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useAuth();

  useEffect(() => {
    // load the blog data
    getPublicBlog(slug)
      .then(async (data) => {
        setBlog(data);
        // if user is logged in, check if they liked this blog
        if (user) {
          try {
            const status = await getLikeStatus(data.id);
            setLiked(status.liked);
          } catch {
            // silently fail - not critical
          }
        }
      })
      .catch((err) => {
        setError(err.message || 'Blog not found');
      })
      .finally(() => {
        setLoading(false);
      });
  }, [slug, user]);

  if (loading) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Loading blog...</p>
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Blog Not Found</h1>
        <p className="text-gray-500">{error || 'This blog does not exist or is not published.'}</p>
      </div>
    );
  }

  const formattedDate = new Date(blog.createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <article className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-4">{blog.title}</h1>

      <div className="flex items-center gap-4 text-gray-500 mb-8">
        <span>By {blog.user.name || blog.user.email}</span>
        <span>{formattedDate}</span>
      </div>

      {/* blog content */}
      <div className="prose max-w-none mb-8 whitespace-pre-wrap text-gray-700 leading-relaxed">
        {blog.content}
      </div>

      {/* like button */}
      <div className="border-t pt-6">
        <LikeButton
          blogId={blog.id}
          initialLiked={liked}
          initialCount={blog._count.likes}
          isLoggedIn={!!user}
        />
      </div>

      {/* comments section */}
      <CommentSection
        blogId={blog.id}
        initialComments={blog.comments}
        isLoggedIn={!!user}
      />
    </article>
  );
}
