import { render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import DashboardStatsClient from "@/app/(dashboard)/dashboard/client/DashboardStatsClient";
import type { DashboardStats } from "@/lib/server/data";

const router = vi.hoisted(() => ({ replace: vi.fn() }));
vi.mock("next/navigation", () => ({ useRouter: () => router }));
const zero: DashboardStats = { continueWatching: null, completedTotal: 0, completedThisWeek: 0, streakDays: 0 };

afterEach(() => { vi.unstubAllGlobals(); vi.clearAllMocks(); });

function show(response: Promise<Response>) {
  vi.stubGlobal("fetch", vi.fn(() => response));
  render(<DashboardStatsClient />);
}

it("shows loading while waiting for statistics", () => {
  show(new Promise(() => {}));
  expect(screen.getByRole("status")).toHaveTextContent("Loading learning statistics");
  expect(screen.queryByText(/currently unavailable/)).toBeNull();
  expect(screen.queryByText(/0 lessons/)).toBeNull();
});

it("shows recorded weekly completions separately from the total and resume percentage", async () => {
  show(Promise.resolve(Response.json({ ...zero, completedTotal: 12, completedThisWeek: 3, continueWatching: {
    lessonId: "l1", courseId: "c1", lessonTitle: "Pattern pairs", courseTitle: "Patterns", watchPercent: 50, href: "/courses/c1/lessons/l1",
  } } satisfies DashboardStats)));
  expect(await screen.findByRole("link", { name: "Resume lesson" })).toHaveAttribute("href", "/courses/c1/lessons/l1");
  const card = screen.getByRole("heading", { name: "Learning activity" }).closest("article")!;
  expect(within(card).getByText("3")).toBeVisible();
  expect(screen.getByText("12 lessons")).toBeVisible();
  expect(screen.getAllByText("Not yet assessed")).toHaveLength(3);
});

it("displays a genuine zero with unassessed competencies", async () => {
  show(Promise.resolve(Response.json(zero)));
  expect(await screen.findByText("0 completed this week.")).toBeVisible();
  for (const name of ["AI literacy", "Computational thinking", "Mathematics"]) {
    const domain = screen.getByRole("heading", { name }).closest("article")!;
    expect(within(domain).getByText("Not yet assessed")).toBeVisible();
  }
  expect(screen.queryByText(/currently unavailable/)).toBeNull();
});

it.each(["fallback", "http", "network"])("distinguishes %s failure from a recorded zero", async mode => {
  show(mode === "network" ? Promise.reject(new Error("offline")) : Promise.resolve(
    mode === "http" ? new Response(null, { status: 503 }) : Response.json({ ...zero, isFallbackData: true })
  ));
  expect(await screen.findByText(/statistics are currently unavailable/)).toBeVisible();
  expect(screen.queryByText(/0 completed this week/)).toBeNull();
  expect(screen.queryByRole("heading", { name: "Learning activity" })).toBeNull();
});

it("routes an unauthorized request back to sign-in without showing statistics", async () => {
  show(Promise.resolve(new Response(null, { status: 401 })));
  await waitFor(() => expect(router.replace).toHaveBeenCalledWith("/sign-in?redirect_url=%2Fdashboard"));
  expect(screen.queryByRole("heading", { name: "Learning activity" })).toBeNull();
});
