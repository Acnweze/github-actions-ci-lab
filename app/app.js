function greet(name) {
  if (!name) {
    throw new Error("Name is required");
  }

  return `Hello, ${name}! Welcome to our CI lab.`;
}

module.exports = greet;
