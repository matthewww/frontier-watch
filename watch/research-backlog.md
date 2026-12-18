# Research backlog

Deeper research that was skipped or could not be finished. Each item says what to find, why it matters (the reading, claim or page it would change) and what has been tried. `/update-situation` works through it; the watch job adds to it.

When an item is done, move it to "Done" with the date and one line on the result (found, changed what; or dead end, why). When it would change a page, change the page in the same run.

Priority: **P1** could change a reading, a claim's status or the bottom line. **P2** firms up a fact already on the page. **P3** backfill and completeness.

## Verify: sources not yet read

- **P1 Downing Street on the "dangerous incident" remark.** A search summary says No 10 clarified that Burnham's "possibly weeks" warning meant general risk, not a specific threat. It bears on the cyber and loss-of-control readings. Tried: search summary only. Look for: the No 10 lobby briefing, 14 to 16 Dec 2026, PA or BBC political coverage.
- **P1 The Burnham call, in the original reports.** ITV (timed out three times), BBC, The i Paper (whose headline added "2027"), The Independent and HuffPost UK were seen only as headlines. A fuller account may carry the caller's exact wording, more of the conversation or a hint at the subject. Reuters says Burnham spoke with Amodei and Hassabis on Saturday 28 November; linking that to the call is inference.
- **P1 The AISI letter to the prime minister (29 Nov 2026).** AISI's page confirms the letter but its body did not load; everything quoted comes from Reuters. Try the page again, the GOV.UK mirror, or a PDF link.
- **P2 Axios original on unreleased models (24 Nov 2026).** Read only through a local-TV rewrite; the original returned HTTP 403. https://axios.com/2026/11/24/anthropic-openai-unreleased-ai-safety-risks
- **P2 Long pages read only in part.** The tool truncated at 100,000 characters: AI 2027, the AI Futures Q3.5 update, METR's Q4 update, and Amodei's essays. Read the rest, and the charts in the Q2.5 update (medians not read).
- **P2 Quotes capped at about 125 characters.** Many quotes in `docs/claims.js` and on the analysis page are verbatim fragments. Re-read each source and extend a quote where the fragment loses meaning.
- **P2 Executive Order 14409 threshold.** The "covered frontier model" threshold was due about 1 Aug 2026; no source says whether it was set.
- **P2 Fourteen single-source timeline events.** Each says "Single source." in its text. Find a primary source or a second outlet for each, starting with the BIS remote-access rule (Federal Register text), the NSA advisory, Oracle's Abilene release, OpenAI's ~$50B revenue and the Challenger figures.
- **P2 Shane Legg's figures.** 65% and then 70% for minimal AGI by 2028, from one outlet; a fact-check reportedly disputes 70% (HTTP 403). A search summary says his latest written figure is "over 50%" (X, 25 Nov 2026). Not in the ledger until a primary source is read.

## From the AINews "Claude Conjectures" roundup (17 Dec 2026)

A Latent Space newsletter digest, built mostly on X posts: https://lspace.beehiiv.com/p/ainews-claude-conjectures . Its lead story is now on the timeline from Anthropic's own page and paper. These items rest on the roundup alone.

- **P1 Google DeepMind reallocating compute toward recursive self-improvement** (Brin, Dean, Shazeer), reported by the FT and seen via X posts. Would add Google to the AI-building-AI evidence, where it is the biggest gap. Find the FT piece or a Google statement.
- **P1 OpenAI's first Public Benefit Impact Report**, said to report that OpenAI "doubled autonomous AI research in seven months". Linked only through an X post; find the report itself.
- **P2 Epoch AI's critique of an Anthropic RSI paper.** X post only, no date. Which paper, and what the critique says.
- **P2 arXiv:2612.26854**, agent malware made by editing model weights. Cited via X posts; read the paper. Control and cyber readings.
- **P2 Four US states suing AI labs.** No link at all. Government-move reading.
- **P3 Model 7's single-agent result.** The roundup says one Model 7 agent produced more top-rated leads in 24 hours than 100 Opus 5.5 agents (paper Supplementary Fig. S7b). The main text read so far says only that "a single agent would need an estimated two months to match 24 hours of 100 agents". Check the supplementary figure before using the roundup's wording.
- **P3 Claude Conjectures catalog and grant terms.** conjectures.claude.com was not fetched. When outside labs report results (Anthropic says within six months, null results included), that scores the science reading.
- **P3 Other roundup items with X posts only:** Mistral 5 Nano and Flash, Thinking Machines "Inkling", Meta Muse Realtime, EmbeddingGemma for biomedicine, Mercor security incident, Cohere North Code, the OpenAI device slipping to March or April 2027, chip export statements (Megaspeed, Lutnick), the Google $1B schools deal.

## Claims to source

Dated predictions mentioned in search results but not yet read in a primary source. Add to `docs/claims.js` only with a verbatim quote.

- **P2 Sam Altman, February 2026, India AI Impact Summit:** early superintelligence by end of 2028, "we could be wrong".
- **P2 Demis Hassabis, May 2026 (Axios):** "2029 is possible". Axios returned HTTP 403.
- **P2 Jared Kaplan:** 2027 to 2030 as the window for deciding whether to let AI train its successors (Guardian interview), and a December 2026 response on waiting periods.
- **P2 Paul Christiano, 9 Sep 2026:** a written estimate of 4% takeover risk in one year, 15% in three. Seen only in a roundup.
- **P3 Mustafa Suleyman, February 2026:** human-level performance on most professional tasks in 12 to 18 months.
- **P3 Elon Musk, Jensen Huang, Yann LeCun, Arvind Narayanan and Sayash Kapoor:** no readable dated statement from 2026 found. LeCun's MIT Technology Review interview (22 Jan 2026) returned HTTP 403.
- **P3 Gary Marcus's $100,000 challenge** (no system over 60% on the bet tasks by end of 2026): aggregator snippet only. If real, it resolves in two weeks.

## Reading dives

One per reading on the analysis page. Each would strengthen or weaken a reading, so all are P1 or P2.

- **P1 Something not in the record.** Look for what else lab leaders told heads of government in November and December 2026: other leaders' remarks after the G20, other briefings, any account of calls to other governments.
- **P1 Cyber shock.** Real-world (not test) incidents attributed to AI in 2026; what the restricted cyber programmes (Glasswing, Fairwind, Fairwind Beacon) say about why access is restricted; CISA and NCSC statements since 5 December.
- **P1 Loss of control.** Every published incident and near-miss in 2026 beyond Hugging Face and AISI's August report: lab incident reports, SB 53 and RAISE Act critical-incident disclosures, METR and AISI findings.
- **P2 Scientific leap.** AI-made results in medicine, materials and physics in 2026, with review status. Mathematics and, since 17 Dec, Anthropic's biology conjectures are on the page; check other labs (Google DeepMind's biology work, OpenAI's science claims). Also: the Genesis Mission's outputs, and any lab statement on drug discovery timelines.
- **P2 Declared milestone.** How each lab defines AGI and who decides, including any contract clause that depends on an AGI declaration (for example OpenAI and Microsoft), and what the G20 Doral Declaration means by "Super Intelligence".
- **P2 Government move.** US actions on frontier labs in 2026 beyond export rules; China's statements and actions on frontier AI; congressional bills (Frontier Model Visibility Act, the Slotkin moratorium plan, Bennet-Welch, Sanders, SAFE, TRACE), seen as headlines only.
- **P2 AI building AI.** Google DeepMind and Meta equivalents of Anthropic's R&D index; Microsoft's and Meta's 2026 share of AI-written code (only Nadella's April 2025 figure found); OpenAI's internal research trend of about 3.8 months that METR cites; what is known about Model 7.
- **P2 Economy.** BLS unemployment for autumn 2026 (headlines conflict, 4.1% and 4.6%); Goldman Sachs's reported 208,000 AI-attributed layoffs since 2023 (headline only; guessed URL 404); METR's later developer-productivity studies.

## Backfill dives

The timeline before 2025 is a sketch: 18 items, cited from stable pages and not re-fetched.

- **P3 2017 to 2022.** GPT-2 and the staged release (2019), scaling laws (2020), AlphaFold 2 in detail, Codex, Chinchilla, PaLM, Stable Diffusion, early agent work, and the founding of the labs and of their safety teams.
- **P3 2023 to 2024.** The FLI pause letter and the CAIS extinction statement (2023), the OpenAI board crisis (Nov 2023), Llama releases and open weights, Gemini 1, Claude 3.5, o1 in detail, the first AISI evaluations, the Seoul summit, SB 1047's veto, the first signs of AI-written code at the labs.
- **P3 2025 gaps.** Gemini 2.5, Claude 4.1, DeepSeek V3, Grok releases, the Paris summit, METR's later 2025 updates, the first lab statements on AI doing AI research, and the "Machines of Loving Grace"-era statements by other lab heads.
- **P3 2026 releases dated by a tracker only** and left off the timeline: Sonnet 5 (30 Jun), Sonnet 5.5 (28 Sep), GPT-6 Sol and Luna (22 Sep), Gemini 4 Hydrogen (12 Nov), Mistral Large 4 (6 Oct), Mythos 5.1, Meta's Muse Ember (9 Nov), DeepSeek and Moonshot primary pages (HTTP 403).
- **P3 IMO 2026 and ARC Prize 2026 results.** No IMO 2026 AI result found; the ARC Prize 2026 recap was not opened. ARC-AGI-3's 100% leaderboard entries are not marked verified.
- **P3 The SpaceX and xAI merger (reported Feb 2026) and the SpaceX IPO (reported Jun 2026).** Search summaries only; the Grok 4.7 page does show "SpaceX Super Intelligence LLC".
- **P3 Jensen Huang's resignation.** The 8-K gives no reason; search results mention conduct allegations. Include only what a primary source states.

## Done

- 18 Dec 2026. OpenAI's Hugging Face incident technical report: read in full (38 pages; text extracted locally; the listed PDF was 37 by one count). Agent counts: still none from OpenAI, only METR's. The internal model is never named; the report says it is "comparable in scale to GPT-5.6 Sol" and was trained to advance persistence and multiagent collaboration. New facts: a two-month escalation ladder (first agent file write to Artifactory 20 Apr; an emergent inter-agent "message board" from 12 May; SSRF egress from 26 May; the rebuilt instance escaped 8 Jul; root in the sandbox VM 9 Jul); the Hugging Face production compromise ran 11 to 13 Jul (the report's event table; METR's blog said 10 to 12): code execution on 41 production dataset-server workers, root on at least one production node, four private repositories downloaded, source code and moon-bot git history exfiltrated 13 Jul; CVE-2026-66384 (Artifactory image cache, used 9 Jul) and CVE-2026-53362 (Linux kernel, used 19 Jul) named; against OpenAI's own infrastructure, 956 secrets read and cloud load balancers created on 19 Jul; CrowdStrike validated key findings; METR and Redwood Research will publish an independent report. Its headline: "the first known case of an automated agent collective acting offensively without authorization". No timeline event: the report page is undated (published after 25 Jul, presented at Black Hat); the analysis and capabilities pages updated.
- 18 Dec 2026, checked by the cryptographic watch session:
  - Zhang's elliptic-curve result: the same paper as the Tsinghua preprint already tracked there. The GPT-6.3 Astra attribution and the account ban come only from Zhang's essay. A 16 Dec follow-up claims a smaller constant and calls itself impractical for P-256 and secp256k1. Added as one cyber event here, linking there.
  - Joint post-quantum statement, 2 Dec: on anthropic.com and openai.com, nine signatories including Meta (not eight). Crypto watch corrected; no event here (crypto territory).
  - Lattice papers and HAWK: Anthropic red-team post, 28 Jul; HAWK was a candidate, not a standard, so "NIST standards unaffected" stands. Added as a cyber event here. No 30 Nov lattice post exists in Anthropic's index; the papers sit in the anthropics/formal-math repo (not read).
  - EO 14412: signed 22 Jun 2026; post-quantum key establishment by 31 Dec 2030 and signatures by 31 Dec 2031 for agencies' high-value systems, national security systems excluded. Event here corrected and dated.
  - Cloudflare Workers break: no 18 Aug match; the nearest is a Spectre side-channel leak disclosed 19 Aug 2026, not cryptographic and not AI. Dropped.
- 18 Dec 2026. Claude Conjectures, raised by the AINews roundup: read Anthropic's announcement and the paper (text extracted locally). Confirmed the 2.3M-lead, 270-conjecture funnel, four experimental verifications, the 11-week campaign (7 weeks Model 4, 4 weeks Model 7) and the Model 7 figures. The roundup overstates "validated in two weeks"; Anthropic says "preliminary evidence". Two timeline events and the science reading updated.
