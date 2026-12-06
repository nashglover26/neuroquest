// Hub 9: Memory (systems + mechanisms)
// Sources: MEM = "Memory 1 (Nov 19)", MM = "Memory Mechanisms (Bear)", TA = "TA Recitation: Memory II and Sleep"
window.HUBS = window.HUBS || [];
window.HUBS.push({
  id: "memory", num: 9, name: "Memory", topic: "Memory (Systems & Mechanisms)", rune: "📚", color: "#e8d56a",
  sources: { MEM: "Memory 1 (Nov 19)", MM: "Memory Mechanisms", TA: "TA Recitation: Memory II & Sleep" },
  grimoire: [
    { title: "Kinds of memory", points: [
      "<b>Declarative</b> memory = facts and events you can say out loud. <b>Semantic</b> = facts; <b>episodic</b> = personal events. Needs the <b>hippocampus/medial temporal lobe</b> and neocortex. [MEM 8]",
      "<b>Non-declarative (procedural)</b> memory = skills and habits (riding a bike). Uses <b>basal ganglia</b>, cerebellum, motor cortex. Hard to learn, hard to forget. [MEM 9]",
      "<b>Short-term</b> memory: hours to days, easily disrupted (ECT, head trauma). <b>Long-term</b>: weeks to years, stable, stored in <b>cortex</b>. Turning short-term into long-term = <b>consolidation</b>. [MEM 10–11, 14; TA 3]",
      "<b>Working memory</b>: small capacity, short, held “in mind” for a task (a phone number). <b>Prefrontal</b> neurons keep firing during the delay of a delayed-response task. [MEM 11–13]"
    ]},
    { title: "Amnesia & famous patients", points: [
      "<b>Retrograde</b> amnesia = losing <b>old</b> memories (usually the most recent ones go first; older ones are safer). <b>Anterograde</b> amnesia = can't form <b>new</b> memories. [MEM 22]",
      "<b>H.M.</b>: both medial temporal lobes removed (1953) for epilepsy → <b>total anterograde</b> amnesia, partial retrograde. Good working memory, and he could still learn new <b>motor skills</b> (but didn't remember learning them). [MEM 24]",
      "<b>Clive Wearing</b>: herpes encephalitis destroyed his hippocampus → severe anterograde + retrograde amnesia for episodes, but <b>procedural memory intact</b> (he can still play piano). [MEM 25]",
      "<b>Penfield</b> stimulated the temporal lobe during surgery and evoked vivid recollections. [MEM 17–20]",
      "Head trauma causes <b>graded retrograde</b> amnesia: memories from right before the injury are lost, older ones are spared. [MM 8–9]"
    ]},
    { title: "Hippocampus & space", points: [
      "Hippocampus = <b>archicortex</b> (3 layers). The <b>entorhinal cortex</b> is its major input. [MEM 34]",
      "<b>Trisynaptic circuit</b>: entorhinal cortex → (perforant path) → <b>dentate gyrus</b> granule cells → <b>CA3</b> → <b>CA1</b>. [TA 7]",
      "<b>Place cells</b> (hippocampus) fire when the animal is in one spot (its <b>place field</b>). <b>Grid cells</b> (entorhinal cortex, the Mosers) fire in a <b>hexagonal grid</b>; affected early in Alzheimer's. Also border cells and head-direction cells. [MEM 36–44]",
      "London taxi drivers have a bigger posterior hippocampus. [MEM 42]",
      "<b>Concept cells</b> in the human hippocampus respond to one person or idea (e.g. Jennifer Aniston) across pictures, written names and voices. [MEM 29–32]"
    ]},
    { title: "Consolidation & memory models", points: [
      "<b>Systems consolidation</b>: during <b>slow-wave sleep</b>, the hippocampus “teaches” the cortex (e.g. area IT for faces). [MM 7; TA 4]",
      "<b>Area IT</b> neurons become selective for faces with learning. A memory is stored as a <b>pattern across many neurons</b>, not in one cell. [MM 12–14; TA 5–6]",
      "<b>Standard model</b>: old memories eventually don't need the hippocampus. <b>Multiple trace model</b>: episodic memories always need it. [MEM 46–49]",
      "<b>Reconsolidation</b>: recalling a memory makes it unstable again, so it can be changed or erased. [MEM 50, 53–54]",
      "<b>Benzodiazepines</b> (act on GABA-A) block new memory formation. [MEM 52]",
      "Mice given a <b>false fear memory</b> by reactivating ChR2-labeled hippocampal cells while being shocked somewhere else. <b>HDAC2</b> inhibitors re-open plasticity so old fear memories can be updated (idea for PTSD). [MEM 55–56]"
    ]},
    { title: "LTP, LTD & protein synthesis", points: [
      "<b>LTP</b> = long-lasting strengthening of a synapse after <b>high-frequency</b> (tetanus, ~100 Hz) stimulation. It's <b>synapse-specific</b> and <b>associative</b> (a weak input can be strengthened if a strong one is active at the same time). [TA 8–9]",
      "<b>NMDA receptors</b> are <b>coincidence detectors</b>: they need <b>glutamate</b> AND enough <b>depolarization to pop out Mg²⁺</b>. Then <b>Ca²⁺</b> flows in. AMPA receptors pass Na⁺ with glutamate alone. [MM 18; TA 10–11]",
      "LTP: big Ca²⁺ rise → kinases <b>phosphorylate AMPA receptors</b> and <b>insert more</b> of them. <b>LTD</b> (low frequency, ~1 Hz): small Ca²⁺ rise → AMPA receptors <b>dephosphorylated and removed</b>. [MM 19, 22–23; TA 12]",
      "<b>BCM theory</b>: active synapse + weak postsynaptic activity → LTD; active synapse + strong postsynaptic activity → LTP. Weak NMDA activation → LTD, strong → LTP. [MM 24; TA 13–14]",
      "<b>Long-term memory needs new protein synthesis</b> (short-term doesn't). Rats given a protein synthesis inhibitor remember an avoidance task for a few hours, then forget it. [MM 27; TA 15–16]",
      "<b>Synaptic tagging and capture</b>: a weakly stimulated synapse gets a “tag” and can grab proteins made because of a strong event nearby in time, so it gets consolidated too. [MM 30–34; TA 18]",
      "<b>Salience</b> boosts consolidation via neuromodulators (GPCRs → gene expression). Consolidated memories are hard to erase, but blocking <b>PKMζ</b> can erase LTP/memory. [MM 26, 36–41; TA 19–21]"
    ]}
  ],
  seal: [
    { q: "H.M. could not form new long-term declarative memories. This is…", choices: ["Retrograde amnesia", "Anterograde amnesia", "Procedural amnesia", "Working memory loss"], answer: 1 },
    { q: "Riding a bike is an example of…", choices: ["Episodic memory", "Semantic memory", "Procedural (non-declarative) memory", "Working memory"], answer: 2 },
    { q: "What two things does an NMDA receptor need to pass current?", choices: ["Glutamate + Mg²⁺ removed by depolarization", "GABA + hyperpolarization", "Glutamate only", "Ca²⁺ + ATP"], answer: 0 },
    { q: "Grid cells are found in the…", choices: ["Dentate gyrus", "Entorhinal cortex", "Prefrontal cortex", "Cerebellum"], answer: 1 },
    { q: "Turning short-term memory into long-term memory requires…", choices: ["New protein synthesis", "Only AMPA phosphorylation", "Blocking NMDA receptors", "Low-frequency stimulation"], answer: 0 }
  ],
  questions: [
    { id: "mem-c01", tier: "cantrip", src: "MEM 22", q: "Being unable to form new memories is ____ amnesia.", accept: ["anterograde"], explain: "Retrograde = losing old memories." },
    { id: "mem-c02", tier: "cantrip", src: "MEM 8", q: "Declarative memory for personal events (what you did last birthday) is ____ memory.", accept: ["episodic"], explain: "Semantic = facts." },
    { id: "mem-c03", tier: "cantrip", src: "MEM 36", q: "Hippocampal neurons that fire when an animal is in one location are ____ cells.", accept: ["place"], explain: "The location is the cell's place field." },
    { id: "mem-c04", tier: "cantrip", src: "MEM 39", q: "Grid cells fire in a pattern shaped like a ____.", accept: ["hexagon", "hexagonal grid", "hexagonal", "grid"], explain: "Found in entorhinal cortex." },
    { id: "mem-c05", tier: "cantrip", src: "MEM 14", q: "Converting short-term memory into long-term memory is called ____.", accept: ["consolidation"], explain: "It needs new protein synthesis." },
    { id: "mem-c06", tier: "cantrip", src: "TA 7", q: "In the trisynaptic circuit, dentate gyrus granule cells project to area CA____.", accept: ["3", "ca3"], explain: "EC → DG → CA3 → CA1." },
    { id: "mem-c07", tier: "cantrip", src: "TA 8", q: "A long-lasting strengthening of a synapse after high-frequency stimulation is long-term ____.", accept: ["potentiation", "ltp"], explain: "Low frequency gives long-term depression (LTD)." },
    { id: "mem-c08", tier: "cantrip", src: "TA 10", q: "At rest, the NMDA receptor channel is blocked by ____ ions.", accept: ["mg", "mg2+", "magnesium", "mg++"], explain: "Depolarization pushes Mg²⁺ out." },
    { id: "mem-c09", tier: "cantrip", src: "TA 11", q: "The ion that enters through NMDA receptors and triggers LTP is ____.", accept: ["calcium", "ca", "ca2+", "ca++"], explain: "Big Ca²⁺ rise → LTP; small → LTD." },
    { id: "mem-c10", tier: "cantrip", src: "MEM 12", q: "Working memory depends heavily on the ____ cortex.", accept: ["prefrontal", "pfc", "frontal"], explain: "PFC neurons fire during the delay period." },
    { id: "mem-c11", tier: "cantrip", src: "MM 31", q: "A weak synapse grabbing proteins made by a strong event nearby in time is synaptic ____ and capture.", accept: ["tagging", "tag"], explain: "Why you remember the boring dinner before a first kiss." },
    { id: "mem-c12", tier: "cantrip", src: "MEM 34", q: "The major input to the hippocampus comes from the ____ cortex.", accept: ["entorhinal"], explain: "Through the perforant path." },
    { id: "mem-s01", tier: "spell", src: "MEM 25", q: "Clive Wearing has severe amnesia but can still play the piano. This shows that…", choices: ["Procedural memory doesn't depend on the hippocampus", "Working memory is stored in the hippocampus", "Music is stored in the hippocampus", "He has only retrograde amnesia"], answer: 0, explain: "Skills (procedural memory) use the basal ganglia and motor areas, which were spared." },
    { id: "mem-s02", tier: "spell", src: "MM 8", q: "After a head injury, which memories are MOST likely to be lost?", choices: ["Childhood memories", "Memories from right before the injury", "Motor skills", "Memories formed after recovery"], answer: 1, explain: "Graded retrograde amnesia: recent, not-yet-consolidated memories are most fragile." },
    { id: "mem-s03", tier: "spell", src: "TA 9", q: "A weak input that alone can't cause LTP gets potentiated when a strong input to the same cell is active at the same time. This is called…", choices: ["Specificity", "Associativity", "Reconsolidation", "LTD"], answer: 1, explain: "Associativity: timing matters." },
    { id: "mem-s04", tier: "spell", src: "TA 12", q: "During LTD, what happens to AMPA receptors?", choices: ["Phosphorylated and inserted", "Dephosphorylated and removed from the membrane", "Blocked by Mg²⁺", "Converted into NMDA receptors"], answer: 1, explain: "LTP is the opposite: phosphorylation and insertion." },
    { id: "mem-s05", tier: "spell", src: "MM 22", q: "Stimulating a hippocampal pathway at 1 Hz for several minutes usually causes…", choices: ["LTP", "LTD", "No change", "A seizure"], answer: 1, explain: "Low frequency → LTD; ~100 Hz tetanus → LTP." },
    { id: "mem-s06", tier: "spell", src: "TA 16", q: "Rats given a protein synthesis inhibitor learn to avoid the dark chamber, but forget a day later. What does this show?", choices: ["Short-term memory needs protein synthesis", "Long-term memory (consolidation) needs new protein synthesis", "The rats can't learn at all", "Protein synthesis blocks memory"], answer: 1, explain: "Short-term memory worked; consolidation failed." },
    { id: "mem-s07", tier: "spell", src: "MEM 46", q: "Which model says episodic memories ALWAYS need the hippocampus to be recalled?", choices: ["Standard model", "Multiple trace model", "BCM theory", "Synaptic tagging"], answer: 1, explain: "The standard model says old memories eventually become independent of the hippocampus." },
    { id: "mem-s08", tier: "spell", src: "MEM 50", q: "Recalling a memory makes it unstable again, so it must be stored again. This is called…", choices: ["Consolidation", "Reconsolidation", "Retrograde amnesia", "Working memory"], answer: 1, explain: "That's why reactivation + a disruptive treatment can erase a memory." },
    { id: "mem-s09", tier: "spell", src: "MM 7", q: "Systems consolidation (hippocampus → cortex) mainly happens during…", choices: ["REM sleep", "Slow-wave sleep", "Exercise", "Working memory tasks"], answer: 1, explain: "The hippocampus replays activity to the cortex during slow-wave sleep." },
    { id: "mem-s10", tier: "spell", src: "MM 14", q: "Where is a memory (like a face) stored?", choices: ["In one special neuron", "As a pattern of activity across many neurons", "Only in the hippocampus forever", "In the cerebellum"], answer: 1, explain: "Memory is distributed across a network." },
    { id: "mem-s11", tier: "spell", src: "MEM 52", q: "Benzodiazepines can cause amnesia for new events. They act on…", choices: ["NMDA receptors", "GABA-A receptors", "AMPA receptors", "Dopamine receptors"], answer: 1, explain: "They boost inhibition and block memory formation." },
    { id: "mem-s12", tier: "spell", src: "TA 21", q: "Blocking which enzyme can erase an already-consolidated memory?", choices: ["PKMζ", "Adenosine deaminase", "Acetylcholinesterase", "MAO"], answer: 0, explain: "PKMζ helps maintain late LTP." }
  ]
});
