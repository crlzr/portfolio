import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TechStackSection } from "./TechStackSection";

describe("TechStackSection", () => {
  it("renders the section label and heading", () => {
    render(<TechStackSection />);

    expect(screen.getByText(/04 · Tech stack/i)).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: /my tech stack\./i }),
    ).toBeInTheDocument();
  });

  it("groups technologies under Frontend, Backend and Testing & Tools", () => {
    render(<TechStackSection />);

    const expected: Record<string, string[]> = {
      Frontend: ["React", "TypeScript", "JavaScript", "Redux", "Tailwind CSS"],
      Backend: ["Node.js", "GraphQL", "PostgreSQL", "REST APIs"],
      "Testing & Tools": ["Jest", "Cucumber", "Git", "GitHub Actions", "Selenium"],
    };

    for (const [group, items] of Object.entries(expected)) {
      const heading = screen.getByRole("heading", { level: 3, name: group });
      const list = within(heading.parentElement as HTMLElement);
      expect(list.getAllByRole("listitem").map((li) => li.textContent)).toEqual(items);
    }
  });
});
