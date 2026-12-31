function modulo(a, b) {
  if (b === 0) {
    throw new Error("Cannot calculate modulo by zero.");
  }
  return a % b;
}

function power(base, exponent) {
  return base ** exponent;
}

function squareRoot(n) {
  if (n < 0) {
    throw new Error("Cannot calculate the square root of a negative number.");
  }
  return Math.sqrt(n);
}

function calculate(left, operation, right) {
  // Supported operations: addition (+), subtraction (-), multiplication (*), division (/), modulo (%), exponentiation (**), and square root (sqrt).
  switch (operation) {
    case "+":
      return left + right;
    case "-":
      return left - right;
    case "*":
      return left * right;
    case "/":
      if (right === 0) {
        throw new Error("Cannot divide by zero.");
      }
      return left / right;
    case "%":
      return modulo(left, right);
    case "**":
      return power(left, right);
    default:
      throw new Error(`Unsupported operation: ${operation}`);
  }
}

function main(args) {
  if (args.length === 2 && args[0] === "sqrt") {
    const value = Number(args[1]);
    if (!Number.isFinite(value)) {
      throw new Error("The value must be a finite number.");
    }
    console.log(squareRoot(value));
    return;
  }

  if (args.length !== 3) {
    throw new Error(
      "Usage: node src/calculator.js <number> <+|-|*|/|%|**> <number> or node src/calculator.js sqrt <number>",
    );
  }

  const [leftInput, operation, rightInput] = args;
  const left = Number(leftInput);
  const right = Number(rightInput);

  if (!Number.isFinite(left) || !Number.isFinite(right)) {
    throw new Error("Both operands must be finite numbers.");
  }

  console.log(calculate(left, operation, right));
}

if (require.main === module) {
  try {
    main(process.argv.slice(2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

module.exports = { calculate, modulo, power, squareRoot };
