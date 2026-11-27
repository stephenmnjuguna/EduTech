import type { Activity } from "../types";

export const activities = [
  {
    id: "discover",
    title: "Shape trail",
    objective: "Spot the part of a shape pattern that repeats.",
    instruction: "Say or trace each shape. Which one comes next?",
    pattern: ["Circle", "Triangle", "Circle", "Triangle"],
    choices: ["Square", "Circle", "Triangle"],
    extension: "With a caregiver, draw a big circle and triangle on paper. Take turns pointing to them in order. Let your child choose which shape to point to next.",
  },
  {
    id: "explore",
    title: "Number steps",
    objective: "Find the jump between numbers and use it to predict the next one.",
    instruction: "Look at each pair of neighbours. Choose the next number and the rule that gets you there.",
    numbers: [2, 4, 6, 8],
    choices: [9, 10, 12],
    steps: [1, 2, 4],
    extension: "Make pairs of footprints on paper. Count the footprints after each new pair. What would the next total be?",
  },
  {
    id: "build",
    title: "Number machine",
    objective: "Give a machine the same two instructions in different orders.",
    instruction: "Choose which instruction runs first. Run the machine and see whether you reach the target.",
    start: 2,
    target: 10,
    operations: [{ kind: "add", amount: 3 }, { kind: "multiply", amount: 2 }],
    extension: "Write each instruction on a slip of paper. Choose a new starting number, swap the slips and work out both results.",
  },
  {
    id: "create",
    title: "Apple sorter",
    objective: "Choose varied examples so a sorting rule recognises more kinds of apple.",
    instruction: "The sorter matches an apple if its colour appears in your example basket. Pick examples to cover all three test apples.",
    examples: [
      { label: "Large red apple", colour: "red" },
      { label: "Small red apple", colour: "red" },
      { label: "Green apple", colour: "green" },
      { label: "Yellow apple", colour: "yellow" },
    ],
    testApples: ["red", "green", "yellow"],
    extension: "Draw different apples and a green pear. Would a rule that checks only colour accept the pear too? Think of another feature that could help.",
  },
] as const satisfies readonly Activity[];
