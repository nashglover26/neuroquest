// Hub 6: Somatosensation
// Sources: SSA = "Somatosensory 1 (2026)", SSB = "Somatosensory 2 (2026)"
window.HUBS = window.HUBS || [];
window.HUBS.push({
  id: "somato", num: 6, name: "Somatosensation", topic: "Somatosensation", rune: "✋", color: "#f28bb3",
  sources: { SSA: "Somatosensory 1", SSB: "Somatosensory 2" },
  grimoire: [
    { title: "Receptors in the skin", points: [
      "Exteroception = touch, temperature, pain. Proprioception = body position (muscles, joints). [SSA 2]",
      "<b>Merkel</b> and <b>Meissner</b>: shallow, <b>small</b> receptive fields, dense on hairless skin (fingertips, lips) → fine detail. <b>Pacinian</b> and <b>Ruffini</b>: deep, <b>large</b> receptive fields → vibration and stretch. [SSA 7]",
      "<b>Piezo1/2</b> are mechanically-gated cation channels (Patapoutian). Pressure widens the pore, cations rush in, and the cell depolarizes. [SSA 9–10]",
      "<b>Rapidly adapting</b> receptors respond to changes (on/off). <b>Slowly adapting</b> receptors keep firing during steady pressure. The Pacinian capsule makes it rapidly adapting and very sensitive to <b>vibration</b>. [SSA 12–14]",
      "Texture is felt through vibration as skin slides over a surface (corduroy vs. silk). [SSA 15–16]"
    ]},
    { title: "Acuity & maps", points: [
      "<b>Two-point discrimination</b> is ~20× better on the fingertip than the back: higher receptor density, smaller receptive fields, more cortical magnification. [SSA 17–18]",
      "Faster axons have a bigger diameter and thicker myelin (parallel processing). [SSA 22]",
      "<b>Dermatomes</b> = skin areas served by one spinal root. <b>Shingles</b>: herpes zoster hides in <b>dorsal root ganglia</b> and flares up in one dermatome. The face uses cranial nerve V (<b>trigeminal</b>). [SSA 23–25]",
      "<b>S1</b> has a <b>somatotopic</b> map (Penfield's homunculus) with extra space for hands and lips, and multiple maps in columns. [SSA 29–30]",
      "Maps are <b>plastic</b>: removing input or overusing fingers changes them. <b>Phantom limb</b>: after amputation, the face area takes over the hand area, so touching the face can be felt in the missing hand. <b>Mirror box therapy</b> can help. [SSA 33–39]"
    ]},
    { title: "Two pathways to the brain", points: [
      "<b>Dorsal column–medial lemniscus</b> (touch, vibration, limb position): dorsal root → dorsal column (<b>same side</b>) → dorsal column nuclei in the <b>medulla</b> → <b>crosses in the medulla</b> → medial lemniscus → <b>VP thalamus</b> → S1. [SSA 26]",
      "<b>Spinothalamic</b> (anterolateral; pain, temperature, itch): first synapse in the <b>spinal cord</b> at the entry level → <b>crosses right away in the spinal cord</b> → VP and intralaminar thalamus. [SSB 6, 15]",
      "<b>Posterior parietal cortex</b> (areas 5 and 7) puts the pieces together. Damage → <b>agnosia</b> (astereognosia = can't recognize objects by touch) or <b>hemi-neglect</b> of the opposite side. [SSB 3–4]"
    ]},
    { title: "Pain", points: [
      "Nociceptors: mechanical, thermal, chemical, polymodal. <b>TRPV1</b> = heat and capsaicin; <b>TRPM8</b> = cold and menthol; <b>TRPA1</b> = wasabi and inflammation (David Julius). [SSB 8]",
      "<b>Fast pain</b>: sharp and well localized. <b>Slow pain</b>: dull, aching, poorly localized. [SSB 10]",
      "<b>Hyperalgesia</b>: extra pain after damage. <b>Primary</b> = at the site; <b>secondary</b> = around it (axon reflex, substance P). [SSB 9]",
      "<b>Nav1.7</b> (gene <b>SCN9A</b>) amplifies the nociceptor signal. Loss of it → <b>congenital insensitivity to pain</b>. Nav1.8/1.9 carry the action potential. [SSB 12–14]",
      "Nociception ≠ pain: you can have one without the other (opiates; phantom limb and central pain). [SSB 21]",
      "Body's own opioids: <b>enkephalins</b>, <b>β-endorphin</b>, <b>dynorphins</b>. <b>μ-opioid receptors</b> in the PAG, medulla and dorsal horn regulate pain. The <b>descending pain pathway</b> switches on under extreme stress (Livingstone and the lion). [SSB 24–25]",
      "<b>Naloxone</b> blocks μ receptors. It reverses opioid overdose and blocks the placebo effect on pain. Fentanyl is ~100× as potent as morphine. [SSB 22, 26]"
    ]}
  ],
  seal: [
    { q: "Where does the dorsal column–medial lemniscus pathway cross the midline?", choices: ["Spinal cord, at entry", "Medulla", "Thalamus", "S1"], answer: 1 },
    { q: "Where does the spinothalamic (pain) pathway cross the midline?", choices: ["Spinal cord, right away", "Medulla", "Pons", "It never crosses"], answer: 0 },
    { q: "Which receptor has a large receptive field and is best for vibration?", choices: ["Merkel", "Meissner", "Pacinian", "Free nerve ending"], answer: 2 },
    { q: "Which channel responds to capsaicin and heat?", choices: ["TRPM8", "TRPV1", "Piezo2", "Nav1.7"], answer: 1 },
    { q: "Naloxone works by…", choices: ["Activating μ-opioid receptors", "Blocking μ-opioid receptors", "Blocking Nav1.7", "Activating TRPA1"], answer: 1 }
  ],
  questions: [
    { id: "ss-c01", tier: "cantrip", src: "SSA 7", q: "The deep, rapidly adapting skin receptor that's best for vibration is the ____ corpuscle.", accept: ["pacinian", "pacini"], explain: "Its onion-like capsule makes it rapidly adapting." },
    { id: "ss-c02", tier: "cantrip", src: "SSA 9", q: "The mechanically-gated channels discovered by Patapoutian are called ____ 1 and 2.", accept: ["piezo"], explain: "Piezo1/2 open with pressure and let cations in." },
    { id: "ss-c03", tier: "cantrip", src: "SSA 23", q: "The area of skin supplied by one spinal nerve root is a ____.", accept: ["dermatome"], explain: "Shingles flares up in one dermatome." },
    { id: "ss-c04", tier: "cantrip", src: "SSA 25", q: "Touch from the face travels in cranial nerve V, the ____ nerve.", accept: ["trigeminal"], explain: "Cranial nerve V." },
    { id: "ss-c05", tier: "cantrip", src: "SSA 26", q: "Touch information reaches cortex through the ____ posterior (VP) nucleus of the thalamus.", accept: ["ventral"], explain: "VP thalamus → S1." },
    { id: "ss-c06", tier: "cantrip", src: "SSA 34", q: "Feeling sensations in a missing body part is called a ____ limb.", accept: ["phantom"], explain: "Caused by neighboring cortex taking over the missing limb's area." },
    { id: "ss-c07", tier: "cantrip", src: "SSB 8", q: "The receptor activated by menthol and cold is TRP____.", accept: ["m8", "trpm8"], explain: "TRPV1 = heat/capsaicin, TRPA1 = wasabi." },
    { id: "ss-c08", tier: "cantrip", src: "SSB 14", q: "Mutations in the sodium channel Nav____ cause congenital insensitivity to pain.", accept: ["1.7"], explain: "The gene is SCN9A." },
    { id: "ss-c09", tier: "cantrip", src: "SSB 9", q: "Increased pain sensitivity after tissue damage is called ____.", accept: ["hyperalgesia"], explain: "Primary (at the site) vs. secondary (around it)." },
    { id: "ss-c10", tier: "cantrip", src: "SSB 26", q: "The drug that blocks μ-opioid receptors and reverses overdoses is ____.", accept: ["naloxone", "narcan"], explain: "It also blocks the placebo effect on pain." },
    { id: "ss-c11", tier: "cantrip", src: "SSB 3", q: "Ignoring one whole side of the body and world after parietal damage is called hemi-____.", accept: ["neglect"], explain: "It's the side opposite the lesion." },
    { id: "ss-c12", tier: "cantrip", src: "SSB 24", q: "The opioid receptor most important for pain control is the ____ receptor.", accept: ["mu", "μ", "u", "mu opioid"], explain: "μ (mu) receptors in the PAG, medulla and dorsal horn." }
  ]
});
