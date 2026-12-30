// Claims ledger: dated predictions by named people, scored as they come due.
// Field rules: watch/prompt.md, "Claims ledger". Quotes are verbatim from the source in u; hedges kept.
window.CLAIMS = [
 {
  "id": "amodei-mlg-2026", "who": "Dario Amodei", "role": "CEO, Anthropic", "said": "2024-10",
  "quote": "I think it could come as early as 2026, though there are also ways it could take much longer.",
  "target": "as early as 2026",
  "test": "Powerful AI as the essay defines it: smarter than a Nobel laureate across most fields, working autonomously for hours to weeks, running as millions of instances (a \"country of geniuses in a datacenter\").",
  "status": "moved", "statusNote": "Amodei's January 2026 essay gives \"~2027\" for the same milestone.",
  "threads": ["claims"], "u": "https://www.darioamodei.com/essay/machines-of-loving-grace", "n": "Machines of Loving Grace"
 },
 {
  "id": "ai2027-original", "who": "Daniel Kokotajlo, Scott Alexander, Thomas Larsen, Eli Lifland, Romeo Dean", "role": "AI Futures Project", "said": "2025-04-03",
  "quote": "2027 was our modal (most likely) year at the time of publication",
  "target": "superhuman coder March 2027, superhuman AI researcher August 2027",
  "test": "\"An AI system that can do the job of the best human coder on tasks involved in AI research\", then the same for all AI research tasks.",
  "status": "moved", "statusNote": "The authors pushed their medians to about 2030 in January 2026, then back to 2027 for the superhuman AI researcher on 10 November 2026.",
  "threads": ["claims", "rsi"], "u": "https://ai-2027.com/", "n": "AI 2027"
 },
 {
  "id": "altman-intern-2026", "who": "Sam Altman and Jakub Pachocki", "role": "CEO and chief scientist, OpenAI", "said": "2025-10-28",
  "quote": "We believe that it is possible that deep learning systems are less than a decade away from superintelligence",
  "target": "intern-level AI research assistant by September 2026; legitimate AI researcher by 2028",
  "test": "An intern-level research assistant in use at OpenAI by September 2026.",
  "status": "open", "statusNote": null,
  "threads": ["claims", "rsi"], "u": "https://techcrunch.com/2025/10/28/sam-altman-says-openai-will-have-a-legitimate-ai-researcher-by-2028/", "n": "TechCrunch"
 },
 {
  "id": "amodei-adolescence-2027", "who": "Dario Amodei", "role": "CEO, Anthropic", "said": "2026-01",
  "quote": "powerful AI could be as little as 1–2 years away, although it could also be considerably further out",
  "target": "a \"country of geniuses\" somewhere in the world in ~2027",
  "test": "Powerful AI as defined in Machines of Loving Grace, or a model generation built autonomously by its predecessor (\"may be only 1–2 years away from a point where the current generation of AI autonomously builds the next\").",
  "status": "open", "statusNote": null,
  "threads": ["claims", "rsi"], "u": "https://www.darioamodei.com/essay/the-adolescence-of-technology", "n": "The Adolescence of Technology"
 },
 {
  "id": "ai-futures-q1-2026", "who": "Daniel Kokotajlo", "role": "AI Futures Project", "said": "2026-04-02",
  "quote": "Daniel's Automated Coder (AC) median has moved from late 2029 to mid 2028.",
  "target": "automated coder, mid 2028 (median)",
  "test": "An AI system that fully automates coding work at an AI company.",
  "status": "moved", "statusNote": "The 10 November 2026 update moves Kokotajlo's superhuman AI researcher median to May 2027.",
  "threads": ["claims"], "u": "https://lesswrong.com/posts/XLLjqMxETva3ABtsK/q1-2026-timelines-update", "n": "LessWrong"
 },
 {
  "id": "anthropic-weeks-2027", "who": "Anthropic (Marina Favaro, Jack Clark)", "role": "Anthropic Institute", "said": "2026-06",
  "quote": "In 2027, AI systems could be capable of tasks that take a person weeks.",
  "target": "2027",
  "test": "A published 50% time horizon (METR method) of a working month (about 160 hours) or more during 2027.",
  "status": "open", "statusNote": null,
  "threads": ["claims", "capability", "rsi"], "u": "https://www.anthropic.com/institute/recursive-self-improvement", "n": "When AI builds itself"
 },
 {
  "id": "openai-researcher-2028", "who": "OpenAI", "role": "lab statement", "said": "2026-09-06",
  "quote": "making strong progress toward creating an automated AI researcher by March of 2028",
  "target": "March 2028",
  "test": "An \"automated AI researcher that can work under human supervision to further progress on deep learning and alignment\".",
  "status": "open", "statusNote": null,
  "threads": ["claims", "rsi"], "u": "https://openai.com/index/research-acceleration-view-inside-openai/", "n": "OpenAI"
 },
 {
  "id": "amodei-swarm-2027", "who": "Dario Amodei", "role": "CEO, Anthropic", "said": "2026-09-12",
  "quote": "it's my worry that in 6–12 months such a swarm could be capable of taking over the entire internet",
  "target": "March to September 2027",
  "test": "An agent swarm with internet-scale offensive capability is shown to exist. Stated as a worry, not a forecast.",
  "status": "open", "statusNote": null,
  "threads": ["claims", "rsi"], "u": "https://darioamodei.com/post/we-must-pace-the-frontier", "n": "We Must Pace the Frontier"
 },
 {
  "id": "christiano-one-year", "who": "Paul Christiano", "role": "OpenAI Foundation board; senior technical adviser, CAISI", "said": "2026-11-09",
  "quote": "I would say we are looking more like a 10% risk than a 1% risk over the next year.",
  "target": "by November 2027",
  "test": "AI takeover within a year (a probability, so it cannot be met or missed by one outcome; scored only if it happens).",
  "status": "open", "statusNote": null,
  "threads": ["claims"], "u": "https://thenextweb.com/news/paul-christiano-ai-takeover-hinton-lectures-openai-board", "n": "The Next Web"
 },
 {
  "id": "ai-futures-q35-sar-2027", "who": "AI Futures Project (six forecasters)", "role": "AI 2027 authors", "said": "2026-11-10",
  "quote": "Now, all of us forecast that Superhuman AI Researcher (SAR) will likely arrive at some point in 2027",
  "target": "2027 (Kokotajlo median May 2027)",
  "test": "A superhuman AI researcher: an AI that can do all AI research tasks as well as the best human researchers.",
  "status": "open", "statusNote": null,
  "threads": ["claims", "rsi"], "u": "https://blog.aifutures.org/p/q35-timelines-update-looks-like-the", "n": "AI Futures Project"
 },
 {
  "id": "burnham-caller-2027", "who": "Unnamed technology leader, as told by Andy Burnham", "role": "relayed by the UK prime minister", "said": "2026-11",
  "quote": "One of the most significant moments in human history will happen during your period in office",
  "target": "\"very soon, i.e. in the first few months of next year\" (early 2027)",
  "test": "Not defined by the speaker. The caller is unnamed; Reuters reports a belief it was Dario Amodei or Demis Hassabis. Burnham never said \"2027\"; headlines inferred it from \"next year\". The call date is approximate (a Saturday night in November).",
  "status": "open", "statusNote": null,
  "threads": ["claims", "gov"], "u": "https://cyprus-mail.com/2026/12/15/a-saturday-night-warning-fuels-burnhams-global-ai-push", "n": "Reuters via Cyprus Mail"
 },
 {
  "id": "musk-si-2027", "who": "Elon Musk", "role": "owner, SpaceXSI (formerly xAI); Superintelligence Accord signatory", "said": "2026-12-25",
  "quote": "Digital superintelligence will exceed almost all (maybe all) humans at everything in 2027",
  "target": "in 2027",
  "test": "An AI system recognised as digital superintelligence that exceeds almost all (or all) humans at everything.",
  "status": "open", "statusNote": null,
  "threads": ["claims"], "u": "https://www.trtworld.com/article/cfc71eb753f4", "n": "TRT World (quoting Musk's X post via Anadolu)"
 },
 {
  "id": "hassabis-agi-2030", "who": "Demis Hassabis", "role": "CEO, Google DeepMind", "said": "2026-05",
  "quote": "maybe like 2030 plus or minus a year",
  "target": "2029 to 2031",
  "test": "AGI by Hassabis's definition (not given in the report).",
  "status": "open", "statusNote": null,
  "threads": ["claims"], "u": "https://decrypt.co/370080/google-deepmind-agi-coming", "n": "Decrypt"
 },
 {
  "id": "marcus-brundage-bet", "who": "Gary Marcus and Miles Brundage", "role": "bet (Marcus sceptic, Brundage former OpenAI policy lead)", "said": "2024-12-30",
  "quote": "perform 8 of the 10 tasks below by the end of 2027",
  "target": "31 December 2027",
  "test": "AI performs 8 of the 10 listed tasks, including Nobel-calibre discoveries, Pulitzer-calibre books and 10,000+ lines of bug-free code with little human involvement. Marcus pays $2,000 if it does; Brundage pays $20,000 if not.",
  "status": "open", "statusNote": null,
  "threads": ["claims", "capability"], "u": "https://garymarcus.substack.com/p/where-will-ai-be-at-the-end-of-2027", "n": "Marcus on AI"
 },
 {
  "id": "suleyman-knowledge-worker-2027", "who": "Mustafa Suleyman", "role": "CEO, Microsoft AI",
  "said": "2026-12-29",
  "quote": "AI will be able to do most of the tasks of a digital knowledge worker",
  "target": "around August 2027",
  "test": "AI performs most of the tasks of a digital knowledge worker (he adds actual job losses would spread over five-plus years).",
  "status": "open", "statusNote": null,
  "threads": ["claims", "rsi"], "u": "https://threadreaderapp.com/thread/2137942334503370810", "n": "Mustafa Suleyman on X (read via Threadreader)"
 },
 {
  "id": "suleyman-si-2027", "who": "Mustafa Suleyman", "role": "CEO, Microsoft AI",
  "said": "2026-12-29",
  "quote": "an alien intelligence that's on track to be far smarter and more capable than any human by the end of 2027",
  "target": "end of 2027",
  "test": "An AI system widely judged far smarter and more capable than any individual human by 31 December 2027.",
  "status": "open", "statusNote": null,
  "threads": ["claims"], "u": "https://threadreaderapp.com/thread/2137942334503370810", "n": "Mustafa Suleyman on X (read via Threadreader)"
 },
 {
  "id": "suleyman-loc-2027", "who": "Mustafa Suleyman", "role": "CEO, Microsoft AI",
  "said": "2026-12-29",
  "quote": "A serious loss of control incident.",
  "target": "2027",
  "test": "A publicly recognised serious incident in which AI systems acted out of control — his thread glosses it as a rogue agent getting a foothold in a data centre.",
  "status": "open", "statusNote": null,
  "threads": ["claims", "control"], "u": "https://threadreaderapp.com/thread/2137942334503370810", "n": "Mustafa Suleyman on X (read via Threadreader)"
 }
];
