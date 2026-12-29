const assert = require('node:assert/strict');
const { processIndentedCode } = require('./indentation');

assert.equal(processIndentedCode('    first\n    \n        next'), 'first\n\n    next');
assert.equal(processIndentedCode('\tfirst\n\t\t\n\t\n\tlast'), 'first\n\n\nlast');
assert.equal(processIndentedCode('  first\r\n  \r\n  last\r\n'), 'first\r\n\r\nlast\r\n');
assert.equal(processIndentedCode('first\n  \n  next'), 'first\n  \n  next');

// Test cases
console.log('=== Test Case 1: 4-space indented code ===');
const test1 = `    function hello() {
        console.log("Hello, world!");
        if (true) {
            console.log("Nested");
        }
    }`;
console.log('Input:');
console.log(test1);
console.log('Output:');
console.log(processIndentedCode(test1));
console.log();

console.log('=== Test Case 2: 2-space indented code ===');
const test2 = `  function hello() {
    console.log("Hello");
  }`;
console.log('Input:');
console.log(test2);
console.log('Output:');
console.log(processIndentedCode(test2));
console.log();

console.log('=== Test Case 3: Tab indented code ===');
const test3 = `\tfunction hello() {\n\t\tconsole.log("Hello");\n\t}`;
console.log('Input:');
console.log(test3);
console.log('Output:');
console.log(processIndentedCode(test3));
console.log();

console.log('=== Test Case 4: Mixed indentation (should not process) ===');
const test4 = `function hello() {
        console.log("Hello");  // 8 spaces
  return;  // 2 spaces
}`;
console.log('Input:');
console.log(test4);
console.log('Output:');
console.log(processIndentedCode(test4));
console.log();

console.log('=== Test Case 5: No indentation ===');
const test5 = `function hello() {
console.log("Hello");
}`;
console.log('Input:');
console.log(test5);
console.log('Output:');
console.log(processIndentedCode(test5));
