import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AboutSection } from "./AboutSection";

describe("AboutSection", () => {
  it("renders the section label and heading", () => {
    render(<AboutSection />);

    expect(screen.getByText(/03 · About/i)).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: /about me\./i }),
    ).toBeInTheDocument();
  });

  it("renders the bio paragraphs", () => {
    render(<AboutSection />);

    expect(screen.getByText(/Software Engineer based in Melbourne/i)).toBeInTheDocument();
    expect(screen.getByText(/Holberton School/i)).toBeInTheDocument();
    expect(screen.getByText(/teamwork and collaboration/i)).toBeInTheDocument();
  });
});
