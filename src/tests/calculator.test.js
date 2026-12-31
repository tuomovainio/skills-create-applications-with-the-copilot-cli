const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const path = require("node:path");
const { test } = require("node:test");
const { calculate, modulo, power, squareRoot } = require("../calculator");

const calculatorPath = path.join(__dirname, "..", "calculator.js");

test("calculates the examples shown in the basic operations image", () => {
  const examples = [
    [2, "+", 3, 5],
    [10, "-", 4, 6],
    [45, "*", 2, 90],
    [20, "/", 5, 4],
  ];

  for (const [left, operation, right, expected] of examples) {
    assert.equal(calculate(left, operation, right), expected);
  }
});

test("calculates the examples shown in the extended operations image", () => {
  assert.equal(modulo(5, 2), 1);
  assert.equal(power(2, 3), 8);
  assert.equal(squareRoot(16), 4);
});

test("addition supports zero, negative numbers, and decimals", () => {
  assert.equal(calculate(0, "+", 0), 0);
  assert.equal(calculate(-3, "+", 2), -1);
  assert.equal(calculate(0.1, "+", 0.2), 0.30000000000000004);
});

test("subtraction supports zero, negative results, and decimals", () => {
  assert.equal(calculate(4, "-", 4), 0);
  assert.equal(calculate(2, "-", 5), -3);
  assert.equal(calculate(5.5, "-", 2), 3.5);
});

test("multiplication supports zero, negative numbers, and decimals", () => {
  assert.equal(calculate(45, "*", 0), 0);
  assert.equal(calculate(-3, "*", 2), -6);
  assert.equal(calculate(2.5, "*", 4), 10);
});

test("division supports negative numbers and fractional results", () => {
  assert.equal(calculate(20, "/", 5), 4);
  assert.equal(calculate(-9, "/", 2), -4.5);
  assert.equal(calculate(1, "/", 4), 0.25);
});

test("division by zero throws a clear error", () => {
  assert.throws(() => calculate(20, "/", 0), {
    message: "Cannot divide by zero.",
  });
  assert.throws(() => calculate(20, "/", -0), {
    message: "Cannot divide by zero.",
  });
});

test("modulo returns the remainder, including for negative values", () => {
  assert.equal(modulo(10, 4), 2);
  assert.equal(modulo(-10, 4), -2);
  assert.equal(modulo(8, 2), 0);
  assert.equal(calculate(10, "%", 4), 2);
});

test("modulo by zero throws a clear error", () => {
  assert.throws(() => modulo(10, 0), {
    message: "Cannot calculate modulo by zero.",
  });
  assert.throws(() => calculate(10, "%", 0), {
    message: "Cannot calculate modulo by zero.",
  });
});

test("power supports zero, negative, and fractional exponents", () => {
  assert.equal(power(2, 3), 8);
  assert.equal(power(5, 0), 1);
  assert.equal(power(2, -2), 0.25);
  assert.equal(power(9, 0.5), 3);
  assert.equal(calculate(2, "**", 3), 8);
});

test("square root supports zero and positive numbers", () => {
  assert.equal(squareRoot(0), 0);
  assert.equal(squareRoot(9), 3);
  assert.equal(squareRoot(2), Math.sqrt(2));
});

test("square root rejects negative numbers", () => {
  assert.throws(() => squareRoot(-1), {
    message: "Cannot calculate the square root of a negative number.",
  });
});

test("unsupported operations throw a clear error", () => {
  assert.throws(() => calculate(2, "^", 3), {
    message: "Unsupported operation: ^",
  });
});

test("CLI prints the calculation result", () => {
  const result = spawnSync(process.execPath, [calculatorPath, "2", "+", "3"], {
    encoding: "utf8",
  });

  assert.equal(result.status, 0);
  assert.equal(result.stdout.trim(), "5");
  assert.equal(result.stderr, "");
});

test("CLI reports missing operands", () => {
  const result = spawnSync(process.execPath, [calculatorPath, "2", "+"], {
    encoding: "utf8",
  });

  assert.equal(result.status, 1);
  assert.match(result.stderr, /Usage:/);
});

test("CLI rejects non-numeric operands", () => {
  const result = spawnSync(process.execPath, [calculatorPath, "two", "+", "3"], {
    encoding: "utf8",
  });

  assert.equal(result.status, 1);
  assert.match(result.stderr, /Both operands must be finite numbers/);
});

test("CLI reports division by zero", () => {
  const result = spawnSync(process.execPath, [calculatorPath, "2", "/", "0"], {
    encoding: "utf8",
  });

  assert.equal(result.status, 1);
  assert.match(result.stderr, /Cannot divide by zero/);
});

test("CLI runs modulo and exponentiation", () => {
  const moduloResult = spawnSync(
    process.execPath,
    [calculatorPath, "10", "%", "4"],
    { encoding: "utf8" },
  );
  const powerResult = spawnSync(
    process.execPath,
    [calculatorPath, "2", "**", "3"],
    { encoding: "utf8" },
  );

  assert.equal(moduloResult.status, 0);
  assert.equal(moduloResult.stdout.trim(), "2");
  assert.equal(powerResult.status, 0);
  assert.equal(powerResult.stdout.trim(), "8");
});

test("CLI runs square root and reports negative input", () => {
  const result = spawnSync(process.execPath, [calculatorPath, "sqrt", "9"], {
    encoding: "utf8",
  });
  const negativeResult = spawnSync(
    process.execPath,
    [calculatorPath, "sqrt", "-1"],
    { encoding: "utf8" },
  );

  assert.equal(result.status, 0);
  assert.equal(result.stdout.trim(), "3");
  assert.equal(negativeResult.status, 1);
  assert.match(negativeResult.stderr, /square root of a negative number/);
});
