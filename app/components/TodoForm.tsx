"use client";

import { useState } from "react";
import { createTodo } from "../actions/todo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function TodoForm() {
  const [title, setTitle] = useState("");

  async function handleSubmit() {
    if (!title.trim()) return;

    await createTodo(title);
    setTitle("");
  }

  return (
    <div className="flex gap-2">
      <Input
        placeholder="Enter todo..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <Button onClick={handleSubmit}>Add</Button>
    </div>
  );
}
