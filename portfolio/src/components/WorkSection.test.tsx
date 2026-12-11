import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { WorkSection } from "./WorkSection";

describe("WorkSection", () => {
  it("renders the section label, heading and first project", () => {
    render(<WorkSection />);

    expect(screen.getByText(/02 · work/i)).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: /things i've built/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 3, name: "AutoRepConnect" }),
    ).toBeInTheDocument();
  });

  it("renders the external project links", () => {
    render(<WorkSection />);

    expect(
      screen.getByRole("link", { name: /view project/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /github/i })).toBeInTheDocument();
  });

  it("moves between projects with the arrows and wraps around", async () => {
    const user = userEvent.setup();
    render(<WorkSection />);

    expect(screen.getByText(/^01 \//)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /next project/i }));
    expect(screen.getByText(/^02 \//)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /previous project/i }));
    await user.click(screen.getByRole("button", { name: /previous project/i }));
    // Wrapped to the last project, so the position equals the total, e.g. "02 / 02"
    expect(screen.getByText(/^(\d+) \/ \1$/)).toBeInTheDocument();
  });
});
