import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import ActivityExperiment from "@/features/discovery-lab/components/ActivityExperiment";
import { activities } from "@/features/discovery-lab/content/activities";
import { checkNumber, checkShape, runSequence, testExamples } from "@/features/discovery-lab/lib/evaluate";

const [discover, explore, build, create] = activities;

describe("Discovery Lab evaluation", () => {
  it("repeats pairs and checks both the prediction and the addition rule", () => {
    expect(checkShape(discover, "Circle").correct).toBe(true);
    expect(checkShape(discover, "Square").correct).toBe(false);
    expect(checkNumber(explore, 9, 2).correct).toBe(false);
    expect(checkNumber(explore, 10, 1).correct).toBe(false);
    expect(checkNumber(explore, 10, 2).correct).toBe(true);
  });

  it("executes both instructions in the selected order on every run", () => {
    expect(runSequence(build, 0)).toMatchObject({ correct: true, message: expect.stringContaining("2 + 3 = 5. 5 × 2 = 10.") });
    expect(runSequence(build, 1)).toMatchObject({ correct: false, message: expect.stringContaining("2 × 2 = 4. 4 + 3 = 7.") });
    expect(runSequence(build, 0)).toEqual(runSequence(build, 0));
  });

  it("checks the coverage of distinct colours including empty and redundant example baskets", () => {
    expect(testExamples(create, []).message).toContain("0 of 3");
    expect(testExamples(create, ["Small red apple", "Large red apple"]).message).toContain("1 of 3");
    expect(testExamples(create, ["Green apple", "Yellow apple", "Small red apple"]).correct).toBe(true);
  });
});

describe("activity controls and feedback", () => {
  const scenarios = [
    { activity: discover, wrong: ["Triangle"], right: ["Circle"], submit: "Check answer", success: /starts the next pair/i },
    { activity: explore, wrong: ["9", "Add 2"], right: ["10"], submit: "Check answer", success: /lands on 10/i },
    { activity: build, wrong: ["Multiply by 2, then add 3"], right: ["Add 3, then multiply by 2"], submit: "Run machine", success: /5 × 2 = 10/i },
    { activity: create, wrong: ["Small red apple"], right: ["Green apple", "Yellow apple"], submit: "Test basket", success: /every test apple matched/i },
  ];
  it.each(scenarios)("supports an attempt, a revised answer and a full reset in $activity.title", async ({ activity, wrong, right, submit, success }) => {
    const user = userEvent.setup();
    render(<ActivityExperiment activity={activity} />);
    const role = activity.id === "create" ? "checkbox" : "radio";
    for (const name of wrong) await user.click(screen.getByRole(role, { name }));
    const run = screen.getByRole("button", { name: submit });
    await user.click(run);
    expect(screen.getByRole("status")).toHaveTextContent(/try this/i);
    for (const name of right) await user.click(screen.getByRole(role, { name }));
    expect(screen.getByRole("status")).toBeEmptyDOMElement();
    await user.click(run);
    expect(screen.getByRole("status")).toHaveTextContent(success);
    await user.click(screen.getByRole("button", { name: "Start again" }));
    expect(screen.getByRole("status")).toBeEmptyDOMElement();
    for (const option of screen.getAllByRole(role)) expect(option).not.toBeChecked();
  });
});
