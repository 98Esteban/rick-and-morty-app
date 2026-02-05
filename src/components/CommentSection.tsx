import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Comment } from '../types';

interface CommentSectionProps {
  characterId: string;
}

export function CommentSection({ characterId }: CommentSectionProps) {
  const { getComments, addComment, deleteComment } = useAppContext();
  const [newComment, setNewComment] = useState('');
  const [author, setAuthor] = useState('');

  const comments = getComments(characterId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newComment.trim() && author.trim()) {
      addComment(characterId, newComment.trim(), author.trim());
      setNewComment('');
    }
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="bg-white rounded-2xl p-6">
      <h3 className="text-sm font-semibold text-gray-900 mb-4">
        Comments ({comments.length})
      </h3>

      {/* Comment Form */}
      <form onSubmit={handleSubmit} className="mb-4">
        <input
          type="text"
          placeholder="Your name"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          className="w-full px-4 py-3 bg-gray-100 rounded-xl text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/20 mb-2"
          required
        />
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            placeholder="Write a comment..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            className="flex-1 min-w-0 px-4 py-3 bg-gray-100 rounded-xl text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/20"
            required
          />
          <button
            type="submit"
            className="px-4 py-3 bg-primary text-white font-medium rounded-xl hover:bg-primary-dark transition-colors shrink-0"
          >
            Send
          </button>
        </div>
      </form>

      {/* Comments List */}
      {comments.length === 0 ? (
        <p className="text-sm text-gray-400 text-center py-4">
          No comments yet. Be the first to comment!
        </p>
      ) : (
        <div className="space-y-3">
          {comments.map((comment: Comment) => (
            <div
              key={comment.id}
              className="bg-gray-50 rounded-xl p-4"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-semibold text-sm">
                    {comment.author.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-900">{comment.author}</span>
                    <span className="text-xs text-gray-400 ml-2">
                      {formatDate(comment.createdAt)}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => deleteComment(characterId, comment.id)}
                  className="text-gray-400 hover:text-red-500 transition-colors p-1"
                  aria-label="Delete comment"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
              </div>
              <p className="text-sm text-gray-600 ml-10">{comment.text}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
