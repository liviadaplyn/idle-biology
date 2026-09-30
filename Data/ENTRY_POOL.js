/*
Created by: Liv Daplyn
Last updated: 30/09/2026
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
    "Leaf Structure",
    "The leaf is the primary site of photosynthesis in plants, where sunlight is converted into chemical energy. It consists of upper and lower epidermis, palisade cells, and spongy mesophyll.",
    1
  ),
  new journalEntry(
    75, 
    215,
    "Plant Cell Structure",
    "Plant cells are the basic units of plant life, containing a cell wall, nucleus, mitochondria, chloroplasts, vacuole, and other organelles.",
    2
  ),
  new journalEntry(
    75, 
    330,
    "Root Hair Cell",
    "Root hairs are small projections from the root epidermis that increase the surface area for water and nutrient absorption.",
    3
  ),
  new journalEntry(
    75, 
    445,
    "Xylem",
    "Xylem is the vascular tissue responsible for transporting water and minerals from the roots to the rest of the plant.",
    4
  ),
  new journalEntry(
    75, 
    560,
    "Phloem",
    "Phloem is the vascular tissue responsible for transporting sugars and other organic compounds throughout the plant.",
    5
  ),
];