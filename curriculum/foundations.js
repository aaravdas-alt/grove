'use strict';

const foundationLessons = [
  {
    id: 'question-and-argument', title: 'What gives a claim its force?', before: [],
    objective: 'Turn a disagreement into a question and reconstruct an argument someone could actually defend.',
    problem: 'Your school is considering a blanket phone ban. Everyone agrees that phones can distract. Why do they still disagree about the ban?',
    initial: 'Write your first answer and your best reason for it. Name one fact that, if it changed, might change your view.',
    sections: [
      ['What philosophy asks', 'Whether phones interrupt class is an empirical question: observation can help answer it. Whether schools may restrict students’ choices to protect attention asks about reasons, rights, and authority. The second question depends on facts, but even shared facts can leave it open.'],
      ['Socrates and the examined life', 'In Plato’s Apology, Socrates describes questioning Athenians who seemed wise. His practice tests whether someone can give a coherent account of what they claim to know. He can expose tension between commitments without having a complete theory to offer in return. Philosophical questioning often begins in this gap.'],
      ['Reconstruct the reasoning', 'A conclusion is the claim being supported. Premises are the claims doing the supporting. Look for the smallest bridge that makes the reasoning intelligible. “Phones distract, so ban them” jumps from an observation to a policy. Supplying a bridge makes it possible to disagree about that jump without disputing the observation.']
    ],
    argument: {
      premises: ['Blanket bans reduce classroom disruption.', 'Schools may adopt a proportionate restriction when it is needed to protect learning.', 'A blanket ban is a proportionate and necessary restriction in this school.'],
      assumption: 'The last premise requires evidence about workable, less restrictive measures and the relevant costs.',
      conclusion: 'This school may adopt a blanket phone ban.'
    },
    example: 'Suppose a school can reduce the same disruption by collecting phones only during exams. The first premise could remain true while the evidence for necessity weakens. Whether the alternative protects learning equally is a question to investigate.',
    objection: 'The reconstructed argument can be made tidy by putting the whole disagreement inside a premise.',
    response: 'That is a good reason to identify the load-bearing claim. A charitable reconstruction turns that claim into a target for evidence or argument. Adding a premise cannot make it true.',
    checks: {
      recognition: ['Which sentence gives a reason rather than a verdict?', ['The ban is justified.', 'This is the verdict the reconstruction supports.'], ['A ban would reduce disruptions.', 'This supplies a consideration in support of the verdict.', true], ['Should the school adopt the ban?', 'This asks for an argument.']],
      application: ['A city proposes closing a road to reduce collisions. Which addition supplies the missing normative bridge?', ['The road has two lanes.', 'This fact alone gives no rule for choosing a policy.'], ['The city should close this road.', 'This repeats the verdict.'], ['A city may close a road when a proportionate closure prevents serious harm.', 'This explains how a fact about safety could support a policy.', true]]
    },
    writing: 'Reconstruct a real disagreement about a rule. Give two premises, a conclusion, and one hidden assumption. Then describe a change that would weaken your reasoning while leaving one premise true.',
    review: { comprehension: ['I distinguished the claim to prove from the reasons that support it.'], evaluation: ['My change targets a specific premise or assumption and I explained why the conclusion is less secure.'] },
    model: 'A library visitor argues for a quiet floor because readers need an uninterrupted place and the building has other floors for group work. That assumes distributing the spaces this way is fair. If the only accessible worktables were on the quiet floor, the same need for silence would give a weaker reason for the proposed rule.',
    revisit: 'Return to your initial answer. Which part did your reason actually establish? In Deduction, you will test whether premises can be true while a conclusion is false.',
    sources: [['apology', 'Read the inquiry around 21b–23b. Identify one conclusion Socrates draws about his own wisdom.'], ['argument', 'Read the introduction and the section on arguments as products.']]
  },
  {
    id: 'deduction', title: 'Can the premises be true and the conclusion false?', before: ['question-and-argument'],
    objective: 'Distinguish validity from soundness and test an inference with a counterexample.',
    problem: 'A coach says every captain has a team badge. Riley has a team badge. Must Riley be a captain?',
    initial: 'Write whether the reasoning forces the conclusion. Describe what a counterexample would have to look like.',
    sections: [
      ['A guarantee and a separate burden', 'A deductive argument is valid if there is no possible case in which all its premises are true and its conclusion is false. It is sound if it is valid and its premises are actually true. A valid argument can therefore give no good reason to accept its conclusion when a premise is false. A true conclusion can also occur at the end of an invalid argument.'],
      ['The direction of an implication', 'If every captain has a badge, being captain is sufficient for being badged, while being badged is necessary for being captain. Moving from captain to badge is permitted. Moving from badge to captain needs a new premise that excludes badges for other people. The invalid move is sometimes called affirming the consequent.'],
      ['A method that travels', 'Replace the content while keeping the form. If something is a square, it has four sides. This shape has four sides. Therefore, it is a square. A nonsquare rectangle makes both premises true and the conclusion false. A substitution like this lets you diagnose the reasoning even if you already know Riley happens to be captain.']
    ],
    argument: {
      premises: ['If someone captains the team, they have a badge.', 'Riley has a badge.'],
      assumption: 'Only captains have badges. The two stated premises do not give us this converse.',
      conclusion: 'The coach claims that Riley is captain. The conclusion does not follow from the stated premises.'
    },
    example: 'Try the negative direction. Every captain has a badge and Dana has no badge. If Dana were captain, Dana would have a badge. That contradicts the second premise, so Dana cannot be captain if both premises hold.',
    objection: 'Maybe in this school nobody else has badges. Then the coach knows that Riley is captain.',
    response: 'That information can repair the argument by supplying the converse. Separate the quality of an inference as stated from the quality of a stronger argument the speaker could have offered.',
    checks: {
      recognition: ['What shows a deductive argument is invalid?', ['A case with true premises and a false conclusion.', 'This defeats the claimed guarantee.', true], ['A case with a false premise.', 'This could show unsoundness when the premise is actually false.'], ['A conclusion you find doubtful.', 'Doubt about the conclusion alone misses the relation between the claims.']],
      application: ['Every paid account gets a receipt. Lee got no receipt. Which verdict follows if both premises are true?', ['Lee may or may not have a paid account.', 'A paid account without a receipt would contradict the first premise.'], ['Lee has no paid account.', 'The premises exclude a paid account without a receipt.', true], ['Nobody at all has a paid account.', 'The premises concern Lee’s case only.']]
    },
    writing: 'Someone argues that a file was altered because every altered file triggers an alert and this file triggered one. Construct a counterexample and repair the argument by making the needed extra premise explicit.',
    review: { comprehension: ['My counterexample keeps both premises true and makes the conclusion false.'], evaluation: ['I tested the new premise separately and gave a reason it might be false.'] },
    model: 'A routine rescan triggers the alert for a file nobody altered. This defeats validity. The added premise is that an alert on this system only occurs after an alteration. With that premise the verdict follows, but the rescan is evidence against accepting that premise.',
    revisit: 'Would it have been enough to check that Riley happened to be captain? Next, consider arguments that aim to make a conclusion plausible without guaranteeing it.',
    sources: [['argument', 'Follow the discussion of deductive and inductive standards.'], ['fallacies', 'Compare formal errors with context-dependent failures of reasoning.']]
  },
  {
    id: 'induction', title: 'When does a sample support a generalization?', before: ['deduction'],
    objective: 'Judge whether observations support a prediction and identify sampling and causal errors.',
    problem: 'Nine of ten students asked at a sports practice say school should start earlier. What can the survey establish about the whole school?',
    initial: 'Write the broadest conclusion you would accept and the extra information that would matter most to you.',
    sections: [
      ['Evidence can be strong without being conclusive', 'Inductive reasoning goes beyond what was observed. A reliable thermometer working across many conditions is evidence that it will work tomorrow, even though failure remains possible. Judge this evidence by how much it favors the prediction and what could make the next case different.'],
      ['Hasty generalization', 'At practice the sample may overrepresent students who already arrange their day around sports. Asking more students at that practice reduces some uncertainty about that group but can leave the selection problem untouched. Sample size and representativeness answer different questions.'],
      ['A cause needs comparison', 'Suppose attendance rose after a start-time change. The timing is relevant, but a bus timetable also changed that week. The two hypotheses suggest observations that could separate them: look at routes that changed and routes that did not, or compare otherwise similar schools. A common source of error is treating a sequence as sufficient evidence of cause.']
    ],
    argument: {
      premises: ['Nine of ten respondents at practice favor the earlier time.', 'Preferences are likely shaped by travel, work, and after-school schedules.'],
      assumption: 'A school-wide inference would require the respondents to reflect those differences adequately.',
      conclusion: 'The responses support a claim about these respondents. They give weak evidence for a school-wide majority.'
    },
    example: 'A software update is tested only on the newest phones. A thousand successful runs may be strong evidence about those devices and weak evidence about older ones. Choose one plausible difference between devices and explain how to sample it.',
    objection: 'Every sample leaves someone out. Demanding a perfect sample before drawing any conclusion makes learning impossible.',
    response: 'Match the strength of the claim to the design. A narrowly described pilot can guide a larger study. If the decision is costly or difficult to reverse, better comparisons may be worth collecting first.',
    checks: {
      recognition: ['Which claim uses induction?', ['All three tablets in the box are charged, so tablet 2 is charged.', 'Tablet 2 is included in the premise, so the claim follows deductively.'], ['Ten batches passed, so the next batch will probably pass.', 'The next batch extends the pattern beyond the observations.', true], ['At least one batch passed, since batch 7 passed.', 'The stated observation guarantees the conclusion.']],
      application: ['A game club wants to know if all students prefer its new schedule. What best addresses selection bias?', ['Poll a varied sample that includes club members and nonmembers.', 'This reaches groups the first sample may have excluded.', true], ['Ask the same club members a second time.', 'Repetition can test stability within that group without broadening it.'], ['Report the result to more decimal places.', 'Precision in reporting cannot repair unrepresentative selection.']]
    },
    writing: 'A school says a new app improved homework completion because submissions rose after rollout. Explain why the evidence is inductive, propose a rival cause, and design one comparison that would help distinguish them.',
    review: { comprehension: ['I distinguished the observed timing from the causal conclusion.'], evaluation: ['I said what result would favor each explanation in my proposed comparison.'] },
    model: 'Perhaps teachers started giving in-class reminders at the same time. Compare otherwise similar classes using the same reminder policy but introducing the app at different times. A rise only after app adoption favors the app explanation. Similar rises before adoption support investigating reminders.',
    revisit: 'What evidence would make your initial conclusion stronger? Later, Hume asks how past observations can justify drawing any conclusions about unobserved cases.',
    sources: [['hume', 'In Section IV, compare relations of ideas and matters of fact.'], ['induction', 'Read the introductory examples and distinguish enumerative inference from a deduction.']]
  },
  {
    id: 'skeptical-alternatives', title: 'What would count as a reason to doubt?', before: ['induction'],
    objective: 'Distinguish ordinary uncertainty, a skeptical challenge to justification, and the denial of a claim.',
    problem: 'You hear a familiar voice in a recording. If a good imitation can sound identical, what additional evidence would matter?',
    initial: 'State what you think you know from hearing the voice, then name an alternative explanation.',
    sections: [
      ['A challenge to entitlement', 'A skeptical challenge can grant that a claim is true and still ask whether the evidence entitles us to assert that we know it. Evidence that fits an alternative may leave the original claim reasonable, especially when the alternative lacks independent support. Comparing those possibilities is different from simply denying the original claim.'],
      ['Two uses of doubt', 'Ancient Pyrrhonian skeptics describe suspending judgment when competing considerations are evenly balanced. Descartes uses doubt as a method at the start of the Meditations: he sets aside beliefs vulnerable to doubt to see whether he can find a secure starting point. The aim of the exercise affects the standard used. Everyday investigation can tolerate more uncertainty.'],
      ['Doubts come with different costs', 'The possibility of a careless misreading often has a cheap check: inspect the original record. A skeptical scenario designed to reproduce every possible experience resists checks that rely on experience. A philosopher has to say why being unable to exclude that stronger scenario should alter ordinary knowledge claims.']
    ],
    argument: {
      premises: ['The recording alone sounds the same under the original-voice and imitation hypotheses.', 'Evidence that equally fits two hypotheses cannot by itself discriminate between them.'],
      assumption: 'Other evidence about the source of the recording is currently unavailable.',
      conclusion: 'The sound alone does not settle which of these two explanations is correct.'
    },
    example: 'A friend sends a timestamped original from their device. That helps answer an ordinary imitation challenge. It may leave a radical scenario untouched if the scenario says every apparent check is itself simulated.',
    objection: 'If any scenario consistent with the evidence defeats knowledge, almost no everyday claims survive.',
    response: 'One reply limits scrutiny to alternatives relevant to a context, such as a plausible imitation in a disputed recording. Another requires a reason that favors ordinary perception over the radical alternative. Those replies use different standards, which will matter when we examine skeptical closure.',
    checks: {
      recognition: ['Which is a skeptical challenge to justification?', ['The speaker did not record the message.', 'That makes a claim about what happened.'], ['Even if they recorded it, what rules out an imitation?', 'This asks whether the evidence is adequate.', true], ['The message is hard to hear.', 'This reports a difficulty without yet raising the justification question.']],
      application: ['Two thermometers disagree. Which check targets the ordinary alternative that one battery is failing?', ['Ask whether measurement is possible in a simulated world.', 'That raises a separate and much broader problem.'], ['Compare the readings with a third calibrated instrument.', 'This gives independent evidence about the local failure.', true], ['Average the two readings.', 'The average masks the disagreement without discriminating between its causes.']]
    },
    writing: 'Give an ordinary and a radical doubt about the same experience. Suggest an evidential check for the first. Explain why it may leave the second untouched and whether that should matter in this situation.',
    review: { comprehension: ['I explained what claim is challenged and how the two alternatives differ.'], evaluation: ['I justified the standard I used and said what it costs to demand more.'] },
    model: 'For a perceived train arrival, a mirrored reflection is an ordinary alternative. Looking from another angle can disconfirm it. If a radical simulation reproduces every angle, the same check cannot distinguish it. For deciding when to board, evidence against the reflection can matter even if simulation remains open.',
    revisit: 'How much doubt survives after the independent checks you can imagine? Follow the knowledge path to ask whether true and justified belief can still be lucky.',
    sources: [['descartes', 'First Meditation, from unreliable senses to the dream and deceiver scenarios.'], ['skepticism', 'Read the section on the varieties of skepticism.']]
  }
];
