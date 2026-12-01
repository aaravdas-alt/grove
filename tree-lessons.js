'use strict';

const treeLessons = {
  doubt: {
    start: 'Before reading, write down what you think happened and one reason you believe it. Now ask whether your reason is evidence about the event, evidence about the person telling you, or both.',
    concept: {
      title: 'Reasons for belief and reasons why',
      paragraphs: [
        'A reason to believe something can differ from an explanation of what makes it true. You might believe a puddle froze because a reliable friend tells you it did. What explains the freezing is the drop in temperature. Your friend’s account helps you know what happened. It did not cause the puddle to freeze.',
        'There is also a difference between three people endorsing a claim and three people independently checking it. If they all rely on the same report, the strength of that report matters more than the number of times it gets repeated.'
      ],
      prompt: 'One friend took a photograph and two others saw the same photo. What can all three attest to? What would an independent piece of evidence look like?'
    },
    pressure: {
      title: 'When all the witnesses agree',
      explanation: 'Imagine three independent witnesses agree that Mara picked up a wallet. That might settle who took it from the floor. It leaves open whether she intended to steal it or return it. First separate the claim about what she did from the claim about what her action meant.',
      check: 'Descartes sets an especially demanding standard when he searches for a starting point immune to doubt. Ordinary inquiries often work with good evidence and some remaining uncertainty. The Socratic move in the Euthyphro asks a different question: whether a proposed definition explains the feature it is supposed to define.'
    },
    finish: {
      title: 'Name exactly what you know',
      explanation: 'Take the claim you wrote at the start and make it narrower. “I know the story is true” might become “I know three people repeated it, and I have one report about the event.” Identify what would justify moving from the narrower sentence to the stronger one.',
      prompt: 'Write two sentences about the wallet. Start one with “I have reason to believe…” and the other with “What would explain this is…”. Where would each thinker press you to slow down?',
      connection: 'Try the same pause when the claim you are judging is about your own worth.',
      next: 'praise'
    }
  },
  praise: {
    start: 'Recall an ordinary criticism, real or imagined. Write down the person’s words in one sentence and the conclusion you drew from them in a second sentence. What happened between the two?',
    concept: {
      title: 'The remark, the verdict, and the craving',
      paragraphs: [
        '“Your timing was off” is a claim someone could check against the performance. “I never belong on a stage” is a much larger conclusion. Pausing to distinguish them gives you room to correct your timing without accepting the larger verdict.',
        'Now imagine everyone loved your timing. A second problem can still arise if one evening’s approval has to secure how you feel about every future performance. Early Buddhist teaching uses craving to explain part of the strain of asking a changing experience to satisfy that demand.'
      ],
      prompt: 'Which sentence is a fact you can check, which is a sweeping judgment, and which expresses a demand? “They stopped clapping.” “I am a failure.” “I need them to keep liking me.”'
    },
    pressure: {
      title: 'What if the critic is right?',
      explanation: 'The person who called your performance embarrassing later points out a real mistake and apologizes for the way they spoke. You feel relieved about the apology and defensive when they describe the mistake. Decide separately what you would accept, what you would change, and what you might let go.',
      check: 'Epictetus’s distinction gives you room to consider the criticism before accepting the verdict you attached to it. The Buddhist reading asks what you are clinging to even once the verdict changes. Both questions can matter when the feedback is accurate.'
    },
    finish: {
      title: 'Take feedback without handing over the verdict',
      explanation: 'A useful reply can acknowledge something specific, ask for evidence, and leave the rest open. You could try “I may have rushed the second part. Can you show me where?” Then notice if your peace of mind still depends on what the person says next.',
      prompt: 'Return to your first two sentences. Write a third that takes any useful feedback seriously. Then say what part of your response concerns judgment and what part concerns craving.',
      connection: 'Follow the question of why an activity is worth doing when praise or a public result disappears.',
      next: 'work'
    }
  },
  promise: {
    start: 'Choose an answer before comparing the thinkers. If you would make the promise, say which benefit justifies it. If you would refuse, say what the friend is entitled to even in an urgent situation.',
    concept: {
      title: 'The rule of an action and its effects',
      paragraphs: [
        '“I need to get home” explains the goal. “When I urgently need money, I will promise to repay it even when I know I cannot” describes the policy you are acting on. Kant calls a person’s policy for acting a maxim. Once the policy is visible, he can ask what happens if anyone in those circumstances follows it.',
        'Mill asks you to account for the effects on everyone involved. That means more than balancing the ticket against the loan. Perhaps your friend cannot buy their own ticket without the repayment. Perhaps telling them the truth would lead them to offer a gift or suggest a cheaper route.'
      ],
      prompt: 'Write a full sentence describing the borrower’s policy. Then list three people or future decisions the promise could affect.'
    },
    pressure: {
      title: 'A more urgent trip',
      explanation: 'Suppose being there in person would let you prevent a serious loss for someone else. Your friend would still refuse the loan without a promise of repayment. Test the two arguments again with that additional fact.',
      check: 'Mill’s reasoning has a new consequence to weigh and still has to account for the lender, trust, and honest alternatives. Kant’s objection addresses the practice the false promise relies on. Increasing the benefit does not by itself answer that objection.'
    },
    finish: {
      title: 'Find the real point of disagreement',
      explanation: 'Two readers might reach the same answer and disagree about why. One might refuse because a false promise relies on others honoring a practice the borrower would undermine. The other might refuse because the foreseeable harm, including lost trust, outweighs the benefit.',
      prompt: 'Use one detail from each reading to explain what would have to change for that thinker’s argument to turn out differently. Then revisit your first answer.',
      connection: 'Consider how a person learns to notice what they owe someone before an urgent choice arises.',
      next: 'character'
    }
  },
  character: {
    start: 'Imagine making the invitation. Would it still be generous if you mainly wanted to look welcoming? Say what matters most to you at first: the act, the intention, or the kind of person it helps you become.',
    concept: {
      title: 'A habit can train attention',
      paragraphs: [
        'Someone learning music follows a teacher’s fingering before they can see why it works. A social practice can teach in a similar way. Following a custom can give you repeated chances to notice who needs a welcome and how to offer one.',
        'Repetition can also train the wrong response. If you invite people mainly so others will praise you, you may get better at performing generosity in public. Ask what changes in what you notice, why you act, and whether you would make the same choice with nobody watching.'
      ],
      prompt: 'Think of a courtesy that someone taught you. What did practicing it help you notice that you missed at first?'
    },
    pressure: {
      title: 'When courtesy gets in the way',
      explanation: 'The student says they look forward to a quiet lunch. Another student tells you they wish someone had invited them. The same gesture can express care in one case and ignore someone’s wishes in another.',
      check: 'For Aristotle, the situation tests whether practice has built judgment about what the particular person needs. In the Analects, the connection between ritual and humaneness gives you a reason to ask what concern the gesture expresses here. Both invite you to learn from the response.'
    },
    finish: {
      title: 'Judge the habit by what it teaches',
      explanation: 'Try a more flexible form of the invitation: “You’re welcome to join us whenever you’d like.” It gives the other person a real option. Notice what you would do if they never accepted. Would you resent them or keep finding ways to show care that suit them?',
      prompt: 'Use Aristotle’s idea of steady character and the Analects’ connection between ritual and humaneness. What would you practice for a week, and what evidence would tell you the practice was helping?',
      connection: 'Move from one practiced gesture to the examples a person in charge sets for a whole group.',
      next: 'leading'
    }
  },
  work: {
    start: 'Choose something you would keep doing if nobody saw the finished result. Write one reason to return to it and name one condition that would make you stop.',
    concept: {
      title: 'What the work produces and what happens while doing it',
      paragraphs: [
        'Some activities are worth doing partly because they produce something: a repaired chair, a finished draft, or a performance. Ask what happens when the product disappears. You may still have learned how to listen, noticed a new pattern, or spent an evening doing something that absorbed you.',
        'There is a larger question too. Even an excellent concert could leave you wondering what giving concerts is ultimately for. Improving at a craft answers one kind of question about a practice. It can leave the larger demand for a final purpose entirely open.'
      ],
      prompt: 'Name one value rehearsal creates during the activity, one result it might produce later, and one question neither value answers.'
    },
    pressure: {
      title: 'No concert and no improvement',
      explanation: 'Now imagine you already know the piece as well as you ever will. There is no audience coming. You can spend tomorrow evening playing with your friend, or do something entirely different.',
      check: 'An Aristotelian argument can still point to skill and friendship already at work in the activity. Camus’s Sisyphus brings a harder question into view: what changes in the way you face repetition when no final achievement can redeem it? The music example gives you a choice Sisyphus lacks, so account for that difference too.'
    },
    finish: {
      title: 'Decide what makes returning worthwhile',
      explanation: 'Read the Sisyphus passage again and notice the moment Camus chooses to discuss. Then read Aristotle’s description of flourishing as activity. Each directs attention to something happening in the present, though their reasons for attending to it differ.',
      prompt: 'If you return tomorrow, explain what you value in the doing and what questions you are willing to leave unresolved. Check whether that is the same answer you gave at the start.',
      connection: 'Ask what makes the decision to return something you can genuinely call your own.',
      next: 'freedom'
    }
  },
  freedom: {
    start: 'Think of a decision a friend could correctly predict you would make. What would their prediction depend on? Then imagine somebody physically preventing the other option. Say what changes in the second case.',
    concept: {
      title: 'Prediction, compulsion, and commitment',
      paragraphs: [
        'A prediction is a claim about what will happen. An explanation identifies something that helps account for it, like a preference for free evenings. A constraint makes an option harder or unavailable, such as a locked door or a schedule that leaves nobody to care for someone.',
        'An explanation can become a story that excuses you from owning the choice. “I always choose family” explains the pattern only partly. You may still have to decide what this commitment asks of you, whether it conflicts with other obligations, and what you can do about the conditions around it.'
      ],
      prompt: 'Give an example of a predictable decision you think is free. What would have to change for you to describe it as compelled?'
    },
    pressure: {
      title: 'A choice with real constraints',
      explanation: 'Imagine you want the promotion, but its hours would leave a younger family member without care. A friend predicts you will turn it down. Consider whether more flexible hours, help from another relative, or the option to decline safely would make a difference.',
      check: 'Hume asks about acting according to your will and distinguishes that from being physically prevented. Sartre directs attention to the way you take up a real situation through your decisions. Neither question can be resolved by the bare fact that the friend guessed correctly.'
    },
    finish: {
      title: 'Explain the freedom you are claiming',
      explanation: 'Try separating the conditions of a choice from the reasons for it. Point out which conditions were outside your control, what motives explained your choice, and what commitment the action expressed.',
      prompt: 'Write a short answer to “Was the promotion decision free?” Give one reason from Hume and one from Sartre, and state which part of the case each helps you explain.',
      connection: 'See what changes when the freedom in question depends on how a whole community is organized.',
      next: 'opportunity'
    }
  },
  leading: {
    start: 'Your team is waiting for permission to make the repair. Would you remove an approval step, demonstrate how to decide, or do something else? Name what you hope people will do the next time you are away.',
    concept: {
      title: 'Change the rule or change the example',
      paragraphs: [
        'People learn from official rules and from what actually happens around them. If a team charter invites initiative while mistakes draw public blame, the blame may be the more powerful lesson. Removing the approval step might help, or the team might keep waiting because the risk has stayed the same.',
        'An intervention can also make itself necessary. A leader who handles every small decision can leave people with few chances to build judgment. Ask which decisions require coordination or expertise and which people close to the work can already make well.'
      ],
      prompt: 'Sort two decisions on the team: one that needs a shared rule and one where a local decision would work. What explains the difference?'
    },
    pressure: {
      title: 'The repair works and nobody asks permission',
      explanation: 'A teammate notices a fault, finds a colleague who has fixed it before, and solves it. They leave a note so the rest of the team can learn from it. You only hear about it the next day.',
      check: 'The Dao De Jing asks who experiences the work as their own success. The Analects asks what conduct and practices helped people develop the judgment to act responsibly. The repair could count as evidence for both while leaving open how much guidance was needed to make it possible.'
    },
    finish: {
      title: 'Design a test for better leadership',
      explanation: 'Choose a low-stakes decision you would let the team make and a behavior you would model yourself. Look for a concrete sign of progress, such as people reporting errors early and being able to explain why a repair was sound.',
      prompt: 'Return to your original proposal. What would you personally do less of, and what would you practice more visibly? Explain what each text helps you notice.',
      connection: 'Think about how a practice builds the character of the person who will use that freedom.',
      next: 'character'
    }
  },
  opportunity: {
    start: 'Would you call the debate equally open if the same rule applies to everyone? Name one person who can make use of the rule and one person who might still struggle to speak.',
    concept: {
      title: 'Permission and the capacity to use it',
      paragraphs: [
        'The town can have a fair rule on paper and still have uneven participation. Being allowed to speak is one kind of freedom. Learning how to prepare an argument, finding time to attend, and expecting a fair hearing shape what a person is able to do with that permission.',
        'These obstacles call for different responses. A rule preventing officials from silencing criticism addresses a use of power. Practice sessions or a different meeting time address conditions that help someone become a speaker. Examine the particular obstacle before choosing the response.'
      ],
      prompt: 'Pick one reason a person might remain silent at an open meeting. Is it a restriction, a lack of opportunity to build a capacity, or something else?'
    },
    pressure: {
      title: 'When protection and support pull apart',
      explanation: 'The town offers a workshop to first-time speakers, then proposes requiring everyone to complete it before getting a turn. The workshop might help, but someone who cannot attend would lose a chance to speak.',
      check: 'Mill’s principle asks what harm to others could justify imposing the requirement on a competent adult. Wollstonecraft’s argument about education asks who has actually had a chance to develop and exercise judgment. The same workshop looks different when it becomes a condition of entry.'
    },
    finish: {
      title: 'Protect the chance to speak and make it usable',
      explanation: 'Draft two rules for the town. Give one rule that protects speakers from being silenced and one that helps people develop confidence or access. For each, identify which obstacle it removes and whether it introduces a new one.',
      prompt: 'Compare your plan with your first answer about equality. Find a line in each reading that supports one part of the plan and explain how far its argument reaches.',
      connection: 'Return to the question of who gets to exercise judgment when a group is used to waiting for approval.',
      next: 'leading'
    }
  }
};
