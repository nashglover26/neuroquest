// Hub 8: Chemical Control
// Source: CC = "Chemical Control (Nov 11 2026)"
window.HUBS = window.HUBS || [];
window.HUBS.push({
  id: "chem", num: 8, name: "Chemical Control", topic: "Chemical Control", rune: "⚗️", color: "#6fd3b8",
  sources: { CC: "Chemical Control lecture (Nov 11)" },
  grimoire: [
    { title: "Diffuse modulatory systems", points: [
      "Four main modulators: <b>NE, dopamine, ACh, serotonin</b>. Most come from small brainstem nuclei with hugely branching axons, act on <b>metabotropic</b> receptors, and are <b>slow</b> (seconds to minutes). [CC 7–8]",
      "The same modulator can excite some cells and inhibit others, depending on the receptor. [CC 13–14]",
      "<b>ACh</b>: <b>basal nucleus of Meynert</b> → cortex, hippocampus, amygdala (one of the first areas lost in <b>Alzheimer's</b>). PMT → thalamus. ACh switches the thalamus from pacemaker to spiking mode. Blocking it (atropine) → slow-wave EEG. [CC 15–16, 12]",
      "<b>NE</b>: <b>locus coeruleus</b> (pons) → almost everywhere. Fires most to <b>novel/unexpected</b> things and during attention; quiet in sleep. [CC 17–18]",
      "<b>Cocaine and amphetamine</b> block <b>reuptake</b> of NE and DA. [CC 19]",
      "<b>Serotonin (5-HT)</b>: <b>raphe nuclei</b>. Rostral ones → most of the brain; caudal ones (medulla) → spinal cord to modulate pain. Active in waking, least in sleep. Involved in mood: <b>Prozac</b> is an <b>SSRI</b>. [CC 20–21]",
      "<b>LSD / psilocin</b> act at <b>5-HT2A</b> receptors. <b>MDMA</b> reverses the serotonin transporter (<b>SERT</b>), dumping 5-HT into the cleft; long-term use lowers SERT. [CC 22, 24]",
      "<b>Dopamine</b>: <b>substantia nigra</b> → striatum (movement; lost in Parkinson's). <b>VTA</b> → frontal cortex and <b>nucleus accumbens</b> (<b>reward</b>). [CC 25]",
      "Rats will self-stimulate the VTA until they starve. Natural rewards and addictive drugs all <b>raise DA release in the nucleus accumbens</b>, so drugs hijack the reward system. [CC 26–28]"
    ]},
    { title: "Hypothalamus & pituitary", points: [
      "Tiny hypothalamus lesions can wreck temperature, weight, blood pressure and sleep (unlike thalamus lesions). [CC 30]",
      "<b>Magnocellular</b> PVZ neurons release <b>oxytocin</b> and <b>vasopressin</b> (ADH) straight into the blood at the <b>posterior pituitary</b>. [CC 32]",
      "<b>Voles</b>: monogamous <b>prairie voles</b> have more oxytocin receptors (females, nucleus accumbens/mPFC) and vasopressin receptors (males, <b>ventral pallidum</b>) than montane voles. Adding vasopressin receptors to montane voles made them monogamous. [CC 33–35]",
      "Human love and bonding light up reward areas rich in oxytocin/vasopressin receptors; V1aR gene variants are linked to pair-bonding. [CC 36–38]",
      "<b>Parvocellular</b> PVZ neurons release hypophysiotropic hormones into the <b>portal</b> blood to control the <b>anterior pituitary</b> (FSH, LH, TSH, ACTH, GH, prolactin). [CC 39]",
      "<b>HPA axis</b>: stress → hypothalamus releases <b>CRH</b> → anterior pituitary releases <b>ACTH</b> → <b>adrenal cortex</b> releases <b>cortisol</b>. Cortisol feeds back (via the hippocampus) to shut off CRH. [CC 41]",
      "Chronic stress: too much cortisol damages the <b>hippocampus</b> → weaker feedback → even more cortisol (vicious cycle; smaller hippocampus in PTSD). [CC 42–43]"
    ]},
    { title: "Autonomic nervous system", points: [
      "ANS controls <b>glands, smooth and cardiac muscle</b>, mostly through the hypothalamus. Its lower motor neurons are in <b>ganglia outside the CNS</b> (somatic motor neurons are inside the CNS, controlling skeletal muscle). [CC 45, 49]",
      "<b>Sympathetic</b> = fight or flight: dilates pupils, raises heart rate. <b>Parasympathetic</b> = rest and digest: constricts pupils, slows heart (vagus nerve, ACh). Both are always active, in balance. [CC 47–48]",
      "Sweat glands get <b>only sympathetic</b> input; tear glands get <b>only parasympathetic</b>. [CC 46]",
      "<b>Sympathetic</b>: preganglionic cells in <b>thoracic/lumbar</b> lateral horns; ganglia in the <b>sympathetic chain</b>; postganglionic transmitter = <b>NE</b>. [CC 50]",
      "<b>Parasympathetic</b>: preganglionic cells in the <b>brainstem and sacral</b> cord; ganglia <b>near the target organs</b>; postganglionic transmitter = <b>ACh</b>. All <b>preganglionic</b> neurons use <b>ACh</b>. [CC 50]",
      "Preganglionic axons are myelinated; postganglionic axons are not. [CC 50]"
    ]}
  ],
  seal: [
    { q: "Which nucleus is the main source of norepinephrine?", choices: ["Raphe nuclei", "Locus coeruleus", "VTA", "Basal nucleus of Meynert"], answer: 1 },
    { q: "Addictive drugs and natural rewards both increase dopamine release in the…", choices: ["Cerebellum", "Nucleus accumbens", "Locus coeruleus", "Posterior pituitary"], answer: 1 },
    { q: "In the HPA axis, which gland releases cortisol?", choices: ["Anterior pituitary", "Hypothalamus", "Adrenal cortex", "Posterior pituitary"], answer: 2 },
    { q: "The postganglionic transmitter of the SYMPATHETIC system is mostly…", choices: ["ACh", "NE", "Dopamine", "Serotonin"], answer: 1 },
    { q: "Oxytocin and vasopressin are released into the blood from the…", choices: ["Anterior pituitary", "Posterior pituitary", "Adrenal medulla", "Thalamus"], answer: 1 }
  ],
  questions: [
    { id: "cc-c01", tier: "cantrip", src: "CC 17", q: "Norepinephrine comes mainly from the locus ____ in the pons.", accept: ["coeruleus", "ceruleus"], explain: "“Blue spot.” Most active with novel stimuli." },
    { id: "cc-c02", tier: "cantrip", src: "CC 20", q: "Serotonin neurons are in the ____ nuclei.", accept: ["raphe"], explain: "Rostral raphe → brain; caudal raphe → spinal cord." },
    { id: "cc-c03", tier: "cantrip", src: "CC 15", q: "The cholinergic basal nucleus of ____ degenerates early in Alzheimer's.", accept: ["meynert"], explain: "It projects widely to cortex, hippocampus and amygdala." },
    { id: "cc-c04", tier: "cantrip", src: "CC 25", q: "The dopamine reward pathway runs from the VTA to the nucleus ____.", accept: ["accumbens"], explain: "Addictive drugs raise DA here." },
    { id: "cc-c05", tier: "cantrip", src: "CC 21", q: "Prozac works by blocking serotonin ____.", accept: ["reuptake", "re-uptake"], explain: "It's an SSRI (selective serotonin reuptake inhibitor)." },
    { id: "cc-c06", tier: "cantrip", src: "CC 24", q: "MDMA reverses the serotonin transporter, abbreviated ____.", accept: ["sert"], explain: "That pushes 5-HT into the synaptic cleft." },
    { id: "cc-c07", tier: "cantrip", src: "CC 32", q: "Vasopressin is also called ____ hormone (ADH).", accept: ["antidiuretic"], explain: "It's involved in bonding and blood volume." },
    { id: "cc-c08", tier: "cantrip", src: "CC 41", q: "In the HPA axis, the hypothalamus releases ____ (corticotropin releasing hormone).", accept: ["crh"], explain: "CRH → ACTH → cortisol." },
    { id: "cc-c09", tier: "cantrip", src: "CC 41", q: "The anterior pituitary releases ____, which tells the adrenal cortex to make cortisol.", accept: ["acth", "adrenocorticotropic hormone"], explain: "ACTH = adrenocorticotropic hormone." },
    { id: "cc-c10", tier: "cantrip", src: "CC 33", q: "The monogamous vole species is the ____ vole.", accept: ["prairie"], explain: "Montane voles don't pair-bond." },
    { id: "cc-c11", tier: "cantrip", src: "CC 46", q: "Sweat glands receive input only from the ____ division.", accept: ["sympathetic"], explain: "Tear glands get only parasympathetic input." },
    { id: "cc-c12", tier: "cantrip", src: "CC 50", q: "All autonomic preganglionic neurons release the transmitter ____.", accept: ["acetylcholine", "ach"], explain: "Postganglionic: NE (sympathetic) or ACh (parasympathetic)." }
  ]
});
