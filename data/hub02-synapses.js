// Hub 2: Synapses
// Sources: SYN = Synapse 1 & 2 lecture slides (Bowen), REC = TA Recitation 2 (Synapse 1 & 2). The lecture slides are mostly diagrams,
// so these notes lean on the recitation, which walks through the same slides.
window.HUBS = window.HUBS || [];
window.HUBS.push({
  id: "synapses", num: 2, name: "Synapses", topic: "Synapses", rune: "🔗", color: "#ff9f6b",
  sources: { SYN: "Synapse 1 & 2 lecture", REC: "TA Recitation 2 (Synapses)" },
  grimoire: [
    { title: "Two kinds of synapses", points: [
      "<b>Electrical synapses</b> = <b>gap junctions</b>. 6 connexins make 1 connexon; 2 connexons make a channel. Fast, <b>bidirectional</b>, cells are electrically coupled. [REC 8]",
      "<b>Chemical synapses</b> are more common and slower. Presynaptic side: <b>active zone</b> (where release happens). Postsynaptic side: <b>postsynaptic density</b> (holds receptors). [REC 6, 9]",
      "Signal conversion: electrical (AP) → chemical (neurotransmitter) → electrical (PSP) in the next cell. [REC 10, SYN 15]"
    ]},
    { title: "Step 1: Making & packaging transmitters", points: [
      "To count as a neurotransmitter it must be: <b>made and stored</b>, <b>released</b> by stimulation, <b>cause an effect</b> on the postsynaptic cell, and have a way to be <b>removed</b>. [REC 11, SYN 25]",
      "Three families: <b>amino acids</b> (glutamate, GABA, glycine), <b>amines</b> (dopamine, NE, epinephrine, serotonin, ACh), <b>peptides</b> (enkephalins, endorphins, substance P, NPY, CCK…). [REC 12]",
      "Glutamate is <b>excitatory</b>; GABA and glycine are <b>inhibitory</b> (open Cl⁻ channels). GABA is made from glutamate by the enzyme <b>GAD</b>. [REC 15]",
      "Catecholamines: <b>tyrosine → L-dopa → dopamine → NE → epinephrine</b>. <b>Tyrosine hydroxylase</b> is the rate-limiting step and is shut down by end-product inhibition. [REC 17]",
      "ACh is made by <b>choline acetyltransferase (ChAT)</b> in one step. [REC 16]",
      "<b>Dale's principle</b>: a neuron releases one main transmitter (exceptions: peptide + transmitter, co-transmitters). [REC 18]",
      "Small transmitters are made in the terminal cytosol and loaded by transporters. <b>Peptides</b> are made at the <b>rough ER</b>, processed by the Golgi, and shipped in <b>dense core vesicles</b>. They need more stimulation to release. [REC 19, 23]"
    ]},
    { title: "Step 2: Release", points: [
      "<b>Otto Loewi</b>: stimulating the vagus nerve of one frog heart slowed a second heart bathed in the same fluid, which showed transmission is chemical (“vagusstoff” = ACh). [REC 20, SYN 48]",
      "The AP opens <b>voltage-gated Ca²⁺ channels</b> in the terminal. <b>Ca²⁺ entry is necessary and sufficient</b> for release. [REC 22]",
      "Ca²⁺ binds <b>synaptotagmin</b>, which makes the <b>SNARE complex</b> (v-SNAREs on the vesicle + t-SNAREs on the membrane) pull the vesicle in to fuse. [REC 21–22]"
    ]},
    { title: "Step 3: Receptors & the postsynaptic cell", points: [
      "<b>EPSP</b> = moves Vm toward threshold (e.g. more Na⁺ conductance). <b>IPSP</b> = moves Vm away from threshold (e.g. more Cl⁻ conductance). [REC 30, 52]",
      "<b>Agonist</b> mimics the transmitter; <b>antagonist</b> blocks the receptor. [REC 31]",
      "<b>Ligand-gated (ionotropic)</b>: transmitter opens a channel directly. Fast and short (e.g. nicotinic ACh, AMPA, NMDA). [REC 32, 46]",
      "<b>G-protein-coupled (metabotropic)</b>: 7 membrane passes. Slower, longer-lasting, amplified (e.g. muscarinic ACh). [REC 34, 46]",
      "G-protein cycle: inactive α holds <b>GDP</b>. Activation swaps GDP for <b>GTP</b>, α splits from βγ. GTPase turns GTP back to GDP to reset. [REC 35]",
      "Shortcut pathway: ACh at <b>muscarinic</b> receptors → <b>βγ</b> opens K⁺ channels → hyperpolarization (slows the heart, like Loewi saw). [REC 39]",
      "<b>cAMP</b> cascade: NE at β-receptor → G<sub>s</sub> α activates <b>adenylyl cyclase</b> → ATP → <b>cAMP</b> → <b>PKA</b>. (G<sub>i</sub> via α2 receptors inhibits AC.) [REC 41–42, SYN 104]",
      "<b>IP3/DAG</b> cascade: G<sub>q</sub> → <b>phospholipase C</b> splits PIP2 into <b>DAG</b> (activates PKC) and <b>IP3</b> (releases Ca²⁺ from the ER). [REC 43, SYN 108]",
      "Second messengers <b>amplify</b> the signal. Kinases add phosphate; phosphatases remove it. [REC 33, 44]"
    ]},
    { title: "Summing it up & ending the signal", points: [
      "<b>Quantal release</b>: one vesicle = one <b>mini</b>. Every EPSP is a multiple of the mini. [REC 53, SYN 119]",
      "<b>Spatial summation</b> = many synapses at once. <b>Temporal summation</b> = one synapse firing quickly in a row. [REC 54]",
      "<b>Length constant (λ)</b>: how far depolarization spreads before dropping to 37%. Longer λ → distant EPSPs matter more. [REC 55, SYN 123]",
      "<b>Shunting inhibition</b>: an inhibitory synapse near the soma cancels incoming EPSPs before they reach the axon hillock. [REC 56]",
      "Ending the signal: <b>diffusion</b> away, <b>reuptake</b> (dopamine, NE, serotonin; SSRIs block serotonin reuptake), or <b>enzyme breakdown</b> (<b>acetylcholinesterase</b> breaks down ACh). [REC 47–48]"
    ]}
  ],
  seal: [
    { q: "What ion's entry into the axon terminal triggers neurotransmitter release?", choices: ["Na⁺", "K⁺", "Ca²⁺", "Cl⁻"], answer: 2 },
    { q: "Which protein senses Ca²⁺ and triggers vesicle fusion?", choices: ["Synaptotagmin", "Connexin", "Adenylyl cyclase", "Acetylcholinesterase"], answer: 0 },
    { q: "Compared with ligand-gated channels, G-protein-coupled receptors are…", choices: ["Faster and shorter", "Slower and longer-lasting", "Only found at gap junctions", "Always excitatory"], answer: 1 },
    { q: "Which enzyme breaks down ACh in the synaptic cleft?", choices: ["Tyrosine hydroxylase", "GAD", "Acetylcholinesterase", "Phospholipase C"], answer: 2 },
    { q: "Adding up EPSPs from many synapses at the same time is…", choices: ["Temporal summation", "Spatial summation", "Shunting inhibition", "Quantal release"], answer: 1 }
  ],
  questions: [
    { id: "s-c01", tier: "cantrip", src: "REC 8", q: "Electrical synapses happen at ____ junctions.", accept: ["gap"], explain: "Gap junctions are made of connexons (6 connexins each)." },
    { id: "s-c02", tier: "cantrip", src: "REC 15", q: "The main excitatory neurotransmitter in the brain is ____.", accept: ["glutamate", "glu"], explain: "Glutamate depolarizes; GABA and glycine inhibit." },
    { id: "s-c03", tier: "cantrip", src: "REC 15", q: "GABA is made from glutamate by the enzyme ____.", accept: ["gad", "glutamic acid decarboxylase"], explain: "GAD = glutamic acid decarboxylase." },
    { id: "s-c04", tier: "cantrip", src: "REC 17", q: "The rate-limiting enzyme in catecholamine synthesis is tyrosine ____.", accept: ["hydroxylase"], explain: "Tyrosine hydroxylase turns tyrosine into L-dopa." },
    { id: "s-c05", tier: "cantrip", src: "REC 21", q: "The Ca²⁺-sensing protein on synaptic vesicles is ____.", accept: ["synaptotagmin"], explain: "Ca²⁺ binds synaptotagmin, which drives SNARE-mediated fusion." },
    { id: "s-c06", tier: "cantrip", src: "REC 19", q: "Peptide neurotransmitters are stored in dense ____ vesicles.", accept: ["core"], explain: "Dense core vesicles (secretory granules) carry peptides." },
    { id: "s-c07", tier: "cantrip", src: "REC 41", q: "Adenylyl cyclase converts ATP into the second messenger ____.", accept: ["camp", "cyclic amp"], explain: "cAMP then activates PKA." },
    { id: "s-c08", tier: "cantrip", src: "REC 48", q: "Acetylcholine is broken down in the cleft by the enzyme ____.", accept: ["acetylcholinesterase", "ache"], explain: "Choline is then taken back up and recycled." },
    { id: "s-c09", tier: "cantrip", src: "REC 53", q: "The postsynaptic response to one vesicle is called a ____.", accept: ["mini", "miniature postsynaptic potential", "mepp", "miniature"], explain: "All EPSPs are multiples of the mini (quantal release)." },
    { id: "s-c10", tier: "cantrip", src: "REC 20", q: "The scientist whose frog-heart experiment proved chemical transmission was Otto ____.", accept: ["loewi"], explain: "“Vagusstoff” turned out to be acetylcholine." },
    { id: "s-c11", tier: "cantrip", src: "REC 43", q: "Phospholipase C splits PIP2 into DAG and ____.", accept: ["ip3", "inositol trisphosphate"], explain: "IP3 releases Ca²⁺ from the ER; DAG activates PKC." },
    { id: "s-c12", tier: "cantrip", src: "REC 18", q: "The idea that a neuron releases only one main neurotransmitter is ____'s principle.", accept: ["dale", "dales", "dale's"], explain: "Dale's principle, with exceptions for peptides and co-transmitters." }
  ]
});
