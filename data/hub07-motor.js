// Hub 7: Motor Control
// Sources: MOA = "Motor I (2026)", MOB = "Motor II (2026)"
window.HUBS = window.HUBS || [];
window.HUBS.push({
  id: "motor", num: 7, name: "Motor Control", topic: "Motor Control", rune: "💪", color: "#d9a066",
  sources: { MOA: "Motor I", MOB: "Motor II" },
  grimoire: [
    { title: "Muscles & motor neurons", points: [
      "Muscles can only <b>pull</b>. <b>Synergists</b> work together (biceps + brachialis); <b>antagonists</b> oppose each other (biceps vs. triceps), and co-contracting them stiffens a joint. [MOA 7–8]",
      "The <b>neuromuscular junction</b> is fail-safe: one AP in the motor axon always triggers an AP in its muscle fibers. Each fiber gets just one synapse. [MOA 9]",
      "<b>Fast (white)</b> fibers: quick, strong, tire fast (sprinting). <b>Slow (red)</b> fibers: slow, weaker, resist fatigue (posture, e.g. soleus). [MOA 10–12]",
      "<b>Alpha (lower) motor neurons</b> sit in the <b>ventral horn</b>. Medial ones control the shoulder; lateral ones control the hand. [MOA 15–17]",
      "<b>Motor unit</b> = one alpha motor neuron + all the fibers it controls. Small units (eye, ~5 fibers) give fine control; big units (gastrocnemius, ~2,000) give power. [MOA 18–20]",
      "The motor neuron decides the fiber type (cross-innervation experiments). <b>Motor neuron pool</b> = all the alpha motor neurons for one muscle. [MOA 21–22]",
      "Force goes up by (1) <b>higher firing rate</b> (temporal summation → tetanus) and (2) <b>recruitment</b> of more motor units. [MOA 23]"
    ]},
    { title: "Muscle sensors & spinal reflexes", points: [
      "<b>Muscle spindles</b> sense muscle <b>length/stretch</b> (group <b>Ia</b> axons); they lie in parallel with the muscle. <b>Golgi tendon organs</b> sense <b>force</b> (group <b>Ib</b> axons); they lie in series. Ia and Ib are the fastest axons in the body. [MOA 28–32]",
      "<b>Stretch (knee-jerk) reflex</b>: tap the tendon → stretch the spindle → Ia → alpha motor neuron → muscle contracts. It's <b>monosynaptic</b>. [MOA 35–36]",
      "<b>Reciprocal inhibition</b>: an inhibitory interneuron relaxes the antagonist muscle. [MOA 37]",
      "<b>Gamma motor neurons</b> control the <b>intrafusal</b> fibers inside the spindle, keeping it tight (“on-line”) while the muscle shortens. Alpha neurons drive the <b>extrafusal</b> force-producing fibers. [MOA 33, 38–39]",
      "Golgi tendon organs give <b>inhibitory</b> feedback that regulates force. [MOA 40]",
      "Step on a tack: the <b>flexor (withdrawal) reflex</b> pulls that leg away while the <b>crossed extensor reflex</b> straightens the other leg. These are multi-synaptic. [MOA 41–42]"
    ]},
    { title: "The brain's control", points: [
      "Hierarchy: <b>strategy</b> (association cortex, basal ganglia) → <b>tactics</b> (motor cortex, cerebellum) → <b>execution</b> (brainstem, spinal cord). [MOB 4]",
      "<b>Lateral pathways</b> (corticospinal + rubrospinal) control <b>distal</b> muscles for voluntary movement (hands, feet). The corticospinal (pyramidal) tract <b>crosses at the pyramids</b> in the medulla. [MOB 8, 10]",
      "<b>Ventromedial pathways</b> come from the brainstem (vestibular, visual info) and control <b>axial</b> muscles: posture, balance, head position. [MOB 9]",
      "<b>Area 4 = M1</b> executes movements; <b>area 6 (SMA, premotor)</b> plans them. M1 is somatotopic (Penfield). [MOB 11–13]",
      "M1 neurons are <b>broadly tuned</b> to direction; the movement is coded by the whole population. [MOB 20]",
      "Damage to the long motor tracts (e.g. middle cerebral artery stroke): weakness (paresis), paralysis (plegia), spasticity, <b>Babinski sign</b>. [MOB 16–17]"
    ]},
    { title: "Cerebellum & basal ganglia", points: [
      "<b>Cerebellum</b>: ~10% of brain volume but ~50% of its neurons. Damage → <b>ataxia</b> on the <b>same side</b> (intention tremor, “drunken” gait, decomposed movement). [MOB 22, 25]",
      "<b>Basal ganglia loop</b>: cortex → basal ganglia → <b>VL thalamus</b> → cortex. Helps select and start willed movements. [MOB 29]",
      "Simplified circuit: the <b>globus pallidus</b> inhibits VL. Cortex → putamen inhibits GP, releasing VL → movement. <b>Dopamine</b> from the <b>substantia nigra</b> helps this. [MOB 31]",
      "<b>Parkinson's</b>: substantia nigra dopamine neurons die → too little movement (bradykinesia, resting tremor, rigidity). Treated with <b>deep brain stimulation</b>. [MOB 32, 34, 36]",
      "<b>Huntington's</b> and subthalamic nucleus damage → too much movement (hyperkinetic). [MOB 30, 32]"
    ]}
  ],
  seal: [
    { q: "What do muscle spindles sense?", choices: ["Muscle force", "Muscle length/stretch", "Pain", "Joint temperature"], answer: 1 },
    { q: "The knee-jerk stretch reflex is…", choices: ["Monosynaptic", "Controlled by the cerebellum", "Carried by Ib axons", "A crossed extensor reflex"], answer: 0 },
    { q: "Which pathway controls voluntary movement of the hands?", choices: ["Ventromedial", "Lateral (corticospinal)", "Vestibulospinal", "Spinothalamic"], answer: 1 },
    { q: "Parkinson's disease is caused by loss of dopamine neurons in the…", choices: ["Cerebellum", "Substantia nigra", "M1", "Ventral horn"], answer: 1 },
    { q: "A motor unit is…", choices: ["All neurons for one muscle", "One alpha motor neuron + all the fibers it controls", "One muscle fiber", "A spindle and its Ia axon"], answer: 1 }
  ],
  questions: [
    { id: "m-c01", tier: "cantrip", src: "MOA 18", q: "One alpha motor neuron plus all the muscle fibers it controls is a motor ____.", accept: ["unit"], explain: "The smallest unit of muscle the CNS can control." },
    { id: "m-c02", tier: "cantrip", src: "MOA 15", q: "Alpha motor neurons are in the ____ horn of the spinal cord.", accept: ["ventral", "anterior"], explain: "The dorsal horn is sensory." },
    { id: "m-c03", tier: "cantrip", src: "MOA 28", q: "Golgi tendon organs sense muscle ____.", accept: ["force", "tension"], explain: "Spindles sense length; GTOs sense force (group Ib)." },
    { id: "m-c04", tier: "cantrip", src: "MOA 32", q: "Muscle spindles send signals on group ____ sensory axons.", accept: ["ia", "1a"], explain: "Ia = spindle; Ib = Golgi tendon organ." },
    { id: "m-c05", tier: "cantrip", src: "MOA 38", q: "____ motor neurons control the intrafusal fibers of the muscle spindle.", accept: ["gamma", "γ"], explain: "They keep the spindle sensitive during contraction." },
    { id: "m-c06", tier: "cantrip", src: "MOA 23", q: "Increasing force by activating more motor units is called ____.", accept: ["recruitment"], explain: "The other way is a higher firing rate." },
    { id: "m-c07", tier: "cantrip", src: "MOA 37", q: "Relaxing the opposing muscle during a reflex is called reciprocal ____.", accept: ["inhibition"], explain: "Done by an inhibitory interneuron." },
    { id: "m-c08", tier: "cantrip", src: "MOB 13", q: "Primary motor cortex (M1) is Brodmann area ____.", accept: ["4", "four"], explain: "Area 6 (SMA and premotor) does planning." },
    { id: "m-c09", tier: "cantrip", src: "MOB 10", q: "The corticospinal tract is also called the ____ tract.", accept: ["pyramidal"], explain: "It crosses at the medullary pyramids." },
    { id: "m-c10", tier: "cantrip", src: "MOB 25", q: "Poor coordination on the same side as a cerebellar lesion is called ____.", accept: ["ataxia"], explain: "Ataxia is the main sign of cerebellar disease." },
    { id: "m-c11", tier: "cantrip", src: "MOB 34", q: "Parkinson's disease kills dopamine neurons in the substantia ____.", accept: ["nigra"], explain: "Loss of dopamine → less movement." },
    { id: "m-c12", tier: "cantrip", src: "MOB 17", q: "Toes fanning upward when the sole is stroked, a sign of corticospinal damage, is the ____ sign.", accept: ["babinski", "babinski's"], explain: "The Babinski sign." }
  ]
});
