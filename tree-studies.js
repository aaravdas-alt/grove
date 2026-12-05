'use strict';

// Reuse a published lesson when it directly develops the idea.
const treeStudyDestinations = {
  buddhism: '#path/buddhism/1',
  confucianism: '#path/confucianism/1',
  daoism: '#path/daoism/1',
  duty: '#tree/promise',
  'good-life': '#path/virtue-ethics/1',
  hume: '#curriculum/lesson/humes-problem',
  induction: '#curriculum/lesson/humes-problem',
  liberty: '#tree/opportunity',
  socrates: '#curriculum/lesson/question-and-argument',
  stoicism: '#path/stoicism/1',
  suffering: '#path/buddhism/1',
  utilitarianism: '#path/utilitarianism/1',
  virtue: '#path/virtue-ethics/1',
  wollstonecraft: '#tree/opportunity'
};

// The remaining topics have a short introduction built around a worked case.
const treeIntroductions = {
  composition: {
    title: 'Does assembling a table create a new object?',
    example: 'Start with a pile of wood, then assemble a table. Loosen its screws one by one. If an object comes into existence during assembly and goes out of existence during disassembly, what fact marks each change?',
    explanation: 'This is the Special Composition Question. One answer says there is always a whole, including a scattered whole when the parts lie on the floor. Another says there is never a whole, even once the wood is arranged like a table. A third makes composition depend on a condition. If that condition is being joined together, the loose screws put pressure on where exactly it starts to apply. Try the three term lessons and work out which cost you find easiest to accept.'
  },
  nihilism: {
    title: 'When inherited reasons lose their force',
    example: 'A student gives up the belief that everyone has a predetermined purpose. They still care for a younger sibling and think there are reasons to keep showing up.',
    explanation: 'Losing a predetermined purpose settles one question about what life is for. It leaves another question about whether relationships can supply reasons on their own. An existential nihilist who moves from the first claim to the second needs a premise: only a purpose written into reality can make any human commitment meaningful. Someone who thinks care has value in finite lives can challenge that premise while agreeing that there is no predetermined purpose.'
  },
  phenomenology: {
    title: 'What changes when a familiar world interrupts us?',
    example: 'You turn a familiar door handle without noticing it. When the latch jams, the handle suddenly stands out as something with a shape, a resistance, and a fault.',
    explanation: 'The object stayed roughly the same while the way it appeared to you changed. Heidegger uses the breakdown of equipment to bring out our practical involvement with things: in ordinary use, the handle belongs to a way of getting somewhere. Phenomenology studies this structure of experience. A physical account can explain why the latch jammed, and a phenomenological description can explain why the handle only now became the focus of attention.'
  },
  death: {
    title: 'Can a loss harm us without being felt?',
    example: 'Two people die without pain. One would otherwise have lived for many more good years. The other had no substantial goods ahead of them. A deprivation account says that the first person lost more.',
    explanation: 'Epicurus ties the badness of death to whether it can be bad for the person who dies. When death has occurred, that person no longer experiences anything. A deprivation theorist compares the life the person had with the life they would otherwise have had. The disagreement turns on whether harm requires an experience of loss or can consist in missing out on goods.'
  },
  idealism: {
    title: 'What belongs to the object as we experience it?',
    example: 'Two people use the same layout to find a staircase. Both can check whether the route leads there. Their agreement shows that descriptions of space can be publicly tested.',
    explanation: 'For Kant, space is a form through which we experience external objects. Calling it a condition of experience is consistent with saying that the staircase is real and the map can be accurate within experience. The stronger claim that spatial form belongs to things considered apart from possible experience requires a further argument. This distinction separates Kant’s position from the idea that objects are whatever an individual happens to imagine.'
  },
  pragmatism: {
    title: 'Follow the difference a belief makes',
    example: 'Two people disagree about whether a piece of glass is fragile. Both agree that under any relevant impact it would behave in exactly the same way.',
    explanation: 'Peirce’s pragmatic maxim asks what would differ in practice if a conception were true. Fragility can be meaningful even when this object never breaks, because it concerns what would happen under possible conditions. If the speakers agree about every practical consequence, they have a reason to examine whether they still disagree about the idea itself. The test clarifies what the claim commits us to before we ask whether it is true.'
  },
  realism: {
    title: 'What should a successful theory lead us to believe?',
    example: 'A model predicts a new instrument reading by describing a process nobody directly observes. A rival model fits the existing data and posits a different process.',
    explanation: 'A scientific realist may argue that novel success gives us reason to believe in at least some of the mechanisms that explain it. An empiricist can accept that the observations fit the model while suspending judgment about its unobservable mechanism. If both models predict the same result, that result gives little reason to choose between them. Comparing further predictions can change the evidence while leaving a philosophical question about how much success warrants believing.',
    source: ['Read about scientific realism', 'https://plato.stanford.edu/entries/scientific-realism/']
  },
  'human-nature': {
    title: 'Separate a capacity from the conditions that call it out',
    example: 'Two school clubs recruit from the same students. One awards all credit to a single winner. The other gives credit for help that makes the group’s work better. The clubs see different patterns of cooperation.',
    explanation: 'The contrast gives evidence that social incentives shape behavior. It remains consistent with a human capacity for both competition and cooperation. An argument that people are naturally selfish would need to explain why that capacity or tendency is especially basic, and why the cooperative pattern should count as secondary. Notice how a claim about what people can do differs from a claim about what they usually do under particular rules.'
  },
  autonomy: {
    title: 'When is a choice genuinely yours?',
    example: 'Two students choose the same demanding course. One considered the alternatives and still wants it. The other expects a parent to withdraw support if they choose differently.',
    explanation: 'Signing up voluntarily might describe both students’ outward actions. A theory of autonomy can also ask whether their preferences and decisions can be examined, revised, and pursued under reasonable conditions. Pressure can make revision costly even while alternatives appear on paper. A policy designed to help could provide advice or financial support, while a policy that chooses on someone else’s behalf needs a further justification.'
  },
  identity: {
    title: 'What makes someone the same person tomorrow?',
    example: 'Imagine that a device gives two future people the same memories and dispositions you have today. Both independently remember making your last promise.',
    explanation: 'A psychological account explains persistence through connections among memories, intentions, and character. The duplication case puts pressure on treating those connections alone as sufficient for identity: if each future person were literally identical to you, they would have to be identical to each other. A defender can require continuity without branching or argue, as Parfit does, that what matters for survival can come apart from strict numerical identity.'
  },
  relativism: {
    title: 'What follows when cultures disagree?',
    example: 'Two communities treat the same exchange of gifts differently. One sees accepting it as friendly. The other sees it as a corrupting favor because gifts carry an expectation of repayment.',
    explanation: 'Some disagreements turn on what an act means in its circumstances. Both communities might oppose corruption while taking different social facts for granted. A stronger moral relativist claim says that even after the facts are shared, the truth of some moral judgments depends on a community’s standards. Evidence that customs vary raises the question. Moving to the stronger conclusion takes a separate argument.'
  },
  'applied-ethics': {
    title: 'Show how a principle bears on a real decision',
    example: 'A school uses software to assign access to tutoring. It predicts demand well overall but underestimates it for students who lack reliable internet and seldom complete online surveys.',
    explanation: 'An outcome-based argument counts both the system’s general benefits and the harm to students it misses. A rights-based response asks whether everyone has a fair claim to consideration even when excluding a small group improves the average. Both lenses need facts about the students, possible corrections, and the costs of alternative systems. Application means showing where those facts enter the moral argument.'
  },
  justice: {
    title: 'Choose a rule before knowing who benefits',
    example: 'A school can fund a late bus that gives some students their only way home after tutoring, or a study room that helps many students who can already attend.',
    explanation: 'A small-scale version of Rawls’s original position asks you to assess rules without using information about which particular student you will be. The point is to remove an advantage from bargaining, so a rule must appeal to reasons that could be given across positions. This analogy does not determine which program Rawls would choose. The significance of access and the burdens on students who lack a quiet place to study still have to be compared.'
  },
  care: {
    title: 'Notice what useful help requires',
    example: 'A volunteer delivers groceries to an older neighbor every Wednesday. The neighbor appreciates the offer but cannot carry the bags upstairs and would rather choose the items herself.',
    explanation: 'Care ethics can judge the action by attending to the actual relationship, the dependency involved, and how the care is received. A standing rule that everyone receives the same package can help prevent favoritism. It can still miss an important need or take away a choice. Asking the neighbor what would help lets her shape the response rather than merely receive it.'
  },
  critical: {
    title: 'Ask what a system makes visible',
    example: 'A school begins ranking students by attendance. The resulting reports distinguish regular and irregular attendees while grouping care duties, unreliable transport, and deliberate absence under one label.',
    explanation: 'A Foucauldian analysis asks how a measurement becomes a category people are judged by, and how that category then shapes what staff can see and do. The number of absences can be correctly measured while its authority as a sign of indifference remains open to criticism. Investigating when the measure began and what decisions it controls makes the link between knowledge and institutional power concrete.'
  },
  rights: {
    title: 'A right tells us something about what others owe',
    example: 'Everyone in a club is allowed to use a meeting room. One member also has a reservation for Tuesday. Each permission and the reservation affect what others may do in different ways.',
    explanation: 'A liberty can mean that a person has no duty to refrain from using the room. A claim-right involves a corresponding duty, such as an organizer’s duty to honor the reservation. Distinguishing those positions helps when someone says they have a right to participate. They may mean they should be allowed to join, or they may be asking an institution to provide a fair opportunity to do so.'
  },
  'political-order': {
    title: 'Compare proposals by the reasons behind them',
    example: 'A city considers transferring a locally managed service to a central office. It expects better coordination, while residents fear losing a reliable voice in how the service is delivered.',
    explanation: 'A liberal argument can ask whether the change protects equal freedom and includes a way to contest decisions. A Burkean argument can ask what practical knowledge an inherited arrangement contains. A Marxian analysis can ask who controls the resources and who benefits from the labor involved. These approaches can reach the same verdict for different reasons. Comparing the reasons shows which evidence could change each verdict.'
  },
  'social-contract': {
    title: 'What could make a shared rule binding?',
    example: 'Neighbors depend on the same stretch of road. Nobody can repair it alone. A proposal requires each household to contribute money and gives a committee authority to schedule the work.',
    explanation: 'The benefit of cooperation explains why people might agree to a rule. Authority needs a further defense: who can set the terms, whose agreement counts, and what happens if the committee abuses its power? A Hobbesian argument emphasizes the importance of a reliable power to secure cooperation. A Lockean argument also asks how limits on that power protect the people who authorize it.'
  },
  community: {
    title: 'Weigh local obligations alongside obligations to strangers',
    example: 'A town with a long tradition of mutual aid receives a grant while a neighboring town has a more urgent need. Residents disagree about whether local ties justify keeping the grant.',
    explanation: 'Communitarian views draw attention to commitments learned through shared practices. Cosmopolitan views ask what equal moral concern requires when need crosses a boundary. People can accept special responsibilities to neighbors and still hold that serious needs elsewhere set limits on local preference. The case separates the question of who formed someone’s commitments from the question of how far those commitments justify unequal treatment.'
  },
  happiness: {
    title: 'Separate feeling happy from having a life go well',
    example: 'One person spends a relaxed afternoon entirely content. Another struggles through a recital and values the achievement even while feeling anxious about the performance.',
    explanation: 'An account of happiness as positive experience can favor the first afternoon. An account of well-being that includes achievement can recognize a good in the second. An account focused on life satisfaction might ask how both people judge their lives over time. Comparing the answers requires stating which of these ideas of happiness is at stake before asking what an example supports.'
  },
  'value-meaning': {
    title: 'Distinguish what is valuable from what it helps achieve',
    example: 'A walk to a community garden helps a person get somewhere they need to go. It is also an enjoyable chance to talk with a friend.',
    explanation: 'The same activity can have instrumental value because it makes something else possible and final value because it is worth doing for its own sake. The friendship might make this particular walk worth taking even if its value depends on who is there. That possibility explains why some philosophers distinguish being valuable for its own sake from having value wholly in virtue of intrinsic qualities.'
  },
  'emotion-reason': {
    title: 'When can a feeling tell us something?',
    example: 'A group ignores your suggestion and praises the same idea when another person says it. Anger draws your attention to a pattern you might otherwise have missed.',
    explanation: 'Some theories treat emotions as involving an assessment of what matters in a situation. Anger can register a possible wrong and give you a reason to investigate. It can also rest on an incomplete understanding of who heard the first suggestion. Taking emotion seriously as a source of attention is compatible with testing the judgment to which it points.'
  },
  flourishing: {
    title: 'Compare resources with real opportunities',
    example: 'Two residents receive the same transport voucher. One can use many of the available buses. The other needs a step-free route that operates only twice a day.',
    explanation: 'The residents received an equal resource and have unequal practical opportunities. A capability approach asks what each person can actually do with the resource under their circumstances. It also distinguishes an opportunity from a requirement to use it. Providing an accessible trip can expand a person’s freedom even if they choose to stay home.'
  },
  epicurus: {
    title: 'Compare desires by what satisfying them changes',
    example: 'A meal ends a person’s hunger. Winning a ranking contest briefly satisfies their wish to be admired, then makes them worry about staying at the top.',
    explanation: 'Epicurus distinguishes natural and necessary desires from desires that can expand indefinitely. He judges pleasures in light of what accepting or declining them does to tranquility over time. The meal removes a concrete pain. The ranking may bring pleasure while creating new conditions for anxiety. The difference helps explain why Epicurean pleasure does not require seeking the most intense experience at every opportunity.'
  },
  avicenna: {
    title: 'Understand what a thing is before asking why it exists',
    example: 'You can understand what a horse is without knowing whether any horses exist on the island you are studying. The definition alone settles no fact about the animals currently there.',
    explanation: 'Ibn Sīnā uses a distinction between essence and existence in considering what makes something possible in itself and what accounts for its existence. A contingent thing’s nature does not settle whether the thing exists. That leaves room to ask what explains why such a thing is actual. The argument toward a necessary existent goes further and requires premises about dependence and explanation.'
  },
  scholasticism: {
    title: 'Learn from the order of a disputed question',
    example: 'In the Summa’s article on whether God’s existence is self-evident, Aquinas gives reasons for answering yes before defending his own distinction and replying to the objections.',
    explanation: 'One can hold that a proposition is evident in itself while questioning whether it is evident to people who do not fully understand its terms. Aquinas uses this distinction to explain why the question still needs argument for us. The article’s structure gives objections work to do: each reply can show which part of the proposed answer handles the difficulty.',
    source: ['Read the Summa, Part I, Question 2, Article 1', 'https://www.newadvent.org/summa/1002.htm']
  },
  'virtue-revival': {
    title: 'What does a good judgment notice?',
    example: 'Two people return a lost wallet. One acts only because they are being watched. The other immediately recognizes that the owner is likely to need what it contains.',
    explanation: 'The external action is the same. The motives, understanding, and attention differ. Modern virtue ethics asks how features such as these matter to moral judgment. Anscombe’s call for a richer account of action and motive helps explain why a verdict about the outcome can leave part of the ethical question open. A theory of character also has to say why the disposition matters and which situations call for exceptions.'
  }
};
