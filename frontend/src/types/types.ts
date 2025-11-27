export interface Address {
  street: string;
  state: string;
  city: string;
  zipcode: string;
}

export interface User {
  id: string;
  fullName: string;
  email: string;
  address: Address;
}

export interface PaginatedUsersResponse {
  users: User[];
  total: number;
}

export interface Post {
  id: string;
  userId: string;
  title: string;
  body: string;
}

export const mockUsers: User[] = [
  {
    id: "1",
    fullName: "John Doe",
    email: "john@example.com",
    address: { street: "123 Main St", city: "New York", state: "NY", zipcode: "10001" },
  },
  {
    id: "2",
    fullName: "Jane Smith",
    email: "jane@example.com",
    address: { street: "456 Elm St", city: "Los Angeles", state: "CA", zipcode: "90001" },
  },
  {
    id: "3",
    fullName: "Alice Johnson",
    email: "alice@example.com",
    address: { street: "789 Oak St", city: "Chicago", state: "IL", zipcode: "60601" },
  },
  {
    id: "4",
    fullName: "Bob Williams",
    email: "bob@example.com",
    address: { street: "101 Pine St", city: "Houston", state: "TX", zipcode: "77001" },
  },
];

export const mockPosts: Post[] = [
  { id: "1", userId: "1", title: "John's Post 1", body: "Hello from John!" },
  { id: "2", userId: "1", title: "John's Post 2", body: "Another post by John." },
  { id: "3", userId: "2", title: "Jane's Post 1", body: "Hi from Jane." },
];

