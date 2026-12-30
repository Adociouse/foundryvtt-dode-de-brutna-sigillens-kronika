# De brutna sigillens krönika — Foundry VTT campaign module

> ## ⚠ For Game Masters only — full of spoilers
>
> **This entire repository is written for the person running the campaign, not the people playing in it.** It isn't just `docs/campaign/` — adventure summaries, NPC motivations, antagonist plans, plot twists, and endings are described throughout this module, including inside the compendium content itself (journals, actor biographies, item descriptions). **If you are a player in a campaign using this module, stop here and close this page** — reading further will spoil the game for you. GMs: this is safe for you to read and use freely; just don't link it to your players.

🇸🇪 Swedish content below (this project's rules text and campaign writing are in Swedish; this README is in English for discoverability).

A five-act campaign module for the [`drakar-och-demoner-expert`](https://github.com/Adociouse/foundryvtt-drakar-och-demoner-expert) Foundry VTT system — the Swedish tabletop RPG **Drakar och Demoner Expert (1991)**. Strings together the classic published adventure modules into one continuous campaign, with original transition hooks, canon-consistency decisions, and GM guidance layered on top.

**Module id:** `de-brutna-sigillens-kronika`
**Requires system:** `drakar-och-demoner-expert` (minimum 0.1.0)
**Foundry compatibility:** minimum v14, verified v14
**License:** CC-BY-SA-4.0 (see `LICENSE`)
**Intended audience:** Game Masters only — see the spoiler warning above.

## Relationship to the system

The original, book-based version of the introductory adventure **Dimön** ships with the `drakar-och-demoner-expert` **system itself** — it's the canonical, source-faithful build. This module does not repeat it. It adds a journal with the campaign's own material for Dimön, to be used on the system's maps. Throughout the module, everything that goes beyond the books is tagged so the two never get confused:

| Tag | Meaning |
|---|---|
| `[BOK]` | Comes from a published book. Page-referenced, paraphrased rather than quoted (copyright). |
| `[KANON-REVISION]` | We change or clarify something the book states. |
| `[KAMPANJTILLÄGG]` | A new scene/place/person added to a book adventure for this campaign. |
| `[VÅR-LORE]` | Invented background with no book source. |
| `[FÖREBÅDAN]` | A seed planted early that pays off later. |
| `[SIDOSPÅR]` / `[ALTERNATIVFINALE]` | An optional branch. |

## Campaign structure

Five acts, built one adventure at a time — each one is only marked done once it's actually playable in Foundry (maps, art, journals, tables, NPCs, and its campaign hooks all live and verified), not just drafted:

| Adventure (act) | Status |
|---|---|
| Dimön (Act I) | 🟢 Done — the adventure ships with the system; the module adds a journal with the campaign's material |
| Rösten från forntiden (Act I) | 🟡 In progress — one scene with 8 levels covering three sites, with walls, doors, stairs and lights, 12 actors and 3 room keys, bundled as an `Adventure` document; the story is in the campaign overview's journals |
| Marsklandet (Act II) | ⚪ Not started |
| Svavelvinter (Act II) | ⚪ Not started |
| Oraklets fyra ögon (Act II) | ⚪ Not started |
| Kristalltjuren (Act II) | ⚪ Not started |
| Ärans väg 1–3 (Act III–IV) | ⚪ Not started |
| Nidlandtrilogin (Act IV) | ⚪ Not started |
| Härskarserien 1–3 (Act V) | ⚪ Not started |

## Getting started

**Prerequisite:** Foundry VTT v14 or later, with the `drakar-och-demoner-expert` system installed.

1. **Get the module.** Clone this repo directly into your Foundry data folder's `modules/` directory:

   ```bash
   git clone https://github.com/Adociouse/foundryvtt-dode-de-brutna-sigillens-kronika.git de-brutna-sigillens-kronika
   ```

   The folder must be named exactly `de-brutna-sigillens-kronika` (matching the module id in `module.json`), or Foundry won't find it. You can see where your `modules/` folder is via Foundry's own **Configuration → User Data Path**.

   *Alternatively:* download this repo as a ZIP and unpack it in the same place. No build step is needed to play — `npm install` is only needed if you plan to rebuild the compendium pack yourself (see below).

2. **Enable the module** in your world's **Game Settings → Manage Modules**, alongside the `drakar-och-demoner-expert` system.

3. **Import the campaign content.** The `adventures` compendium ships two `Adventure` documents: the campaign overview, with a journal for every adventure, and the maps and characters for Rösten från forntiden. Import each whole document. To play Dimön, also import the adventure *Dimön — Dimöns hemlighet* from the system's own compendium; the campaign journal links to its pages.

## Compendium build

Compendium content is edited as JSON in `packs/adventures/_source/`, then compiled to the LevelDB format Foundry reads:

```bash
npm install
npx fvtt configure set dataPath "<path to your Foundry installation's root folder>"
npx fvtt package workon de-brutna-sigillens-kronika --type Module
npm run packs:unpack   # LevelDB → packs/adventures/_source/*.json
npm run packs:pack     # packs/adventures/_source/*.json → LevelDB
```

**Never run this while the Foundry server is running**.

## Documentation

- `docs/campaign/` — the campaign's own GM documentation: campaign bible, per-adventure notes, NPC register, lore.
