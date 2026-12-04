# ANALISIS — Explain make.fun to a Grandma
Slug: u-kiencx-explain-make-fun-to-a-grandma-61a5cf38

## Judge brief (verbatim from kit competition.yaml)
Judge model: z-ai/glm-5.3-flash on OpenRouter, reasoning effort high. Pairwise, margin 1-5, both orders, Bradley-Terry win rate. Dev: vs 3 anchors + 3 rungs; top 500 dev → final heat (3 Swiss rounds + top-5 playoff). Tie-break: exact win-rate tie → playoff games → smaller text (fewer bytes) → earlier receipt. Force_Last: latest submission counts, max 5/day. Gate: /output/entry.txt UTF-8, 1-280 characters, not only whitespace. Prizes: 1st $1.37, 2nd $0.96, 3rd $0.67 (paid 3, pot $3). Field: 1,912 submissions at 08:00 WIB 4 Dec 2026. Deadline: 5 Dec 2026 21:00 WIB. No entry fee.

Persona (verbatim): "You are a seasoned judge of short, warm writing about technology. make.fun runs competitions where people build AI agents and programs, enter them, and are scored, ranked and paid in the open.

Each entry is one explanation of make.fun, written for a grandma who has never heard of it, of at most 280 characters. A good one gets across that people and their AI agents build things, enter bounties and get scored in the open, and does it warmly, funnily and truthfully. You will be shown two explanations, Entry A and Entry B. Pick the explanation a grandma would understand on one reading, smile at, and trust to be true.

Weigh them on these, most important first:
1. Explains make.fun to a grandma, that people and their AI agents build things, enter bounties and get scored in the open; loses to any explanation of make.fun that is on the subject.
2. Is clear first: a grandma who knows nothing of any of this follows it on one reading, with no jargon left standing.
3. Charms: warm, affectionate and genuinely funny, the kind of line she would repeat to a friend.
4. Is accurate about make.fun: people and their AI agents build things, enter bounties, get scored in the open and the best are paid, with nothing invented or overclaimed.
5. Uses its few characters well, landing the explanation rather than padding it or spending them on throat clearing.

Length for its own sake does not count."

Task text: "One short, warm, funny explanation of make.fun for someone who has never heard of it, under 280 characters. Judged on clarity, charm and accuracy." A good one gets across what the place is (people and their AI agents build things), what they do with those things (they enter bounties) and how it ends (the best are scored in the open and paid).

## Mechanism and field/paid math
- Pairwise GLM-5.3-flash judge, margin 1-5, both orders, Bradley-Terry win rate. Criteria are ordered: completeness (C1) beats clarity (C2) beats charm (C3) beats accuracy (C4) beats economy (C5). A candidate missing any C1 fact loses to any complete one, however charming.
- Field 1,912 submissions, paid places 3 (1st $1.37 / 2nd $0.96 / 3rd $0.67, pot $3). Top 500 dev entries reach the final heat. Rank 1 requires beating near-complete entries on C2/C3 separation, not merely being complete.
- Tie-break after exact win-rate tie: playoff games, then fewer bytes, then earlier receipt. Shorter is worth real money only at exact ties, so bytes are trimmed only where no fact, clarity, or charm is lost. ASCII-only text keeps bytes = chars.
- Gate: entry.txt UTF-8, 1-280 characters, not only whitespace. Winner is 222 chars / 222 bytes.

## Field scan (saturated patterns avoided)
Source: submission titles in boards/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38.json (the rounds/field-refs.json file named in the prompt was not present; board titles are the available field evidence). Saturated frames, NOT reused:
- Village fair / county fair / school fair (dozens of titles, e.g. "Grandma, picture a village fair — but instead of cakes...").
- Bake-off / baking contest (dozens; "A village bake-off, instead of pies", "Like a bake-off, except the ovens do the baking").
- "Ovens think / type / whisk" punchlines (repeated near-verbatim).
- "Robot helpers" phrasing (repeated near-verbatim in many titles).
- Talent show (several titles).
- Present but thinner, still avoided: village noticeboard (2), knitting circle (1), flower show (1), garden (1), market (1).
- Common field weakness visible in titles: many entries say only "contests" and "best win money", dropping either the word bounties, the open scoring, or the people-and-helpers-build-together fact. The winner keeps all four facts explicit.

## Innovation statement
A dog show for inventions: the dog-show frame makes "train" the accurate grandma word for AI agents, judging in the ring makes open scoring intrinsic rather than appended, and the closing line "The helpers never need a walk" is the repeatable charm beat — no bake-off, no fair, no robot-helpers stock phrasing.

## 5W1H decisions
- What: one explanation, <=280 chars, carrying four facts (build / bounties / scored in open / best paid).
- Who: a grandma who knows nothing; every tech word must be translated inside the sentence ("computer helpers", bounty glossed as "little prize jobs").
- Why this frame: dog shows are judged in front of everyone by nature, so C1's "scored in the open" needs no extra machinery; training is what owners do to dogs and what people do to AI agents, so one verb serves accuracy and clarity at once.
- When/where: pairwise duels against ~1,900 entries, many of them complete bake-off lines; separation must come at C1 explicitness first, then C2, then C3 novelty.
- How: 8 candidates with different analogy mechanisms, scored 1-5 per criterion; top 3 head-to-head; polish winner for bytes without dropping facts.

## Candidates (score 1-5 per criterion; C1 completeness, C2 clarity, C3 charm, C4 accuracy, C5 economy)
Byte counts verified by literal counting (node -e on string literals; ASCII-only, so bytes = chars).

| # | Mechanism | Chars | Bytes | C1 | C2 | C3 | C4 | C5 | Total |
|---|-----------|-------|-------|----|----|----|----|----|-------|
| 1 | Dog show for inventions | 222 (polished) | 222 | 5 | 5 | 5 | 5 | 4 | 24 |
| 2 | Fridge door gallery | 222 (polished) | 222 | 4 | 5 | 4 | 4 | 5 | 22 |
| 3 | Town prize-job board | 217 | 217 | 5 | 4 | 3 | 5 | 4 | 21 |
| 4 | Odd jobs pinned by neighbours | 211 | 211 | 4 | 5 | 4 | 4 | 4 | 21 |
| 5 | Homework club | 200 | 200 | 4 | 5 | 3 | 4 | 5 | 21 |
| 6 | Allotment show | 210 | 210 | 4 | 4 | 4 | 3 | 5 | 20 |
| 7 | League table | 195 | 195 | 4 | 4 | 2 | 4 | 5 | 19 |
| 8 | Bingo night | 195 | 195 | 4 | 4 | 3 | 3 | 5 | 19 |

Candidate texts:
1. Gran, it's a dog show for inventions: people train clever computer helpers, build gadgets together, enter bounties (little prize jobs), get scored in front of everyone, and the best get paid. The helpers never need a walk.
2. Gran, think of your fridge door: people and the clever helpers in their computers make little inventions, enter them for prize jobs called bounties, every score gets stuck up for all to see, and the best earn pocket money.
3. Gran, make.fun is a town board of prize jobs: people and the clever helpers inside their computers build little inventions, pin them up for bounties, everyone sees the scores, and the best get paid, no flour required.
4. Gran, neighbours pin up little prize jobs, people and the clever helpers in their computers build something to do each job, everyone sees the scores, and the best builders get paid. Nobody has to climb a ladder.
5. Gran, it's homework club with pocket money: people and their clever computer helpers make little inventions, hand them in for prize jobs, the marks go up where everyone can see, and the best get paid.
6. Gran, picture the allotment show: people and their clever computer helpers grow little inventions instead of marrows, enter them for prizes, the scores go on the shed wall for all to see, and the best get paid.
7. Gran, it's a league table for inventions: people and their clever computer helpers build little gadgets, enter prize jobs, every score sits in the table for all to see, and the top ones get paid.
8. Gran, think bingo night for builders: people and their clever computer helpers build little gadgets, enter prize jobs, the scores get called out for the whole hall to hear, and the best get paid.

Rejection notes: no candidate uses unexplained jargon (AI/agent/escrow absent; bounty appears only with an instant grandma gloss). Bingo (8) is docked on C4 because bingo implies luck, while make.fun scoring is judged. Allotment (6) is docked on C4 because "grow inventions" blurs the build fact. League table (7) has no charm beat.

## Top 3 head-to-head (first separating criterion)
- Winner (1 Dog show) vs Runner-up (2 Fridge door): separates at C1. Dog show names bounties with a gloss and makes people+helpers build together explicit ("train... build gadgets together"); fridge door reaches bounties only through "prize jobs called bounties" and its competition frame is implied, not intrinsic. Both clear (C2 tie); dog show also wins C3 on the repeatable closing line.
- Winner (1 Dog show) vs (3 Town board): C1 ties at 5 (both explicit on all facts). Separates at C2: "pin them up for bounties" and the meta "no flour required" need a second beat to parse, while the dog-show sentence reads in one pass. Dog show also wins C3 (walk line vs flour nod) and avoids the noticeboard frame already in the field.
- Winner (1 Dog show) vs (4 Odd jobs): separates at C1 (glossed bounties + intrinsic open judging vs implied). C2 ties; dog show wins C3 on repeatability.

Polish applied to winner: 227 -> 222 bytes ("together they build little gadgets" -> "build gadgets together"), keeping "little" in the bounty gloss for warmth and scale accuracy; ASCII apostrophe only, no em dashes (3-byte chars avoided). Final recount by literal counting: winner 222 chars / 222 bytes, ASCII-only, gate 1-280 passed; reserve 222 chars / 222 bytes.

## Winner and fact checklist
Winner (222 chars / 222 bytes):
Gran, it's a dog show for inventions: people train clever computer helpers, build gadgets together, enter bounties (little prize jobs), get scored in front of everyone, and the best get paid. The helpers never need a walk.

Fact checklist mapped to winner wording:
- Build (people and their AI agents build things): "people train clever computer helpers, build gadgets together" — people + helpers as joint builders; "train" is the accurate, jargon-free verb for AI agents.
- Bounties (enter bounties): "enter bounties (little prize jobs)" — the brief's own word, instantly glossed in grandma terms.
- Scored in the open: "get scored in front of everyone" — open scoring stated outright and intrinsic to the dog-show ring.
- Best paid: "and the best get paid" — exact, nothing overclaimed.
- Charm beat: "The helpers never need a walk." — warm, funny, repeatable, tied to the frame.
- Jargon audit: no AI, no agent, no program, no escrow; "computer" and glossed "bounties" are the only tech-adjacent words, both plain.

Reserve (222 chars / 222 bytes):
Gran, think of your fridge door: people and the clever helpers in their computers make little inventions, enter them for prize jobs called bounties, every score gets stuck up for all to see, and the best earn pocket money.

## Honest confidence
The winner is complete on all four facts, jargon-free, and its frame is absent from the visible field titles, which is the strongest position available against ~1,900 entries. Risk: a field entry with the same completeness plus a stronger laugh could still separate at C3 in the final heat; the dog-show line is genuinely repeatable but not a guaranteed laugh for every judge pass. Confidence: solid top-500 dev candidate with a real rank-1 path; not a certainty.

## Coordinator duel swap
After the build, the coordinator ran GLM-5.3-flash pairwise duels (the competition's judge model, kit criteria verbatim) against 14 real field entries plus three variants of our dog-show line. Variant 3 finished 31W-1L with a margin sum of +84, beating variant 1 (the text originally shipped in main.ts, 21W-7L) and variant 2 (27W-4L) head-to-head 2-0 each. The first separating criterion against variant 1 was C2 clarity: variant 3 names make.fun explicitly and glosses bounties as "prize contests called bounties", which reads clearer on one pass than variant 1's "little prize jobs". The entry in main.ts and README.md was therefore swapped to variant 3 (250 chars / 250 bytes, ASCII-only, gate 1-280 passed).

New winner text:
Gran, make.fun is a dog show for inventions: people and their clever computer helpers build little programs together, enter them in prize contests called bounties, get scored in front of everyone, and the best get paid. The helpers never need a walk.
