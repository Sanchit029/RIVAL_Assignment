'use client';

import { useState } from 'react';
import { createComment } from '@/lib/api';
import CommentItem from './CommentItem';

interface Comment {
  id: string;
  content: string;
  createdAt: string;
  user: {
    id: string;
    name?: string;
    email: string;
  };
}

interface CommentSectionProps {
  blogId: string;
  initialComments: Comment[];
  isLoggedIn: boolean;
}

// CommentSection - shows comments and a form to add new ones
export default function CommentSection({
  blogId,
  initialComments,
  isLoggedIn,
}: CommentSectionProps) {
  const [comments, setComments] = useState<Comment[]>(initialComments);
  const [newComment, setNewComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!newComment.trim()) return;

    setSubmitting(true);
    setError('');

    try {
      const comment = await createComment(blogId, newComment.trim());
      // add the new comment to the top of the list (no page reload)
      setComments([comment, ...comments]);
      setNewComment('');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to post comment');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mt-8">
      <h3 className="text-lg font-semibold mb-4">
        Comments ({comments.length})
      </h3>

      {/* comment form - only shown to logged in users */}
      {isLoggedIn ? (
        <form onSubmit={handleSubmit} className="mb-6">
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Write a comment..."
            className="w-full p-3 border rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows={3}
          />
          {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
          <button
            type="submit"
            disabled={submitting || !newComment.trim()}
            className="mt-2 bg-blue-600 text-white px-4 py-2 rounded-md text-sm hover:bg-blue-700 disabled:opacity-50"
          >
            {submitting ? 'Posting...' : 'Post Comment'}
          </button>
        </form>
      ) : (
        <p className="text-gray-500 mb-4">Please login to comment.</p>
      )}

      {/* list of comments */}
      {comments.length === 0 ? (
        <p className="text-gray-500">No comments yet. Be the first to comment!</p>
      ) : (
        <div>
          {comments.map((comment) => (
            <CommentItem
              key={comment.id}
              content={comment.content}
              createdAt={comment.createdAt}
              author={comment.user}
            />
          ))}
        </div>
      )}
    </div>
  );
}
