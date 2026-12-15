function factorial(n: number): number {
  if (n < 0) {
    throw new Error("Factorial is not defined for negative numbers.");
  }

  if (!Number.isInteger(n)) {
    throw new Error("Input must be a whole number.");
  }

  let result = 1;

  for (let i = 2; i <= n; i++) {
    result = result* i;
  }

  return result;
}

// Valid examples
console.log(factorial(0)); // 1
console.log(factorial(1)); // 1
console.log(factorial(5)); // 120


