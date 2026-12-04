'use strict';

const freedomLessons = [
  {
    id: 'what-counts-as-choice', title: 'What kind of control makes a choice ours?', before: ['skeptical-alternatives'],
    objective: 'Distinguish intentional action, freedom from coercion, and the ability to do otherwise.',
    problem: 'Mina signs a form after considering the options. Ari signs the same form under a serious threat. Both move their own hands and intend to sign. What accounts for the difference?',
    initial: 'Write which signer acted freely and what a person must be able to do for a choice to count as free.',
    sections: [
      ['Action and pressure', 'An intentional action can express a deliberate response to the situation even under pressure. Ari signs in order to avert the threat. That explains the action as intentional while making it reasonable to reduce Ari’s responsibility. Ordinary judgments of freedom often attend to what others imposed and what options were genuinely available.'],
      ['Two demands on control', 'One demand is access to alternatives: under suitable conditions the agent could have done otherwise. Another is sourcehood: the decision comes from the agent in the right way. Someone could have multiple options yet act on a desire implanted moments before. Someone else could decide from settled values while an unseen obstacle makes leaving impossible. Those verdicts help distinguish the demands.'],
      ['Why the distinction matters', 'The modern debate connects these forms of control to responsibility. The fact that we can explain what an agent thought and did is evidence about agency. Whether that is enough for blame is a separate normative question. An account has to connect the kind of control it identifies to the kind of blame it aims to justify.']
    ],
    argument: {
      premises: ['Mina and Ari both intend their action.', 'The threat changes Ari’s practical alternatives and the role of the other person in the decision.'],
      assumption: 'Responsible choice requires more than the bodily execution of an intention.',
      conclusion: 'Intending to sign can coexist with a significant loss of freedom.'
    },
    example: 'A public site gives users three consent buttons but hides the decline action behind a confusing sequence. Compare whether the user has alternatives, whether the design interferes with deliberation, and whether the user is responsible for missing the setting.',
    objection: 'All decisions are made under some social pressure. Treating every influence as coercion leaves few free choices.',
    response: 'An account can ask who created the pressure, how serious it was, and whether the agent could realistically resist. An advertisement and a credible threat can both affect choice without having the same effect on control.',
    checks: {
      recognition: ['Which question is about sourcehood?', ['Were two routes physically open?', 'This asks about alternatives.'], ['Did the decision issue from the agent’s own deliberation?', 'This asks how the actual choice came about.', true], ['Could a friend predict the outcome?', 'Prediction alone does not describe the source of a choice.']],
      application: ['A door was secretly locked, but Dara chose to stay for the conversation. Which distinction fits?', ['The lock limited an alternative; Dara’s actual reasons may still explain staying.', 'The case separates alternatives from the source of the actual choice.', true], ['The lock supplied Dara’s reason.', 'The case says Dara did not know about the lock.'], ['Dara could leave because the choice was voluntary.', 'Voluntary staying does not establish that the door would open.']]
    },
    writing: 'Pair two ordinary decisions with the same outcome. Vary coercion or access to alternatives while keeping intention fixed. Say what your account would need to know about the actual decision.',
    review: { comprehension: ['I distinguished intention from the kind of control I think matters.'], evaluation: ['I said which variation could change my responsibility judgment and why.'] },
    model: 'Two team members volunteer for cleanup. One wants to help, and one faces a supervisor’s disproportionate threat. Both intend to clean. I would reduce credit for freely volunteering in the second case, while still asking how credible the threat was and what options the person could see.',
    revisit: 'Does your criterion require a different possible outcome with exactly the same past? The determinism lesson makes that demand explicit.',
    sources: [['freewill', 'Read the sections on the freedom to do otherwise and sourcehood.'], ['responsibility', 'Compare responsibility as attributability, answerability, and accountability.']]
  },
  {
    id: 'determinism', title: 'Could the same past lead to a different choice?', before: ['what-counts-as-choice'],
    objective: 'Explain causal determinism and distinguish it from coercion, prediction, and fatalism.',
    problem: 'An adviser accurately predicts what a friend will choose after a long discussion. Did the discussion make a difference?',
    initial: 'Say whether a predictable choice can be yours. Describe a change that could alter the outcome.',
    sections: [
      ['A thesis about laws and history', 'Causal determinism says that a complete state of the world together with the laws fixes how the world develops. The phrase “complete state” matters: two people with similar habits can have different histories. The thesis is stronger than the claim that actions have causes and weaker than a claim that observers can calculate those actions.'],
      ['Same conditions and changed conditions', 'A deterministic account can say that a discussion changed a mind because the two situations, with and without that discussion, have different histories. Fatalistic reasoning treats some outcome as fixed regardless of what one does. On a causal account, what one does may be part of what brings the outcome about.'],
      ['Chance and control', 'Unpredictability may reflect limited information, sensitivity to initial conditions, or chance. Even if an event is genuinely undetermined, this does not establish that it is controlled by the person. A random interruption could introduce another possible outcome while reducing the person’s ability to carry out a plan.']
    ],
    argument: {
      premises: ['Assume causal determinism.', 'A complete past and laws determine one future, including the outcome of deliberation.'],
      assumption: 'An alternative is being considered with both the entire past and laws held fixed.',
      conclusion: 'In that sense, no different decision is available under precisely the same conditions.'
    },
    example: 'A thermostat could be perfectly predictable and still be the reason the heater turns off. Removing it changes the history. Human deliberation is richer because it responds to reasons, but the example illustrates the logic of causal contribution.',
    objection: 'If the deliberation was also determined, calling it a genuine choice seems to move the problem back a step.',
    response: 'A compatibilist accepts the determined history and locates agency in the process, for instance in deliberation that reliably tracks reasons. An incompatibilist can grant that the process is effective and deny that it supplies the control required for free will.',
    checks: {
      recognition: ['What does causal determinism imply by itself?', ['A sufficiently complete past and fixed laws allow only one subsequent history.', 'That is the thesis at issue.', true], ['Everyone can predict every later event.', 'Predictability requires information and computational resources.'], ['Choices have the same effects even when a person acts differently.', 'Changed actions can be part of a different history with different effects.']],
      application: ['A cyclist would have stopped if the signal were red. On an assumed deterministic account, what does this claim do?', ['It proves that determinism is false.', 'It changes a fact in the history, which determinism allows us to consider.'], ['It describes a different history in which a relevant reason changes.', 'The conditional does not require a different outcome with the entire past fixed.', true], ['It establishes that road signals cannot cause actions.', 'It describes the signal as a potential causal influence.']]
    },
    writing: 'Construct a case where a decision is both predictable and causally important. Then say exactly which facts must remain fixed for the determinist to rule out another outcome.',
    review: { comprehension: ['I distinguished the same complete past from a hypothetical change to one cause.'], evaluation: ['I explained why either predictability or an appeal to chance would leave a control question open.'] },
    model: 'A teacher predictably cancels an outdoor event after seeing a storm warning. Her judgment is causally important: if the warning had never arrived, the event could have gone ahead. To rule out two outcomes under determinism, hold fixed the prior warning, the teacher’s state, all other past facts, and the laws.',
    revisit: 'When you described a change, did you change the past of the decision? Hume builds a theory of liberty around this type of conditional.',
    sources: [['determinism', 'Read the definitions and the discussion of predictability and fate.'], ['hume', 'Section VIII, Part I, on the regularities connecting motives and actions.']]
  },
  {
    id: 'hume-on-liberty', title: 'Hume’s liberty to act as we will', before: ['determinism'],
    objective: 'Explain Hume’s conditional account of liberty and the objection that it omits freedom of the will.',
    problem: 'A student can leave the room whenever she wants. On this occasion she wants to stay. What freedom does she have if her wishes have causes?',
    initial: 'Say what you would look for to decide whether she was free to leave.',
    sections: [
      ['Hume’s reconciliation', 'In Section VIII of the Enquiry (1748), Hume connects necessity to regularities and the inferences they support, including in human action. Motives, character, and circumstances often make action intelligible. Liberty in this discussion concerns the power to act or refrain according to the will when no external impediment prevents it.'],
      ['Conditional ability', 'A willing student could leave if she chose to. The claim tests whether an intention to leave would guide her movements. It can be true regardless of whether a fixed past and laws allow the choice itself to vary. A locked door is evidence against the relevant power because changing the choice leaves the physical obstacle intact.'],
      ['Why character matters', 'Hume connects responsibility to lasting traits and motives that actions express. If there were no reliable relation between action and character, an action would tell us less about whom to praise or blame. This gives a positive reason for connecting responsibility to causal regularities. It leaves open what kinds of causal histories make character legitimately one’s own.']
    ],
    argument: {
      premises: ['A person can have the power to act on a choice even when the choice has causes.', 'Causal connections to motives and character can help make an action attributable to that person.'],
      assumption: 'Liberty relevant to ordinary responsibility can be understood through the connection between intention and action.',
      conclusion: 'Hume sees no general conflict between this liberty and necessity.'
    },
    example: 'Two commuters follow the same route. One could take another route if she wanted to, while the other faces a road closure. Their identical routes tell you little about the conditional ability to travel differently.',
    objection: 'A person with an overpowering compulsion could act differently if they wanted to, while being unable to form the relevant intention. The conditional seems too permissive.',
    response: 'A compatibilist can add conditions on how choices are formed, such as sensitivity to reasons. That is a refinement of the account of control. It can also be seen as conceding that the simple condition concerns freedom of action and leaves some questions about will unsettled.',
    checks: {
      recognition: ['What does Hume’s account ask for in the room case?', ['Proof that the past is open.', 'His reconciliation allows the choice to have causes.'], ['A choice with no motives.', 'Motives can explain and support attribution.'], ['The ability to leave if she chose to leave.', 'This captures the conditional liberty being tested.', true]],
      application: ['The bike is physically usable, but a compulsion prevents its owner even from considering cycling. What pressure does this put on the simple conditional?', ['The owner may pass the action test while lacking control over choosing.', 'The physical capacity and the control over intention come apart.', true], ['The bike’s physical usability is disproved.', 'The objection grants that the bike can be used.'], ['The conditional is guaranteed false whenever cycling is not chosen.', 'Actual behavior is distinct from what would happen if a choice changed.']]
    },
    writing: 'Use one case to distinguish an impediment to carrying out a decision from an impediment to forming it. Explain what Hume’s conditional captures, then propose one extra condition.',
    review: { comprehension: ['I evaluated what would happen if an intention changed.'], evaluation: ['I showed what the extra condition would rule out and named a possible cost.'] },
    model: 'A sealed inbox blocks someone from sending an apology they want to send. Fear of admitting error may interfere with choosing to apologize even when the inbox works. Requiring some ability to register reasons for apology catches the second problem, but deciding how much sensitivity suffices will take further argument.',
    revisit: 'Would the test you first proposed catch both impediments? The next lesson asks how a decision-making process responds to reasons.',
    sources: [['hume', 'Section VIII, Parts I–II. Compare the definition of liberty with the discussion of character and responsibility.'], ['compatibilism', 'Read the treatment of classical compatibilism and conditional analyses.']]
  },
  {
    id: 'reasons-and-control', title: 'Does the decision respond to reasons?', before: ['hume-on-liberty'],
    objective: 'Use reasons-responsiveness to evaluate the process that produces an action.',
    problem: 'Two people both leave a meeting early. One would stay if an emergency called for help. The other walks out whenever a timer rings, regardless of what is happening. Do they exercise the same control?',
    initial: 'Explain what reason, if any, should make one person change course. What would you need to learn about the other person?',
    sections: [
      ['The mechanism and the actual sequence', 'A reasons-responsive account examines the process that led to the action. A person who considers obligations and time constraints can leave through a process that would recognize and respond to stronger reasons in other situations. Philosophers can ask whether that kind of control remains available on the actual path even when an obstacle lurks in an alternative path.'],
      ['Receptivity and reaction', 'Recognizing a reason and acting on it are distinct. Someone might recognize that an obligation matters without being able to bring it to bear on behavior. An account associated with John Martin Fischer and Mark Ravizza asks for a suitably patterned recognition of reasons and some capacity to react to sufficient reasons using the same kind of mechanism. It also adds a requirement about the agent owning that mechanism.'],
      ['What counts as the same process?', 'A change under threat could replace cooperative deliberation with an emergency response, making it poor evidence about how the original process works. To probe the process itself, vary reasons while keeping the route from consideration to action relevantly similar. A sound judgment requires more than pointing to any circumstance where behavior differs.']
    ],
    argument: {
      premises: ['Control can involve the ability of the actual decision process to register and act on reasons.', 'That ability can exist in a process governed by causal regularities.'],
      assumption: 'A suitably responsive process that the agent owns can supply the kind of control relevant to responsibility.',
      conclusion: 'On a reasons-responsive account, determinism need not remove that control.'
    },
    example: 'A moderator normally considers reports in light of community rules. They ignore one particular report because it is poorly supported, but would act if independent witness accounts appeared. Compare someone whose judgment is fixed by a grudge who would act only if threatened by their boss.',
    objection: 'A manipulator could give a person an excellent reasoning process and steer their values at the same time. The person may be responsive while the history seems to undermine ownership.',
    response: 'A theorist can require a history in which people come to take responsibility for the mechanism as their own. The objection then becomes whether this condition distinguishes ordinary social learning from exploitation or programming without relying on an unexplained intuition.',
    checks: {
      recognition: ['What is the primary object of the reasons-responsive test?', ['The total number of actions a person can name.', 'Listing alternatives says little about deliberation.'], ['The process that actually produced the action and how it handles reasons.', 'The test concerns an actual process across relevant cases.', true], ['Whether anyone can predict the person.', 'Prediction is compatible with either flexible deliberation or compulsion.']],
      application: ['A person would change course only if forcibly moved. What does that show about deliberative control?', ['It directly proves that their deliberation tracks reasons.', 'Forcible movement may bypass the mechanism.'], ['It proves their stated reasons were false.', 'The ability to move them tells us nothing about the truth of those reasons.'], ['We still need evidence of a change through the same deliberative process.', 'The alternative must probe the mechanism under evaluation.', true]]
    },
    writing: 'Design two counterfactual tests of a decision process. Make one test vary a reason within that process and the other bypass it. Explain why the results bear differently on control.',
    review: { comprehension: ['I described a reason that the process could recognize and a response it could produce.'], evaluation: ['I explained why the bypass is weaker evidence and considered who owns the process.'] },
    model: 'A hiring panel changes its choice upon learning that a credential is false. That tests whether its deliberation tracks evidence. If a manager secretly replaces the vote afterward, the outcome also changes, but the panel’s reasoning never responded.',
    revisit: 'Would your first test still work if no other outcome could occur with the past held fixed? The next lesson gives the strongest argument that this constraint matters.',
    sources: [['compatibilism', 'Read the discussion of reasons-responsive compatibilism.'], ['responsibility', 'Follow the accounts of control and history.']]
  },
  {
    id: 'consequence-argument', title: 'Can powerlessness transfer to a consequence?', before: ['reasons-and-control'],
    objective: 'Reconstruct the consequence argument and identify what a compatibilist must challenge.',
    problem: 'No one can now change the state of the world long before their birth or the laws of nature. If those facts entail a decision, is the agent powerless over the decision?',
    initial: 'Write what it would mean to have a choice about the decision without having a choice about the laws.',
    sections: [
      ['From determinism to a conclusion about power', 'Peter van Inwagen’s consequence argument gives a reason to think that determinism conflicts with free will. Let P describe a remote past, L state the laws, and A describe the action. If determinism is true, P together with L entails A. For the argument to establish powerlessness, those entailment claims must connect to a principle about what a person can do.'],
      ['The transfer move', 'A simplified version says that, if no one has a choice about the past and laws, and their entailing the action is also beyond anyone’s control, then no one has a choice about the action. This is a substantive transfer principle. Valid reasoning from those premises can still leave room to challenge how “no choice about” operates.'],
      ['The counterfactual reply', 'A compatibilist can ask what would have been true had the agent done otherwise. A different action could require a difference elsewhere in the history without making the agent the cause of that difference. The incompatibilist can insist that this leaves open the wrong sense of ability. To evaluate the reply, say what must stay fixed in the alternatives relevant to free will.']
    ],
    argument: {
      premises: ['No one has a choice about the remote past and laws.', 'Given determinism, the remote past and laws entail the actual action.'],
      assumption: 'Powerlessness transfers from the determining facts to what they entail in the proposed sense of having a choice.',
      conclusion: 'If the transfer principle holds, determinism leaves no choice about the action in that sense.'
    },
    example: 'Separate two statements: “If I had raised my hand, something in the earlier history would have differed” and “By raising my hand I would have made an earlier fact different.” The first describes a dependency between histories. The second claims backward causal control.',
    objection: 'The reply merely declares a looser ability, while the argument shows that no one can choose otherwise with all prior facts fixed.',
    response: 'A compatibilist can accept the fixed-history result and reject the claim that responsibility needs that ability. A more ambitious response challenges one premise or its transfer rule. These replies target different parts of the debate.',
    checks: {
      recognition: ['Which move makes this an argument about ability?', ['Describing an action using a letter.', 'The notation only identifies the claim.'], ['Saying that the past preceded the action.', 'Chronology gives neither entailment nor a power claim.'], ['Transferring lack of choice from facts to their consequence.', 'Without this move the premises concern entailment and power over the past.', true]],
      application: ['An engineer says, “If a deterministic robot had turned, its input history would have differed.” What has the engineer thereby claimed?', ['A difference between histories is needed for a different outcome.', 'This is consistent with denying backward causal influence.', true], ['The robot could alter its past by turning.', 'The hypothetical does not claim that causal power.'], ['Nature’s laws were violated by the turn.', 'Changing the input history can make the turn lawful.']]
    },
    writing: 'Write the argument in three steps for a specific decision. Make the transfer move explicit. Answer it as a compatibilist or defend it as an incompatibilist, and state what sense of “could” your answer uses.',
    review: { comprehension: ['I stated which facts the argument holds fixed and where the ability claim enters.'], evaluation: ['I addressed the disputed transfer or explained why its conclusion does or does not bear on responsibility.'] },
    model: 'Under determinism the past and laws fix the vote. I grant that an alternative vote would need a different history. To show the voter lacks responsibility, I would still need to establish that control requires voting otherwise with identical prior conditions, rather than casting the vote through the voter’s own deliberation.',
    revisit: 'Have you shown the person lacked an alternative or that the person lacked responsibility? A Frankfurt case is designed to separate those claims.',
    sources: [['consequence', 'Read Parts III–IV, where van Inwagen presents the argument and considers objections.'], ['compatibilism', 'Compare the discussion of the consequence argument with the counterfactual replies.']]
  },
  {
    id: 'frankfurt-and-sourcehood', title: 'Responsibility without an open alternative?', before: ['consequence-argument'],
    objective: 'Evaluate a Frankfurt-style case and distinguish alternative possibilities from sourcehood.',
    problem: 'Jules votes for a proposal for her own reasons. An unseen controller was ready to ensure that vote if she began to decide otherwise, but never intervened. Is Jules responsible for how she voted?',
    initial: 'Give separate answers for the voluntary vote and a version where the controller intervenes.',
    sections: [
      ['The principle Frankfurt targets', 'Frankfurt’s 1969 essay challenges the principle of alternative possibilities: a person is morally responsible for an action only if they could have done otherwise. The inactive intervener is meant to remove an alternative while leaving the sequence that explains the actual vote unchanged. If Jules remains responsible, the necessity of alternatives is in doubt.'],
      ['Flickers and the structure of the case', 'If the intervener waits for a sign that Jules is about to go another way, perhaps she could have begun to show that sign. Defenders ask whether such a flicker would be robust enough to ground responsibility. Critics also ask whether the sign could reliably predict the decision without assuming the very determinism or control relation the example was meant to test.'],
      ['Sourcehood is still open', 'Compare a backup intervention with a manipulation that actually produces Jules’s reasons. In the second case the controller belongs to the explanation of the action. A sourcehood theorist asks what must be true of the history and operation of Jules’s decision for it to be hers. Rejecting the necessity of alternatives does not settle that question or prove that determinism is compatible with responsibility.']
    ],
    argument: {
      premises: ['The backup prevents a different vote without taking part in the actual deliberation.', 'An action can appear attributable to its agent when it issues from her own deliberation.'],
      assumption: 'The case removes any alternative sufficiently significant to ground responsibility while preserving the relevant actual control.',
      conclusion: 'If the intuition survives scrutiny, responsibility can obtain in at least some cases without robust alternatives.'
    },
    example: 'Compare a nightly backup script that would upload a file only if Lee did not, with software that rewrote Lee’s reasons for uploading. Both cases can guarantee an upload. They differ in what produced it.',
    objection: 'If there is any possible warning sign, Jules still had a morally significant way to resist. Without such a sign, the controller cannot be sure to intervene in time.',
    response: 'A Frankfurt defender can argue that a scarcely voluntary indicator is too weak to explain why Jules deserves blame. A critic can design a case in which the indicator is an intelligible first step of resistance and ask whether the initial verdict changes.',
    checks: {
      recognition: ['What does the original Frankfurt-style setup hold fixed between Jules’s ordinary vote and her vote with an inactive backup?', ['Every possible future.', 'Adding the backup changes the available futures.'], ['The reasons and sequence that actually produced the vote.', 'The example varies alternatives while keeping the actual process fixed.', true], ['The actual intervention.', 'The intervener remains idle in both versions being compared.']],
      application: ['Someone changes a cashier’s judgment so the cashier chooses to waive a fee. What is the most direct new issue?', ['Whether the process producing the choice is properly the cashier’s.', 'Actual manipulation tests sourcehood directly.', true], ['Whether a backup stayed idle.', 'This case contains intervention in the actual process.'], ['Whether fee waivers always harm a store.', 'Consequences of the policy do not decide whose choice it was.']]
    },
    writing: 'Build paired alternatives for a decision. First add an inactive backup, then change who shapes the actual reasons. Judge both cases and explain what would make a flicker count as a robust alternative.',
    review: { comprehension: ['I distinguished an unavailable alternative from interference in the actual sequence.'], evaluation: ['I gave a reason for my verdict about the flicker and acknowledged a cost to my view.'] },
    model: 'An inactive supervisor would have demanded the same decision if a moderator hesitated. In a second case the supervisor supplies deceptive evidence that produces the decision. The first case leaves the moderator’s reasons operating. The second undermines informed control. A fleeting involuntary blush in the first case is a poor substitute for the ability to begin a reasoned refusal.',
    revisit: 'Do you still agree with your judgment about the voluntary vote? In the capstone, defend a single account across otherwise similar cases.',
    sources: [['frankfurt', 'Read pages 829–839, paying attention to what makes the backup idle.'], ['responsibility', 'Read the discussions of alternatives, control, and historical conditions.']]
  }
];
