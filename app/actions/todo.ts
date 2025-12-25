"use server";

import { prisma } from "@/app/lib/prisma";
import { revalidatePath } from "next/cache";
export async function createTodo(title: string) {
  const normalizedTitle = title.trim();

  if (!normalizedTitle) {
    throw new Error("Title cannot be empty");
  }

  await prisma.todo.create({
    data: {
      title: normalizedTitle, // ✅ trimmed
    },
  });

  revalidatePath("/");
}


export async function getTodos() {
  return prisma.todo.findMany({
    orderBy: { createdAt: "desc" },
  });
}

export async function updateTodo(id: string, title: string) {
  if (!title.trim()) return;

  await prisma.todo.update({
    where: { id },
    data: { title },
  });
  revalidatePath("/");
}

export async function deleteTodo(id: string) {
  await prisma.todo.delete({
    where: { id },
  });
  revalidatePath("/");
}
