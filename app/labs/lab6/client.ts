import axios from "axios";

export const REMOTE_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
export const LAB6 = `${REMOTE_SERVER}/lab6`;
export const TODOS_API = `${LAB6}/todos`;
export const USERS_API = `${REMOTE_SERVER}/api/users`;

export type Todo = {
  _id: string;
  title: string;
  description?: string;
  due?: string;
  completed: boolean;
};

export type User = {
  _id: string;
  username: string;
  firstName: string;
  lastName: string;
  role: string;
};

export const fetchStatus = async () => {
  const { data } = await axios.get(`${LAB6}/status`);
  return data;
};

export const fetchTodos = async (): Promise<Todo[]> => {
  const { data } = await axios.get(TODOS_API);
  return data;
};

export const fetchCompletedTodos = async (completed: boolean): Promise<Todo[]> => {
  const { data } = await axios.get(`${TODOS_API}?completed=${completed}`);
  return data;
};

export const createTodo = async (todo: { title: string }): Promise<Todo> => {
  const { data } = await axios.post(TODOS_API, todo);
  return data;
};

export const updateTodo = async (todo: Todo): Promise<Todo> => {
  const { data } = await axios.put(`${TODOS_API}/${todo._id}`, todo);
  return data;
};

export const deleteTodo = async (todoId: string): Promise<void> => {
  await axios.delete(`${TODOS_API}/${todoId}`);
};

export const fetchUsers = async (query?: string): Promise<User[]> => {
  const { data } = await axios.get(query ? `${USERS_API}?${query}` : USERS_API);
  return data;
};
