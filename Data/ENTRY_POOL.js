/*
Created by: Liv Daplyn
Last updated: 07/10/2026
This code defines the Entry Pool
This array contains all possible journal entries that can be discovered within the game,
inspired by the biological processes and developments of plants.
This array allows the player to discover a variety of entries
with varying details and unlock things that provide educational value, which allows the player
to subtly learn about biology from these entries.
*/

const ENTRY_POOL = [
  new journalEntry(
    75, 
    100,
    "Photosynthesis",
    "Plants use light energy to convert carbon dioxide and water into glucose, releasing oxygen as a by-product.",
    1
  ),
  new journalEntry(
    75, 
    215,
    "Limiting Factors",
    "Plant growth is affected by limiting factors such as light intensity, carbon dioxide concentration, temperature and water availability.",
    2
  ),
  new journalEntry(
    75, 
    330,
    "Stomata",
    "Stomata are tiny pores in leaves that control gas exchange. They allow carbon dioxide in while water vapour and oxygen can leave.",
    3
  ),
  new journalEntry(
    75, 
    445,
    "Xylem",
    "Xylem vessels transport water and dissolved minerals from the roots to the rest of the plant. Transpiration helps pull water upwards.",
    4
  ),
  new journalEntry(
    75, 
    560,
    "Phloem",
    "Phloem transports sugars, such as glucose converted into sucrose, from sources such as leaves to parts of the plant that need or store them.",
    5
  ),
];