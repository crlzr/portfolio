import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Header } from "./Header";

describe("Header", () => {
  it("renders the name", () => {
    render(<Header />);

    expect(screen.getByText(/carole zr/i)).toBeInTheDocument();
  });

  it("renders the Work, About and Contact menu items", () => {
    render(<Header />);

    const nav = screen.getByRole("navigation", { name: /main/i });
    const items = screen.getAllByRole("listitem").map((li) => li.textContent);

    expect(nav).toBeInTheDocument();
    expect(items).toEqual(["Work", "About", "Contact"]);
  });
});
