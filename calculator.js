'use strict';

// Accept decimal quantities and reject empty fields or oversized lists.
function list(input) {
  const fields = input.split(',');
  if (fields.length > 100) throw Error('Use up to 100 values.');
  return fields.map((token) => {
    const s = token.trim();
    if (
      !/^(?:\d+(?:\.\d{1,3})?|\.\d{1,3})$/.test(s) ||
      Number(s) <= 0 ||
      Number(s) > 1000000
    )
      throw Error(
        'Use positive decimals up to 1000000 with at most three decimal places.',
      );
    return Number(s);
  });
}
// Keep display precision consistent across the timeline.
function fmt(amount) {
  return String(Number(amount.toFixed(3)));
}

// Keep the UI, exported JSON and command-line examples in sync.
function result(value, caption, columns, rows) {
  return { value, caption, columns, rows };
}
// Estimate the length of a GIF loop after rounding each frame to a whole number of centiseconds.
function calculate(input) {
  if (typeof input !== 'string' || !input.trim() || input.length > 500)
    throw Error('Enter between 1 and 500 characters.');
  input = input.trim();
  const frames = list(input);
  if (frames.some((n) => n > 655350))
    throw Error('Each GIF delay must fit in 65535 ticks.');
  let elapsed = 0;
  const rows = frames.map((ms, i) => {
    const ticks = Math.max(1, Math.round(ms / 10));
    elapsed += ticks * 10;
    return [
      'Frame ' + (i + 1),
      ms + ' ms',
      ticks * 10 + ' ms',
      elapsed + ' ms',
    ];
  });
  const drift = elapsed - frames.reduce((a, b) => a + b, 0);
  return result(
    elapsed + ' ms',
    'Encoded loop · ' + fmt(drift) + ' ms vs. requested',
    ['Frame', 'Input', 'Encoded', 'End'],
    rows,
  );
}
if (typeof module !== 'undefined') module.exports = calculate;
