// Hub 4: Audition
// Sources: AUA = "Audition 1 (Oct 8)", AUB = "Audition 2 (Oct 13)"
window.HUBS = window.HUBS || [];
window.HUBS.push({
  id: "audition", num: 4, name: "Audition", topic: "Audition", rune: "👂", color: "#7ec8e3",
  sources: { AUA: "Audition 1 (Oct 8)", AUB: "Audition 2 (Oct 13)" },
  grimoire: [
    { title: "Sound basics", points: [
      "<b>Intensity</b> (amplitude, in dB) → heard as <b>loudness</b>. <b>Frequency</b> (Hz) → heard as <b>pitch</b>. <b>Timbre</b> = the mix of harmonics on top of the fundamental. [AUA 13–14, 17]",
      "The dB scale is logarithmic: <b>+10 dB = 10× the intensity</b> (sounds about twice as loud). Hearing damage depends on intensity. [AUA 15]",
      "Pathway: cochlea (hair cells) → brainstem (cochlear nuclei, superior olive) → inferior colliculus (midbrain) → <b>MGN</b> (thalamus) → <b>A1</b>. [AUA 21]"
    ]},
    { title: "Outer, middle & inner ear", points: [
      "<b>Pinna</b> funnels sound and helps with locating it. The <b>tympanic membrane</b> (eardrum) moves with air pressure. [AUA 24]",
      "Ossicles: <b>malleus → incus → stapes</b>. The stapes pushes on the <b>oval window</b>. Without the ossicles, ~99.9% of sound energy would bounce off the fluid-filled cochlea. [AUA 25–27]",
      "<b>Attenuation reflex</b>: loud sounds (>70 dB) contract the <b>stapedius</b> muscle in both ears, stiffening the ossicles to protect the ear. [AUA 28]",
      "Cochlea: 3 chambers. <b>Scala vestibuli</b> and <b>scala tympani</b> hold <b>perilymph</b> (low K⁺, high Na⁺). <b>Scala media</b> holds <b>endolymph</b> (very <b>high K⁺</b>). [AUA 31–32]",
      "Oval window pushes in → fluid moves → <b>round window</b> bulges out. [AUA 34]"
    ]},
    { title: "Basilar membrane & hair cells", points: [
      "The basilar membrane is <b>narrow and stiff at the base</b> (responds to <b>high</b> frequencies) and <b>wide and floppy at the apex</b> (<b>low</b> frequencies). [AUA 36]",
      "<b>Tonotopy</b> = frequency is mapped by place along the basilar membrane. The cochlea is a frequency analyzer. [AUA 37]",
      "The <b>organ of Corti</b> sits on the basilar membrane: 1 row of <b>inner hair cells</b> (~4,000), 3 rows of <b>outer hair cells</b> (~12,000). [AUA 41]",
      "Hair cells are <b>not neurons</b>. They release <b>glutamate</b> onto <b>spiral ganglion</b> neurites. [AUA 42]",
      "Bending stereocilia pulls <b>tip links</b>, which open <b>mechanically-gated K⁺ channels</b>. Because endolymph is high in K⁺, <b>K⁺ flows IN and depolarizes</b> the cell. Bending the other way hyperpolarizes it. [AUA 45–49]",
      "~95% of spiral ganglion neurites contact <b>inner</b> hair cells, which carry the sound information. [AUA 52]",
      "<b>Outer hair cells</b> are the <b>cochlear amplifier</b>: the motor protein <b>prestin</b> shortens and lengthens them, boosting basilar membrane movement ~100×. This also makes <b>otoacoustic emissions</b>, used to test newborn hearing. [AUA 53–58]"
    ]},
    { title: "Coding intensity, location & frequency", points: [
      "Louder sound → bigger vibrations, more hair cells active, higher firing rates. [AUB 13]",
      "From the <b>superior olive</b> upward, neurons get input from <b>both ears</b>. [AUB 15]",
      "<b>High frequencies</b> (>1.5 kHz): the head casts a sound shadow → <b>interaural intensity difference</b>, coded in the <b>LSO</b> (lateral superior olive). [AUB 16, 21]",
      "<b>Low frequencies</b>: sound bends around the head → <b>interaural time difference</b>, coded by <b>coincidence detectors</b> in the <b>MSO</b> (medial superior olive). [AUB 17, 20]",
      "<b>Elevation</b> comes from how the pinna shapes different frequencies (spectral shaping). [AUB 22]",
      "Frequency codes: <b>tonotopy</b> (which place is active) and <b>phase locking</b> (spike timing; the <b>volley principle</b> pools several neurons). Very low (<200 Hz): phase locking only. Very high: tonotopy only. [AUB 24–31]"
    ]},
    { title: "Cortex & hearing loss", points: [
      "<b>A1</b> is on the superior temporal gyrus, below the Sylvian fissure, and is tonotopic. Ventral areas = “<b>what</b>” (temporal); dorsal areas = “<b>where</b>” (parietal). [AUB 28, 35–39]",
      "<b>Wernicke's area</b> stores the sounds of words. Damage → <b>Wernicke's aphasia</b>: fluent but meaningless speech, poor comprehension. [AUB 40–41]",
      "Most acquired hearing loss is hair cell damage (e.g. broken tip links). <b>Tinnitus</b> = hearing sound with no stimulus. [AUB 46–47]",
      "<b>Cochlear implants</b> skip damaged hair cells and stimulate the auditory nerve at different places, using tonotopy. [AUB 50–51]"
    ]}
  ],
  seal: [
    { q: "Where on the basilar membrane do HIGH frequencies cause the most vibration?", choices: ["Apex (wide, floppy)", "Base (narrow, stiff)", "Middle only", "The round window"], answer: 1 },
    { q: "When stereocilia bend toward the tallest one, the hair cell depolarizes because…", choices: ["Na⁺ flows in from perilymph", "K⁺ flows in from endolymph", "Cl⁻ flows out", "Ca²⁺ is pumped out"], answer: 1 },
    { q: "Which structure uses interaural TIME differences for low-frequency sounds?", choices: ["LSO", "MSO", "MGN", "A1"], answer: 1 },
    { q: "What do outer hair cells mainly do?", choices: ["Send most signals to the brain", "Amplify basilar membrane motion", "Detect head rotation", "Make endolymph"], answer: 1 },
    { q: "Which middle ear bone pushes on the oval window?", choices: ["Malleus", "Incus", "Stapes", "Pinna"], answer: 2 }
  ],
  questions: [
    { id: "au-c01", tier: "cantrip", src: "AUA 25", q: "The three ossicles are the malleus, incus, and ____.", accept: ["stapes"], explain: "The stapes pushes on the oval window." },
    { id: "au-c02", tier: "cantrip", src: "AUA 14", q: "The perceived quality of sound frequency is called ____.", accept: ["pitch"], explain: "Frequency → pitch; intensity → loudness." },
    { id: "au-c03", tier: "cantrip", src: "AUA 32", q: "The scala media is filled with ____, which is very high in K⁺.", accept: ["endolymph"], explain: "Perilymph (scala vestibuli and tympani) is low K⁺." },
    { id: "au-c04", tier: "cantrip", src: "AUA 37", q: "Mapping sound frequency by place along the basilar membrane is called ____.", accept: ["tonotopy", "tonotopic", "tonotopic map"], explain: "The cochlea acts as a frequency analyzer." },
    { id: "au-c05", tier: "cantrip", src: "AUA 53", q: "The motor protein that makes outer hair cells change length is ____.", accept: ["prestin"], explain: "Prestin powers the cochlear amplifier." },
    { id: "au-c06", tier: "cantrip", src: "AUA 28", q: "Loud sounds trigger the attenuation reflex by contracting the ____ muscle.", accept: ["stapedius"], explain: "Also the tensor tympani in some situations." },
    { id: "au-c07", tier: "cantrip", src: "AUA 45", q: "Stereocilia are connected at their tips by ____ links.", accept: ["tip"], explain: "Tip links pull open mechanically-gated K⁺ channels." },
    { id: "au-c08", tier: "cantrip", src: "AUA 42", q: "Hair cells release the neurotransmitter ____ onto spiral ganglion neurites.", accept: ["glutamate", "glu"], explain: "Hair cells are epithelial cells, not neurons." },
    { id: "au-c09", tier: "cantrip", src: "AUA 21", q: "The thalamic relay for hearing is the ____ geniculate nucleus.", accept: ["medial", "mgn"], explain: "MGN → A1. (The LGN is for vision.)" },
    { id: "au-c10", tier: "cantrip", src: "AUB 21", q: "Interaural intensity differences are coded in the ____ superior olive.", accept: ["lateral", "lso"], explain: "LSO = intensity (high freq.); MSO = timing (low freq.)." },
    { id: "au-c11", tier: "cantrip", src: "AUB 30", q: "Several phase-locked neurons together signaling frequency is the ____ principle.", accept: ["volley"], explain: "The volley principle." },
    { id: "au-c12", tier: "cantrip", src: "AUB 41", q: "Fluent speech with poor comprehension after a lesion in the superior temporal lobe is ____'s aphasia.", accept: ["wernicke", "wernickes", "wernicke's"], explain: "Wernicke's area stores the sounds of words." }
  ]
});
