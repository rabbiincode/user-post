// import axios from "axios";
// import { PaginatedUsersResponse, User } from "../types/types";

// export const getUsers = async (
//   pageNumber: number,
//   pageSize: number = 4
// ): Promise<PaginatedUsersResponse> => {
//   const res = await axios.get(
//     `/users?pageNumber=${pageNumber}&pageSize=${pageSize}`
//   );
//   return res.data;
// };

// export const getUser = async (userId: string): Promise<User> => {
//   const res = await axios.get(`/users/${userId}`);
//   return res.data;
// };

import { PaginatedUsersResponse, User } from "../types/types";

// Artificial delay to simulate real API
const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

const mockUsers: User[] = [
  {
    id: "1",
    fullName: "John Doe",
    email: "john@example.com",
    address: {
      street: "123 Main St",
      city: "New York",
      state: "NY",
      zipcode: "10001",
    },
  },
  {
    id: "2",
    fullName: "Jane Smith",
    email: "jane@example.com",
    address: {
      street: "456 Elm St",
      city: "Los Angeles",
      state: "CA",
      zipcode: "90001",
    },
  },
  {
    id: "3",
    fullName: "Alice Johnson",
    email: "alice@example.com",
    address: {
      street: "789 Oak St",
      city: "Chicago",
      state: "IL",
      zipcode: "60601",
    },
  },
  {
    id: "4",
    fullName: "Bob Williams",
    email: "bob@example.com",
    address: {
      street: "101 Pine St",
      city: "Houston",
      state: "TX",
      zipcode: "77001",
    },
  },
];

export const getUsers = async (
  pageNumber: number,
  pageSize: number = 4
): Promise<PaginatedUsersResponse> => {
  await delay(300);

  const start = (pageNumber - 1) * pageSize;
  const end = start + pageSize;

  return {
    users: mockUsers.slice(start, end),
    total: mockUsers.length,
  };
};

export const getUser = async (userId: string): Promise<User> => {
  await delay(200);
  const user = mockUsers.find((u) => u.id === userId);

  if (!user) {
    throw new Error("User not found");
  }

  return user;
};

