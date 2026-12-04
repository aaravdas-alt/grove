'use strict';

const knowledgeLessons = [
  {
    id: 'epistemic-luck', title: 'When is a true belief lucky?', before: ['skeptical-alternatives'],
    objective: 'Explain a Gettier-style challenge and compare two repairs to the traditional analysis of knowledge.',
    problem: 'A reliable-looking station clock stopped exactly twelve hours ago. At 8:10 you look at it and conclude correctly that it is 8:10. What did you learn by looking?',
    initial: 'Decide whether you know the time and say which feature of the case most affects your verdict.',
    sections: [
      ['The analysis under pressure', 'A familiar analysis says that you know a proposition if you believe it, it is true, and you are justified in believing it. Each condition seems to exclude a different failure: guessing a view you do not hold, believing an error, or getting the right answer by a bare guess. The question is whether these jointly suffice.'],
      ['Gettier’s challenge', 'In 1963 Edmund Gettier gave short counterexamples in which someone has evidence for a false premise, validly infers a further claim, and happens to get that further claim right through an independent fact. In his job example, evidence points to one candidate getting the job and having ten coins. The person who gets the job is someone else who also has ten coins. The conclusion about the successful applicant is true for a different reason than the one supporting it.'],
      ['Two ways to reduce luck', 'One repair excludes knowledge through essential false premises. That helps with the mistaken job prediction. A safety approach instead asks whether the person could easily have formed a false belief by the same method in nearby circumstances. A stopped clock read a minute earlier gives the wrong time. The approaches can come apart in misleading environments even when the believer never explicitly reasons from a false premise.']
    ],
    argument: {
      premises: ['The clock reader believes the correct time and appears to have ordinary evidence for it.', 'The clock reading matches the time by coincidence.'],
      assumption: 'Ordinary justification can be present in the case even though the clock is malfunctioning.',
      conclusion: 'If the reader lacks knowledge, justified true belief alone is insufficient.'
    },
    example: 'A hiker looks at the only real barn on a road full of convincing barn facades. She makes a true perceptual judgment. Ask whether the belief uses a false premise and whether an easily made mistake makes her actual belief unsafe.',
    objection: 'An externalist can deny that the broken clock provides justification in the first place.',
    response: 'This challenges one premise rather than accepting the counterexample unchanged. It gives the externalist work to do: explain how the fact that a source fails, even when the reader has no evidence of failure, changes the reader’s status. Cases such as the real barn test whether the account also handles environmental luck.',
    checks: {
      recognition: ['What is the Gettier challenge supposed to establish?', ['Truth is irrelevant to knowledge.', 'The examples specifically require a true belief.'], ['Any false belief can turn into knowledge.', 'The inferred claim must actually be true and other conditions are at issue.'], ['Justification, truth, and belief can coexist with knowledge-defeating luck.', 'The usual conditions are present but their combination appears insufficient.', true]],
      application: ['A sensor reports a pressure surge by mistake just as a real surge occurs. What investigation most directly tests luck?', ['Ask whether the sensor tracks pressure in nearby cases.', 'This tests whether the match was stable or accidental.', true], ['Ask how strongly the operator believed the reading.', 'Confidence does not explain how the reading tracked the pressure.'], ['Confirm a surge actually occurred and stop.', 'That checks truth while leaving the method’s connection unexplained.']]
    },
    writing: 'Invent a case with justified true belief and a coincidental connection to the truth. Explain whether a false-premise condition and a safety condition would give the same result.',
    review: { comprehension: ['I showed separately what makes the claim true and what made the person believe it.'], evaluation: ['I tested both repairs against the same case and explained any disputed assumption.'] },
    model: 'A campus app usually shows live occupancy. Today it quietly displays yesterday’s data. A reader correctly believes a room is empty because it was empty at both times. A false-premise view can cite the false assumption that the data are live. Safety asks whether nearby changes in today’s occupancy would have produced the same report and a false belief.',
    revisit: 'Would better evidence about the clock repair your belief? Next, consider whether every inference from something known must itself produce knowledge.',
    sources: [['gettier', 'Read both cases and identify which fact makes each conclusion true.'], ['analysis', 'Read the sections on Gettier cases and the no-false-lemmas condition.']]
  },
  {
    id: 'skeptical-closure', title: 'Does knowledge survive a valid inference?', before: ['epistemic-luck', 'skeptical-alternatives'],
    objective: 'Reconstruct a closure-based skeptical argument and compare its two main points of resistance.',
    problem: 'If you know that you are reading a page, and that entails you are not merely having this experience in a simulation with no page, must you know you are not in that simulation?',
    initial: 'Write which claim feels more secure: knowing you are reading a page or knowing you are not in the proposed simulation.',
    sections: [
      ['Closure under competent deduction', 'A common closure principle says that if you know a claim and come to believe a consequence by competently deducing it from what you know while retaining the original knowledge, you can know the consequence. The conditions matter: nobody is credited with knowing consequences they never considered.'],
      ['The skeptical use', 'Choose the ordinary claim so it is incompatible with the radical hypothesis. If ordinary knowledge extends through competent deduction, knowing that claim would put you in a position to know the hypothesis is false. The skeptic says your experience cannot secure that latter knowledge because it would seem the same in either situation. Deductive reasoning then pushes the doubt back to the ordinary claim.'],
      ['Two resistance points', 'A Moorean reply starts from the greater credibility of the ordinary claim and uses closure in the opposite direction. A relevant-alternatives approach asks why knowledge of the ordinary claim should require ruling out such a remote possibility. Some variants reject closure, while contextualist accounts can retain closure within a fixed context by explaining why mentioning the hypothesis changes standards.']
    ],
    argument: {
      premises: ['If I know I am reading a physical page and competently draw the entailment, I can know that the relevant no-page simulation is false.', 'According to the skeptic, I cannot know that the no-page simulation is false.'],
      assumption: 'The skeptic and the ordinary claim use the same standard for knowing, and the deduction can be competently performed.',
      conclusion: 'By modus tollens, I do not know that I am reading a physical page.'
    },
    example: 'A guide says they know the animal in a pen is a zebra. If it is a zebra, it is not a cleverly painted mule. The guide might respond differently at a well-vetted zoo and at a venue notorious for hoaxes. Is the difference best explained by evidence, conversational standards, or a limit to closure?',
    objection: 'Using closure in the opposite direction seems to beg the question. The skeptic is asking how we ever got ordinary knowledge.',
    response: 'The Moorean can claim that the skeptical premise is less credible than an ordinary knowledge claim, even before a complete account of perception is available. This gives a comparative defense of a starting point. A skeptic may ask for a positive theory that explains why that trust is warranted.',
    checks: {
      recognition: ['What follows from the two stated skeptical premises?', ['I do not know the ordinary claim.', 'The argument denies the antecedent by denying the consequent of the conditional.', true], ['The simulation hypothesis is true.', 'Lack of knowledge that a claim is false does not establish its truth.'], ['Every valid deduction starts from knowledge.', 'Closure applies only when the agent already knows suitable premises.']],
      application: ['Someone accepts closure and says, “I know it is a zebra, so I know it is not a painted mule.” Which response is this?', ['A denial that zoology can help.', 'The claim does not address that question.'], ['A Moorean reversal using the ordinary claim.', 'The speaker accepts the conditional and asserts its antecedent.', true], ['A rejection of closure.', 'The inference relies on closure.']]
    },
    writing: 'Write a skeptical closure argument about a real source of information and reconstruct a Moorean reply. Identify exactly which premise your own verdict contests or defends.',
    review: { comprehension: ['My skeptical alternative is incompatible with the ordinary claim and I used closure correctly.'], evaluation: ['I compared the evidence for the disputed premises without inferring that skepticism proves the alternative true.'] },
    model: 'If I know the message came from the institution, closure would let me know it did not come solely from an impersonator. The skeptic doubts the latter. I might claim to know the source because independent signatures and verification support attribution. That response addresses a local imitation case; a hypothesis that simulates every check requires a further argument.',
    revisit: 'Does your example use the same standard in both directions? Descartes uses skeptical pressure to ask whether reasoning can supply a starting point.',
    sources: [['skepticism', 'Read the discussion of the closure principle and Cartesian skepticism.'], ['descartes', 'Compare the roles of the dream and deceiver in the First Meditation.']]
  },
  {
    id: 'cartesian-reason', title: 'What can thought establish on its own?', before: ['skeptical-closure', 'deduction'],
    objective: 'Explain the limited success of the cogito and distinguish rational support from sensory origin.',
    problem: 'A person suspends every belief about their surroundings and even doubts their memory. What, if anything, can that person be sure of while doubting?',
    initial: 'Write the smallest claim that survives the exercise. Avoid assuming more than you can defend.',
    sections: [
      ['Why start with doubt?', 'Descartes’s Meditations (1641) stages an attempt to rebuild knowledge on a secure basis. The First Meditation widens the scope of doubt, from cases where perception errs to scenarios that challenge general confidence in experience and reasoning. The method asks what survives doubt at its strongest.'],
      ['Applying the test to itself', 'In the Second Meditation, trying to doubt one’s current existence is itself a case of thinking. One interpretation treats the cogito as recognition of a claim whose truth is secured whenever the thinker entertains it. A deductive reconstruction can illuminate that structure, although interpreters dispute whether Descartes relies on a general premise or has immediate insight into the act.'],
      ['Do not widen the result for free', 'This reasoning supports existence while thinking. A stable self through time, a completely independent mental substance, and a trustworthy external world are further conclusions. Each needs premises of its own. The broader rationalist claim concerns what can be known independently of sense experience in a given domain, which is distinct from the claim that every idea is innate.']
    ],
    argument: {
      premises: ['I am presently doubting.', 'Doubting is a way of thinking, and thinking cannot occur without something that exists in the act.'],
      assumption: 'The move from occurring thought to a thinker is legitimate in the limited sense relevant to the claim.',
      conclusion: 'At least while engaged in the act, I cannot coherently deny my existence as a thinker.'
    },
    example: 'An immersive film makes someone misidentify every object in a room. The content of a thought about the room may be mistaken. It still occurs. Distinguish evidence that a thought occurs from evidence that its object is as presented.',
    objection: 'Perhaps the argument licenses only “there is thinking” and smuggles a substantial “I” into its description.',
    response: 'The defender can claim that first-person awareness gives more than an anonymous occurrence while conceding that it does not by itself identify a persisting substance. Check whether a minimal subject of the act is sufficient for the limited conclusion.',
    checks: {
      recognition: ['Which claim is closest to the limited result?', ['Everything I clearly remember occurred.', 'Current thought does not validate earlier memories.'], ['My present thinking establishes that I exist in the act.', 'The act of doubting depends on the existence being doubted.', true], ['My mind is established to be immortal.', 'Immortality requires an additional argument.']],
      application: ['A mathematician learned the idea of a triangle from drawings but proves a theorem without measuring them. What does this separate?', ['How a concept is acquired from what justifies the conclusion.', 'Experience may prompt the idea even when the proof does the justifying.', true], ['Truth from the ability to state a proposition.', 'That is not the acquisition/justification contrast in the case.'], ['Perception from all possible knowledge.', 'The example does not discredit perception in other domains.']]
    },
    writing: 'Reconstruct the cogito in a minimal form. Mark one stronger conclusion it would take a separate argument to reach. Explain how an opponent could challenge even the minimal form.',
    review: { comprehension: ['I distinguished the occurrence of thinking from whether its content is correct.'], evaluation: ['I identified an extra premise needed to reach my stronger conclusion and assessed it.'] },
    model: 'While trying to doubt, I have evidence of thinking. Existence in that act is compatible with failing to establish a stable self over time. To reach that claim I would need an account linking the present subject to earlier acts. The critic can ask whether a first-person form of speech is itself evidence of a subject.',
    revisit: 'How many beliefs did your first answer actually secure? Next, ask whether experience supplies concepts, justification, or both.',
    sources: [['descartes', 'Read the end of the First Meditation and the opening of the Second.'], ['reason', 'Distinguish the Intuition/Deduction, Innate Knowledge, and Innate Concept theses.']]
  },
  {
    id: 'empiricist-challenge', title: 'What does experience supply?', before: ['cartesian-reason'],
    objective: 'Separate the origin of ideas from the justification of beliefs and test Hume’s copy principle.',
    problem: 'Could you form an idea of a shade you have never seen? Could you know what it looks like without seeing it?',
    initial: 'Distinguish imagining a new combination from learning a completely unfamiliar kind of sensation.',
    sections: [
      ['Which thesis is empirical?', 'Early modern debates about reason and experience range over different questions. Locke criticizes innate principles and describes sensation and reflection as sources of ideas. Hume distinguishes impressions from ideas and proposes that simple ideas generally derive from corresponding impressions. These claims about acquisition should be separated from a claim about what makes a given belief justified.'],
      ['Combining and isolating ideas', 'Hume’s approach allows imagination to rearrange familiar materials. A golden mountain can combine ideas formed independently. The harder case is a genuinely simple quality. Hume imagines a person presented with an ordered series of blue shades, except for one missing shade. The person might be able to supply an idea of it despite never having that impression.'],
      ['An exception is information', 'Hume grants that this appears to be an exception and treats it as too singular to overturn the general maxim. A strict universal principle cannot remain unchanged if an exception is real. A more modest empirical principle could allow interpolation from neighboring impressions. That preserves a role for experience while acknowledging an operation the original formulation did not explain.']
    ],
    argument: {
      premises: ['Many simple ideas plausibly depend on related sensory or reflective experiences.', 'A missing shade may be imagined from experience with nearby shades.'],
      assumption: 'Imagining the missing shade could generate a genuinely new simple idea rather than a vague guess.',
      conclusion: 'The case pressures a strict one-to-one origin rule while leaving a weaker dependence on experience available.'
    },
    example: 'A sound engineer hears two adjacent tones and anticipates the tone between them. Compare having a way to generate a candidate with knowing that it exactly matches a given unheard sound.',
    objection: 'Interpolation depends on experience with neighboring shades, so Hume’s central thought survives.',
    response: 'That answer supports a revised dependence thesis. Ask whether this revision preserves the stronger claim that each simple idea copies one corresponding impression. Clarifying the revised thesis lets the two sides agree about the case while disagreeing about its consequence.',
    checks: {
      recognition: ['What does the copy principle primarily concern?', ['How simple ideas originate.', 'It proposes a relation between ideas and impressions.', true], ['Whether all observed patterns guarantee the next case.', 'That is the problem of induction.'], ['Whether geometrical deductions are formally valid.', 'Validity concerns the relation between premises and conclusion.']],
      application: ['Someone imagines a new color between two familiar colors. Which claim is directly put under pressure?', ['A person can draw on earlier experience in imagining anything.', 'The example explicitly uses earlier experience.'], ['Each genuinely simple idea requires a matching prior impression.', 'If the idea is genuinely new, no prior impression matches it.', true], ['An idea can refer to a color.', 'Nothing in the example challenges reference on its own.']]
    },
    writing: 'Formulate a strict and a revised claim about experience. Apply both to a case in a domain besides color. Identify what evidence would favor the strict formulation or support the revision.',
    review: { comprehension: ['I separated a concept’s acquisition from the evidence for a belief involving it.'], evaluation: ['I explained what the exception would refute and what weaker claim could survive.'] },
    model: 'With neighboring rhythms, a learner might generate an unfamiliar beat. If the new idea is assembled from earlier elements, a simple-copy view survives. If testing reveals a novel simple quality, the strict rule fails, while a rule allowing interpolation could still explain the dependence.',
    revisit: 'Does your original answer rely on a generalization about how minds work? Next, ask what supports generalizing from past experience at all.',
    sources: [['hume', 'Section II, “Of the Origin of Ideas,” including the missing shade.'], ['reason', 'Read the distinction between experience as an origin and as a source of warrant.']]
  },
  {
    id: 'humes-problem', title: 'Can induction justify itself?', before: ['empiricist-challenge', 'induction'],
    objective: 'Reconstruct Hume’s dilemma and distinguish explaining an expectation from justifying it.',
    problem: 'Every tested battery from a line lasted ten hours. A new battery from that line is in your hand. What warrants expecting another ten-hour result?',
    initial: 'Write the reason you would give a buyer. Would that reason persuade someone who doubts that past regularities carry over?',
    sections: [
      ['The assumption about the unobserved', 'Section IV of Hume’s Enquiry asks what warrants moving from the observed behavior of something to the expected behavior of similar things. Testing provides information about prior batteries. Applying that information to the new one assumes that the cases relevantly resemble one another in their behavior. Calling that assumption uniformity does not say that everything is always the same.'],
      ['A dilemma about support', 'A demonstrative argument cannot establish a relevant uniformity from the observations, because a break in the pattern is conceivable without contradiction. An argument from experience could say the world has often behaved regularly in the past. Using that success as evidence for the unobserved already relies on the kind of move we are trying to justify. The problem is about the warrant for the move.'],
      ['What custom explains', 'Section V describes custom as the source of our tendency to expect repeated sequences. It explains why another encounter changes our expectations even when it adds no logical guarantee. Some interpreters take Hume to offer a way to live with an unavoidable practice. Other responses argue that induction can be a basic rational practice or can be vindicated for particular purposes without a proof of uniformity.']
    ],
    quote: ['All inferences from experience, therefore, are effects of custom, not of reasoning.', 'David Hume, Enquiry, Section V, Part I (Selby-Bigge edition)'],
    argument: {
      premises: ['An observed regularity and its future failure are logically compatible.', 'An appeal to the past success of projecting regularities presupposes that such success is relevant to future cases.'],
      assumption: 'The demanded justification must be demonstrative or experiential and cannot presuppose the disputed inferential practice.',
      conclusion: 'Neither proposed route yields a noncircular justification of projecting a regularity.'
    },
    example: 'Suppose a weather model has beaten its competitors for a decade. This is excellent evidence within a practice that treats those trials as relevant. If challenged to justify using past performance at all, citing those same trials does not yet answer the foundational challenge.',
    objection: 'The standard is unfair. We do not require a deduction to justify using deduction, so why demand an independent proof before calling induction rational?',
    response: 'A defender can treat basic inferential norms as starting points and ask which methods work under stated assumptions. A Humean can agree that we must use them while asking whether this answer justifies particular projections or changes the kind of justification being offered.',
    checks: {
      recognition: ['Why does Hume reject the proposed appeal to induction’s past success?', ['The evidence cannot possibly describe past success.', 'Hume can grant the record.'], ['It already assumes past success supports future reliability.', 'That is the projection the argument was supposed to justify.', true], ['Every claim about the future is contradictory.', 'Hume’s point depends on alternative futures being conceivable.']],
      application: ['Which reply explains an expectation without supplying an independent warrant?', ['The same pattern has happened often, and I have grown accustomed to expecting it.', 'This explains why the expectation arises.', true], ['Here is how many objects the test tested.', 'A count alone does not identify a cause of the expectation.'], ['The future cannot differ without contradiction.', 'This asserts the demonstrative claim Hume contests.']]
    },
    writing: 'Reconstruct Hume’s dilemma for an unfamiliar generalization. Compare an explanation by habit with a proposed justification, and state exactly which challenge your proposal answers.',
    review: { comprehension: ['I explained why a break is conceivable and why the appeal to past success risks circularity.'], evaluation: ['I distinguished an internal comparison of methods from an independent defense of projecting at all.'] },
    model: 'A driver expects a road to freeze under a familiar forecast. The past observations do not entail a freeze tonight. Saying the same method has worked before projects performance again. Comparing methods is useful within a forecasting practice. A defense of that practice would have to explain what warrants treating the comparison as relevant.',
    revisit: 'Does your buyer need a philosophical proof or a sufficiently reliable prediction for a purchase? The next lesson distinguishes different evidential aims.',
    sources: [['hume', 'Read Sections IV–V together. Distinguish the skeptical doubts from the skeptical solution.'], ['induction', 'Compare accounts of Hume’s dilemma and responses to the problem.']]
  },
  {
    id: 'testing-explanations', title: 'When does a successful test support a theory?', before: ['humes-problem'],
    objective: 'Distinguish testing a prediction from assessing explanatory rivals and diagnose a hidden auxiliary assumption.',
    problem: 'A farmer predicts that a fertilizer will increase growth. The plants grow more, but the treated plot received more sunlight. What does the result establish?',
    initial: 'Write one observation that could surprise you if fertilizer were the main cause and one that could surprise you if sunlight were.',
    sections: [
      ['The asymmetry of a test', 'A universal claim can entail a particular prediction when paired with assumptions about the test. A verified counterexample can refute a universal claim. A successful prediction does not deductively prove the claim: rival accounts may entail or expect the same result. Falsificationist reasoning emphasizes exposing theories to genuine risks of failure.'],
      ['Auxiliaries and rival explanations', 'If the treated plot fails to grow, the result may reflect poor seeds, a dormant ingredient, erroneous measurement, or an incorrect fertilizer theory. A prediction generally comes from the theory plus auxiliary assumptions about conditions and instruments. If the prediction fails, that package has a problem. Repeatedly changing untested assumptions can hide a poor theory, so test auxiliaries independently where possible.'],
      ['Comparative support', 'A result supports a hypothesis over a rival insofar as the result is more expected under one than the other, taking background information into account. Explanatory inference can also weigh how a hypothesis accounts for varied observations with the same mechanism. A successful explanation remains revisable, especially when all known rivals were built from the same biased data.']
    ],
    argument: {
      premises: ['The fertilizer and sunlight hypotheses both predict extra growth in the original setup.', 'A randomized comparison at similar light levels would lead the hypotheses to make different predictions.'],
      assumption: 'The new setup controls other important differences and measures growth reliably.',
      conclusion: 'The controlled comparison can discriminate between the hypotheses better than the original observation.'
    },
    example: 'Compare two explanations for a customer-support system’s improvement: it learned useful patterns, or its test set contains examples seen during development. Performance on genuinely new cases is more discriminating than another run on the same test set.',
    objection: 'Even a well-controlled experiment depends on assumptions. If no result by itself settles the matter, why trust experiments?',
    response: 'Independent tests can narrow the alternatives. Calibration reduces concerns about measurement, and replication in varied settings probes assumptions about where an effect generalizes. The goal is to make reasonable alternatives harder to maintain, with strength proportionate to the evidence.',
    checks: {
      recognition: ['A theory and test assumptions imply a prediction. The prediction fails. What follows deductively?', ['The entire package cannot be true.', 'The failed consequence rules out the conjunction that entailed it.', true], ['The theory alone is false in every case.', 'The failure may be traced to an auxiliary.'], ['Every auxiliary assumption is false.', 'The inference shows at least one part fails, not which one.']],
      application: ['Two models fit historical temperatures. What evidence discriminates better?', ['More decimal places in the historical fit.', 'The original comparison still fits both.'], ['A new, independently measured pattern on which their predictions differ.', 'One model can be better supported when the result was more expected on it.', true], ['An unrelated prediction both models get right.', 'Shared expectations cannot distinguish the rivals here.']]
    },
    writing: 'Choose competing causal explanations. Give each a distinct prediction and design a test. Identify one auxiliary assumption and describe an independent way to check it.',
    review: { comprehension: ['I distinguished a theory, a test assumption, and a prediction.'], evaluation: ['My proposed result would favor one explanation over the other and I named a limitation that remains.'] },
    model: 'One explanation for improved reading scores is a new curriculum. Another is prior exposure to the test. Assign different but equivalently difficult test forms after instruction without prior exposure. A gain only on repeated forms favors the practice explanation. Check equivalence using an independent group before interpreting the scores.',
    revisit: 'Which proposed observation in your first answer actually separates the hypotheses? Bring that test into the capstone and decide what the results would warrant saying or doing.',
    sources: [['science', 'Read the discussions of falsification and confirmation.'], ['induction', 'Compare how different approaches address projection beyond observed cases.']]
  }
];
