// CommentItem - displays a single comment
interface CommentItemProps {
  content: string;
  createdAt: string;
  author: {
    name?: string;
    email: string;
  };
}

export default function CommentItem({ content, createdAt, author }: CommentItemProps) {
  const formattedDate = new Date(createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="border-b py-4 last:border-b-0">
      <div className="flex items-center gap-2 mb-2">
        <span className="font-medium text-gray-800">
          {author.name || author.email}
        </span>
        <span className="text-sm text-gray-500">{formattedDate}</span>
      </div>
      <p className="text-gray-700">{content}</p>
    </div>
  );
}
