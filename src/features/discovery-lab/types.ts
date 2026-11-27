export type Shape = "Circle" | "Triangle" | "Square";
export type Operation = { kind: "add" | "multiply"; amount: number };
export type AppleColour = "red" | "green" | "yellow";

type ActivityContent = {
  title: string;
  objective: string;
  instruction: string;
  extension: string;
};

export type ShapeActivity = ActivityContent & {
  id: "discover";
  pattern: readonly Shape[];
  choices: readonly Shape[];
};

export type NumberActivity = ActivityContent & {
  id: "explore";
  numbers: readonly number[];
  choices: readonly number[];
  steps: readonly number[];
};

export type SequenceActivity = ActivityContent & {
  id: "build";
  start: number;
  target: number;
  operations: readonly [Operation, Operation];
};

export type ExampleActivity = ActivityContent & {
  id: "create";
  examples: readonly { label: string; colour: AppleColour }[];
  testApples: readonly AppleColour[];
};

export type Activity = ShapeActivity | NumberActivity | SequenceActivity | ExampleActivity;
export type Feedback = { correct: boolean; message: string };
