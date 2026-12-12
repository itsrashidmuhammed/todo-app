const test = require("node:test");
const assert = require("node:assert/strict");

test("Todo application package is configured", () => {
  const packageJson = require("./package.json");

  assert.equal(packageJson.name, "todo-app");
  assert.ok(packageJson.dependencies.express);
});