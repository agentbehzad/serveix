// Serveix: upstream tests import the rollup build; here they import ../src directly,
// so CSS imports are stubbed out.
module.exports = {
  verbose: true,
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["./test/setup_tests"],
  transformIgnorePatterns: ["node_modules/(?!react-date-object)"],
  moduleNameMapper: { "\\.css$": "<rootDir>/test/style_stub.js" },
};
