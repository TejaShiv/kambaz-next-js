import axios from "axios";

export const REMOTE_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
export const LAB5 = `${REMOTE_SERVER}/lab5`;
export const TODOS_API = `${LAB5}/todos`;

export type Todo = {
  id: number;
  title: string;
  description?: string;
  due?: string;
  completed: boolean;
};

export const fetchWelcome = async () => {
  const { data } = await axios.get(`${LAB5}/welcome`);
  return data;
};

export const fetchTodos = async (): Promise<Todo[]> => {
  const { data } = await axios.get(TODOS_API);
  return data;
};

export const fetchTodoById = async (id: number): Promise<Todo> => {
  const { data } = await axios.get(`${TODOS_API}/${id}`);
  return data;
};

export const fetchCompletedTodos = async (
  completed: boolean
): Promise<Todo[]> => {
  const { data } = await axios.get(`${TODOS_API}?completed=${completed}`);
  return data;
};

export const createTodo = async (): Promise<Todo[]> => {
  const { data } = await axios.get(`${TODOS_API}/create`);
  return data;
};

export const removeTodo = async (todo: Todo): Promise<Todo[]> => {
  const { data } = await axios.get(`${TODOS_API}/${todo.id}/delete`);
  return data;
};

export const updateTodoTitle = async (todo: Todo): Promise<Todo[]> => {
  const { data } = await axios.get(
    `${TODOS_API}/${todo.id}/title/${todo.title}`
  );
  return data;
};
