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
  "javascript/strings step 4": {
    right: [["6", '"51"', "2"]],
    wrong: [
      // text with a digit in it is a number
      ["51", "6", "1"],
      // the quotes don't matter
      ['"6"', "51", "3"],
    ],
  },
  "javascript/closures step 2": {
    right: [["1", "2", "1", "1"]],
    wrong: [
      // one count for everybody
      [null, null, "3", "3"],
      // count starts again at every call
      ["0", "1", "0", "2"],
    ],
  },
  "python/classes step 4": {
    right: [["0", "15", "15"]],
    wrong: [
      // the class has the water, not the object
      ["10", "17", "17"],
      // c = a makes a second tank
      [null, "10", "5"],
    ],
  },
  "go/until step 2": {
    right: [["70", "2", "10", "10  3"]],
    wrong: [
      // it goes on until the water is gone
      [null, null, "0", "-20 4"],
      // it stops one round early
      ["30", "1", "40", "40 2"],
    ],
  },
  "go/append step 3": {
    right: [["99", "7", "7"]],
    wrong: [
      // first has a row of its own
      ["3", "1", "8"],
      ["2", "99", "1"],
    ],
  },
  "algorithms/last-in-first-out step 3": {
    right: [["2", "shoes", "2", "'shoes'"]],
    wrong: [
      // back goes to the first page
      ["3", "home", "3", "home"],
      // pop gives the page they're on
      ["1", "cart", "1", "sale"],
    ],
  },
}
