// What people type in the trace steps: one row for each way of thinking, with a value
// for every question, or null where that way of thinking gives the right value too. The
// right rows are other ways to write the same value. The real values aren't here,
// because they come from running the code.
export default {
  "javascript/loops step 3": {
    right: [["5", "10.0", " 15", '"18"']],
    wrong: [
      // total becomes the price of this round
      [null, null, "10", "3"],
      // price is the place in the array
      ["1", "1", "6", "8"],
      // the price is added before the round starts
      ["0", "5", "5", "15"],
    ],
  },
  "javascript/functions step 4": {
    right: [["12", "12", "15", '"15   12"']],
    wrong: [
      // the function changes bill itself
      [null, null, "17", "17 12"],
      // paid follows bill
      ["2", "10", null, "15 17"],
      ["10", "undefined", "5", "15, 12"],
    ],
  },
  "javascript/copies step 2": {
    right: [["2", "3", "4"]],
    wrong: [
      // backup is a copy
      ["1", "2", null],
      // a number is shared too
      [null, null, "6"],
    ],
  },
  "python/loops step 6": {
    right: [["4.0", "5", "8", "3"]],
    wrong: [
      // print waits for the end of the loop
      ["0", "8", "3", "8"],
      // total starts again every round
      [null, "1", "3", null],
      // n is gone, or back at the start
      ["1", "2", "6", "4"],
    ],
  },
  "python/two-tags step 3": {
    right: [["5", "2", "2"]],
    wrong: [
      // both names always change together
      ["6", null, "3"],
      // a name is always a copy
      [null, "1", "1"],
    ],
  },
  "go/functions step 4": {
    right: [["31", "30", "35"]],
    wrong: [
      // the function changes ana
      ["30", "31", "36"],
      ["1", "0", "5"],
    ],
  },
  "go/slices step 5": {
    right: [
      ["10", "8", "10", "[10, 16]"],
      ["10", "8", "10", "10 16"],
    ],
    wrong: [
      // p is the place in the slice
      ["5", "16", "20", "[20 32]"],
      ["0", "1", "5", "[5 8]"],
    ],
  },
}
