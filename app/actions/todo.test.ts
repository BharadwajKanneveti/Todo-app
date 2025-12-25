import { describe, it, expect, beforeEach } from "vitest";
import { prisma } from "@/app/lib/prisma";
import { createTodo } from "./todo";
import { vi } from "vitest";

vi.mock("next/cache", () => ({
  revalidatePath: vi.fn(),
}));


describe("Todo Server Actions", () => {
  beforeEach(async () => {
    // Clear todos before each test
    await prisma.todo.deleteMany();
  });

  it("should create a new todo", async () => {
    await createTodo("Test Todo");
    const todos = await prisma.todo.findMany();
    expect(todos.length).toBe(1);
    expect(todos[0].title).toBe("Test Todo");
  });

  it("should trim title before creating", async () => {
    await createTodo("  Trimmed  ");
    const todos = await prisma.todo.findMany();
    expect(todos[0].title).toBe("Trimmed");
  });
});
