// Hub 10: Rhythms, Sleep & Mental Illness
// Sources: RS = "Rhythms & Sleep (Dec 1)", MI = "Mental Illness lecture", TA = "TA Recitation: Memory II & Sleep"
window.HUBS = window.HUBS || [];
window.HUBS.push({
  id: "sleepmind", num: 10, name: "Sleep & Mental Illness", topic: "Rhythms, Sleep & Mental Illness", rune: "🌙", color: "#8fa8ff",
  sources: { RS: "Rhythms & Sleep (Dec 1)", MI: "Mental Illness lecture", TA: "TA Recitation: Memory II & Sleep" },
  grimoire: [
    { title: "EEG & brain rhythms", points: [
      "EEG = voltage between scalp electrodes. It comes mostly from <b>postsynaptic currents in pyramidal cell dendrites</b>, and needs <b>thousands of neurons active together</b>. [RS 3–5]",
      "<b>Synchronized</b> activity → <b>large amplitude, low frequency</b> EEG (relaxed or sleeping). <b>Desynchronized</b> → <b>small amplitude, high frequency</b> (alert, and also <b>REM</b>). [RS 6–7]",
      "Rhythms come from (1) <b>pacemaker</b> neurons, mainly in the <b>thalamus</b> (“the conductor”), and (2) <b>oscillator circuits</b> with inhibitory feedback. [RS 8–9]"
    ]},
    { title: "Seizures & epilepsy", points: [
      "A <b>seizure</b> = abnormal <b>synchronized</b> activity (a symptom). <b>Epilepsy</b> = <b>recurrent</b> seizures (the disease). 60–70% start in the <b>temporal lobe</b>. Causes: trauma, tumors, genes, <b>withdrawal from depressants</b> (alcohol, barbiturates). [RS 11–12]",
      "<b>Generalized</b> seizures involve both hemispheres and you lose consciousness: <b>tonic-clonic</b> (stiffening, then jerking; thalamus drives cortex) and <b>absence</b> (brief staring spells, no motor areas). Sudden onset and offset. [RS 13–16]",
      "<b>Focal</b> seizures start in one area and spread slowly (gradual onset); may start with an <b>aura</b>. [RS 17; TA 29]",
      "Treatment shifts the <b>excitation/inhibition balance</b>: block Na⁺/Ca²⁺ channels or glutamate receptors, boost GABA, <b>ketogenic diet</b>, surgery, deep brain stimulation. [RS 18; TA 31]"
    ]},
    { title: "Sleep stages", points: [
      "Sleep = a <b>rapidly reversible</b> loss of consciousness (coma and anesthesia aren't sleep). <b>All animals sleep</b>; dolphins can sleep one hemisphere at a time. [RS 19–20]",
      "<b>NREM</b> (slow-wave sleep) ≈ <b>75%</b>: deeper stages have slower waves, some muscle tone, parasympathetic up, snapshot-like dreams. [RS 22; TA 33]",
      "<b>REM</b> ≈ <b>25%</b>: EEG looks awake (“<b>paradoxical sleep</b>”), rapid eye movements, <b>atonia</b> (big muscles paralyzed), vivid story dreams, sympathetic up. [RS 23; TA 33]",
      "A night has <b>5–7 cycles</b>. NREM is deepest early; <b>REM gets longer toward morning</b>. [RS 24; TA 34]",
      "No sleep → rats die in weeks; humans get hallucinations and memory problems (Randy Gardner, 11 days). <b>Fatal familial insomnia</b> = a prion disease that kills thalamus neurons. [RS 25–29]",
      "Sleep helps memory: hippocampal <b>place cells replay</b> the day's sequence during slow-wave sleep. The <b>glymphatic system</b> clears waste (like β-amyloid) mostly during sleep. [RS 31–39]"
    ]},
    { title: "What controls sleep", points: [
      "<b>Reticular activating system</b> (brainstem): stimulate it → awake EEG; lesion it → coma. [RS 41]",
      "Wake-promoting modulators: <b>ACh, NE, 5-HT</b>, histamine, <b>hypocretin/orexin</b>. GABA neurons in the <b>preoptic area</b> promote sleep. [RS 42; TA 41]",
      "<b>Adenosine</b> (from ATP use) builds up while you're awake → <b>sleep pressure</b>. <b>Caffeine blocks adenosine receptors</b>, but adenosine keeps building. [RS 43–44]",
      "Light → retina → <b>SCN</b> → inhibits the <b>pineal gland</b>. In the dark the pineal releases <b>melatonin</b> (peaks ~4 am). Melatonin sets the <b>timing</b> of sleep. [RS 45; TA 44]",
      "REM: more ACh and glutamate, less NE and 5-HT; higher visual areas are active while dreaming. Losing only REM causes <b>REM rebound</b>. [RS 49–50; TA 45]",
      "<b>Narcolepsy</b>: REM sleep attacks, <b>cataplexy</b> (sudden atonia from strong emotion), sleep paralysis. Caused by loss of <b>hypocretin (orexin)</b> neurons in the lateral hypothalamus. <b>REM sleep behavior disorder</b> = no atonia, so people act out dreams (often older men; linked to Parkinson's). [RS 54–57; TA 46–47]"
    ]},
    { title: "Mental illness", points: [
      "<b>Anxiety disorders</b> (most common; lifetime ~29%). Involve the <b>amygdala</b> and HPA axis; chronic <b>cortisol</b> harms the <b>hippocampus</b>. Treated with <b>benzodiazepines</b> (boost GABA-A Cl⁻ flow, fast), SSRIs and CBT (slow). [MI]",
      "<b>Major depression</b>: low mood ≥2 weeks. <b>Monoamine hypothesis</b>: too little NE/5-HT. <b>Reserpine</b> (blocks VMAT) can cause symptoms; <b>MAOIs, tricyclics, SSRIs</b> raise NE/5-HT (take weeks). [MI]",
      "<b>Ketamine</b> (NMDA blocker) works within <b>hours</b> for hard-to-treat depression → <b>glutamate hypothesis</b>. Other treatments: ECT, <b>TMS</b> of left dorsolateral PFC, DBS. [MI]",
      "<b>Bipolar disorder</b>: swings between depression and <b>mania</b>. Treated with <b>lithium</b>. [MI]",
      "<b>Schizophrenia</b>: hallucinations, delusions, disordered thought; onset in young adults, more in males; ~50% concordance in identical twins. Bigger ventricles, less gray matter, hypoactive <b>prefrontal cortex</b>. [MI]",
      "<b>Dopamine hypothesis</b>: <b>D2 blockers</b> are effective antipsychotics; amphetamine can cause psychosis. <b>Glutamate hypothesis</b>: <b>PCP and ketamine</b> (NMDA blockers) cause schizophrenia-like symptoms. [MI]"
    ]}
  ],
  seal: [
    { q: "A large-amplitude, low-frequency EEG means neurons are firing…", choices: ["Desynchronized (alert)", "Synchronized (relaxed or asleep)", "Only in REM", "Not at all"], answer: 1 },
    { q: "Which sleep stage has an awake-looking EEG and muscle atonia?", choices: ["NREM stage 1", "Deep slow-wave sleep", "REM", "Absence seizure"], answer: 2 },
    { q: "Caffeine keeps you awake by blocking receptors for…", choices: ["Melatonin", "Adenosine", "GABA", "Orexin"], answer: 1 },
    { q: "Narcolepsy is caused by loss of neurons that make…", choices: ["Melatonin", "Dopamine", "Hypocretin (orexin)", "Serotonin"], answer: 2 },
    { q: "Ketamine relieves depression quickly. What does it block?", choices: ["Serotonin reuptake", "NMDA receptors", "D2 receptors", "MAO"], answer: 1 }
  ],
  questions: [
    { id: "sm-c01", tier: "cantrip", src: "RS 23", q: "REM sleep is also called ____ sleep because the EEG looks awake.", accept: ["paradoxical"], explain: "Brain active, body paralyzed (atonia)." },
    { id: "sm-c02", tier: "cantrip", src: "RS 11", q: "Recurrent seizures are diagnosed as ____.", accept: ["epilepsy"], explain: "Seizure = symptom; epilepsy = disease." },
    { id: "sm-c03", tier: "cantrip", src: "RS 8", q: "The brain structure that acts as the main rhythm “conductor” (pacemaker) for cortex is the ____.", accept: ["thalamus"], explain: "Thalamic neurons fire rhythmically and synchronize cortex." },
    { id: "sm-c04", tier: "cantrip", src: "RS 43", q: "The sleep-promoting molecule made from broken-down ATP is ____.", accept: ["adenosine"], explain: "It builds up while awake = sleep pressure." },
    { id: "sm-c05", tier: "cantrip", src: "RS 45", q: "In the dark, the pineal gland releases ____.", accept: ["melatonin"], explain: "Peaks around 4 am; sets sleep timing." },
    { id: "sm-c06", tier: "cantrip", src: "RS 57", q: "Sudden muscle paralysis triggered by strong emotion, seen in narcolepsy, is called ____.", accept: ["cataplexy"], explain: "REM atonia breaking into waking life." },
    { id: "sm-c07", tier: "cantrip", src: "RS 37", q: "The ____ system clears waste from the brain during sleep.", accept: ["glymphatic"], explain: "Glia + lymphatic. Clears β-amyloid." },
    { id: "sm-c08", tier: "cantrip", src: "RS 22", q: "About ____% of sleep is NREM (slow-wave) sleep.", accept: ["75", "75%"], explain: "REM ≈ 25%." },
    { id: "sm-c09", tier: "cantrip", src: "RS 16", q: "A generalized seizure that looks like a brief staring spell is an ____ seizure.", accept: ["absence"], explain: "Non-motor; thalamus in burst mode." },
    { id: "sm-c10", tier: "cantrip", src: "MI", q: "The mood stabilizer used to treat bipolar disorder is ____.", accept: ["lithium", "li"], explain: "Bipolar = swings between depression and mania." },
    { id: "sm-c11", tier: "cantrip", src: "MI", q: "Antipsychotics for schizophrenia work by blocking D____ dopamine receptors.", accept: ["2", "d2"], explain: "Evidence for the dopamine hypothesis." },
    { id: "sm-c12", tier: "cantrip", src: "RS 41", q: "Lesioning the reticular ____ system in the brainstem causes coma.", accept: ["activating"], explain: "Stimulating it switches EEG to an awake pattern." },
    { id: "sm-s01", tier: "spell", src: "RS 7", q: "Which EEG would you expect from someone solving a hard math problem?", choices: ["Large amplitude, low frequency", "Small amplitude, high frequency", "Flat line", "Spike-and-wave"], answer: 1, explain: "Alert brain = desynchronized activity." },
    { id: "sm-s02", tier: "spell", src: "RS 4", q: "The EEG signal mostly comes from…", choices: ["Action potentials in axons", "Postsynaptic currents in pyramidal cell dendrites", "Glial cells", "Blood flow"], answer: 1, explain: "Thousands of synchronized dendritic currents add up." },
    { id: "sm-s03", tier: "spell", src: "RS 24", q: "When in the night do you get the most REM sleep?", choices: ["First hour", "Middle of the night only", "Last third of the night", "It's equal all night"], answer: 2, explain: "Deep NREM comes early; REM periods lengthen toward morning." },
    { id: "sm-s04", tier: "spell", src: "RS 44", q: "Why do you crash hard when caffeine wears off?", choices: ["Caffeine destroys adenosine receptors", "Adenosine kept building up while its receptors were blocked", "Caffeine releases melatonin", "Caffeine lowers orexin"], answer: 1, explain: "Caffeine blocks the receptors but doesn't stop adenosine production." },
    { id: "sm-s05", tier: "spell", src: "RS 12", q: "Where do most seizures start?", choices: ["Occipital lobe", "Temporal lobe", "Cerebellum", "Spinal cord"], answer: 1, explain: "60–70% are temporal (like H.M.'s)." },
    { id: "sm-s06", tier: "spell", src: "RS 14", q: "In a tonic-clonic seizure, which structure drives wide areas of both hemispheres at once?", choices: ["Thalamus", "Cerebellum", "Hippocampus", "Pineal gland"], answer: 0, explain: "Cortex over-excites the thalamus, which drives the cortex in sync." },
    { id: "sm-s07", tier: "spell", src: "RS 18", q: "Which would make a good anticonvulsant?", choices: ["A drug that blocks GABA-A receptors", "A drug that blocks voltage-gated Na⁺ channels", "A drug that boosts glutamate release", "A drug that blocks K⁺ channels"], answer: 1, explain: "Anticonvulsants reduce excitation or increase inhibition." },
    { id: "sm-s08", tier: "spell", src: "RS 55", q: "A man punches the air and shouts while dreaming. Which disorder fits best?", choices: ["Narcolepsy", "REM sleep behavior disorder", "Absence seizure", "Fatal familial insomnia"], answer: 1, explain: "Loss of REM atonia; often older men and linked to Parkinson's." },
    { id: "sm-s09", tier: "spell", src: "RS 32", q: "During slow-wave sleep, hippocampal place cells…", choices: ["Are silent", "Replay the day's firing sequence, much faster", "Turn into grid cells", "Only fire in REM"], answer: 1, explain: "Replay is thought to help consolidate memories." },
    { id: "sm-s10", tier: "spell", src: "MI", q: "Reserpine can cause depression-like symptoms. How?", choices: ["It blocks VMAT, so less NE/5-HT is packed into vesicles", "It blocks serotonin reuptake", "It blocks NMDA receptors", "It boosts dopamine"], answer: 0, explain: "Evidence for the monoamine hypothesis." },
    { id: "sm-s11", tier: "spell", src: "MI", q: "SSRIs raise serotonin within hours, but mood usually improves only after…", choices: ["Minutes", "Several weeks", "One year", "Never"], answer: 1, explain: "The delay suggests slower plastic changes are what really help." },
    { id: "sm-s12", tier: "spell", src: "MI", q: "PCP and ketamine cause schizophrenia-like symptoms in healthy people. This supports the…", choices: ["Dopamine hypothesis", "Glutamate (NMDA) hypothesis", "Monoamine hypothesis of depression", "Adenosine hypothesis"], answer: 1, explain: "Both block NMDA receptors." },
    { id: "sm-s13", tier: "spell", src: "MI", q: "Benzodiazepines reduce anxiety by…", choices: ["Blocking serotonin reuptake", "Increasing Cl⁻ flow through GABA-A receptors", "Blocking D2 receptors", "Blocking adenosine receptors"], answer: 1, explain: "They boost GABA's inhibitory effect; fast-acting." },
    { id: "sm-s14", tier: "spell", src: "MI", q: "Which brain finding is typical in schizophrenia?", choices: ["Enlarged ventricles and a hypoactive prefrontal cortex", "A bigger hippocampus", "Extra gray matter", "Overactive cerebellum only"], answer: 0, explain: "Also gray matter loss over time." }
  ]
});
