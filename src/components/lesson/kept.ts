// What the learner wrote on a step, held by the player while the lesson stays
// open, so going Back during a review brings back their own words.
export type Kept = {
  text: string
  // Essay steps only: real tries so far.
  tries?: number
}
