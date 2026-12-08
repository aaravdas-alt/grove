'use strict';

// Each case builds on the opening scenario and the primary reading in its path.
const pathJourneys = {
  absurdism: {
    question: 'Would you plant another garden?',
    answers: ['I’d plant it', 'I’d spend the time on something else', 'I’m unsure'],
    reasons: ['The work would matter while we did it', 'I want the result to last', 'I’d need to know what else we could do'],
    change: 'The school offers the same plot for exactly one season. You know the garden will be removed again.',
    test: 'What has the one-season limit shown?',
    options: [
      ['It settles whether the work is worth doing', 'It settles the fate of the garden. Whether that makes the work worthless depends on what you think gives the work value.'],
      ['It tests whether lasting results are necessary', 'Exactly. If you still see a reason to plant, you can distinguish value during the season from a lasting achievement. That distinction leaves Camus’s larger question about ultimate purpose open.'],
      ['It proves the loss was part of a larger plan', 'Knowing when the garden will be removed gives you an explanation of this event. It gives you no evidence of an ultimate purpose.']
    ],
    dives: {
      1: ['Does meaning have to come from something bigger than your life?', 'Separate a project’s value from a purpose that would explain life as a whole.', '#curriculum/lesson/the-cosmic-question'],
      4: ['Can resistance betray the people it defends?', 'Follow Camus’s argument that the way we oppose injustice can undermine the dignity we claim to defend.', '#curriculum/lesson/limits-of-revolt']
    }
  },
  buddhism: {
    question: 'What would you do first?',
    answers: ['Ask my friend what happened', 'Pause before replying', 'I’m unsure'],
    reasons: ['I want to understand what happened', 'I’m still replaying the missed evening', 'I want to be honest about what I need'],
    change: 'Your friend cancels again the following week. You notice that you’re already imagining the next cancellation.',
    test: 'What could you practice while asking your friend for a more reliable plan?',
    options: [
      ['Notice the difference between disappointment and replaying it', 'The disappointment is there. Noticing the extra strain of rehearsing what should have happened gives you room to respond deliberately.'],
      ['Decide disappointment means you’ve failed', 'The practice begins by attending to the feeling and the conditions around it. Turning disappointment into a verdict about yourself adds another demand.'],
      ['Drop the friendship because all plans change', 'Impermanence is a reason to expect change. You can still value the friendship and talk about what you need.']
    ],
    dives: {
      1: ['Is it the disappointment or the grip it has on you?', 'Take a closer look at craving through an experience you want to keep.', '#tree/term/buddhism/craving'],
      2: ['If all the parts are there, is there also a whole?', 'The nonself lesson asks what we identify with as experience changes. Use that as a bridge to a different question about parts and wholes. Mereological nihilists hold that parts never compose a further object.', '#tree/term/composition/mereological-nihilism'],
      5: ['Do feelings belong to a permanent self?', 'Try the argument about whether a changing experience can be the enduring thing you call “me.”', '#tree/term/buddhism/nonself']
    }
  },
  stoicism: {
    question: 'What would you focus on first?',
    answers: ['Fixing what people think of me', 'Working out what to do next', 'I’m unsure'],
    reasons: ['Their impression could affect the grade', 'I can ask for another chance', 'I want to know what caused the failure'],
    change: 'You learn the glitch happened because you skipped the equipment check.',
    test: 'What changes about what is up to you?',
    options: [
      ['I can own the missed check and prepare differently', 'You can acknowledge an earlier choice and take a better action now. The grade and your classmates’ reactions still depend on others.'],
      ['I can now decide how everyone sees me', 'Knowing the cause can help you explain it. Other people still form their own judgments.'],
      ['I have no responsibility because the glitch already happened', 'The failure is in the past. Your part in preparing for it and your response now are both open to judgment.']
    ],
    dives: {
      1: ['Can a choice be yours if it has a cause?', 'Epictetus asks what is up to us. Try a separate account of control that asks whether we act on our own reasons in a causally determined world.', '#tree/term/compatibilism/reasons-responsiveness'],
      3: ['Could a good life depend on luck?', 'Compare the Stoic emphasis on character with Aristotle’s account of flourishing across a life.', '#tree/term/virtue/flourishing']
    }
  },
  existentialism: {
    question: 'Would you ask to lead the next meeting?',
    answers: ['I’d ask', 'I’d keep taking notes for now', 'I’m unsure'],
    reasons: ['The old role leaves room for a new choice', 'The team is counting on me', 'I’m worried about how the team would react'],
    change: 'Your teammates agree to let you lead if you help someone else learn to take notes first.',
    test: 'How does the new condition affect your freedom?',
    options: [
      ['It gives me a new option with a commitment attached', 'The team helps shape what is possible. You can still decide how to take up the option and whether to accept the responsibility it brings.'],
      ['It makes the team completely responsible for my choice', 'The team affects the options. You still have to decide what to do with the offer.'],
      ['It shows I can choose any role at any time', 'The offer gives you one specific possibility. The way it depends on other people helps explain why Beauvoir takes circumstances seriously.']
    ],
    dives: {
      1: ['What do other people make possible for you?', 'Take Sartre’s question about choosing a role into Beauvoir’s question about the social conditions of choice.', '#tree/term/beauvoir/conditions-of-choice'],
      5: ['What can justify a commitment when you can’t be certain?', 'Compare existential choice with Camus’s account of acting without a final guarantee.', '#curriculum/lesson/revolt-and-creation']
    }
  },
  daoism: {
    question: 'What would you try with the study group?',
    answers: ['Direct the discussion more firmly', 'Give people more room to respond', 'I’m unsure'],
    reasons: ['The group needs a clearer direction', 'My interventions might be getting in the way', 'I don’t yet know why people went quiet'],
    change: 'A group member tells you they stay quiet because they don’t know what the group is trying to accomplish.',
    test: 'What could you change without taking over the conversation?',
    options: [
      ['Assign everyone an opinion to defend', 'That might get people talking, but it would give them less room to bring their own questions to the group.'],
      ['Agree on one clear question and let people choose how to answer', 'A small change to the conditions can help people participate on their own. It illustrates how acting without forcing can include deliberate action.'],
      ['Leave the goal unclear and wait', 'Silence can help when there is room to think. Here, someone has identified a specific barrier you can remove.']
    ],
    dives: {
      1: ['When does an intervention get in the way?', 'Follow the Dao De Jing’s idea of acting without forcing into a case about leading others.', '#tree/term/daoism/acting-without-forcing'],
      5: ['Can a routine make people freer to participate?', 'Compare doing less with the Confucian idea that a shared ritual can teach people how to make room for one another.', '#tree/term/confucianism/humaneness-and-ritual']
    }
  },
  confucianism: {
    question: 'What would help the new student feel welcome?',
    answers: ['Invite them to join the activity', 'Ask privately how they’d like to take part', 'I’m unsure'],
    reasons: ['A greeting alone left them on the sidelines', 'They may want some space', 'A consistent welcome might teach others how to include people'],
    change: 'The student says they would prefer to watch for their first meeting.',
    test: 'What would a considerate welcome look like now?',
    options: [
      ['Insist they participate so the welcome is fair', 'Treating everyone alike can be helpful, but insisting here overlooks what this person told you about how they want to join.'],
      ['Make it easy to watch and keep the invitation open', 'The gesture still has a public form others can learn from. Listening to the student helps it express genuine consideration.'],
      ['Stop including them in future invitations', 'Their preference is about this meeting. A welcome can respect it and leave room for a different choice next time.']
    ],
    dives: {
      1: ['Can a social habit help you learn to care?', 'Look at how a gesture can express humaneness and how it can come apart from the concern it is meant to show.', '#tree/term/confucianism/humaneness-and-ritual'],
      3: ['Is imagining yourself in their place enough?', 'Use care ethics to ask what a particular person needs, even when your own needs would be different.', '#tree/term/care/attention-and-dependence']
    }
  },
  utilitarianism: {
    question: 'Which use of the class budget would you favor?',
    answers: ['The celebration', 'Fixing the access problem', 'I’d want more information'],
    reasons: ['A lot of people would enjoy the celebration', 'Access would improve participation over time', 'It might be possible to do some of both'],
    change: 'An accessible room becomes available at no cost. It has room for everyone, but the club could meet there half as often.',
    test: 'What new comparison would Mill’s approach ask you to make?',
    options: [
      ['Compare who can take part and how much participation each plan allows', 'Yes. The free room opens the club to more people and reduces meeting time. Both are consequences, alongside the benefits of spending the money elsewhere.'],
      ['Pick the room because it costs the least', 'Cost frees money for other uses. It gives you one part of the welfare comparison.'],
      ['Count which option gets the most votes', 'Votes tell you something about preferences. They can miss large effects on a few people, including people who could not previously join the club.']
    ],
    dives: {
      1: ['Would you choose the same rule without knowing who you’ll be?', 'Compare counting everyone’s welfare with Rawls’s way of testing the fairness of a rule before you know where you stand.', '#tree/term/justice/the-original-position'],
      3: ['Can good outcomes justify breaking a promise?', 'Compare Mill’s attention to trust and consequences with Kant’s test for whether a rule could guide everyone.', '#tree/term/duty/universal-law']
    }
  },
  'virtue-ethics': {
    question: 'How would you respond if a teammate took credit for someone else’s work?',
    answers: ['Correct it in front of everyone', 'Speak to the teammate privately', 'I’m unsure'],
    reasons: ['The real contribution deserves public credit', 'A public correction could cause unnecessary harm', 'I want to check who did the work'],
    change: 'You know who did the work, and your friend asks you to handle it privately.',
    test: 'What would practical wisdom ask you to consider now?',
    options: [
      ['How to restore credit while taking my friend’s request seriously', 'Both fairness and regard for your friend are relevant. A private conversation can be courageous if it takes the issue seriously and addresses the harm.'],
      ['Which reaction looks boldest to an audience', 'Being seen as bold leaves out whether the response is fitting. Your friend’s preference and the effect on credit both matter.'],
      ['Whether courage always calls for public action', 'Aristotle’s account makes the particulars matter. The courageous choice can differ when the stakes or the available responses change.']
    ],
    dives: {
      1: ['Could an activity feel fulfilling and still lack worth?', 'Put Aristotle’s account of a life lived well beside a modern argument about enjoyment and value.', '#curriculum/lesson/felt-and-worthwhile'],
      4: ['How can you tell what courage calls for here?', 'Test how practical wisdom changes when the same virtue is called for in two different situations.', '#tree/term/virtue/practical-wisdom']
    }
  }
};
