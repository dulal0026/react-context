export interface User {
  id: number;
  name: string;
  email: string;
  role: "admin" | "customer";
}

export interface DummyUser extends User {
  password: string;
}

export const users: DummyUser[] = [
  {
    id: 1,
    name: "Admin",
    email: "admin@example.com",
    password: "123456",
    role: "admin",
  },
  {
    id: 2,
    name: "Customer",
    email: "customer@example.com",
    password: "123456",
    role: "customer",
  },
];