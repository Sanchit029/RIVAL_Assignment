import Link from 'next/link';

// props for the BlogCard component
interface BlogCardProps {
  title: string;
  slug: string;
  content: string;
  createdAt: string;
  author: {
    name?: string;
    email: string;
  };
  likeCount: number;
  commentCount: number;
}

// BlogCard - displays a blog preview in the feed/list
export default function BlogCard({
  title,
  slug,
  content,
  createdAt,
  author,
  likeCount,
  commentCount,
}: BlogCardProps) {
  // show first 150 characters of content as preview
  const preview = content.length > 150 ? content.substring(0, 150) + '...' : content;

  // format the date nicely
  const formattedDate = new Date(createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="bg-white rounded-lg shadow-sm border p-6 hover:shadow-md transition-shadow">
      <Link href={`/blog/${slug}`}>
        <h2 className="text-xl font-semibold text-gray-800 hover:text-blue-600 mb-2">
          {title}
        </h2>
      </Link>

      <p className="text-gray-600 mb-4">{preview}</p>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-sm text-gray-500 gap-2">
        <div className="flex items-center gap-4">
          <span>By {author.name || author.email}</span>
          <span>{formattedDate}</span>
        </div>

        <div className="flex items-center gap-3">
          <span>{likeCount} likes</span>
          <span>{commentCount} comments</span>
        </div>
      </div>
    </div>
  );
}
