'use strict';

const capstoneLessons = [
  {
    id: 'meaning-capstone', title: 'Defend an account of meaningful commitment', before: ['limits-of-revolt', 'felt-and-worthwhile', 'situated-projects'],
    objective: 'Defend an account of meaning that can explain both private commitment and collective action.',
    problem: 'Inez makes private recordings that keep her attentive to a place she loves. Omar reluctantly maintains an archive his community depends on. Their local council offers funding on condition that the archive present a single uplifting story.',
    initial: 'Rank the sources of meaning at stake and record which compromise, if any, you initially think Omar should accept.',
    sections: [
      ['Build your account', 'State whether engagement, objective worth, both, or something else is needed for meaning. Give a reason for each condition. Address whether either project can have meaning when its effects are finite. Say how a person’s material circumstances affect what engagement is possible.'],
      ['A case that changes one fact', 'First suppose Inez discovers that researchers could use the recordings, but prefers keeping them private. Then suppose Omar can keep every testimony intact only by refusing the funding and losing the building. In each variation, specify what changes and what remains constant.'],
      ['Put pressure on your own verdict', 'Use a rival view from Wolf, Beauvoir, or Camus to object to your account. Answer the strongest version of that objection. If your response involves altering your principle, apply the new version to Inez and Omar again.']
    ],
    checks: {
      recognition: ['Which comparison tests whether engagement is necessary?', ['Give Omar a new job that is both more interesting and more valuable.', 'This changes two variables.'], ['Vary Omar’s engagement while keeping the archive’s contribution fixed.', 'The comparison isolates one proposed condition.', true], ['Assume neither project can affect anybody.', 'This concerns consequences and holds engagement unspecified.']],
      application: ['The council’s version erases dissident voices to preserve a story about inevitable progress. Which criticism draws on Camus’s creation and rebellion?', ['The project risks using a promised future to erase the experience and standing of people now.', 'This brings the critique of consoling creation together with the problem of shared limits.', true], ['Any public project is meaningless by definition.', 'Camus allows finite creation and shared struggle.'], ['The council should fund only profitable archives.', 'Profit does not address either argument.']]
    },
    writing: 'Write a short sustained argument. State your thesis, defend at least two premises, apply it to both original cases and one variation, present a rival’s strongest objection, answer it, and name a condition that would make you revise your thesis.',
    review: {
      comprehension: ['I accurately explained how at least two accounts distinguish engagement, worth, or limits.'],
      evaluation: ['My objection targets a named premise and my reply explains a real cost or uncertainty.'],
      synthesis: ['I defended an original principle and coherently applied it to both lives and a variation.', 'I stated what change in reasons or evidence would lead me to revise the principle.']
    },
    model: 'One thesis is that meaning can grow through reflective engagement with goods such as attentive craft or truthful public memory. Inez may already engage a real good: listening carefully to her surroundings. Wider use is a possible additional good. Omar contributes to valuable memory even before he finds the role meaningful, and his constrained options may prevent fuller engagement. Funding that suppresses testimony undermines the good at issue. A critic asks why reflective engagement should matter when people are helped regardless. I would grant moral value to the reluctant work and distinguish that from when it becomes meaningful to him. If he affirms the obligation even while disliking the work, my account should treat that affirmation as engagement, rather than require enjoyment.',
    revisit: 'Reread your first ranking. Name the strongest reason you changed or retained it and the next case you would need to test.',
    sources: [['wolf', 'Revisit the first lecture’s account of worth and engagement.'], ['beauvoir', 'Revisit Part II on one person’s freedom and that of others.'], ['rebel', 'Revisit the discussion of the limits asserted in rebellion.']]
  },
  {
    id: 'freedom-capstone', title: 'Defend a theory of moral responsibility', before: ['frankfurt-and-sourcehood', 'determinism', 'reasons-and-control'],
    objective: 'Defend a criterion of responsibility across cases involving pressure, backup intervention, and actual manipulation.',
    problem: 'A moderator knowingly hides a relevant report. In version A she does so to protect a friend, while an invisible backup would have hidden it if she declined. In version B an administrator supplies deceptive evidence that directly shapes her decision. In version C a credible threat prevents her from leaving it visible.',
    initial: 'Give a responsibility verdict in each version and mark which one you are least confident about.',
    sections: [
      ['Specify what responsibility means', 'Distinguish being asked to explain an action, deserving blame, and changing a system to prevent future harm. Pick the kind of responsibility your theory addresses. Consider whether it requires alternatives, responsiveness, ownership, access to evidence, or a combination.'],
      ['Compare cases before generalizing', 'Hold the result fixed and compare what explains the actual decision. Then suppose that in all three cases the complete past and laws fixed the outcome. Say whether any verdict changes and identify the premise that supports your answer.'],
      ['Stress the hardest case', 'Pick the case your principle handles least well. Use either the transfer argument or the objection about manipulating a reasons-responsive agent to challenge your account. Specify the kind of control the challenge targets and how much of your verdict survives it.']
    ],
    checks: {
      recognition: ['What differs most directly between A and B?', ['Backup interference versus interference in the actual process.', 'A leaves the moderator’s actual reasons intact. B changes their evidential basis.', true], ['Whether a report vanishes.', 'The result is held fixed.'], ['Whether the moderator performs an intentional action.', 'Both cases allow intention.']],
      application: ['An alternative-possibilities theorist reduces blame in A. What is the most direct challenge?', ['A true explanation is never causal.', 'This does not target the criterion.'], ['If the backup remains idle, explain why it changes the blame for a choice with the same actual reasons.', 'This tests whether alternatives matter independently of the actual sequence.', true], ['An administrator has more legal power than a moderator.', 'Institutional roles alone do not show how the choice was controlled.']]
    },
    writing: 'Defend a general criterion, apply it to all three versions, and explain what determinism would change. Reconstruct one serious objection and answer it. State what case or evidence would lead you to revise the criterion.',
    review: {
      comprehension: ['I accurately distinguished same-past alternatives, coercion, and manipulation of actual reasons.'],
      evaluation: ['I tested the criterion against a difficult case and addressed a serious rival.'],
      synthesis: ['My criterion yields defended verdicts across all versions and the determinism variation.', 'I distinguished moral responsibility from a practical reason to change the system.']
    },
    model: 'My criterion for blame is enough epistemic access and control through a process the agent owns. A can meet the criterion, because the backup never affects her decision. B may reduce blame if she could not detect the deception, while a known duty to verify would complicate the verdict. C could excuse her if the threat left no reasonably safe way to refuse. The consequence argument puts pressure on alternatives in all three cases. I grant that under fixed laws and past a different result is unavailable. My view still needs a principled account of ownership. I would revise it if familiar social shaping and targeted manipulation proved inseparable under my account.',
    revisit: 'Does your least secure verdict still mark the most serious weakness? Give the best version of a case that could change your view.',
    sources: [['frankfurt', 'Revisit the contrast between acting because one could not do otherwise and acting for one’s own reasons.'], ['consequence', 'Review the transfer from the past and laws to a claim about power.'], ['compatibilism', 'Compare reasons-responsive and historical accounts of control.']]
  },
  {
    id: 'knowledge-capstone', title: 'Justify a decision under uncertainty', before: ['testing-explanations', 'skeptical-closure', 'epistemic-luck'],
    objective: 'Defend a standard for belief and action using epistemic luck, induction, rival explanations, and an explicit risk threshold.',
    problem: 'A town’s newest flood detector correctly warned of three high-water events. An audit finds that a misconfigured clock could have aligned its readings with reports by accident. The town must decide whether to keep it as the only warning system.',
    initial: 'State separately what you believe about the detector and what you would do while the audit is open.',
    sections: [
      ['Give each claim its own standard', 'Separate “the last alarms were correct,” “the detector tracks high water,” and “the town should rely on it alone.” The first can be true even when the second is unproven. The third also depends on consequences, alternatives, and how much risk the decision should tolerate.'],
      ['Make a test that could change your mind', 'Construct a stable-sensing explanation and an accidental-alignment explanation. Give predictions for both during a blinded comparison with independent instruments. Identify one auxiliary assumption and the evidence that would check it.'],
      ['Address the reach of the evidence', 'Explain whether a successful comparison defeats the relevant luck objection and why it still relies on projecting beyond tested cases. A radical skeptical objection can remain even when local alternatives are well tested. Explain why either the ordinary or the radical standard fits this practical decision.']
    ],
    checks: {
      recognition: ['Which fact most directly raises a Gettier-style worry?', ['The town is small.', 'This does not explain a mismatch between belief and truth.'], ['Reports happened to match while the measuring process might have failed to track the water.', 'This makes it possible to be right through luck.', true], ['The detector report uses short sentences.', 'Style does not bear on tracking the relevant fact.']],
      application: ['Which test best separates a working detector from accidental alignment?', ['Review the same three correct alarms again.', 'Both explanations already account for those cases.'], ['Ask whether a resident is certain it works.', 'Confidence alone cannot establish the relation.'], ['Compare timestamped outputs against independent readings in new, varied cases with controlled clock offsets.', 'This creates new predictions and independently probes the suspected failure.', true]]
    },
    writing: 'Draft a decision memo. Distinguish truth, warrant, and policy. Present two explanations, a discriminating test with expected results, and a rule for acting while uncertainty remains. Answer an objection and state when you would revise your recommendation.',
    review: {
      comprehension: ['I distinguished an accidentally true report from knowledge of its reliability and explained the inductive step.'],
      evaluation: ['My test discriminates two rivals, checks an auxiliary, and states a remaining uncertainty.'],
      synthesis: ['I defended a rule for policy and applied it consistently to the present facts and a possible test result.', 'I included a serious objection and a specific condition for revising the rule.']
    },
    model: 'Correct alarms do not establish reliable sensing when the time match may have been accidental. I would independently timestamp the detector and a reference gauge through new variable water conditions, checking the reference calibration separately. Stable sensing predicts agreement across conditions. Clock-driven coincidence does not. Passing supports reliability under the tested conditions and still requires an inductive projection. For sole use I need a stricter threshold than for a backup because a missed alarm has serious costs. Until the tests show stable results across realistic conditions, the detector can supplement a verified independent system. If no such system is available, the cost and risk comparison would need to change.',
    revisit: 'Which part of your initial decision depended on a claim about knowledge and which on the cost of error? Identify the result that would matter most.',
    sources: [['gettier', 'Revisit the distinction between the evidence for a belief and the fact that makes it true.'], ['hume', 'Review Sections IV–V on projection.'], ['science', 'Revisit the role of auxiliary assumptions in testing.']]
  }
];
