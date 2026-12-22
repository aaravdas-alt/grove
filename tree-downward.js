'use strict';

const ideaGroups = [
  {
    id: 'meaning', title: 'Existence & meaning', question: 'How do we live with freedom and uncertainty?',
    nodes: [
      {
        id: 'nihilism', title: 'Nihilism', names: 'A family of philosophical positions',
        idea: 'What would it mean for familiar sources of value or purpose to lose their authority?',
        concepts: [
          ['Moral nihilism', 'A family of views that deny objective moral facts or truths. Ask what would make a moral claim true and what grounds disagreement.'],
          ['Existential nihilism', 'The view that human life lacks inherent meaning. This raises a further question about whether relationships and commitments can give a life meaning.']
        ],
        read: ['Read about Nietzsche’s critique of morality', 'https://plato.stanford.edu/entries/nietzsche-moral-political/'],
        links: [['existentialism', 'Compare how existentialists respond to the loss of inherited answers', 'conceptual']]
      },
      {
        id: 'phenomenology', title: 'Phenomenology', names: 'Edmund Husserl · Martin Heidegger',
        idea: 'Begin by describing how the world appears in lived experience.',
        concepts: [
          ['Intentionality', 'An experience is typically directed at something. Remembering a room, imagining it, and standing in it are different ways of experiencing the same room.'],
          ['Being-in-the-world', 'Heidegger emphasizes our practical involvement in a world already full of purposes. You usually encounter a door by opening it, long before you consider what kind of object it is.']
        ],
        read: ['Read about phenomenology', 'https://plato.stanford.edu/entries/phenomenology/'],
        links: [['existentialism', 'Follow phenomenology into Sartre’s account of experience', 'influence']]
      },
      {
        id: 'existentialism', history: 'existentialism', title: 'Existentialism',
        concepts: [
          ['Freedom and responsibility', 'Sartre asks how a choice can take responsibility for a situation we did not choose. Trying to live as though our roles decide everything can be a form of bad faith.'],
          ['Faith and commitment', 'Kierkegaard, a precursor to existentialism, explores the difficulty of committing oneself in faith when detached reasoning alone cannot settle what to do.'],
          ['Situated freedom', 'Beauvoir asks how other people and institutions shape the possibilities through which a person can exercise freedom.']
        ],
        links: [['absurdism', 'Compare Camus on living without an ultimate answer', 'conceptual'], ['beauvoir', 'Follow Beauvoir into questions about society', 'conceptual']]
      },
      {
        id: 'absurdism', history: 'absurdism', title: 'Absurdism',
        concepts: [
          ['The absurd', 'The tension between wanting the world to explain our lives and finding that it offers no answer we can verify.'],
          ['Revolt', 'Camus asks how to keep living and acting with that tension still in view. His image of Sisyphus returning down the hill gives the idea a concrete form.']
        ],
        links: [['virtue', 'Compare Camus and Aristotle on the value of an activity', 'conceptual']]
      },
      {
        id: 'buddhism', history: 'buddhism', title: 'Buddhist philosophy',
        concepts: [
          ['Nonself', 'Consider a feeling you cannot keep from changing. Early Buddhist texts ask whether something like that could be an enduring self.'],
          ['Craving', 'Notice the difference between enjoying a good experience and insisting that it stay exactly as it is.']
        ],
        links: [['stoicism', 'Compare craving and judgment as sources of distress', 'conceptual']]
      },
      {
        id: 'meaning-in-life', title: 'Meaning in life', names: 'Leo Tolstoy · Susan Wolf · Thomas Nagel',
        idea: 'What makes a life meaningful, and does the answer depend on anything beyond the person living it?',
        concepts: [
          ['Religious meaning', 'Some accounts hold that a life gains meaning by fitting a purpose set by God. Tolstoy asks whether anything finite could matter if death ends everything.'],
          ['Secular humanism', 'Other accounts look for meaning in human goods such as love, knowledge, and work, with no appeal to anything beyond the natural world.'],
          ['Self-created meaning', 'Some philosophers argue that we give our lives meaning through what we choose to care about. Wolf asks whether caring is enough if the thing cared about has no worth.']
        ],
        read: ['Read about the meaning of life', 'https://plato.stanford.edu/entries/life-meaning/'],
        links: [['nihilism', 'Compare the view that life has no inherent meaning', 'conceptual'], ['value-meaning', 'Ask what gives something value in the first place', 'conceptual']]
      },
      {
        id: 'death', title: 'Death & mortality', names: 'Epicurus · Lucretius · Thomas Nagel',
        idea: 'Is death bad for the person who dies, and how should knowing we will die change how we live?',
        concepts: [
          ['Immortality', 'Ask whether living forever would be good for you. Some philosophers argue that an endless life would eventually lose the shape that makes a life worth living.'],
          ['Legacy and significance', 'People often hope something of them continues after death, through children, work, or memory. Ask what exactly would be continuing.'],
          ['A good death', 'Epicurus argues that death is nothing to us, because where death is, we are not. Nagel replies that death can still be bad by depriving us of goods we would otherwise have had.']
        ],
        read: ['Read about death', 'https://plato.stanford.edu/entries/death/'],
        links: [['existentialism', 'Follow Heidegger on living toward death', 'conceptual'], ['stoicism', 'Compare the Stoic practice of remembering mortality', 'conceptual']]
      }
    ]
  },
  {
    id: 'knowledge', title: 'Knowledge & reality', question: 'Where does knowledge come from?',
    nodes: [
      {
        id: 'rationalism', history: 'descartes', title: 'Rationalism', names: 'René Descartes · Baruch Spinoza · G. W. Leibniz',
        concepts: [
          ['Methodical doubt', 'Descartes sets aside beliefs he can doubt, then asks what he can know from the very act of doubting.'],
          ['Reason and demonstration', 'Spinoza builds his Ethics around definitions, axioms, and demonstrations. Ask what establishes the first steps of an argument constructed this way.']
        ],
        links: [['empiricism', 'Compare reason and experience as starting points', 'opposition'], ['idealism', 'Follow Kant’s response to questions about reason and experience', 'influence']]
      },
      {
        id: 'empiricism', history: 'hume', title: 'Empiricism', names: 'John Locke · George Berkeley · David Hume',
        concepts: [
          ['Ideas from experience', 'Locke distinguishes sensation from reflection on what our minds do. He uses both to explain how we acquire ideas.'],
          ['The limits of expectation', 'Hume asks what supports our expectation that familiar patterns will continue. Repeated observation explains the expectation and leaves a question about its justification.']
        ],
        links: [['idealism', 'Follow the problem of experience into Kant’s reply', 'influence']]
      },
      {
        id: 'idealism', title: 'Idealism', names: 'Immanuel Kant · G. W. F. Hegel',
        idea: 'How does the structure of thought shape the world we can experience or understand?',
        concepts: [
          ['Transcendental idealism', 'Kant asks which features of experience depend on how our minds organize what is given to us. Space and time are central examples.'],
          ['Absolute idealism', 'Hegel explores how a form of thought reveals its own limits and can develop into a richer account. His project extends to history and social life.']
        ],
        read: ['Read about Kant’s transcendental idealism', 'https://plato.stanford.edu/entries/kant-transcendental-idealism/'],
        links: [['rationalism', 'Return to the role of reason', 'conceptual'], ['empiricism', 'Return to what experience can supply', 'conceptual']]
      },
      {
        id: 'pragmatism', title: 'Pragmatism', names: 'Charles S. Peirce · William James · John Dewey',
        idea: 'Clarify an idea by asking what practical difference accepting it would make.',
        concepts: [
          ['The pragmatic maxim', 'Peirce asks what possible effects we would expect if a concept applied. If two explanations make exactly the same practical difference, ask what their disagreement amounts to.'],
          ['Inquiry through practice', 'Dewey treats inquiry as a response to a troublesome situation. Form a proposal, try it, and use what happens to decide what to revise.']
        ],
        read: ['Read about pragmatism', 'https://plato.stanford.edu/entries/pragmatism/'],
        links: [['utilitarianism', 'Compare practical consequences in inquiry and in ethics', 'conceptual']]
      },
      {
        id: 'skepticism', title: 'Skepticism', names: 'Pyrrho · Sextus Empiricus · René Descartes',
        idea: 'Can we know anything at all, and what should we do if we cannot be certain?',
        concepts: [
          ['Ancient skepticism', 'Pyrrhonian skeptics set opposing arguments against each other until judgment is suspended. They claimed that suspending judgment brought peace of mind.'],
          ['Academic skepticism', 'Skeptics in Plato’s Academy argued that nothing can be known for certain, while allowing that some views are more persuasive than others.'],
          ['Methodological skepticism', 'Descartes doubts everything he can as a method, hoping to reach something that survives every doubt. Ask whether the method can rebuild what it tears down.']
        ],
        read: ['Read about skepticism', 'https://plato.stanford.edu/entries/skepticism/'],
        links: [['rationalism', 'Follow Descartes from doubt to certainty', 'conceptual'], ['induction', 'Compare Hume’s doubts about induction', 'conceptual'], ['epistemology', 'Ask what a belief needs to count as knowledge', 'conceptual']]
      },
      {
        id: 'epistemology', title: 'Knowledge and justification', names: 'Edmund Gettier · G. E. Moore',
        idea: 'Could you have a good reason and get the right answer by luck?',
        concepts: [
          ['Epistemic luck', 'A belief can match the world by coincidence. A broken clock can display the right time without tracking it.'],
          ['Closure', 'If you know a claim and competently infer a consequence, closure says that knowledge can extend to the consequence. Skeptical arguments put pressure on this principle.']
        ],
        read: ['Read about epistemology', 'https://plato.stanford.edu/entries/epistemology/'],
        links: [['skepticism', 'Compare the reasons for doubting ordinary knowledge', 'conceptual'], ['induction', 'Ask what justifies a prediction', 'conceptual']]
      },
      {
        id: 'induction', title: 'The problem of induction', names: 'David Hume',
        idea: 'What warrants expecting an observed pattern to continue?',
        concepts: [
          ['Inductive support', 'Observations can make a conclusion plausible without guaranteeing it. Ask how the observed cases differ from the ones you predict.'],
          ['Hume’s dilemma', 'A break in a pattern is conceivable, and an appeal to past success already assumes past success bears on the future.']
        ],
        read: ['Read about the problem of induction', 'https://plato.stanford.edu/entries/induction-problem/'],
        links: [['empiricism', 'Read the challenge within Hume’s account of experience', 'conceptual']]
      },
      {
        id: 'realism', title: 'Realism vs. anti-realism', names: 'Hilary Putnam · Bas van Fraassen',
        idea: 'Does the world have a shape of its own, independent of how we think and talk about it?',
        concepts: [
          ['Metaphysical realism', 'The view that there is a mind-independent world, and that true statements are true because of how that world is.'],
          ['Scientific realism', 'The view that our best scientific theories are approximately true, including what they say about things we cannot observe, such as electrons.'],
          ['Constructivism', 'The view that some facts depend on human concepts, practices, or agreement. Ask which facts would change if we changed how we talk.']
        ],
        read: ['Read about realism', 'https://plato.stanford.edu/entries/realism/'],
        links: [['idealism', 'Compare Kant on the world as we experience it', 'conceptual'], ['pragmatism', 'Compare truth as what works in inquiry', 'conceptual']]
      },
      {
        id: 'composition', title: 'Parts and wholes', names: 'Peter van Inwagen · David Lewis · Peter Unger',
        idea: 'When do several things make up one more thing?',
        concepts: [
          ['Mereological nihilism', 'On this view, no objects compose a larger object. A common version explains the appearance of a table by appealing to partless things arranged tablewise. The view leaves the arrangement to explain what we touch and see.'],
          ['Unrestricted composition', 'On this view, any things compose a whole, even a shoe and the Moon. The same rule applies to tables and scattered parts. A scattered whole need not be something we ordinarily name or use.'],
          ['Restricted composition', 'On these views, things compose a whole only under certain conditions. Peter van Inwagen proposes that material parts compose something when their activity constitutes a life. Other proposals appeal to conditions like physical bonding or functional unity.']
        ],
        read: ['Read about the Special Composition Question', 'https://plato.stanford.edu/entries/mereology/#ComQue'],
        links: [['identity', 'Ask what persists when an object’s parts change', 'conceptual']]
      }
    ]
  },
  {
    id: 'freedom', title: 'Freedom & agency', question: 'Are we free, and what makes us who we are?',
    nodes: [
      {
        id: 'free-will', title: 'Free will', names: 'Augustine · Thomas Hobbes · Harry Frankfurt',
        idea: 'When you choose, could you really have chosen otherwise?',
        concepts: [
          ['Libertarianism', 'In this debate, libertarians hold that free will exists and is incompatible with determinism, so some choices are not fixed in advance.'],
          ['Compatibilism', 'Compatibilists hold that determinism can coexist with free will. They disagree about which kinds of control are sufficient.'],
          ['God and free will', 'If God knows in advance what you will choose, ask whether you can still choose otherwise. Augustine and Boethius both work through this puzzle.']
        ],
        read: ['Read about free will', 'https://plato.stanford.edu/entries/freewill/'],
        links: [['determinism', 'Ask whether the past fixes every choice', 'conceptual'], ['responsibility', 'Ask what freedom is needed for blame and praise', 'conceptual'], ['compatibilism', 'Ask which kinds of control can coexist with determinism', 'conceptual']]
      },
      {
        id: 'determinism', title: 'Determinism', names: 'Pierre-Simon Laplace · Baruch Spinoza',
        idea: 'If every event follows from earlier causes and the laws of nature, what room is left for choice?',
        concepts: [
          ['Hard determinism', 'The view that determinism is true and leaves no room for free will. Some hard determinists conclude that blame should be rethought.'],
          ['Soft determinism', 'A view that combines the claim that determinism is true with the claim that people can still act freely.'],
          ['Fatalism', 'Fatalism says what will happen will happen whatever we do. Determinism differs, since on that view our choices are among the causes of what happens.']
        ],
        read: ['Read about causal determinism', 'https://plato.stanford.edu/entries/determinism-causal/'],
        links: [['free-will', 'Compare views that make room for free choice', 'conceptual'], ['rationalism', 'Follow Spinoza’s necessitarian world', 'conceptual']]
      },
      {
        id: 'compatibilism', title: 'Compatibilism', names: 'David Hume · John Martin Fischer · Mark Ravizza',
        idea: 'Could a decision be determined and still express your control?',
        concepts: [
          ['Conditional liberty', 'Hume asks whether you can carry out a different action if you choose it. A compulsion can put pressure on this account by preventing the choice itself.'],
          ['Reasons-responsiveness', 'Ask how the actual decision process would recognize or react to relevant reasons in other circumstances, and whether the process is yours.']
        ],
        read: ['Read about compatibilism', 'https://plato.stanford.edu/entries/compatibilism/'],
        links: [['determinism', 'Compare compatibilism with hard determinism on whether determined choices can be free', 'opposition'], ['responsibility', 'Test control with an inactive intervener', 'conceptual']]
      },
      {
        id: 'human-nature', title: 'Human nature', names: 'Aristotle · Thomas Hobbes · Jean-Jacques Rousseau',
        idea: 'Is there a fixed human nature, and how much of who we are is shaped by society?',
        concepts: [
          ['The rationalist view', 'Aristotle defines humans as rational animals. On this view, reason is what sets us apart and what we should cultivate.'],
          ['The social constructivist view', 'This view stresses how culture, language, and institutions shape traits that seem natural. Ask which of your habits would be different in another century.'],
          ['Biological naturalism', 'This view looks to evolution, genes, and the brain to explain human behavior, and asks what limits biology sets on what we can become.']
        ],
        read: ['Read about human nature', 'https://plato.stanford.edu/entries/human-nature/'],
        links: [['social-contract', 'Compare Hobbes and Rousseau on people before society', 'conceptual'], ['existentialism', 'Compare Sartre’s claim that existence precedes essence', 'opposition']]
      },
      {
        id: 'autonomy', title: 'Autonomy', names: 'Immanuel Kant · John Stuart Mill',
        idea: 'What does it mean to govern yourself, and when may others step in?',
        concepts: [
          ['Individualism', 'Individualism treats each person as the main authority over their own life, with goals that need no one else’s approval.'],
          ['Paternalism', 'Paternalism limits someone’s choices for their own good, as with seatbelt laws. Mill argues that harm to others, not to oneself, is the only good reason to restrict liberty.'],
          ['Self-determination', 'Kant links autonomy to giving yourself moral law through reason. Ask whether following your desires counts as governing yourself.']
        ],
        read: ['Read about autonomy', 'https://plato.stanford.edu/entries/autonomy-moral/'],
        links: [['duty', 'Follow Kant’s account of the moral law', 'conceptual'], ['beauvoir', 'Ask what conditions freedom depends on', 'conceptual']]
      },
      {
        id: 'responsibility', title: 'Responsibility', names: 'Aristotle · P. F. Strawson',
        idea: 'When is a person rightly praised or blamed for what they did?',
        concepts: [
          ['Moral responsibility', 'Aristotle says we are responsible for what we do knowingly and without being forced. Strawson looks at the resentment and gratitude we feel toward each other.'],
          ['Causal responsibility', 'Being a cause of harm is different from being to blame for it. A sleepwalker can break a vase without being blamed for it.'],
          ['Collective responsibility', 'Ask whether a group such as a company or a nation can be responsible, and whether members share blame for what the group does.']
        ],
        read: ['Read about moral responsibility', 'https://plato.stanford.edu/entries/moral-responsibility/'],
        links: [['free-will', 'Ask what freedom responsibility requires', 'conceptual'], ['justice', 'Follow responsibility into questions of justice', 'conceptual']]
      },
      {
        id: 'identity', title: 'Identity & self', names: 'John Locke · David Hume · Derek Parfit',
        idea: 'What makes you the same person over time?',
        concepts: [
          ['Essentialism', 'Essentialism holds that a self has some core feature, such as a soul, that stays the same through change.'],
          ['Narrative identity', 'This view says we become selves by telling a story that links our past, present, and future. Ask what happens to someone who loses the thread.'],
          ['The bundle theory', 'Hume looked inward for a self and found only a stream of perceptions. He concluded that the self is a bundle of experiences with nothing holding them together.']
        ],
        read: ['Read about personal identity', 'https://plato.stanford.edu/entries/identity-personal/'],
        links: [['buddhism', 'Compare the Buddhist teaching of nonself', 'conceptual'], ['empiricism', 'Follow Hume’s empiricism', 'conceptual']]
      }
    ]
  },
  {
    id: 'ethics', title: 'Ethics & action', question: 'What makes an action or a life good?',
    nodes: [
      {
        id: 'virtue', history: 'aristotle', title: 'Virtue ethics',
        concepts: [
          ['Flourishing', 'Aristotle asks what it means to live well across a whole life. Look at the activities and relationships that make that life go well.'],
          ['Practical wisdom', 'A courageous response depends on judging what the situation calls for. Practice can help a person recognize what matters here and now.']
        ],
        links: [['stoicism', 'Compare two accounts of virtue', 'conceptual'], ['care', 'Compare character and attention to relationships', 'conceptual']]
      },
      {
        id: 'stoicism', history: 'stoicism', title: 'Stoicism',
        concepts: [
          ['What is up to us', 'Epictetus separates the judgment or choice we can work on from an outcome that also depends on other people and events.'],
          ['Virtue and judgment', 'A setback can be painful and still leave room for a just or courageous response. Ask what responding well would demand today.']
        ],
        links: [['virtue', 'Compare Stoic virtue with Aristotle’s flourishing', 'conceptual']]
      },
      {
        id: 'duty', history: 'kant', title: 'Duty and universal rules',
        concepts: [
          ['Maxims', 'A maxim states the policy you are following. For a false promise, spell out the conditions, the act, and what you hope it will accomplish.'],
          ['Universal law', 'Ask whether you could will that everyone follow the same policy in those conditions. Does it undermine the very practice on which it relies?']
        ],
        links: [['utilitarianism', 'Compare Kant and Mill on promises and outcomes', 'opposition']]
      },
      {
        id: 'utilitarianism', history: 'utilitarianism', title: 'Utilitarianism',
        concepts: [
          ['The greatest happiness principle', 'The effects on everyone involved matter. Count indirect costs such as lost trust, and ask whom the first calculation leaves out.'],
          ['Quality of pleasures', 'Mill argues that kinds of enjoyment can differ in quality. This makes comparing outcomes more involved than counting how often people feel pleased.']
        ],
        links: [['duty', 'Compare an outcome-based account with a duty-based one', 'opposition']]
      },
      {
        id: 'daoism', history: 'daoism', title: 'Daoism',
        concepts: [['Acting without forcing', 'The Dao De Jing uses water to show how yielding and persistence can work together. Apply the image to a leader tempted to solve every problem personally.']],
        links: [['confucianism', 'Compare two approaches to leadership', 'conceptual']]
      },
      {
        id: 'relativism', title: 'Moral relativism', names: 'Herodotus · Ruth Benedict · Gilbert Harman',
        idea: 'Are moral truths the same for everyone, or do they depend on a culture or a person?',
        concepts: [
          ['Cultural relativism', 'Herodotus tells of Greeks and Callatians each horrified by the other’s funeral customs. Ask whether the fact of disagreement shows there is no right answer.'],
          ['Subjectivism', 'Subjectivism says a moral claim reports the speaker’s own attitude. On this view, two people who disagree may both be speaking truly.'],
          ['Contextualism', 'Contextualism says the truth of a moral claim can depend on the circumstances and standards in play, without making it a matter of mere opinion.']
        ],
        read: ['Read about moral relativism', 'https://plato.stanford.edu/entries/moral-relativism/'],
        links: [['nihilism', 'Compare the view that there are no moral truths at all', 'conceptual'], ['rights', 'Ask whether human rights are universal', 'conceptual']]
      },
      {
        id: 'applied-ethics', title: 'Applied ethics', names: 'Peter Singer · Martha Nussbaum',
        idea: 'How do moral theories guide decisions about real cases, from medicine to technology?',
        concepts: [
          ['Bioethics', 'Bioethics asks about consent, end-of-life care, and medical research. Ask who should decide when a patient cannot speak for themselves.'],
          ['AI and technology ethics', 'This field asks who is responsible when an algorithm causes harm, and how systems that make decisions about people should be held to account.'],
          ['Environmental ethics', 'Environmental ethics asks whether animals, species, or ecosystems matter for their own sake, and what we owe future generations.']
        ],
        read: ['Read about the ethics of AI', 'https://plato.stanford.edu/entries/ethics-ai/'],
        links: [['utilitarianism', 'Follow Singer’s utilitarian reasoning', 'conceptual'], ['care', 'Compare attention to particular relationships', 'conceptual']]
      }
    ]
  },
  {
    id: 'society', title: 'Society & power', question: 'How do ideas, institutions, and relationships shape our lives?',
    nodes: [
      {
        id: 'beauvoir', history: 'beauvoir', title: 'Situated freedom', lesson: 'opportunity',
        concepts: [['Conditions of choice', 'Beauvoir asks what it takes to support another person’s freedom. An institution can give someone permission and still deny them the resources to act on it.']],
        links: [['existentialism', 'Return to existential freedom and responsibility', 'conceptual'], ['care', 'Compare freedom and dependence', 'conceptual']]
      },
      {
        id: 'justice', history: 'justice', title: 'Justice as fairness',
        concepts: [['The original position', 'Imagine choosing social rules before finding out where you will stand within them. Which protections would you insist on if you could end up in the least advantaged position?']],
        links: [['utilitarianism', 'Compare fairness with maximizing overall welfare', 'opposition']]
      },
      {
        id: 'care', history: 'care', title: 'Care ethics',
        concepts: [['Attention and dependence', 'A good response starts by understanding the person’s particular circumstances. Try asking them what help would actually change their situation.']],
        links: [['virtue', 'Return to the role of judgment and character', 'conceptual']]
      },
      {
        id: 'confucianism', history: 'confucianism', title: 'Confucianism',
        concepts: [['Humaneness and ritual', 'A greeting or an invitation gives care a recognizable form. The Analects asks what a gesture expresses when the person performing it lacks concern for others.']],
        links: [['daoism', 'Compare example and restraint in leadership', 'conceptual'], ['care', 'Explore another account of relationships and responsibility', 'conceptual']]
      },
      {
        id: 'critical', title: 'Critiques of modernity', names: 'Michel Foucault · Jacques Derrida · Jean-François Lyotard',
        idea: 'Investigate how practices, language, and institutions give certain ideas authority.',
        concepts: [
          ['Power and knowledge', 'Foucault asks how institutions develop categories of people, and how those categories shape what can be said, studied, or done.'],
          ['Deconstruction', 'Derrida examines distinctions a text relies on and asks whether the text’s own reasoning makes those distinctions unstable.'],
          ['Grand narratives', 'Lyotard questions large stories that claim to explain history and give a single account of progress or legitimate knowledge.']
        ],
        read: ['Read about postmodern philosophy', 'https://plato.stanford.edu/entries/postmodernism/'],
        links: [['idealism', 'Compare with ambitious accounts of reason and history', 'conceptual'], ['justice', 'Ask what makes a principle for society legitimate', 'conceptual']]
      },
      {
        id: 'rights', title: 'Rights', names: 'John Locke · Jeremy Bentham · Eleanor Roosevelt',
        idea: 'What do we have rights to, and where do rights come from?',
        concepts: [
          ['Natural rights', 'Locke argues that people have rights to life, liberty, and property before any government exists, and that governments must protect them.'],
          ['Legal positivism', 'Positivists hold that rights exist only where law creates them. Bentham called natural rights nonsense upon stilts.'],
          ['Universal human rights', 'The 1948 Universal Declaration of Human Rights claims rights for every person everywhere. Ask what can ground a right that every culture must respect.']
        ],
        read: ['Read about rights', 'https://plato.stanford.edu/entries/rights/'],
        links: [['social-contract', 'Follow Locke into the social contract', 'conceptual'], ['relativism', 'Ask whether moral standards are universal', 'conceptual']]
      },
      {
        id: 'political-order', title: 'Political order', names: 'John Locke · Edmund Burke · Karl Marx',
        idea: 'How should a society be organized, and what should a government do?',
        concepts: [
          ['Liberalism', 'Liberalism puts individual liberty first and asks government to stay neutral among the different ways people choose to live.'],
          ['Conservatism', 'Burke argues that inherited institutions carry wisdom no single generation could design, so change should come slowly.'],
          ['Socialism and Marxism', 'Marx argues that economic relations shape politics and that capitalism divides society into classes with opposed interests.']
        ],
        read: ['Read about liberalism', 'https://plato.stanford.edu/entries/liberalism/'],
        links: [['justice', 'Compare Rawls on a fair society', 'conceptual'], ['critical', 'Follow critiques of power and institutions', 'conceptual']]
      },
      {
        id: 'social-contract', title: 'Social contract', names: 'Thomas Hobbes · John Locke · Jean-Jacques Rousseau',
        idea: 'Why should anyone obey a government, and what would people agree to before there was one?',
        concepts: [
          ['Hobbes', 'Without government, Hobbes says, life would be nasty, brutish, and short. People would agree to an all-powerful ruler to escape that state of war.'],
          ['Locke', 'Locke’s people already have rights before government, so they agree only to a limited government, and may resist one that violates those rights.'],
          ['Rousseau', 'Rousseau asks how people can unite and still remain free. His answer is the general will, the shared good of the whole community.']
        ],
        read: ['Read about contractarianism', 'https://plato.stanford.edu/entries/contractarianism/'],
        links: [['justice', 'Follow the contract idea into Rawls', 'influence'], ['human-nature', 'Compare views of people before society', 'conceptual']]
      },
      {
        id: 'community', title: 'Community', names: 'Michael Sandel · Charles Taylor · Kwame Anthony Appiah',
        idea: 'What do we owe the communities that shape us, and what do we owe strangers?',
        concepts: [
          ['Communitarianism', 'Communitarians argue that people are formed by their communities, so politics should support shared goods, not only individual choices.'],
          ['Cosmopolitanism', 'Cosmopolitans see every person as a citizen of the world, owed the same moral concern wherever they live.'],
          ['Nationalism', 'Nationalists argue that shared nationhood creates special ties and duties. Ask how much more you may do for fellow citizens than for strangers.']
        ],
        read: ['Read about communitarianism', 'https://plato.stanford.edu/entries/communitarianism/'],
        links: [['confucianism', 'Compare Confucian roles and relationships', 'conceptual'], ['rights', 'Compare individual rights and shared goods', 'conceptual']]
      }
    ]
  },
  {
    id: 'mind', title: 'Mind, value & the good life', question: 'What makes a life go well?',
    nodes: [
      {
        id: 'good-life', title: 'The good life', names: 'Aristotle · Epicurus',
        idea: 'What would it mean for your life as a whole to go well?',
        concepts: [
          ['Eudaimonia', 'Aristotle’s word for living well, often translated as flourishing. It comes from exercising your best capacities over a whole life.'],
          ['Hedonism', 'Hedonists say pleasure is the only thing good in itself. Epicurus meant mostly freedom from pain and worry, not indulgence.'],
          ['Humanistic flourishing', 'Humanists describe a good life in terms of growth, relationships, and creativity, with no appeal to anything beyond human life.']
        ],
        read: ['Read about well-being', 'https://plato.stanford.edu/entries/well-being/'],
        links: [['virtue', 'Follow Aristotle’s virtue ethics', 'conceptual'], ['happiness', 'Compare different measures of happiness', 'conceptual']]
      },
      {
        id: 'happiness', title: 'Happiness & well-being', names: 'Jeremy Bentham · Aristotle',
        idea: 'Is happiness a feeling, a judgment about your life, or a way of living?',
        concepts: [
          ['Hedonic well-being', 'On this view, happiness is a balance of pleasant over unpleasant feelings. Ask whether a pleasant life inside an experience machine would be a good one.'],
          ['Eudaimonic well-being', 'This view ties well-being to meaning, growth, and doing things well, even when they are not pleasant at the time.'],
          ['Buddhist well-being', 'Buddhist teachings locate well-being in letting go of attachment, since clinging to what changes leads to suffering.']
        ],
        read: ['Read about happiness', 'https://plato.stanford.edu/entries/happiness/'],
        links: [['utilitarianism', 'Follow happiness into ethics', 'conceptual'], ['buddhism', 'Compare the Buddhist account of craving', 'conceptual']]
      },
      {
        id: 'value-meaning', title: 'Value & meaning', names: 'G. E. Moore · Christine Korsgaard',
        idea: 'What makes something worth wanting, and is value discovered or made?',
        concepts: [
          ['Intrinsic and instrumental value', 'Money is valuable for what it gets you. Ask what is valuable for its own sake, at the end of the chain.'],
          ['Objective and subjective value', 'Objectivists say some things are valuable whether anyone wants them or not. Subjectivists say value comes from what people desire.'],
          ['Value pluralism', 'Pluralists hold that there are many kinds of value, such as liberty and equality, that cannot be measured on one scale and can conflict.']
        ],
        read: ['Read about intrinsic and extrinsic value', 'https://plato.stanford.edu/entries/value-intrinsic-extrinsic/'],
        links: [['meaning-in-life', 'Ask what makes a life meaningful', 'conceptual'], ['nihilism', 'Compare the view that nothing has value', 'conceptual']]
      },
      {
        id: 'emotion-reason', title: 'Emotion & reason', names: 'David Hume · Seneca',
        idea: 'Should reason rule the emotions, or do emotions tell us something reason cannot?',
        concepts: [
          ['Reason over emotion', 'Plato pictures reason as a charioteer steering the passions. On this view, a good life keeps feeling under reason’s control.'],
          ['Emotivism', 'Hume writes that reason is the slave of the passions. Emotivists later argued that moral claims express feelings rather than facts.'],
          ['Stoic emotion regulation', 'The Stoics teach that emotions follow from judgments, so changing the judgment can change the feeling.']
        ],
        read: ['Read about emotion', 'https://plato.stanford.edu/entries/emotion/'],
        links: [['stoicism', 'Follow Stoic practice', 'conceptual'], ['empiricism', 'Follow Hume’s account of the mind', 'conceptual']]
      },
      {
        id: 'suffering', title: 'Suffering', names: 'Job · the Buddha · Viktor Frankl',
        idea: 'Why is there suffering, and can it ever have a point?',
        concepts: [
          ['The problem of evil', 'If God is all-good and all-powerful, why is there suffering? Theodicies try to answer this, often by appeal to free will or growth.'],
          ['Dukkha', 'The Buddha teaches that life involves dukkha, often translated as suffering or unsatisfactoriness, and that it arises from craving.'],
          ['Suffering and meaning', 'Frankl, writing after the concentration camps, argues that people can find meaning even in suffering they cannot avoid.']
        ],
        read: ['Read about the problem of evil', 'https://plato.stanford.edu/entries/evil/'],
        links: [['buddhism', 'Follow the Buddhist account of suffering', 'conceptual'], ['absurdism', 'Compare Camus on living without answers', 'conceptual']]
      },
      {
        id: 'flourishing', title: 'Human flourishing', names: 'Abraham Maslow · Amartya Sen · Martha Nussbaum',
        idea: 'What do people need in order to flourish, and whose job is it to provide it?',
        concepts: [
          ['Self-actualization', 'Maslow places self-actualization, becoming what you are capable of, at the top of a hierarchy of needs.'],
          ['The capability approach', 'Sen and Nussbaum judge a society by what its people are actually able to do and be, not only by income.'],
          ['Stoic flourishing', 'The Stoics argue that flourishing depends only on virtue, so it stays within reach whatever happens to you.']
        ],
        read: ['Read about the capability approach', 'https://plato.stanford.edu/entries/capability-approach/'],
        links: [['justice', 'Compare Rawls on what a fair society provides', 'conceptual'], ['good-life', 'Return to the question of the good life', 'conceptual']]
      }
    ]
  }
];

expandTree(ideaGroups);

const ideaMap = (() => {
  const historical = new Map(philosophyHistory.flatMap(era => era.nodes.map(node => [node.id, node])));
  const entries = new Map(ideaGroups.flatMap(group => group.nodes.map(node => [
    node.id, { ...historical.get(node.history), ...node, group }
  ])));
  const questions = new Map(treeBranches.flatMap(branch => branch.forks.map(fork => [fork.id, fork.title])));
  const relationshipLabels = { influence: 'Historical influence', opposition: 'Philosophical opposition', conceptual: 'Conceptual connection' };
  const colors = { meaning: '--b-existence', knowledge: '--b-knowledge', freedom: '--b-freedom', ethics: '--b-ethics', society: '--b-society', mind: '--b-mind' };
  // Which side of the root each branch grows on, top to bottom.
  const sides = { left: ['meaning', 'freedom', 'ethics'], right: ['knowledge', 'society', 'mind'] };
  const rootQuestion = 'How should we understand and live in the world?';
  const gap = 68, between = 54, margin = 64;
  const W = 1300, CX = W / 2;
  let H, CY;
  const svgNS = 'http://www.w3.org/2000/svg';
  const names = text => (text || '').replaceAll(' · ', ', ');
  const color = group => 'var(' + colors[group.id] + ')';
  const state = { open: new Set(), selected: null };
  let view;
  let heading;
  let sheet;
  let scrim;
  let returnFocus;

  // Closed branches take only one compact slot. As readers open branches,
  // the map grows vertically rather than squeezing labels into the viewport.
  const geometry = new Map();
  const dotInset = 15;
  let layoutKey;
  function calculateGeometry(open) {
    const height = group => (open.has(group.id) ? Math.max(3, group.nodes.length) : 3) * gap;
    const groupsOn = ids => ids.map(id => ideaGroups.find(group => group.id === id));
    const total = groups => groups.reduce((sum, group) => sum + height(group), 0) + between * (groups.length - 1);
    H = Math.max(...Object.values(sides).map(ids => total(groupsOn(ids)))) + margin * 2;
    CY = H / 2;
    for (const [side, ids] of Object.entries(sides)) {
      const sx = side === 'left' ? -1 : 1;
      const groups = groupsOn(ids);
      let y = CY - total(groups) / 2;
      groups.forEach((group, row) => {
        const h = height(group), middle = y + h / 2, x = CX + sx * 440;
        const ideas = group.nodes.map((node, index) => ({
          id: node.id, x, y: middle + (index - (group.nodes.length - 1) / 2) * gap,
          side, end: x - sx * dotInset
        }));
        const branch = { x: CX + sx * (row === 1 ? 285 : 245), y: middle };
        geometry.set(group.id, { branch, ideas, hit: { x: sx < 0 ? 0 : CX, y: y - between / 2, width: CX, height: h + between } });
        y += h + between;
      });
    }
  }
  calculateGeometry(state.open);

  const curve = (x1, y1, x2, y2) => 'M' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' C' + ((x1 + x2) / 2).toFixed(1) + ' ' + y1.toFixed(1)
    + ' ' + ((x1 + x2) / 2).toFixed(1) + ' ' + y2.toFixed(1) + ' ' + x2.toFixed(1) + ' ' + y2.toFixed(1);

  function svgElement(tag, attributes) {
    const node = document.createElementNS(svgNS, tag);
    for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
    return node;
  }

  function lines(full) {
    const svg = svgElement('svg', { viewBox: '0 0 ' + W + ' ' + H, 'aria-hidden': 'true', focusable: 'false', class: 'tree-lines' });
    for (const group of ideaGroups) {
      const { branch, ideas } = geometry.get(group.id);
      const stroke = color(group);
      // In the still drawing each branch is a group, so hovering one can bring it forward.
      let parent = svg;
      if (full) {
        parent = svgElement('g', { class: 'tree-drawing-branch' });
        parent.append(svgElement('rect', { ...geometry.get(group.id).hit, class: 'tree-hit' }));
        svg.append(parent);
      }
      parent.append(svgElement('path', { d: curve(CX, CY, branch.x, branch.y), class: 'tree-trunk', 'data-trunk': group.id, style: 'stroke:' + stroke, pathLength: 1 }));
      ideas.forEach((idea, index) => {
        parent.append(svgElement('path', {
          d: curve(branch.x, branch.y, idea.end, idea.y), class: 'tree-twig', pathLength: 1,
          'data-branch': group.id, 'data-twig-index': index, style: 'stroke:' + stroke + ';--delay:' + (index * 50) + 'ms'
        }));
        if (full) parent.append(svgElement('circle', { cx: idea.end, cy: idea.y, r: 7, style: 'fill:' + stroke }));
      });
      if (full) parent.append(svgElement('circle', { cx: branch.x, cy: branch.y, r: 11, style: 'fill:' + stroke }));
    }
    svg.append(svgElement('circle', { cx: CX, cy: CY, r: full ? 16 : 0, class: 'tree-root-dot' }));
    return svg;
  }

  // A still drawing of the whole tree, used on the landing page.
  function drawing() {
    calculateGeometry(new Set(ideaGroups.map(group => group.id)));
    const svg = lines(true);
    calculateGeometry(state.open);
    svg.classList.add('tree-drawing');
    return svg;
  }

  const pct = (value, total) => (value / total * 100).toFixed(3) + '%';

  function ideaButton(node, group, position) {
    const button = pathElement('button', '', 'tree-idea');
    button.type = 'button';
    button.dataset.idea = node.id;
    button.dataset.branch = group.id;
    button.style.setProperty('--c', color(group));
    if (position) {
      button.style.left = pct(position.x, W);
      button.style.top = pct(position.y, H);
      button.style.setProperty('--delay', (position.index * 70 + 150) + 'ms');
      // Where the branch sits relative to this idea, so it can grow out of it.
      button.style.setProperty('--dx', ((position.from.x - position.x) / W * 100).toFixed(2) + 'cqw');
      button.style.setProperty('--dy', ((position.from.y - position.y) / W * 100).toFixed(2) + 'cqw');
      button.dataset.side = position.side;
    }
    button.append(pathElement('span', '', 'tree-dot'), pathElement('span', node.title));
    return button;
  }

  function branchButton(group, className) {
    const button = pathElement('button', '', className);
    button.type = 'button';
    button.dataset.branch = group.id;
    button.setAttribute('aria-expanded', 'false');
    button.style.setProperty('--c', color(group));
    const label = pathElement('span', '', 'tree-branch-label');
    label.append(pathElement('span', group.title, 'tree-branch-name'),
      pathElement('span', group.nodes.length + ' ideas', 'tree-branch-count'));
    button.append(pathElement('span', '', 'tree-dot'), label, pathElement('span', '', 'tree-toggle'));
    return button;
  }

  function radial() {
    const wrap = pathElement('div', '', 'stage-wrap');
    const stage = pathElement('div', '', 'tree-stage');
    stage.style.aspectRatio = W + ' / ' + H;
    wrap.append(stage);
    const svg = lines(false);
    svg.append(svgElement('g', { class: 'tree-cross-links' }));
    // Two slow rings around the root.
    svg.prepend(svgElement('circle', { cx: CX, cy: CY, r: 150, class: 'orbit' }), svgElement('circle', { cx: CX, cy: CY, r: 186, class: 'orbit rev' }));
    stage.append(svg);
    const root = pathElement('button', '', 'tree-root');
    root.type = 'button';
    root.dataset.root = '';
    root.style.left = pct(CX, W);
    root.style.top = pct(CY, H);
    root.append(pathElement('span', rootQuestion));
    stage.append(root);
    ideaGroups.forEach((group, order) => {
      const { branch, ideas } = geometry.get(group.id);
      const button = branchButton(group, 'tree-branch');
      button.style.left = pct(branch.x, W);
      button.style.top = pct(branch.y, H);
      // Branches grow out of the root on arrival.
      button.style.setProperty('--fx', ((CX - branch.x) / W * 100).toFixed(2) + 'cqw');
      button.style.setProperty('--fy', ((CY - branch.y) / W * 100).toFixed(2) + 'cqw');
      button.style.animationDelay = (500 + order * 120) + 'ms';
      stage.append(button);
      group.nodes.forEach((node, index) => {
        const idea = ideaButton(node, group, { ...ideas[index], index, from: branch });
        idea.tabIndex = -1;
        stage.append(idea);
      });
    });
    return wrap;
  }

  function accordion() {
    const list = pathElement('div', '', 'tree-accordion');
    list.append(pathElement('p', rootQuestion, 'tree-accordion-root'));
    for (const group of ideaGroups) {
      const section = pathElement('section', '', 'tree-accordion-branch');
      section.dataset.branch = group.id;
      const head = branchButton(group, 'tree-accordion-head');
      const body = pathElement('div', '', 'tree-accordion-body');
      const inner = pathElement('div', '', 'tree-accordion-inner');
      inner.append(pathElement('p', group.question, 'tree-accordion-question'),
        ...group.nodes.map(node => ideaButton(node, group)));
      body.append(inner);
      section.append(head, body);
      list.append(section);
    }
    return list;
  }

  function sheetContent(node) {
    const group = node.group;
    const close = pathElement('button', '', 'icon-button sheet-close');
    close.type = 'button';
    close.dataset.close = '';
    close.setAttribute('aria-label', 'Close ' + node.title);
    close.append(icon('close'));
    const title = pathElement('h2', node.title);
    title.id = 'tree-sheet-title';
    title.tabIndex = -1;
    const meta = pathElement('p', '', 'sheet-meta');
    meta.style.setProperty('--c', color(group));
    meta.append(pathElement('span', '', 'tree-dot'), group.title);
    const parts = [close, title, meta];
    if (node.names) parts.push(pathElement('p', names(node.names), 'sheet-names'));
    parts.push(pathElement('p', node.idea, 'sheet-idea'));
    const start = ideaTree.startLesson('ideas', node);
    start.classList.add('sheet-start-lesson');
    parts.push(start);

    parts.push(pathElement('h3', 'Key concepts'), ideaTree.conceptLinks(node));

    const reads = pathElement('ul', '', 'sheet-links');
    const [readLabel, readHref] = node.read;
    const read = pathElement('li');
    if (readHref.startsWith('#')) {
      read.append(pathLink(readLabel, readHref + '?tree=ideas/' + node.id, 'text-link'));
    } else {
      const source = pathSource(readLabel, readHref);
      source.append(icon('external'));
      read.append(source);
    }
    reads.append(read);
    if (node.lesson && questions.has(node.lesson)) {
      const lesson = pathElement('li');
      lesson.append(pathLink(questions.get(node.lesson), '#tree/' + node.lesson, 'text-link'));
      reads.append(lesson);
    }
    parts.push(pathElement('h3', 'Read next'), reads);

    parts.push(...curriculumView.treeStudies(node.id));
    const connections = conceptNetwork.topicLinks(node.id);
    if (connections.length) {
      const links = pathElement('ul', '', 'sheet-connections');
      for (const [id, label, type] of connections) {
        const target = entries.get(id);
        if (!target) continue;
        const item = pathElement('li');
        const button = pathElement('button', '', 'sheet-connection');
        button.type = 'button';
        button.dataset.go = id;
        button.style.setProperty('--c', color(target.group));
        const text = pathElement('span');
        text.append(pathElement('span', target.title, 'sheet-connection-title'), pathElement('span', (relationshipLabels[type] || conceptNetwork.labels[type]) + ' · ' + label, 'sheet-connection-label'));
        button.append(pathElement('span', '', 'tree-dot'), text);
        item.append(button);
        links.append(item);
      }
      parts.push(pathElement('h3', 'Connects to'), links);
    }
    parts.forEach((part, index) => {
      if (part !== close) {
        part.classList.add('in');
        part.style.animationDelay = (120 + index * 40) + 'ms';
      }
    });
    return parts;
  }

  function relayout() {
    const key = [...state.open].sort().join(',');
    if (key === layoutKey) return;
    layoutKey = key;
    calculateGeometry(state.open);
    const stage = view.querySelector('.tree-stage');
    stage.style.aspectRatio = W + ' / ' + H;
    const svg = stage.querySelector('svg');
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svg.querySelectorAll('circle').forEach(circle => circle.setAttribute('cy', CY));
    stage.querySelector('.tree-root').style.top = pct(CY, H);
    for (const group of ideaGroups) {
      const { branch, ideas } = geometry.get(group.id);
      const button = stage.querySelector('.tree-branch[data-branch="' + group.id + '"]');
      button.style.top = pct(branch.y, H);
      svg.querySelector('[data-trunk="' + group.id + '"]').setAttribute('d', curve(CX, CY, branch.x, branch.y));
      for (const [index, idea] of ideas.entries()) {
        const item = stage.querySelector('[data-idea="' + idea.id + '"]');
        item.style.top = pct(idea.y, H);
        item.style.setProperty('--dy', ((branch.y - idea.y) / W * 100).toFixed(2) + 'cqw');
        svg.querySelector('[data-branch="' + group.id + '"][data-twig-index="' + index + '"]').setAttribute('d', curve(branch.x, branch.y, idea.end, idea.y));
      }
    }
  }

  function sync(focusSheet) {
    relayout();
    const node = state.selected && entries.get(state.selected);
    const linked = new Set(node ? conceptNetwork.topicLinks(node.id).map(([id]) => id) : []);
    view.querySelectorAll('[data-branch]').forEach((element) => {
      const open = state.open.has(element.dataset.branch);
      if (element.matches('.tree-branch, .tree-accordion-head')) element.setAttribute('aria-expanded', String(open));
      else if (element.matches('.tree-twig')) element.dataset.open = String(open);
      else if (element.matches('.tree-accordion-branch')) {
        element.dataset.open = String(open);
        element.querySelector('.tree-accordion-body').inert = !open;
      }
      else if (element.matches('.tree-stage .tree-idea')) {
        element.dataset.open = String(open);
        element.tabIndex = open ? 0 : -1;
      }
    });
    const exploredCount = [...entries.keys()].filter(id => conceptNetwork.exploredTopic(id)).length;
    view.querySelector('.tree-explored').textContent = exploredCount
      ? exploredCount + ' of ' + entries.size + ' ideas explored on this device. Shaded ideas mark visits, not mastery.'
      : 'Ideas you study will be shaded here.';
    view.querySelectorAll('.tree-idea').forEach((element) => {
      const explored = conceptNetwork.exploredTopic(element.dataset.idea);
      element.dataset.explored = String(explored);
      element.setAttribute('aria-label', entries.get(element.dataset.idea).title + (explored ? ', explored' : ''));
      element.setAttribute('aria-pressed', String(element.dataset.idea === state.selected));
      element.dataset.linked = String(linked.has(element.dataset.idea));
    });
    const cross = view.querySelector('.tree-cross-links');
    cross.replaceChildren();
    if (node) {
      const from = geometry.get(node.group.id).ideas.find(item => item.id === node.id);
      for (const [id] of conceptNetwork.topicLinks(node.id)) {
        const target = entries.get(id);
        if (!target || !state.open.has(target.group.id)) continue;
        const to = geometry.get(target.group.id).ideas.find(item => item.id === id);
        cross.append(svgElement('path', { d: curve(from.end, from.y, to.end, to.y), class: 'tree-cross-link' }));
      }
    }
    const root = view.querySelector('.tree-root');
    root.setAttribute('aria-label', (state.open.size ? 'Close every branch. ' : 'Open every branch. ') + rootQuestion);
    view.querySelector('[data-action="grow"]').disabled = state.open.size === ideaGroups.length;
    view.querySelector('[data-action="prune"]').disabled = state.open.size === 0;

    sheet.dataset.open = String(Boolean(node));
    scrim.dataset.open = String(Boolean(node));
    view.querySelector('.stage-wrap').dataset.shift = String(Boolean(node));
    sheet.inert = !node;
    if (node) {
      sheet.replaceChildren(...sheetContent(node));
      sheet.scrollTop = 0;
      if (focusSheet) sheet.querySelector('h2').focus({ preventScroll: true });
    }
    const hash = node ? '#tree/ideas/' + node.id : '#tree';
    if (location.hash.split('?')[0] !== hash && location.hash.startsWith('#tree')) history.replaceState(history.state, '', hash);
  }

  function select(id, from) {
    const node = entries.get(id);
    if (!node) return;
    returnFocus = from || returnFocus;
    state.open.add(node.group.id);
    for (const [linkedId] of conceptNetwork.topicLinks(node.id)) {
      const target = entries.get(linkedId);
      if (target) state.open.add(target.group.id);
    }
    state.selected = id;
    sync(true);
  }

  function closeSheet() {
    if (!state.selected) return;
    state.selected = null;
    sync();
    if (returnFocus?.isConnected) returnFocus.focus({ preventScroll: true });
  }

  function build() {
    view = pathElement('div', '', 'tree-view');
    const header = pathElement('header', '', 'tree-header');
    heading = pathElement('h1', 'The Tree', 'rise');
    const ideas = ideaGroups.reduce((count, group) => count + group.nodes.length, 0);
    const intro = pathElement('p', ideas + ' ideas on ' + ideaGroups.length
      + ' branches.', 'tree-intro rise');
    intro.style.setProperty('--d', '200ms');
    const tools = pathElement('div', '', 'tree-tools rise');
    tools.style.setProperty('--d', '320ms');
    const grow = pathElement('button', 'Open every branch', 'btn-ghost is-dark');
    grow.type = 'button';
    grow.dataset.action = 'grow';
    const prune = pathElement('button', 'Close every branch', 'btn-ghost');
    prune.type = 'button';
    prune.dataset.action = 'prune';
    tools.append(grow, prune, pathLink('Browse by era', '#tree/history', 'lk'),
      pathLink('Learning roadmap', '#tree/roadmap', 'lk'));
    const explored = pathElement('p', '', 'tree-explored');
    header.append(heading, intro, tools, explored);

    sheet = pathElement('aside', '', 'tree-sheet glass');
    sheet.setAttribute('aria-labelledby', 'tree-sheet-title');
    scrim = pathElement('div', '', 'tree-scrim');
    scrim.dataset.close = '';
    view.append(header, radial(), accordion(), scrim, sheet);

    view.addEventListener('click', (event) => {
      const target = event.target.closest('button, .tree-scrim');
      if (!target) return;
      if (target.dataset.idea) return select(target.dataset.idea, target);
      if (target.dataset.go) return select(target.dataset.go);
      if ('close' in target.dataset) return closeSheet();
      if ('root' in target.dataset) {
        if (state.open.size) { state.open.clear(); state.selected = null; } else ideaGroups.forEach(group => state.open.add(group.id));
        return sync();
      }
      if (target.dataset.action === 'grow') { ideaGroups.forEach(group => state.open.add(group.id)); return sync(); }
      if (target.dataset.action === 'prune') { state.open.clear(); state.selected = null; return sync(); }
      if (target.dataset.branch) {
        const id = target.dataset.branch;
        if (state.open.has(id)) {
          state.open.delete(id);
          if (state.selected && entries.get(state.selected).group.id === id) state.selected = null;
        } else state.open.add(id);
        sync();
      }
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && view.isConnected && state.selected) closeSheet();
    });
  }

  function render(id) {
    if (!view) build();
    if (!view.isConnected) get('tree').replaceChildren(view);
    state.selected = entries.has(id) ? id : null;
    if (state.selected) {
      const node = entries.get(id);
      state.open.add(node.group.id);
      for (const [linkedId] of conceptNetwork.topicLinks(node.id)) if (entries.has(linkedId)) state.open.add(entries.get(linkedId).group.id);
      returnFocus = view.querySelector('.tree-stage [data-idea="' + id + '"]');
    } else {
      state.open.clear();
      returnFocus = null;
    }
    sync();
    return state.selected ? sheet.querySelector('h2') : heading;
  }

  const ideas = () => [...entries.values()].map(node => ({ id: node.id, title: node.title, names: names(node.names), branch: node.group.title }));
  function searchEntries() {
    return [...entries.values()].flatMap(node => {
      const shared = { names: names(node.names), branch: node.group.title };
      return [{ ...shared, id: node.id, title: node.title, href: '#tree/ideas/' + node.id },
        ...node.concepts.map(([title]) => ({ ...shared, title, term: true, href: '#tree/' + ideaTree.termRoute(node, title) }))];
    });
  }
  return { has: id => entries.has(id), entry: id => entries.get(id), render, drawing, ideas, searchEntries };
})();
