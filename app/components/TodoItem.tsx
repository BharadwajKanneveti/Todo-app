"use client";

import { useState } from "react";
import { updateTodo, deleteTodo } from "@/app/actions/todo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type TodoItemProps = {
  id: string;
  title: string;
};

export default function TodoItem({ id, title }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState(title);

  async function handleUpdate() {
    if (!value.trim()) return;

    await updateTodo(id, value);
    setIsEditing(false);
  }

  async function handleDelete() {
    await deleteTodo(id);
  }

  return (
    <li className="flex items-center gap-4 rounded border p-2">
      {isEditing ? (
        <Input value={value} onChange={(e) => setValue(e.target.value)} />
      ) : (
        <span className="flex-1">{title}</span>
      )}

      {isEditing ? (
        <Button size="sm" onClick={handleUpdate}>
          Save
        </Button>
      ) : (
        <Button size="sm" variant="outline" onClick={() => setIsEditing(true)}>
          Edit
        </Button>
      )}

      <Button size="sm" variant="destructive" onClick={handleDelete}>
        Delete
      </Button>
    </li>
  );
}
