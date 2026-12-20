---
id: clue-003
type: original
status: published             # change to "published" when ready, "draft" when not
clue: "Museum’s fourth dinosaur egg stolen. Reports say you leaving in a panic is a little fishy (7)"
answer: SARDINE
enumeration: 7
date_created: 2026-10-07
techniques:
  - selection
  - homoglyph
  - deletion
  - homophone
  - anagram
  - hybrid
difficulty: medium
minute_cryptic_url: https://www.minutecryptic.com/custom/5b8dbd0e-094f-4adf-b58d-3a3f35f697d2
favourite: false
rating:
  surface: 6
  wordplay: 6
  fairness: 7
  originality: 7
  assessment: "I do like this clue, even though there are many steps to get the answer again!"
parsing:
  definition: "a little fishy"
  wordplay: "E (fourth letter of MUSEUM) + DINOSAUR minus O (egg) minus U (homophone of you), anagrammed"
  components:
    - text: Museum
      role: fodder
      explanation: Its fourth letter, E, is needed.
    - text: fourth
      role: indicator
      explanation: Selection indicator, so take the fourth letter of MUSEUM.
    - text: dinosaur
      role: fodder
      explanation: Supplies DINOSAUR, which loses two letters.
    - text: egg
      role: fodder
      explanation: Homoglyph, because an egg looks like the letter O.
    - text: stolen
      role: indicator
      explanation: Deletion indicator, so remove the O from DINOSAUR.
    - text: Reports say
      role: indicator
      explanation: Homophone indicator.
    - text: you
      role: fodder
      explanation: Sounds like the letter U.
    - text: leaving
      role: indicator
      explanation: Deletion indicator, so remove U from DINSAUR.
    - text: in a panic
      role: indicator
      explanation: Anagram indicator for E + DINSAR.
    - text: is
      role: link
      explanation: Joins the wordplay to the definition.
    - text: a little fishy
      role: definition
      explanation: A sardine is a small fish.
  operations:
    - type: selection
      input: MUSEUM
      output: E
      explanation: The fourth letter, signalled by "fourth".
    - type: homoglyph
      input: egg
      output: O
      explanation: An egg is shaped like an O.
    - type: deletion
      input: DINOSAUR
      output: DINSAUR
      explanation: Remove the O, signalled by "stolen".
    - type: homophone
      input: you
      output: U
      explanation: Sounds like U, signalled by "reports say".
    - type: deletion
      input: DINSAUR
      output: DINSAR
      explanation: Remove the U, signalled by "leaving".
    - type: anagram
      input: E + DINSAR
      output: SARDINE
      explanation: Rearrange the letters, signalled by "in a panic".
  link_words: [is]
  explanation: "Take E (the fourth letter of MUSEUM). Remove O (egg) from DINOSAUR to get DINSAUR, then remove U (a homophone of you) to get DINSAR. Anagram E + DINSAR to get SARDINE, a little fishy."
  surface: "A museum theft of a dinosaur egg, with reports of someone fleeing in a panic. Fishy means suspicious, which hides the real definition: an actual small fish."
drafts:
  - version: 1
    date: 2026-10-07
    clue: "Museum’s fourth dinosaur egg stolen. Reports say you leaving in a panic is a little fishy (7)"
    note: "First wording."
---

## Inspiration

I realised that "fishy" can mean suspicious but also relates to an actual fish, so I wanted to try something with a fish.

Once I saw the link between dinosaur and sardine, I tried making a clue that would manipulate the letters to help the solver get the answer.

## Choice of answer

A sardine is a little fishy! In the surface I hid it as being suspicious.

## Why this mechanism

Again, I am using an anagram and then deleting two letters (as I did in my previous clue). I guess it is an easy way to get to the answer.

I also used a homoglyph (egg) for the first time, as well as a homophone. I had just completed Minute Cryptic's weirdplay course.

## Reflections

I really like the surface, even though the manipulation is a lot of steps! I still need to learn how to make a more elegant solution.

## What I might improve

I am not sure I will change it, but I do like this clue. It is quite long.
