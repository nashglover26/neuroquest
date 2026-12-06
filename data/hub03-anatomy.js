// Hub 3: Neuroanatomy
// Sources: ANA = "Neuroanatomy I & II (2026)" lecture, CH7 = "Chap 7 Selected Content" (what you are/aren't responsible for)
window.HUBS = window.HUBS || [];
window.HUBS.push({
  id: "anatomy", num: 3, name: "Neuroanatomy", topic: "Neuroanatomy", rune: "🗺️", color: "#9bd27a",
  sources: { ANA: "Neuroanatomy I & II lecture", CH7: "Chap 7 Selected Content" },
  grimoire: [
    { title: "Directions & planes", points: [
      "<b>Anterior/posterior</b>, <b>rostral</b> (toward the nose) / <b>caudal</b> (toward the tail), <b>dorsal</b> (top/back) / <b>ventral</b> (bottom/belly), <b>medial</b> (toward the midline) / <b>lateral</b> (away from it). [ANA 11]",
      "<b>Ipsilateral</b> = same side; <b>contralateral</b> = opposite side. <b>Decussation</b> = axons crossing the midline. [ANA 11]",
      "In humans the neuraxis <b>bends</b>, so “dorsal” on the brain points up but on the spinal cord points to the back. [ANA 12]",
      "Planes: <b>sagittal</b> (splits left/right), <b>horizontal</b> (top/bottom), <b>coronal</b> (front/back). <b>Transverse</b> = perpendicular to the neuraxis. [ANA 13]"
    ]},
    { title: "Coverings & fluid", points: [
      "Meninges from outside in: <b>dura mater</b> (thick) → subdural space (a “virtual” space; bleeding here = <b>subdural hematoma</b>) → <b>arachnoid</b> → <b>subarachnoid space</b> (filled with CSF) → pia. [ANA 15, 51]",
      "<b>Ventricles</b> come from the hollow center of the neural tube and hold CSF. All brain cells are born at the border of the ventricles. [ANA 24]"
    ]},
    { title: "Development", points: [
      "The <b>neural tube</b> forms the CNS. If the rostral end fails to close → <b>anencephaly</b>; if the caudal end fails → <b>spina bifida</b>. One known cause: low maternal <b>folate</b>. [ANA 17]",
      "Three primary vesicles: <b>forebrain (prosencephalon)</b>, <b>midbrain (mesencephalon)</b>, <b>hindbrain (rhombencephalon)</b>. [ANA 18]",
      "Forebrain → <b>diencephalon</b> (thalamus, hypothalamus) + <b>telencephalon</b> (cortex, basal ganglia). [ANA 19]",
      "Midbrain → <b>tectum</b> (roof, has the colliculi) + <b>tegmentum</b> (floor). Hindbrain → rostral (<b>cerebellum</b>, <b>pons</b>) + caudal (<b>medulla</b>). [ANA 19]",
      "Most neurons are born before birth (weeks 5 to month 5 of gestation). [ANA 25]",
      "<b>Adult neurogenesis</b> was shown with <b>BrdU</b> labeling. It happens near the ventricles: <b>hippocampus</b> and the <b>olfactory system</b>. Helped by exercise and learning; hurt by stress and aging. [ANA 26–28]"
    ]},
    { title: "Imaging & what's on the exam", points: [
      "<b>CT</b> = X-rays, structure. <b>MRI</b> = structure. <b>fMRI</b> = function, via <b>BOLD</b> (blood oxygen level). <b>PET</b> = radioactive tracer that binds specific molecules (e.g. tau in CTE and Alzheimer's). [ANA 46–47]",
      "Humans have a huge cortex (~1 m², 5 mm thick). Rats give lots of cortex to their whiskers. [ANA 8, 40]",
      "To find structures on a section, look for surface landmarks, the ventricles, white-matter bundles, then big nuclei. [ANA 29]",
      "You're responsible for the Chap 7 lateral, medial, ventral and dorsal brain surfaces and most cross sections. <b>Skipped</b>: autonomic nervous system, cranial nerves, blood supply, cross section 9. [CH7 1]"
    ]}
  ],
  seal: [
    { q: "Which plane splits the brain into left and right halves?", choices: ["Coronal", "Horizontal", "Sagittal", "Transverse"], answer: 2 },
    { q: "Failure of the CAUDAL neural tube to close causes…", choices: ["Anencephaly", "Spina bifida", "Hydrocephalus", "Meningitis"], answer: 1 },
    { q: "The thalamus and hypothalamus come from the…", choices: ["Telencephalon", "Diencephalon", "Mesencephalon", "Rhombencephalon"], answer: 1 },
    { q: "Which space is filled with cerebrospinal fluid?", choices: ["Subdural space", "Subarachnoid space", "Epidural space", "Inside the dura"], answer: 1 },
    { q: "Which method measures brain FUNCTION using blood oxygen (BOLD)?", choices: ["CT", "MRI", "fMRI", "Nissl stain"], answer: 2 }
  ],
  questions: [
    { id: "a-c01", tier: "cantrip", src: "ANA 11", q: "Axons crossing the midline is called ____.", accept: ["decussation"], explain: "E.g. pathways that decussate control the opposite side of the body." },
    { id: "a-c02", tier: "cantrip", src: "ANA 11", q: "Same side of the body = ipsilateral. Opposite side = ____.", accept: ["contralateral"], explain: "Ipsi = same, contra = opposite." },
    { id: "a-c03", tier: "cantrip", src: "ANA 11", q: "Toward the nose is rostral; toward the tail is ____.", accept: ["caudal"], explain: "Rostral (beak) vs. caudal (tail)." },
    { id: "a-c04", tier: "cantrip", src: "ANA 15", q: "The thick outermost layer of the meninges is the ____ mater.", accept: ["dura"], explain: "Dura → arachnoid → pia." },
    { id: "a-c05", tier: "cantrip", src: "ANA 17", q: "Failure of the rostral neural tube to close causes ____.", accept: ["anencephaly"], explain: "Caudal failure = spina bifida." },
    { id: "a-c06", tier: "cantrip", src: "ANA 18", q: "The hindbrain is also called the ____.", accept: ["rhombencephalon"], explain: "Prosencephalon (fore), mesencephalon (mid), rhombencephalon (hind)." },
    { id: "a-c07", tier: "cantrip", src: "ANA 19", q: "The roof of the midbrain, which contains the colliculi, is the ____.", accept: ["tectum"], explain: "Tectum = roof; tegmentum = floor." },
    { id: "a-c08", tier: "cantrip", src: "ANA 19", q: "The cerebellum and pons come from the rostral part of the ____.", accept: ["hindbrain", "rhombencephalon"], explain: "The caudal hindbrain becomes the medulla." },
    { id: "a-c09", tier: "cantrip", src: "ANA 27", q: "Besides the olfactory system, adult neurogenesis happens in the ____.", accept: ["hippocampus"], explain: "Both are next to the ventricles." },
    { id: "a-c10", tier: "cantrip", src: "ANA 26", q: "Adult neurogenesis in humans was shown by labeling dividing cells with ____.", accept: ["brdu", "bromodeoxyuridine"], explain: "BrdU replaces thymidine in new DNA." },
    { id: "a-c11", tier: "cantrip", src: "ANA 46", q: "fMRI measures activity using the ____ signal (blood oxygen level dependent).", accept: ["bold"], explain: "BOLD = blood oxygen level dependent." },
    { id: "a-c12", tier: "cantrip", src: "ANA 17", q: "A known cause of neural tube defects is a mother's lack of ____.", accept: ["folate", "folic acid"], explain: "Folate deficiency." }
  ]
});
