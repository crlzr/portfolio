import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HeroSection } from "./HeroSection";

describe("HeroSection", () => {
  it("renders the headline", () => {
    render(<HeroSection />);

    expect(
      screen.getByRole("heading", { level: 1, name: /building things for the web\./i }),
    ).toBeInTheDocument();
  });

  it("renders the intro text", () => {
    render(<HeroSection />);

    expect(
      screen.getByText(/software developer who enjoys turning ideas/i),
    ).toBeInTheDocument();
  });

  it("links the call to action to the work section", () => {
    render(<HeroSection />);

    expect(
      screen.getByRole("link", { name: /explore my work/i }),
    ).toHaveAttribute("href", "#work");
  });
});
