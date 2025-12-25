import { render, screen } from "@testing-library/react";
import { describe, it, expect, beforeEach } from "vitest";
import userEvent from "@testing-library/user-event";
import TodoForm from "./TodoForm";

describe("TodoForm", () => {
  it("renders input and button", () => {
    render(<TodoForm />);
    expect(screen.getByPlaceholderText("Enter todo...")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /add/i })).toBeInTheDocument();
  });

  it("updates input on typing", async () => {
    render(<TodoForm />);
    const input = screen.getByPlaceholderText("Enter todo...");
    await userEvent.type(input, "Learn Testing");
    expect(input).toHaveValue("Learn Testing");
  });
});
