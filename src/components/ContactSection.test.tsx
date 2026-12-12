import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ContactSection } from "./ContactSection";

describe("ContactSection", () => {
  it("renders the section label and heading", () => {
    render(<ContactSection />);

    expect(screen.getByText(/05 · Contact/i)).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: /let's connect\./i }),
    ).toBeInTheDocument();
  });

  it("links only to LinkedIn", () => {
    render(<ContactSection />);

    expect(screen.getByRole("link", { name: /linkedin/i })).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/carolezenruffinen/",
    );
    expect(screen.getAllByRole("link")).toHaveLength(1);
  });
});
