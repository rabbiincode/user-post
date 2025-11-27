import { Post } from "../types/types";

interface Props {
  posts: Post[];
  onDelete: (id: string) => void;
}

export default function PostsList({ posts, onDelete }: Props) {
  return (
    <>
      {
        posts.map((post) => (
        <div
          key={post.id}
          className="
            relative w-[16rem] h-[18.35rem] border border-dotted border-[#E2E8F0] rounded-lg p-4
            bg-white hover:bg-gray-50 transition cursor-pointer
          "
        >
          <button onClick={() => onDelete(post.id)} className="absolute top-2 right-2">
            <img src="/images/delete.svg" alt="delete-icon" className="w-[1.75rem] h-[1.75rem] cursor-pointer" />
          </button>

          <h3 className="font-semibold text-gray-800 mt-2">{post.title}</h3>

          <p className="text-gray-600 mt-2 text-sm leading-relaxed">
            {post.body}
          </p>
        </div>
      ))}
    </>
  );
}
