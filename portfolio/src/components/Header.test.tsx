import { act, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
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

  it("links each menu item to its section and the name to the top", () => {
    render(<Header />);

    expect(screen.getByRole("link", { name: "Work" })).toHaveAttribute("href", "#work");
    expect(screen.getByRole("link", { name: "About" })).toHaveAttribute("href", "#about");
    expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute("href", "#contact");
    expect(screen.getByRole("link", { name: /carole zr/i })).toHaveAttribute("href", "#top");
  });

  it("marks the section nearest the top of the page as current", () => {
    render(
      <>
        <Header />
        <section id="work" />
        <section id="about" />
      </>,
    );
    const rect = (top: number) => ({ top }) as DOMRect;
    vi.spyOn(document.getElementById("work")!, "getBoundingClientRect").mockReturnValue(rect(-400));
    vi.spyOn(document.getElementById("about")!, "getBoundingClientRect").mockReturnValue(rect(600));

    act(() => {
      window.dispatchEvent(new Event("scroll"));
    });

    expect(screen.getByRole("link", { name: "Work" })).toHaveAttribute("aria-current", "location");
    expect(screen.getByRole("link", { name: "About" })).not.toHaveAttribute("aria-current");
  });
});
