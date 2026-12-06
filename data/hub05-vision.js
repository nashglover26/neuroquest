// Hub 5: Vision
// Sources: VA = "Vision 1 (Oct 15)", VB = "Vision 2 (Oct 20)", VC = "Vision 3 (Oct 22)"
window.HUBS = window.HUBS || [];
window.HUBS.push({
  id: "vision", num: 5, name: "Vision", topic: "Vision", rune: "👁️", color: "#b49cff",
  sources: { VA: "Vision 1 (Oct 15)", VB: "Vision 2 (Oct 20)", VC: "Vision 3 (Oct 22)", PF: "Past final exams" },
  grimoire: [
    { title: "The eye & focusing", points: [
      "Main pathway: retina → optic nerve → <b>optic chiasm</b> → optic tract → <b>LGN</b> (thalamus) → optic radiation → <b>V1</b>. [VA 9, 13]",
      "Most bending of light (refraction) happens at the <b>cornea</b>, because the biggest jump in refractive index is between air and cornea. [VA 23]",
      "The <b>lens</b> does <b>accommodation</b>. Near object: round lens, <b>ciliary muscle contracted</b>, zonule fibers loose. Far object: flat lens, ciliary muscle relaxed, fibers tight. [VA 24–26]",
      "<b>Myopia</b> (nearsighted): eye too long, image in front of the retina → fix with a <b>concave</b> lens. <b>Hyperopia</b>: eye too short → <b>convex</b> lens. [VA 27]",
      "<b>Fovea</b>: highest cone density, no blood vessels, inner layers pushed aside → best acuity. The <b>optic disk</b> (blind spot) is on the nasal retina. [VA 17, 58; VB 7, 9]"
    ]},
    { title: "Photoreceptors & phototransduction", points: [
      "Light passes through the whole retina and hits photoreceptors <b>last</b>. Only <b>ganglion cells fire action potentials</b>; the rest use graded potentials. [VA 32]",
      "<b>Rods</b>: very sensitive, dim (<b>scotopic</b>) light, one type, no color. <b>Cones</b>: bright (<b>photopic</b>) light, <b>3 types</b> (S/M/L = blue/green/red) → color. ~92 million rods, ~5 million cones. [VA 33, 39, 60]",
      "In the dark, cGMP holds Na⁺/Ca²⁺ channels open (<b>dark current</b>), so photoreceptors rest around <b>−30 mV</b>. [VA 36]",
      "Light → <b>rhodopsin</b> (opsin + retinal, a GPCR) → <b>transducin</b> → <b>cGMP phosphodiesterase</b> → less cGMP → channels close → photoreceptor <b>hyperpolarizes</b>. [VA 37–38]",
      "<b>Light = hyperpolarization = less glutamate released.</b> [VB 14]",
      "Adaptation: low Ca²⁺ un-blocks <b>guanylyl cyclase</b>, so more cGMP is made and Vm recovers. Afterimages come from this. [VA 42–45]",
      "Color blindness: missing or abnormal cones. Most often red/green, in ~8% of males (X-linked). [VA 40]"
    ]},
    { title: "Retinal circuits", points: [
      "<b>OFF bipolar</b>: <b>ionotropic</b> glutamate receptors → hyperpolarizes in light (keeps the sign). <b>ON bipolar</b>: <b>metabotropic</b> glutamate receptors → depolarizes in light (flips the sign). [VB 14–16]",
      "<b>Horizontal cells</b> create <b>lateral inhibition</b> → <b>center–surround</b> receptive fields. Light in the surround always has the opposite effect of light in the center. [VB 18–20]",
      "Ganglion cells follow their bipolar (ON → ON, OFF → OFF) but fire spikes. Their output codes <b>contrast</b>, not raw brightness (brightness induction, Hermann grid). [VB 21, 31–34]",
      "Ganglion types: <b>magno (M)</b> ~5%, big receptive fields, <b>no color</b>. <b>Parvo (P)</b> ~90%, small receptive fields, <b>red/green</b>. <b>NonM-nonP</b> ~5%, <b>blue/yellow</b>. [VB 27–29]"
    ]},
    { title: "Visual fields, LGN & optic radiation", points: [
      "At the chiasm, axons from the <b>nasal retina cross</b>; temporal retina stays on the same side (<b>partial decussation</b>). Each LGN and V1 sees the <b>opposite visual field</b>. [VA 54–56]",
      "LGN layers: <b>1–2 magno</b>, <b>3–6 parvo</b>, <b>konio</b> between layers. Eyes stay separate in different layers. Only ~20% of LGN input comes from the eyes. [VB 40–41]",
      "The LGN may filter what reaches cortex (<b>attention</b>, change blindness) and switches to burst mode in <b>sleep</b>. [VB 42–44]",
      "Optic radiation damage: <b>parietal</b> axons → blind in the <b>lower</b> opposite field; <b>temporal</b> axons (Meyer's loop) → blind in the <b>upper</b> opposite field. [VB 45–46, VC 3]"
    ]},
    { title: "V1 and beyond", points: [
      "<b>V1</b> = striate cortex = area 17. LGN input lands in <b>layer 4C</b> (center–surround, one eye). V1 is <b>retinotopic</b> and gives the fovea extra space. [VC 5–9]",
      "<b>Ocular dominance columns</b>: eye inputs stay separate in 4C, then mix in other layers → <b>binocular</b> cells → <b>stereopsis</b> (depth from parallax). [VC 11–16]",
      "<b>Orientation selectivity</b>: built from lined-up center–surround inputs; arranged in <b>orientation columns</b>. Basis of the tilt aftereffect. [VC 17–24]",
      "<b>Direction selectivity</b> → motion perception (waterfall illusion / motion aftereffect). [VC 26–28]",
      "<b>Cytochrome oxidase blobs</b> (layers 2–3) combine parvo + konio color information. [VC 29–30]",
      "<b>Dorsal stream</b> (to parietal) = “where/how”, mostly magno, e.g. <b>MT/V5</b> (motion; damage → <b>akinetopsia</b>). <b>Ventral stream</b> (to temporal) = “what”, e.g. <b>IT</b> and the <b>FFA</b> (faces; damage → <b>prosopagnosia</b>). [VC 32–44]",
      "<b>Blindsight</b>: responding to things you can't consciously see. <b>Charles Bonnet</b>: hallucinations you know aren't real. <b>Anton syndrome</b>: denying you're blind. [VC 48–50]"

    ]},
    { title: "Attention & consciousness", points: [
      "This topic is tested on the final as <b>Attention & Consciousness</b> (about 6 of every 100 questions), so it lives here with vision. <span class=\"src\">[past finals]</span>",
      "<b>Attention</b> makes you better at detecting a dim stimulus when you know where it will appear. You can shift attention <b>covertly</b>, without moving your eyes. <span class=\"src\">[past finals]</span>",
      "In <b>V4</b>, if a good and a bad stimulus are both in a neuron's receptive field, the response to the pair goes up when you attend the good one. The <b>LGN</b> may also help shift attention around the visual field. <span class=\"src\">[past finals]</span>",
      "<b>Hemispatial neglect</b>: ignoring the left half of the world even though vision and acuity are normal. It usually comes from damage to the <b>right posterior parietal cortex</b>. <span class=\"src\">[past finals]</span>",
      "<b>Binocular rivalry</b> (a face to one eye, a house to the other) is useful because what you perceive switches while the input stays the same. Face areas respond more when you're seeing the face. <span class=\"src\">[past finals]</span>",
      "A <b>neural correlate of consciousness</b> is brain activity that tracks what you're aware of. The past finals point to the <b>posterior parietal cortex</b> as the best candidate. <span class=\"src\">[past finals]</span>",
      "The <b>hard problem</b>: why activity in one place feels like sound and in another feels like sight, or why a bite feels painful instead of pleasant. <span class=\"src\">[past finals]</span>",
      "The <b>default mode network</b> is active when you're remembering the past or imagining the future, not when doing an outside task. It counts as a system because its areas' activity is <b>synchronized</b> over time. <span class=\"src\">[past finals]</span>"
    ]}
  ],
  seal: [
    { q: "What happens to a photoreceptor when light hits it?", choices: ["It depolarizes and releases more glutamate", "It hyperpolarizes and releases less glutamate", "It fires an action potential", "Nothing until a ganglion cell fires"], answer: 1 },
    { q: "Which retinal cells fire action potentials?", choices: ["Rods", "Bipolar cells", "Horizontal cells", "Ganglion cells"], answer: 3 },
    { q: "Axons from which part of the retina cross at the optic chiasm?", choices: ["Temporal retina", "Nasal retina", "Fovea only", "All of them"], answer: 1 },
    { q: "Where does LGN input arrive in V1?", choices: ["Layer 1", "Layer 2/3 blobs", "Layer 4C", "Layer 6 only"], answer: 2 },
    { q: "Damage to area MT (V5) causes…", choices: ["Prosopagnosia", "Akinetopsia (motion blindness)", "Color blindness", "Myopia"], answer: 1 }
  ],
  questions: [
    { id: "v-c01", tier: "cantrip", src: "VA 23", q: "Most of the eye's refraction happens at the ____.", accept: ["cornea"], explain: "The air-to-cornea boundary has the biggest change in refractive index." },
    { id: "v-c02", tier: "cantrip", src: "VA 24", q: "Changing the lens shape to focus near vs. far is called ____.", accept: ["accommodation"], explain: "Near = round lens, ciliary muscle contracted." },
    { id: "v-c03", tier: "cantrip", src: "VA 27", q: "Nearsightedness (eye too long) is called ____.", accept: ["myopia"], explain: "Corrected with a concave lens." },
    { id: "v-c04", tier: "cantrip", src: "VA 38", q: "The G-protein in photoreceptors is called ____.", accept: ["transducin"], explain: "Transducin activates cGMP phosphodiesterase." },
    { id: "v-c05", tier: "cantrip", src: "VA 37", q: "The rod photopigment is ____.", accept: ["rhodopsin"], explain: "Opsin + retinal." },
    { id: "v-c06", tier: "cantrip", src: "VA 33", q: "Rods work best in dim, or ____, light.", accept: ["scotopic"], explain: "Cones work in bright (photopic) light." },
    { id: "v-c07", tier: "cantrip", src: "VB 18", q: "Lateral inhibition in the outer retina is carried out by ____ cells.", accept: ["horizontal"], explain: "Horizontal cells create the receptive field surround." },
    { id: "v-c08", tier: "cantrip", src: "VB 16", q: "ON bipolar cells use ____ glutamate receptors (G-protein coupled).", accept: ["metabotropic"], explain: "OFF bipolars use ionotropic receptors." },
    { id: "v-c09", tier: "cantrip", src: "VB 41", q: "In the LGN, layers 1 and 2 are the ____ layers.", accept: ["magno", "magnocellular", "m"], explain: "Layers 3–6 are parvo; konio are between layers." },
    { id: "v-c10", tier: "cantrip", src: "VC 5", q: "Primary visual cortex is also called ____ cortex (area 17).", accept: ["striate"], explain: "V1 = striate cortex = area 17." },
    { id: "v-c11", tier: "cantrip", src: "VC 14", q: "Depth perception from combining the two eyes is called ____.", accept: ["stereopsis"], explain: "Based on parallax and binocular V1 cells." },
    { id: "v-c12", tier: "cantrip", src: "VC 40", q: "Face blindness is called ____.", accept: ["prosopagnosia"], explain: "Linked to ventral-stream face areas like the FFA." }
  ]
});
