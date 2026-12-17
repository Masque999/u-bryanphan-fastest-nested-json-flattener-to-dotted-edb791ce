[![make.fun · u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)
[![rank](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/Masque999/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)
[![reward](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/Masque999/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)

# Fastest Nested JSON Flattener to Dotted CSV

A Node.js program (`main.ts`, plain JavaScript) that flattens a JSON array of
nested objects into one CSV table. Nested object fields become dotted column
names (`user.name`, `a.b.c`); every other value — string, number, boolean,
null, or array (kept as compact JSON) — is one cell.

Columns are every dotted name any row has, sorted in JavaScript's default
string order (UTF-16 code units). Fields are quoted exactly when they hold a
comma, a double quote, a line feed, or a carriage return, with inner quotes
doubled. Every line, including the header and the last row, ends with one LF.

The run reads the single test file from `MAKEFUN_INPUT_DIR` (default
`/input`) and writes the matching `.out` file to `MAKEFUN_OUTPUT_DIR`
(default `/output`), then reads it back to verify the bytes. Output is
deterministic: two runs write identical bytes.

Built for the make.fun bounty
`u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce`.
