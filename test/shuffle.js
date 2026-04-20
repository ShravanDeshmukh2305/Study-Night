// Unit tests for the shuffle function using Mocha and Chai
import { assert } from "chai";
import { shuffle } from "../src/shuffle.js";

describe("shuffle()", () => {
  // Test: verifies the shuffled array contains the same elements
  it("should return an array with the same elements as the original", () => {
    const cards = [
      { term: "HTML", description: "HyperText Markup Language" },
      { term: "CSS", description: "Cascading Style Sheets" },
      { term: "JS", description: "JavaScript" },
    ];

    const shuffled = shuffle(cards);

    // Same length
    assert.equal(shuffled.length, cards.length);
    // Each original element exists in the shuffled result
    cards.forEach((card) => {
      assert.include(shuffled, card);
    });
  });

  // Test: verifies the original array is not mutated
  it("should not mutate the original array", () => {
    const cards = [
      { term: "A", description: "Alpha" },
      { term: "B", description: "Beta" },
    ];
    const originalRef = cards[0];
    shuffle(cards);
    assert.equal(cards[0], originalRef);
  });

  // Test: verifies that a shuffled array of sufficient length has reordered indexes
  it("should shuffle the indexes of an array (statistically)", () => {
    const cards = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    let differentOrderFound = false;

    // Run multiple times to reduce false negatives due to chance
    for (let i = 0; i < 10; i++) {
      const shuffled = shuffle(cards);
      if (shuffled.some((val, idx) => val !== cards[idx])) {
        differentOrderFound = true;
        break;
      }
    }

    assert.isTrue(
      differentOrderFound,
      "After multiple shuffles, order should differ from original at least once"
    );
  });

  // Test: handles an empty array without errors
  it("should return an empty array when given an empty array", () => {
    const result = shuffle([]);
    assert.isArray(result);
    assert.equal(result.length, 0);
  });

  // Test: handles a single-element array
  it("should return a single-element array unchanged", () => {
    const cards = [{ term: "Only", description: "One" }];
    const result = shuffle(cards);
    assert.equal(result.length, 1);
    assert.equal(result[0], cards[0]);
  });
});
