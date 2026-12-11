import { render, screen, within } from "@testing-library/react";
import { expect, it } from "vitest";
import HomePage from "@/app/(public)/page";

it("offers a signed-out lab with four distinct activity destinations and library, teacher and sign-in links", () => {
  const { container } = render(<HomePage />);
  expect(screen.getByRole("heading", { level: 1, name: "Small discoveries. Extraordinary possibilities." })).toBeVisible();
  expect(screen.getByRole("heading", { level: 2, name: "Discovery Lab" })).toBeVisible();
  const cta = screen.getByRole("link", { name: "Choose an activity" });
  expect(cta).toHaveAttribute("href", "#activities");
  for (const id of ["pathways", "domains", "how-learning-happens", "lab-preview", "guidance", "invitation"]) {
    expect(document.getElementById(id)).not.toBeNull();
  }
  const pathwayLinks = within(document.getElementById("pathways")!).getAllByRole("link");
  expect(pathwayLinks).toHaveLength(4);
  for (const link of pathwayLinks) expect(link).toHaveAttribute("href", "#activities");
  const previewLinks = within(document.getElementById("lab-preview")!).getAllByRole("link");
  expect(previewLinks.map(link => link.getAttribute("href"))).toEqual(["#discover", "#explore", "#build", "#create"]);
  expect(within(document.getElementById("guidance")!).getByRole("link", { name: "Browse courses" })).toHaveAttribute("href", "/courses");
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
