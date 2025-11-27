import { useState } from "react";
import { getUser } from "../api/users";
import { alert } from "../utilities/alert";
import { useParams } from "react-router-dom";
import PostsList from "../components/PostsList";
import { useQuery } from "@tanstack/react-query";
import { useUserPosts } from "../hooks/useUserPost";
import NewPostModal from "../components/NewPostModal";

export default function UserPostsPage() {
  const { id } = useParams<{ id: string }>();
  const userId = id || "";
  const [modalOpen, setModalOpen] = useState(false);

  const { postsQuery, deleteMutation } = useUserPosts(userId);
  const userQuery = useQuery({
    queryKey: ["user", userId],
    queryFn: () => getUser(userId),
    enabled: !!userId,
  });

  if (userQuery.isError || postsQuery.isError) {
    alert("Failed to load users.", "error");
    return;
  }

  const user = userQuery.data;
  const posts = postsQuery.data || [];

  return (
    <div className="min-h-screen flex justify-center pt-[10rem] p-6">
      {
        userQuery.isLoading || postsQuery.isLoading &&
        <div className="lds-ellipsis"><div></div><div></div><div></div><div></div></div>
      }

      {
        !(userQuery.isLoading || postsQuery.isLoading) &&
        <div className="w-full">
          <div className="rounded-lg p-6 bg-white max-w-5xl mx-auto">
            <div className="flex flex-col gap-3 text-lg mb-12">
              <div className="flex items-center gap-4">
                <span className="text-[#62748E]">Breadcrumb Item</span>
                <img src="/images/arrow_right.svg" alt="delete-icon" className="w-[0.75rem] h-[0.75rem]" />
                <span className="font-bold">{user?.fullName}</span>
              </div>

              <h1 className="text-4xl font-bold">{user?.fullName}</h1>

              <div className="flex items-center gap-2 text-lg">
                <span className="text-[#62748E]">{user?.email}</span>
                <span className="text-[0.4rem]">●</span>
                <span className="text-[1.15rem] font-bold">{posts.length} Posts</span>
              </div>
            </div>

            <div className="mt-6 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
              <button
                onClick={() => setModalOpen(true)}
                className="
                  w-[16rem] h-[18.35rem] border border-dotted border-[#E2E8F0] rounded-lg p-10
                  flex flex-col items-center justify-center bg-white hover:bg-gray-50 transition cursor-pointer
                "
              >
                <div className="w-12 h-12 rounded-full border-2 border-gray-400 flex items-center justify-center text-gray-600 text-2xl">
                  +
                </div>
                <p className="mt-3 text-gray-700">New Post</p>
              </button>

              <PostsList posts={posts} onDelete={deleteMutation.mutate} />
            </div>
          </div>

          <NewPostModal open={modalOpen} setOpen={setModalOpen} userId={userId} />
        </div>
      }
    </div>
  );
}
