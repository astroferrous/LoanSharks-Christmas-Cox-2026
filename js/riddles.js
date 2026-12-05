 // Add a numbered entry for the December date when its clue should open.
// Dates without a clue stay disabled, even after that date passes.
const RIDDLES = {
  1: "Five disguises share one hanger. I fit in none of the costumes, yet until I arrive the owner can wear none either. The clock can earn you the wardrobe before you even own the hanger. What am I?",
  2: "The party pays my toll in installments. I never count them with my hands. When the account is settled, the proof of payment is that I can no longer keep my eyes open. Who took the toll?",
  3: "Drawn to worms, I give a moderate 23; what was my true name before a cook could make a meal of me?",
  4: "Two equally accomplished pupils come to me, one a farmer and one a fletcher. I have only one lesson in me, yet the farmer could learn more from it. What did they find below the mountain?",
  5: "The fruit goes to my children. The arrows go to the doorway. In a well-run household very few of either ever come my way. Whose household is this?",
  6: "My partner has already mastered an arena; I have never made a splash. What am I?",
  7: "At first my friends crowd in, each hoping to take a little of my pain. Then I am the enemy, and my friends turn their knives on my life support. Whose room are you in?",
  8: "Two mountains, one abandoned and another for a death. The stone from the first earns its place at your throat. Which of Xeric's servants just made the trip worthwhile?",
  9: "Two strangers draw maps underground on separate nights. Lay one over the other: the rooms may look different, yet both men remember warming themselves before dinner and balancing after it. Why?",
  10: "Though once a runt, I am now more; though I am more feral, from which vocal ancestor do I hail?",
};

// Each day accepts its full answer and the listed alternatives.
const RIDDLE_ANSWERS = {
  1: ["Metamorphic dust", "CoX dust"],
  2: ["Corrupted Scavenger"],
  3: ["Mod Kieren", "kieren", "jagex kieren"],
  4: ["Dark relic"],
  5: ["Vespula", "Vesp"],
  6: ["Kodai insignia"],
  7: ["Vasa Nistirio", "Vasa"],
  8: ["Skeletal mystics", "Skeletal mystic", "Mystic", "Mystics"],
  9: ["Challenge Mode", "Challenge Mode raids", "Challenge Mode raid", "CM", "CMs"],
  10: ["Goblin"],
};
