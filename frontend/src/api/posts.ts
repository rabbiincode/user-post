// import axios from "axios";
// import { Post } from "../types/types";

// export const getUserPosts = async (userId: string): Promise<Post[]> => {
//   const res = await axios.get(`/posts/user/${userId}`);
//   return res.data;
// };

// export const deletePost = async (id: string): Promise<string> => {
//   await axios.delete(`/posts/${id}`);
//   return id;
// };

// export const createPost = async (payload: {
//   userId: string;
//   title: string;
//   body: string;
// }): Promise<Post> => {
//   const res = await axios.post(`/posts`, payload);
//   return res.data;
// };

import { Post } from "../types/types";

const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

let mockPosts: Post[] = [
  {
    id: "p1",
    userId: "1",
    title: "John's First Post",
    body: "Hello from John!",
  },
  {
    id: "p2",
    userId: "1",
    title: "Another John's Post",
    body: "Second post content",
  },
  {
    id: "p3",
    userId: "2",
    title: "Jane Says Hi",
    body: "Hello I'm Jane",
  },
];

export const getUserPosts = async (userId: string): Promise<Post[]> => {
  await delay(200);
  return mockPosts.filter((p) => p.userId === userId);
};

export const deletePost = async (id: string): Promise<string> => {
  await delay(200);
  mockPosts = mockPosts.filter((p) => p.id !== id);
  return id;
};

export const createPost = async (payload: {
  userId: string;
  title: string;
  body: string;
}): Promise<Post> => {
  await delay(200);

  const newPost: Post = {
    id: Math.random().toString(),
    ...payload,
  };

  mockPosts.push(newPost);
  return newPost;
};
