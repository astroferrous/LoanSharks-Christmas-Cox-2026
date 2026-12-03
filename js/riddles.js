// Add a numbered entry for the December date when its clue should open.
// Dates without a clue stay disabled, even after that date passes.
const RIDDLES = {
  1: "Five disguises share one hanger. I fit in none of the costumes, yet until I arrive the owner can wear none either. The clock can earn you the wardrobe before you even own the hanger. What am I?",
  2: "The party pays my toll in installments. I never count them with my hands. When the account is settled, the proof of payment is that I can no longer keep my eyes open. Who took the toll?",
  3: "Our healer brings no food, casts no spell, and may be your highest damage dealer. The cure takes effect precisely when that player gets too far ahead. Who benefits?",
  4: "Two equally accomplished pupils come to me, one a farmer and one a fletcher. I have only one lesson in me, yet the farmer could learn more from it. What did they find below the mountain?",
  5: "The fruit goes to my children. The arrows go to the doorway. In a well-run household very few of either ever come my way. Whose household is this?",
  6: "We're the only loot in the room that a good thief hands over on purpose. Our buyer pays in silence; the last of us buys everyone else a little peace and quiet. What did the thief steal?",
  7: "At the first bedside my friends crowd in, each hoping to take a little of the patient's pain. At the next bedside the patient is the enemy, and the friends turn their knives on the life support. Whose room are we in?",
  8: "A fletcher and a priest split the bill. The fletcher brings nothing he has made; the priest pays again every moment the lesson is in use. What could one buy from the Chambers that puts both men to work?",
  9: "An archer spends the morning in an abandoned mine and the evening beneath a different mountain. The stone from the first trip earns its place at his throat when a robed figure raises its hands. Which of Xeric's servants just made the trip worthwhile?",
  10: "Two strangers draw maps underground on separate nights. Lay one over the other: the rooms may look different, yet both men remember warming themselves before dinner and balancing after it. Why?",
  11: "My partner has already mastered an arena; I have never done so much as a splash. What am I?",
  12: "Drawn to worms, I give a moderate 23; what was my name before the cook made a burnt fish of me?",
  13: "Though once a runt, I am now more; though I sound like a goblin, I am more feral, so from which ancestor do I hail?",
};

// Each day accepts its full answer and the listed alternatives.
const RIDDLE_ANSWERS = {
  1: ["Metamorphic dust", "CoX dust"],
  2: ["Corrupted Scavenger"],
  3: ["Vanguards", "Vanguard", "Vangs"],
  4: ["Dark relic"],
  5: ["Vespula", "Vesp"],
  6: ["Cavern grubs", "Cavern grub"],
  7: ["Vasa Nistirio", "Vasa"],
  8: ["Dexterous prayer scroll", "Dexterous scroll", "Dex scroll"],
  9: ["Skeletal mystics", "Skeletal mystic", "Mystic", "Mystics"],
  10: ["Challenge Mode", "Challenge Mode raids", "Challenge Mode raid", "CM", "CMs"],
  11: ["Kodai insignia"],
  12: ["Kyren", "Kyren fish", "Raw kyren"],
  13: ["Scavenger beast", "Scavenger beasts"],
};
