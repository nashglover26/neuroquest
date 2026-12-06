// Hub 1 — Neurons, Resting & Action Potentials
// Sources: NRP = "Neurons & Resting Potential (Sept 15 2026)", RAP = "Resting & Action Potentials (Sept 17 2026)"
// Every question cites the lecture slide it was written from.
window.HUBS = window.HUBS || [];
window.HUBS.push({
  id: "neurons",
  num: 1,
  name: "Neurons, Resting & Action Potentials",
  topic: "Neurons, Resting & Action Potentials",
  rune: "⚡",
  color: "#f2c14e",
  sources: {
    NRP: "Neurons & Resting Potential (Sept 15)",
    RAP: "Resting & Action Potentials (Sept 17)"
  },

  grimoire: [
    {
      title: "Neurons & Glia",
      points: [
        "<b>Dendrites</b> are inputs (many, tapering); the <b>soma</b> sums inputs; the <b>axon</b> is usually the single output (constant diameter, can branch). [NRP 11]",
        "Neuron shapes: <b>multipolar</b> (many dendrites, one axon), <b>bipolar</b> (one dendrite + one axon on opposite sides), <b>pseudo-unipolar</b> (one axon that splits in two, soma off to the side). [NRP 12]",
        "<b>Dendritic spines</b>: synapses often end on them; spine number & density <b>increase with environmental enrichment</b> in rats. Abnormal spines appear in intellectual impairment and Fragile X. [NRP 24–26]",
        "Cytoskeleton: microfilaments (5 nm), neurofilaments (10 nm), <b>microtubules (20 nm)</b>, which are the tracks for transport. <b>Tau</b> is a MAP that links microtubules. [NRP 27–28]",
        "<b>Alzheimer's</b>: β-amyloid <b>plaques outside</b> neurons; tau <b>neurofibrillary tangles inside</b> neurons. Tangle count correlates with cognitive decline better than β-amyloid. [NRP 30–31]",
        "<b>Axoplasmic transport</b> along microtubules uses ATP: <b>anterograde</b> (toward terminal) by <b>kinesin</b>; <b>retrograde</b> (toward soma) by <b>dynein</b>. HSV-1 and rabies travel <b>retrograde</b> to the soma. [NRP 33–37]",
        "Glia are ~50% of the brain. <b>Astrocytes</b> (most common): blood–brain barrier, regulate ions & transmitter, take up toxins. [NRP 38–39]",
        "Myelin: <b>oligodendrocytes</b> in the <b>CNS</b> (each myelinates up to ~50 neurons); <b>Schwann cells</b> in the <b>PNS</b> (each wraps ~100 µm of a single axon). Gaps = <b>nodes of Ranvier</b>. [NRP 40–41]",
        "CNS tumors are usually <b>glial</b> (astrocytomas; glioblastoma most serious) because adult neurons generally don't divide. [NRP 42]"
      ]
    },
    {
      title: "The Resting Potential",
      points: [
        "Resting potential ≈ <b>−65 mV</b> (inside negative). <b>More K⁺ inside, more Na⁺ outside</b> (“salty banana”). [NRP 50–51]",
        "The <b>Na⁺/K⁺ pump</b> moves <b>3 Na⁺ out, 2 K⁺ in</b>, <b>against</b> concentration gradients; it uses ~70% of the brain's ATP. [NRP 52–53]",
        "Two forces act on ions: <b>diffusion</b> (down the concentration gradient) and <b>electrical</b> (like charges repel). [RAP 3]",
        "<b>Equilibrium potential (E<sub>ion</sub>)</b> = the Vm where diffusion force = electrical force (if only that ion can cross). <b>E<sub>K</sub> ≈ −80 mV</b>, <b>E<sub>Na</sub> ≈ +62 mV</b>. [RAP 6, 9]",
        "<b>Nernst</b>: E<sub>ion</sub> = (61.5/z)·log([out]/[in]). Equilibrium depends on the <b>ratio</b> of concentrations, not the absolute amounts. [RAP 13–15]",
        "<b>Driving force = Vm − E<sub>ion</sub></b>. At rest: K⁺ = +15 mV (small, outward); Na⁺ = −127 mV (huge, inward). [RAP 8–10]",
        "<b>Ionic current = g<sub>ion</sub> × (Vm − E<sub>ion</sub>)</b>: you need BOTH a driving force AND open channels. [RAP 16]",
        "At rest the membrane is ~<b>40× more permeable to K⁺</b> than Na⁺, so Vm sits near E<sub>K</sub>. Weaver mice: a K⁺ channel that also passes Na⁺ makes rest more positive. [RAP 17–18]"
      ]
    },
    {
      title: "The Action Potential",
      points: [
        "An AP is a rapid rise then fall in Vm; <b>all-or-none</b>. Starts at the <b>axon hillock</b> (spike initiation zone) when Vm reaches <b>threshold ≈ −40 mV</b>. Information is coded in <b>firing rate</b>. [RAP 21, 24, 26–27]",
        "Three channels: <b>K<sub>leak</sub></b> (always open), <b>Na<sub>v</sub></b> (closed → open → <b>inactivated</b>), <b>K<sub>v</sub></b> (open ~1 ms later; “delayed rectifier”). [RAP 28–33]",
        "<b>Threshold</b> is not where all Na<sub>v</sub> suddenly open. It's the point where <b>inward Na⁺ current exceeds outward K⁺ leak current</b>, triggering positive feedback. [RAP 34]",
        "Rising phase: g<sub>Na</sub> ≫ g<sub>K</sub>, Vm heads toward E<sub>Na</sub>. Peak ≈ <b>+40 mV</b>. It never reaches E<sub>Na</sub> because Na<sub>v</sub> inactivate and K⁺ keeps leaving. [RAP 42–43]",
        "Falling phase & <b>undershoot</b>: K<sub>v</sub> + K<sub>leak</sub> open → Vm dips toward E<sub>K</sub>; then K<sub>v</sub> close and Vm returns to −65. Ion concentrations effectively <b>do not change</b> during an AP. [RAP 44–45]",
        "<b>Absolute refractory</b>: most Na<sub>v</sub> inactivated → no AP possible. <b>Relative refractory</b>: enough Na<sub>v</sub> de-inactivated → AP possible with extra depolarization. [RAP 46]",
        "APs propagate <b>one way</b> because the membrane behind is refractory. Bigger axons and <b>myelin</b> speed conduction; APs jump node to node = <b>saltatory conduction</b>. [RAP 51–52]",
        "<b>Multiple sclerosis</b>: autoimmune attack on myelin. Risk: smoking, low vitamin D, Epstein-Barr, latitude before ~age 15. [RAP 53–55]",
        "<b>TTX</b> (puffer fish) blocks Na⁺ channels. <b>Lidocaine</b> blocks open/inactivated Na⁺ channels; pain fibers (small axons) are most affected. [RAP 48–50]"
      ]
    }
  ],

  // Grimoire Seal: 3 drawn at random, need 2 correct to unlock Practice
  seal: [
    { q: "What does the Na⁺/K⁺ pump move?", choices: ["3 Na⁺ out, 2 K⁺ in", "3 K⁺ out, 2 Na⁺ in", "Na⁺ and K⁺ down their gradients", "Only Cl⁻"], answer: 0 },
    { q: "Where does an action potential usually start?", choices: ["Dendritic spine", "Axon hillock", "Axon terminal", "Node of Ranvier only"], answer: 1 },
    { q: "Which motor protein carries cargo retrograde (toward the soma)?", choices: ["Kinesin", "Tau", "Dynein", "Myelin"], answer: 2 },
    { q: "Ionic current requires…", choices: ["Only a concentration gradient", "Only open channels", "A driving force AND open channels", "The Na⁺/K⁺ pump to be off"], answer: 2 },
    { q: "Why can't a second AP fire during the absolute refractory period?", choices: ["Na⁺ gradient is used up", "Most Na<sub>v</sub> channels are inactivated", "K<sub>leak</sub> channels close", "The pump stops"], answer: 1 }
  ],

  questions: [
    // ───────── SPELLS (multiple choice, +4 / −2; trap = misconception) ─────────
    {
      id: "n-s01", tier: "spell", src: "NRP 52",
      q: "The sodium-potassium pump moves ions in which pattern?",
      choices: ["3 Na⁺ out of the cell and 2 K⁺ into the cell", "3 K⁺ out of the cell and 2 Na⁺ into the cell", "Na⁺ and K⁺ down their concentration gradients", "Cl⁻ out of the cell to balance charge"],
      answer: 0, trap: 1,
      explain: "The pump pushes 3 Na⁺ out and brings 2 K⁺ in, building the gradient: more Na⁺ outside, more K⁺ inside.",
      trapWhy: "Flipping the ions is the classic slip. Remember the salty banana: Na⁺ (salt) is outside, K⁺ (banana) is inside."
    },
    {
      id: "n-s02", tier: "spell", src: "NRP 53",
      q: "What is the role of the sodium/potassium pump?",
      choices: ["It makes the potential the same on both sides of the membrane", "It transports ions into synaptic vesicles", "It pushes ions against their concentration gradients", "It provides the electrical force that counteracts the diffusion force across the membrane"],
      answer: 2, trap: 3,
      explain: "The pump moves ions against their concentration gradients, which is why it costs ~70% of the brain's ATP.",
      trapWhy: "The electrical force that balances diffusion comes from the charge separation set up as ions move through open channels, not from the pump itself."
    },
    {
      id: "n-s03", tier: "spell", src: "RAP 17, 39",
      q: "Why is the resting membrane potential (−65 mV) much closer to E<sub>K</sub> than to E<sub>Na</sub>?",
      choices: ["At rest the membrane is ~40× more permeable to K⁺ than Na⁺", "The pump's 3:2 ratio directly generates −65 mV", "Na⁺ channels are inactivated at rest", "There are more Cl⁻ ions inside the cell"],
      answer: 0, trap: 1,
      explain: "K⁺ leak channels are always open, so K⁺ conductance dominates at rest and pulls Vm toward E<sub>K</sub> (−80 mV).",
      trapWhy: "The pump builds the concentration gradients, but the resting potential itself comes from which ions can cross: mostly K⁺ through leak channels."
    },
    {
      id: "n-s04", tier: "spell", src: "RAP 9",
      q: "At a resting potential of −65 mV (E<sub>K</sub> = −80, E<sub>Na</sub> = +62), which statement about driving force is correct?",
      choices: ["The driving force on K⁺ is larger because K⁺ leak channels are open", "There is a huge inward driving force on Na⁺ and a small outward driving force on K⁺", "Both ions have zero driving force at rest", "Na⁺ and K⁺ have equal driving forces in opposite directions"],
      answer: 1, trap: 0,
      explain: "Na⁺: −65 − 62 = −127 mV (huge, inward). K⁺: −65 − (−80) = +15 mV (small, outward).",
      trapWhy: "Driving force (Vm − E<sub>ion</sub>) and conductance (open channels) are different things. K⁺ has high conductance but a small driving force."
    },
    {
      id: "n-s05", tier: "spell", src: "RAP 6",
      q: "The equilibrium potential of an ion is the membrane potential at which…",
      choices: ["the ion's concentration is equal inside and outside", "the diffusion force on the ion equals the electrical force on it", "the neuron reaches threshold", "the Na⁺/K⁺ pump stops"],
      answer: 1, trap: 0,
      explain: "At E<sub>ion</sub>, the push from the concentration gradient is exactly balanced by the electrical pull, so there is no net flow.",
      trapWhy: "Concentrations stay very different at equilibrium. Only a tiny number of ions move to set up the voltage."
    },
    {
      id: "n-s06", tier: "spell", src: "RAP 14–15",
      q: "If [K⁺]<sub>in</sub> and [K⁺]<sub>out</sub> are both divided by 10, what happens to E<sub>K</sub>?",
      choices: ["It becomes 10× more negative", "It becomes 0 mV", "It does not change", "It becomes less negative"],
      answer: 2, trap: 0,
      explain: "The Nernst equation depends on the ratio [out]/[in]. Dividing both by 10 leaves the ratio, and so E<sub>K</sub>, unchanged.",
      trapWhy: "Absolute amounts don't matter, only the ratio does."
    },
    {
      id: "n-s07", tier: "spell", src: "RAP 14–15",
      q: "If extracellular K⁺ is raised from 5 mM to 100 mM (intracellular K⁺ = 100 mM), what happens?",
      choices: ["E<sub>K</sub> becomes more negative and the neuron hyperpolarizes", "E<sub>K</sub> moves to about 0 mV and the neuron depolarizes", "E<sub>K</sub> is unchanged because only intracellular K⁺ matters", "Only E<sub>Na</sub> changes"],
      answer: 1, trap: 0,
      explain: "[out]/[in] = 100/100 = 1, log(1) = 0, so E<sub>K</sub> ≈ 0 mV. Since rest is set mostly by K⁺, Vm depolarizes.",
      trapWhy: "Adding K⁺ outside shrinks the gradient that pushes K⁺ out, so E<sub>K</sub> moves toward zero, not further negative."
    },
    {
      id: "n-s08", tier: "spell", src: "RAP 16",
      q: "For a net ionic current to flow across the membrane, which must be true?",
      choices: ["There must be a concentration gradient only", "There must be both a driving force (Vm ≠ E<sub>ion</sub>) and open channels (g<sub>ion</sub> ≠ 0)", "The Na⁺/K⁺ pump must be active", "Vm must equal E<sub>ion</sub>"],
      answer: 1, trap: 3,
      explain: "Current = g<sub>ion</sub> × (Vm − E<sub>ion</sub>). If either term is zero, there's no current.",
      trapWhy: "At Vm = E<sub>ion</sub>, the driving force is zero, so no net current flows even with open channels."
    },
    {
      id: "n-s09", tier: "spell", src: "RAP 34",
      q: "What defines action potential threshold (~−40 mV)?",
      choices: ["The voltage at which all Na<sub>v</sub> channels suddenly open", "The point where inward Na⁺ current exceeds the outward K⁺ leak current", "The point where Vm reaches E<sub>Na</sub>", "The voltage at which K<sub>v</sub> channels open"],
      answer: 1, trap: 0,
      explain: "Once inward Na⁺ beats outward K⁺ leak, positive feedback takes over: more depolarization opens more Na<sub>v</sub> channels.",
      trapWhy: "The lecture explicitly says threshold is NOT where all channels open. Some Na<sub>v</sub> channels open even below threshold, and the chance of opening rises with depolarization."
    },
    {
      id: "n-s10", tier: "spell", src: "RAP 43, 45",
      q: "Why does the peak of the action potential (~+40 mV) never reach E<sub>Na</sub> (+62 mV)?",
      choices: ["The Na⁺/K⁺ pump removes the incoming Na⁺ during the rising phase", "Na⁺ concentrations inside and outside become equal", "Na<sub>v</sub> channels inactivate and K⁺ is always leaving the neuron", "Cl⁻ channels open at the peak"],
      answer: 2, trap: 1,
      explain: "As Vm nears E<sub>Na</sub>, Na<sub>v</sub> inactivate and K<sub>v</sub>/K<sub>leak</sub> keep K⁺ flowing out.",
      trapWhy: "Ion concentrations effectively don't change during an AP. Only a tiny fraction of ions move."
    },
    {
      id: "n-s11", tier: "spell", src: "RAP 45",
      q: "What causes the undershoot (afterhyperpolarization) below −65 mV?",
      choices: ["The Na⁺/K⁺ pump speeds up and hyperpolarizes the cell", "K<sub>v</sub> and K<sub>leak</sub> channels are both open, pulling Vm closer to E<sub>K</sub>", "Na<sub>v</sub> channels reopen", "Cl⁻ rushes into the cell"],
      answer: 1, trap: 0,
      explain: "With extra K<sub>v</sub> channels still open on top of leak channels, K⁺ conductance is higher than at rest, so Vm dips toward −80 mV.",
      trapWhy: "The pump runs constantly in the background. The undershoot comes from extra open K⁺ channels."
    },
    {
      id: "n-s12", tier: "spell", src: "RAP 46",
      q: "During the absolute refractory period, a new action potential is impossible because…",
      choices: ["the Na⁺ concentration gradient has run down", "the majority of Na<sub>v</sub> channels are inactivated", "K<sub>v</sub> channels are closed", "the axon hillock has no channels"],
      answer: 1, trap: 0,
      explain: "Inactivated Na<sub>v</sub> channels can't open until the membrane repolarizes and they de-inactivate.",
      trapWhy: "Gradients don't run down after one AP. Concentrations effectively don't change."
    },
    {
      id: "n-s13", tier: "spell", src: "RAP 50",
      q: "Why do local anesthetics like lidocaine block pain especially well?",
      choices: ["They block K⁺ channels in pain fibers", "Pain fibers have small axons, which need more of their Na⁺ channels to open to propagate an AP", "Pain fibers are heavily myelinated", "Lidocaine blocks only closed Na⁺ channels"],
      answer: 1, trap: 3,
      explain: "APs in small axons are most affected, and nerves carrying pain have small axons.",
      trapWhy: "Lidocaine blocks open or inactivated Na⁺ channels, not closed (de-inactivated) ones."
    },
    {
      id: "n-s14", tier: "spell", src: "NRP 41",
      q: "Which statement about myelinating glia is TRUE?",
      choices: ["Schwann cells are in the CNS and each myelinates many axons", "Oligodendrocytes are in the CNS and each can myelinate many neurons (up to ~50)", "Astrocytes form the myelin sheath", "Myelin increases ion leakage from the axon"],
      answer: 1, trap: 0,
      explain: "Oligodendrocytes are CNS and wrap many axons. Schwann cells are PNS and wrap ~100 µm of a single axon.",
      trapWhy: "That's oligodendrocytes and Schwann cells swapped. Schwann cells are PNS, one axon segment each."
    },
    {
      id: "n-s15", tier: "spell", src: "NRP 34, 37",
      q: "After a rabid animal's bite, how does the rabies virus reach the neuron's cell body?",
      choices: ["Anterograde transport by kinesin", "Retrograde transport by dynein", "Diffusion through the axoplasm", "Saltatory conduction"],
      answer: 1, trap: 0,
      explain: "The virus enters at the nerve terminal and rides retrograde (toward the soma) on dynein motors along microtubules.",
      trapWhy: "Kinesin carries cargo anterograde, away from the soma. Rabies only uses anterograde transport later, to spread to the salivary glands."
    },
    {
      id: "n-s16", tier: "spell", src: "NRP 30",
      q: "Which pairing correctly describes Alzheimer's disease pathology?",
      choices: ["β-amyloid tangles inside neurons; tau plaques outside", "β-amyloid plaques outside neurons; tau neurofibrillary tangles inside neurons", "Both proteins form plaques outside neurons", "Tau plaques correlate least with cognitive decline"],
      answer: 1, trap: 0,
      explain: "Plaques (β-amyloid) form outside neurons; tangles (tau) form inside. Tangle count tracks cognitive decline better.",
      trapWhy: "Plaque and tangle are easy to swap. Tau links microtubules, which are inside the cell, so tau tangles are inside."
    },
    {
      id: "n-s17", tier: "spell", src: "NRP 25",
      q: "What changes in rats raised in an enriched environment compared with an impoverished one?",
      choices: ["Axonal transport speed", "Dendritic spine number and density", "Mitochondrial metabolism", "Myelination"],
      answer: 1, trap: 3,
      explain: "Spine number and density increase with enrichment. Spines change with development and learning.",
      trapWhy: "Myelin sounds plausible but isn't what the lecture showed. The enrichment result is about dendritic spines."
    },

    // ───────── CANTRIPS (fill in the blank, +2 / −1) ─────────
    { id: "n-c01", tier: "cantrip", src: "RAP 39", q: "A typical neuronal resting membrane potential is about ____ mV.", accept: ["-65", "−65", "negative 65", "minus 65"], explain: "Rest ≈ −65 mV, close to E<sub>K</sub>." },
    { id: "n-c02", tier: "cantrip", src: "RAP 24", q: "Action potential threshold is about ____ mV.", accept: ["-40", "−40", "negative 40", "minus 40"], explain: "Threshold ≈ −40 mV at the axon hillock." },
    { id: "n-c03", tier: "cantrip", src: "RAP 6", q: "The equilibrium potential of K⁺ (E<sub>K</sub>) is about ____ mV.", accept: ["-80", "−80", "negative 80", "minus 80"], explain: "E<sub>K</sub> ≈ −80 mV; E<sub>Na</sub> ≈ +62 mV." },
    { id: "n-c04", tier: "cantrip", src: "RAP 21", q: "Action potentials start at the spike initiation zone, also called the axon ____.", accept: ["hillock"], explain: "The axon hillock has a high density of Na<sub>v</sub> and K<sub>v</sub> channels." },
    { id: "n-c05", tier: "cantrip", src: "NRP 40", q: "The periodic gaps in the myelin sheath are called nodes of ____.", accept: ["ranvier"], explain: "Nodes of Ranvier concentrate Na<sub>v</sub>/K<sub>v</sub> channels." },
    { id: "n-c06", tier: "cantrip", src: "RAP 52", q: "An action potential jumping from node to node is called ____ conduction.", accept: ["saltatory"], explain: "From Latin “to leap.”" },
    { id: "n-c07", tier: "cantrip", src: "NRP 34", q: "Anterograde axoplasmic transport (toward the terminal) is driven by the motor protein ____.", accept: ["kinesin", "kinesins"], explain: "Kinesin = anterograde; dynein = retrograde." },
    { id: "n-c08", tier: "cantrip", src: "RAP 48", q: "The puffer fish toxin that blocks Na⁺ channels and stops action potentials is ____.", accept: ["tetrodotoxin", "tetrodatoxin", "ttx"], explain: "TTX (tetrodotoxin) has no antidote; paralysis can lead to asphyxiation." },
    { id: "n-c09", tier: "cantrip", src: "RAP 33", q: "Because they open ~1 ms after Na<sub>v</sub> channels, K<sub>v</sub> channels are called delayed ____.", accept: ["rectifier", "rectifiers"], explain: "Delayed rectifiers drive the falling phase." },
    { id: "n-c10", tier: "cantrip", src: "NRP 39", q: "The most common type of glial cell is the ____.", accept: ["astrocyte", "astrocytes"], explain: "Astrocytes help form the blood–brain barrier and regulate ions and transmitters." },
    { id: "n-c11", tier: "cantrip", src: "RAP 16", q: "Ionic current = conductance × ____ ____.", accept: ["driving force"], explain: "I = g<sub>ion</sub>(Vm − E<sub>ion</sub>)." },
    { id: "n-c12", tier: "cantrip", src: "NRP 41", q: "In the peripheral nervous system, axons are myelinated by ____ cells.", accept: ["schwann"], explain: "Schwann cells (PNS) vs. oligodendrocytes (CNS)." }
  ]
});
