'use client';

import { useState } from 'react';
import { likeBlog, unlikeBlog } from '@/lib/api';

interface LikeButtonProps {
  blogId: string;
  initialLiked: boolean;
  initialCount: number;
  isLoggedIn: boolean;
}

// Like button component
export default function LikeButton({
  blogId,
  initialLiked,
  initialCount,
  isLoggedIn,
}: LikeButtonProps) {
  const [liked, setLiked] = useState(initialLiked);
  const [count, setCount] = useState(initialCount);
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    if (!isLoggedIn) {
      alert('Please login to like posts');
      return;
    }

    if (loading) return;
    setLoading(true);

    try {
      if (liked) {
        // unlike the blog
        const result = await unlikeBlog(blogId);
        setCount(result.likeCount);
        setLiked(false);
      } else {
        // like the blog
        const result = await likeBlog(blogId);
        setCount(result.likeCount);
        setLiked(true);
      }
    } catch {
      alert('Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleClick}
      disabled={loading}
      className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
        liked
          ? 'bg-red-100 text-red-600 hover:bg-red-200'
          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
      }`}
    >
      {liked ? '♥' : '♡'} {count} {count === 1 ? 'Like' : 'Likes'}
    </button>
  );
}
