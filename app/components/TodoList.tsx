import { getTodos } from "@/app/actions/todo";
import TodoItem from "./TodoItem";

type Todo = Awaited<ReturnType<typeof getTodos>>[number];

export default async function TodoList() {
  const todos = await getTodos();

  if (todos.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">
        No todos yet
      </p>
    );
  }

  return (
    <ul className="space-y-2">
      {todos.map((todo: Todo) => (
        <TodoItem
          key={todo.id}
          id={todo.id}
          title={todo.title}
        />
      ))}
    </ul>
  );
}
