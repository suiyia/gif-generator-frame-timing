# GIF Generator · GIF frame timing

A standalone companion to [GIF Generator](https://gifgenerator.io/).

Estimate the length of a GIF loop after rounding each frame to a whole number of centiseconds.

![GIF frame timing cycling through three built-in examples](demo.gif)

### Run it locally

Download the repository, extract the files and open [index.html](index.html) in a browser. Edit the input, cycle through the examples or download your calculation as JSON. There is no install step or network request. The website link opens separately.

### Worked example

Four delays of 84, 84, 84 and 354 ms add up to 606 ms. Rounding each frame separately gives 80 + 80 + 80 + 350 = 590 ms. The last frame holds for 350 ms. This model uses a minimum of one tick. Some viewers stretch short delays.

| Input | Example |
| --- | --- |
| Frame delays in milliseconds, separated by commas | `84, 84, 84, 354` |

### Use the calculation in JavaScript

[calculator.js](calculator.js) is a standalone function. It returns a summary value, a caption, column labels and table rows. Invalid input throws an error.

```js
const calculate = require('./calculator.js');
const result = calculate('84, 84, 84, 354');
console.log(result.value);
console.table(result.rows);
```

Run `node --test test.js` with Node.js 22 to check the examples and edge cases.
