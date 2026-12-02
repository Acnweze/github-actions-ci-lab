const greet = require("../app/app");

test("returns a greeting for a valid name", () => {
  expect(greet("Agatha")).toBe(
    "Hello, Agatha! Welcome to our CI lab."
  );
});

test("throws an error when name is missing", () => {
  expect(() => greet("")).toThrow("Name is required");
});
