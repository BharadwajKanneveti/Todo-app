import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

export default function Home() {
  return (
    <main className="mx-auto max-w-md space-y-4 p-6">
      <h1 className="text-xl font-bold">Todo App</h1>

      {/* Create */}
      <TodoForm />

      {/* Read + Update + Delete */}
      <TodoList />
    </main>
  );
}
