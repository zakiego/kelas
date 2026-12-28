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
  "javascript/counting-loop step 2": {
    right: [["5", "1", "8", "80"]],
    wrong: [
      // i++ runs before the first round
      ["6", "2", "11", "110"],
      // there's a round with i at 3 too
      [null, null, null, "110"],
      // total becomes the i of this round
      ["0", null, "2", "20"],
    ],
  },
  "javascript/functions step 4": {
    right: [["12", "12", "15", "3"]],
    wrong: [
      // the function changes bill itself
      [null, null, "17", "5"],
      // paid follows bill
      ["2", "10", null, "0"],
      ["10", "undefined", "5", "15 - 12"],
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
    right: [["5", "8.0", "3"]],
    wrong: [
      // total starts again every round
      ["1", "3", null],
      // n is gone, or back at the start
      ["6", "7", "4"],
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
    right: [["10", "8", "10", "16"]],
    wrong: [
      // the first loop doubled the slice already
      ["5", "16", "20", "32"],
      // p is the place in the slice
      ["0", "1", "5", "8"],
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
    right: [["1", "2", "1"]],
    wrong: [
      // one count for everybody
      ["0", null, "3"],
      // count starts again at every call
      ["undefined", "1", "0"],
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
    right: [["70", "10", "False"]],
    wrong: [
      // it goes on until the water is gone, and more than 10 counts the 10 too
      ["30", "0", "true"],
      ["100", "40", "10"],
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
    right: [["2", "shoes", "'shoes'", "home"]],
    wrong: [
      // back goes to the first page
      ["3", "home", "home", "shoes"],
      // pop gives the page they're on
      ["1", "cart", "sale", "cart"],
    ],
  },
}
