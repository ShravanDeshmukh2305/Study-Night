// Gulpfile for Study Night
// Automates building with Parcel and running tests
// Compatible with Windows, Mac, and Linux

import gulp from "gulp";
import { exec } from "child_process";
import { promisify } from "util";

const execAsync = promisify(exec);

// Helper: run a shell command and stream output to console
const run = (cmd) => async () => {
  console.log(`Running: ${cmd}`);
  const { stdout, stderr } = await execAsync(cmd, { shell: true });
  if (stdout) process.stdout.write(stdout);
  if (stderr) process.stderr.write(stderr);
};

// Build task: compiles and optimizes with Parcel
// Run with: npm run gulp:build
gulp.task("build", run("npx parcel build index.html --dist-dir dist"));

// Default task: serve with Parcel dev server (visit http://localhost:1234)
// Run with: npm run gulp
gulp.task("default", run("npx parcel index.html --dist-dir dist"));

// Test task: runs Mocha unit tests
// Run with: npm run gulp:test
gulp.task("test", run("npx mocha test/shuffle.js"));

// Cypress task: runs end-to-end tests headlessly
// NOTE: Run 'npm run start' in a separate terminal first, then run this
// Run with: npm run gulp:cypress
gulp.task("cypress", run("npx cypress run"));
