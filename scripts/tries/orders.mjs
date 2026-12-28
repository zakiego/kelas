// Other orders for the order steps, by place in `pieces`. The right ones have to be taken.
// A wrong one says which piece goes wrong first (`stops`), and that one's `early` is
// what the learner reads. Pieces that aren't in an order are the ones left out.
export default {
  "how-the-web-works/dns step 2": {
    wrong: [
      // The browser asks the server by its name
      { order: [0, 2, 1, 3, 4, 5], stops: 2 },
      // The photos come along with the page
      { order: [0, 1, 2, 3, 5, 4], stops: 5 },
      // DNS has the page
      { order: [0, 1, 6, 4, 5], stops: 6 },
      { order: [0, 1, 2, 3, 4], stops: undefined },
    ],
  },
  "log-in-with-another-site/round-trip step 2": {
    wrong: [
      // The token comes before the code
      { order: [0, 1, 4, 2, 3, 5], stops: 4 },
      // The shop asks for the password itself
      { order: [6, 0, 1, 2, 3, 4, 5], stops: 6 },
      { order: [0, 1, 2, 5, 3, 4], stops: 5 },
    ],
  },
  "docker-and-deploys/swap-without-a-gap step 2": {
    wrong: [
      // Stop first, then start
      { order: [4, 0, 1, 2, 3], stops: 4 },
      // Visitors go there right away
      { order: [0, 2, 1, 3, 4], stops: 2 },
      { order: [0, 1, 2, 4, 3], stops: 4 },
    ],
  },
  "git/merge step 3": {
    right: [[1, 0, 2, 3, 4, 5]],
    wrong: [
      // Merge while still on cakes
      { order: [0, 1, 2, 4, 3, 5], stops: 4 },
      // The commit lands on main
      { order: [1, 2, 0, 3, 4, 5], stops: 2 },
      // The branch goes first
      { order: [0, 1, 2, 3, 5, 4], stops: 5 },
    ],
  },
  "algorithms/calls-itself step 2": {
    wrong: [
      { order: [1, 0, 2, 3], stops: 1 },
      { order: [0, 1, 3, 2], stops: 3 },
    ],
  },
  "how-the-web-works/headers step 5": {
    wrong: [
      // The cart comes without the cookie
      { order: [0, 1, 3, 2, 4], stops: 3 },
      // The server knows her by her wifi
      { order: [0, 5, 1, 2, 3, 4], stops: 5 },
    ],
  },
  "passwords/reset step 4": {
    // The mail can be on its way before the hash is saved.
    right: [
      [0, 2, 1, 3, 4, 5],
      [0, 2, 3, 1, 4, 5],
    ],
    wrong: [
      // The new password is saved before anybody looks at the token
      { order: [0, 1, 2, 3, 5, 4], stops: 5 },
      { order: [0, 6, 2, 3, 4, 5], stops: 6 },
      { order: [0, 2, 3, 4, 1, 5], stops: 4 },
    ],
  },
  "auth/refresh step 5": {
    wrong: [
      // The browser knows by itself that the token ran out
      { order: [0, 2, 1, 3, 4, 5], stops: 2 },
      { order: [0, 1, 6, 2, 3, 4, 5], stops: 6 },
      { order: [0, 1, 2, 4, 3, 5], stops: 4 },
    ],
  },
  "passkeys/sign-this step 3": {
    wrong: [
      // The phone signs before there's a challenge
      { order: [2, 0, 1, 3, 4, 5], stops: 2 },
      { order: [0, 1, 6, 2, 3, 4, 5], stops: 6 },
      { order: [0, 1, 2, 3, 5, 4], stops: 5 },
    ],
  },
}
