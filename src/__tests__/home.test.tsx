import { render, screen, within } from "@testing-library/react";
import { expect, it } from "vitest";
import HomePage from "@/app/(public)/page";

it("offers a signed-out lab with four distinct activity destinations and library, teacher and sign-in links", () => {
  const { container } = render(<HomePage />);
  expect(screen.getByRole("heading", { level: 1, name: "Discovery Lab" })).toBeVisible();
  const cta = screen.getByRole("link", { name: "Choose an activity" });
  expect(cta).toHaveAttribute("href", "#activities");
  const directory = document.getElementById("activities");
  expect(directory).toContainElement(screen.getByRole("navigation", { name: "Discovery pathways" }));
  const paths = within(directory!).getAllByRole("link");
  expect(paths.map(link => link.getAttribute("href"))).toEqual(["#discover", "#explore", "#build", "#create"]);
  for (const link of paths) {
    const destination = document.getElementById(link.getAttribute("href")!.slice(1))!;
    expect(within(destination).getByRole("button", { name: "Start again" })).toBeVisible();
  }
  const ids = [...container.querySelectorAll("[id]")].map(el => el.id);
  expect(new Set(ids).size).toBe(ids.length);
  expect(screen.getByRole("link", { name: "Course library" })).toHaveAttribute("href", "/courses");
  expect(screen.getByRole("link", { name: "For teachers" })).toHaveAttribute("href", "/teach");
  expect(screen.getByRole("link", { name: "Sign in" })).toHaveAttribute("href", "/sign-in");
});
