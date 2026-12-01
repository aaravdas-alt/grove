'use strict';

// Each fork is an editorial comparison. The reading target supplies its own source and edition.
const treeBranches = [
  {
    title: 'Judgment', question: 'What should I believe?', tone: 'sage',
    forks: [
      {
        id: 'doubt', title: 'When should I doubt myself?',
        scene: 'Three friends repeat the same story. You believe it until you discover they all heard it from one person. Which part of your certainty just fell away?',
        voices: [
          {name: 'René Descartes', claim: 'Find one belief that survives doubt.', argument: 'Even if the whole story is mistaken, you are thinking as you question it. Descartes uses that small certainty as a starting point. On its own it tells you nothing about whether the story is true.', look: 'Which claim survives even the possibility that you are dreaming?', href: '#read/what-can-i-know'},
          {name: 'Socrates in Plato', claim: 'Ask what your answer actually explains.', argument: 'In the Euthyphro, everyone agreeing that an act is holy still leaves a question. What makes it holy? Socrates asks his conversation partner to explain the connection his definition takes for granted.', look: 'Reverse the direction of the explanation. Does the definition still say the same thing?', href: '#read/what-makes-it-right'}
        ],
        test: 'Suppose every witness really did see the event. Which doubts would independent testimony settle? Which questions about what the event means would remain?'
      },
      {
        id: 'praise', title: 'Why does criticism sting?',
        scene: 'Ten people enjoyed your performance. One person called it embarrassing. On the walk home, theirs is the only voice you can hear.',
        voices: [
          {name: 'Epictetus', claim: 'Catch the judgment inside the impression.', argument: 'Someone spoke harshly. A second thought follows almost instantly: their words have made you worth less. Epictetus asks you to pause between hearing the remark and accepting that verdict. You can still use a fair criticism to improve.', look: 'Where does Epictetus locate your room to act after the remark has already been made?', href: '#path/stoicism/2'},
          {name: 'The Buddha', claim: 'Notice what you need the praise to do.', argument: 'In the first discourse, craving helps explain why changing experiences leave us dissatisfied. Even a glowing review brings strain if you need its pleasant feeling to last. Watch what happens as the wish to enjoy approval becomes a demand to keep it.', look: 'Find the different tasks the discourse gives you for suffering and for its cause.', href: '#path/buddhism/1'}
        ],
        test: 'Imagine the critic takes it all back. Which part of the problem disappears immediately? Which part could return the next time you perform?'
      }
    ]
  },
  {
    title: 'Action', question: 'How do I choose well?', tone: 'ochre',
    forks: [
      {
        id: 'promise', title: 'Can a good outcome justify a lie?',
        scene: 'A friend will lend you money for an urgent train ticket if you promise to pay it back on Friday. You already know you cannot. Should you make the promise?',
        voices: [
          {name: 'Immanuel Kant', claim: 'Ask whether your rule could work for everyone.', argument: 'Your plan depends on your friend believing a promise. Make false promises a general practice whenever someone needs cash, and the assurance you are relying on loses its force. Your own rule undermines the means you chose.', look: 'Find the step where universalizing the rule makes the promise itself impossible.', href: '#read/kant-universal-rule'},
          {name: 'John Stuart Mill', claim: 'Count everyone who bears the consequences.', argument: 'Getting home matters. So do the missed payment, your friend’s plans, and the trust future borrowers depend on. A serious calculation includes those less visible effects. Mill’s standard can give you strong reasons to keep promises even when breaking one is convenient.', look: 'Whose happiness counts when the traveler and the lender have different interests?', href: '#read/mill-greatest-happiness'}
        ],
        test: 'Now suppose the trip would prevent a much greater harm. Which part of Mill’s reasoning would change? Would that new fact answer Kant’s objection to the promise?'
      },
      {
        id: 'character', title: 'Can you practice becoming good?',
        scene: 'A new student eats alone. You invite them over because someone once taught you that it is polite. Does it matter that the gesture still feels rehearsed?',
        voices: [
          {name: 'Aristotle', claim: 'Repeated choices shape what comes naturally.', argument: 'Practice can train you to notice who is being left out. But someone can perform a generous act by accident or for applause. For Aristotle, character also involves understanding the act, choosing it for its own sake, and becoming steady in that choice.', look: 'What separates doing one just thing from acting as a just person would?', href: '#path/virtue-ethics/2'},
          {name: 'Confucius', claim: 'Give care a form another person can recognize.', argument: 'A greeting, an invitation, or a place set at a table can teach attention to another person. In the Analects, ritual and humaneness belong together. Going through the motions raises the question of what feeling and understanding give the gesture life.', look: 'What question does Confucius ask about performing a ritual without humaneness?', href: '#path/confucianism/2'}
        ],
        test: 'The student tells you they like a quiet lunch. Would repeating yesterday’s invitation still count as good practice? What would each account ask you to notice?'
      }
    ]
  },
  {
    title: 'Meaning', question: 'What makes life my own?', tone: 'clay',
    forks: [
      {
        id: 'work', title: 'Is unfinished work worthwhile?',
        scene: 'Every evening you rehearse a piece of music with a friend. The concert is canceled. Looking back, what made those evenings worth anything?',
        voices: [
          {name: 'Albert Camus', claim: 'Consider the moment you turn back to the task.', argument: 'Camus pauses on Sisyphus walking downhill. He knows exactly what awaits him. That clear awareness matters because it changes his relation to work whose ending he cannot change. Could you return to the piano without a promise that the practice will add up to something final?', look: 'Why does Camus linger on the descent, when the rock is already out of Sisyphus’s hands?', href: '#path/absurdism/3'},
          {name: 'Aristotle', claim: 'An activity can carry its end within it.', argument: 'Aristotle describes flourishing as activity across a life. If you listened closely, played skillfully, and learned to respond to your friend, some of what you wanted was already happening in rehearsal. The canceled performance cannot take that activity out of your life.', look: 'Why does Aristotle ask what a person does well over time?', href: '#read/good-life'}
        ],
        test: 'Suppose you will never get any better at the piece. Would you still return tomorrow? How much does your answer depend on excellence, and how much on facing the repetition freely?'
      },
      {
        id: 'freedom', title: 'Is a predictable choice still free?',
        scene: 'A friend correctly predicts you will turn down a promotion because you value your evenings. If they knew your answer before you gave it, how free was the choice?',
        voices: [
          {name: 'David Hume', claim: 'Look for what lets you act on your will.', argument: 'A friend can predict you precisely because they understand what you care about. For Hume, that connection is compatible with liberty. A locked door that stops you leaving is a different kind of obstacle from a motive that explains why you stay.', look: 'Why does Hume introduce a prisoner when he defines liberty?', href: '#read/choices-and-causes'},
          {name: 'Jean-Paul Sartre', claim: 'Ask what you are making of your situation.', argument: 'Sartre draws attention to how a description can become an excuse. Saying you are “just that kind of person” can hide the commitment you renew by turning the job down. Your history and obligations are real. You still have to decide what they ask of you here.', look: 'Where does the lesson distinguish acknowledging your situation from treating a role as destiny?', href: '#path/existentialism/2'}
        ],
        test: 'Change one detail. You would love the job, but the new hours would leave someone without care. What can a prediction tell us about this choice, and what would only the chooser be able to explain?'
      }
    ]
  },
  {
    title: 'Life together', question: 'What do we owe others?', tone: 'slate',
    forks: [
      {
        id: 'leading', title: 'When should a leader step back?',
        scene: 'Your team waits for your approval before making even a small repair. You wanted them to feel supported. Somehow you have taught them to wait.',
        voices: [
          {name: 'Laozi', claim: 'Leave enough room for others to act.', argument: 'Chapter 17 of the Dao De Jing imagines people finishing the work and experiencing it as their own achievement. In the repair shop, that might mean removing an approval step and seeing what the team can already do together.', look: 'Who gets to say what they accomplished at the end of the chapter?', href: '#path/daoism/5'},
          {name: 'Confucius', claim: 'Show what responsible action looks like.', argument: 'The Analects asks what people learn from a leader’s conduct. If you demand initiative yet punish a repair that goes wrong, the example you set defeats the rule you announced. Taking responsibility for one of your own mistakes could teach more than a new policy.', look: 'What does leadership through example cultivate that fear of punishment leaves out?', href: '#path/confucianism/5'}
        ],
        test: 'A teammate quietly fixes an error and takes credit. Is your absence from that story a sign of successful leadership? What else would you want to know?'
      },
      {
        id: 'opportunity', title: 'Is permission enough for freedom?',
        scene: 'A town opens a public debate to everyone. A few residents have practiced speaking for years. Others grew up being told to keep quiet. Does everyone now have the same freedom to participate?',
        voices: [
          {name: 'John Stuart Mill', claim: 'Demand a reason for coercion.', argument: 'In On Liberty, Mill asks when society may compel an adult for their own good. Calling someone’s opinion foolish does little to justify silencing them. In the town hall, begin by asking who can stop a speaker and what harm could justify that power.', look: 'Where does Mill distinguish preventing harm to others from deciding what is best for the speaker?', href: '#read/limits-of-freedom'},
          {name: 'Mary Wollstonecraft', claim: 'Examine who has learned to use their judgment.', argument: 'Wollstonecraft challenges an education that trains women to seek approval while others practice reasoning for themselves. An open door matters, but entering the debate also takes opportunities to question, make mistakes, and develop confidence in one’s judgment.', look: 'What sort of power does Wollstonecraft want education to put within a person’s reach?', href: '#read/wollstonecraft-equal-education'}
        ],
        test: 'The town can protect every speaker from interruption or offer first-time speakers a place to practice. What different obstacle would each measure remove?'
      }
    ]
  }
];
