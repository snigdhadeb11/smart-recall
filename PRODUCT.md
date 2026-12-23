# Smart Recall • Product review

**Owner** Snigdha Deb · **Stage** Working prototype · **Audience** People coordinating group projects and shared plans

## Decision to make

Can a person find the latest supported answer without mistaking a suggestion for a commitment? A correct result requires the answer and its evidence. In an unresolved conversation the right answer can be “still waiting.”

## Requirements and scope

| Priority | Job | Acceptance check |
|---|---|---|
| P0 | Explore without disclosing a conversation | Each sample opens a fictional conversation, latest message first. |
| P0 | Search a personal export | Load chronological text locally. Handle multiline messages and common Android and iOS timestamps. Keep sample results out of imported search. |
| P0 | Verify a correction | Display sender and time. Expand a match to read up to two messages on each side. |
| P0 | End the session | Clear imports, bookmarks and recent searches on reset. |
| P1 | Refine ambiguous results | Offer a quoted phrase and newest-per-chat sorting. |
| P1 | Keep evidence handy | Bookmark a source and revisit it in the open tab. |

Out of scope for this release are live account access, cloud storage, media extraction and AI-generated answers. Local processing limits exposure of other people's messages. It also means users must reimport after refresh.

## Design review

| Option | Benefit | Failure mode | Decision |
|---|---|---|---|
| Only show the strongest keyword match | Low reading effort | An old proposal can outrank a short correction | Show the surrounding thread |
| Always return the newest line | Simple rule | A recent “thanks” can bury the answer | Offer newest per chat as a sort |
| Generate one answer | Convenient summary | A plausible guess may hide uncertainty | Defer and retain the source |

## Reproducible ranking review

Paste these fictional lines in order.

    Ali: Design review in Room 5?
    Ben: Design review moved to Room 8.
    Ali: Correction, Room 9.

Search **design review room**. Best matches ranks Room 8 above Room 9. Newest per chat surfaces Room 9 first. Search **design review** alone and both sorts omit the last line as a direct match. Expanding the Room 8 message reveals Room 9. This is a known limit of keyword retrieval. Do not infer that an answer is correct from its position.

## Moderated pilot • planned

Recruit six people who regularly coordinate group plans. Use invented chats only. Ask for consent, avoid names in notes and allow participants to stop. Rotate equally between two orders of the baseline and prototype. Use different but comparable threads for each condition so people cannot reuse an answer.

1. Give a text transcript with browser Find, then a separate thread in Smart Recall, or reverse that order.
2. Ask “When is the handoff due? Show the message that proves it.” Include both a request and an approval.
3. Ask “Is the booking confirmed?” Include a thread where confirmation never arrives.
4. Ask “What made you trust that message?” Record the first answer before prompting for evidence.

**Scorecard** Record anonymous participant ID, condition, task, answer, source, seconds, false confirmation and notes. Count a success only if both answer and evidence are right. Report correct tasks / attempted tasks and false confirmations / unresolved tasks. Compare median elapsed time for correct tasks only. Report raw counts alongside rates. The pilot is directional.

**Decision rule** If the prototype makes false confirmations more frequent or a label leads someone to a wrong answer, revise the labels first. If corrections are missed, test a wider conversation view. Only move to a larger study if accuracy holds and there is evidence of faster retrieval.

## Evidence available

Eight automated checks cover parsing, sender and multilingual search, exact phrases, ranking, no-match handling, uncertain wording and demo isolation. These are software checks. No interviews or measured user impact are claimed.
