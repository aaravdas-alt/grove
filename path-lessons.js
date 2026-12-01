'use strict';

// Lessons 6–8 extend the original sequence without moving any existing lesson.
const extendedPathLessons = {
  absurdism: {
    author: 'Albert Camus', reference: 'camus',
    lessons: [
      ['Absurdity, nihilism, and faith',
        'Imagine that you discover there is no reliable way to settle whether your life fits a cosmic plan. That is a limit on what you can know. It leaves a further question open: can an ordinary reason, such as the fact that a friend needs you, still count as a reason to act?',
        'Camus wants to keep the confrontation between our demand for an ultimate explanation and the world’s silence in view. A religious response may ground life’s meaning beyond what experience can establish. A nihilistic response may dismiss values altogether. Camus asks how we can live without settling the confrontation by appeal to a final explanation.',
        'Someone says, “If the universe doesn’t care whether I keep my promise, why should I?” Identify the assumption in their question.',
        'They assume a promise matters only if it has cosmic backing. The friend who relied on it gives a concrete reason for keeping it. That reason can guide action while the question of ultimate meaning remains open.'],
      ['What a novel can show',
        'In The Plague, people in an isolated city respond differently to a disaster. Some look for a grand explanation. Others organize care even though their work may fail. A story lets us examine what people do when a problem outlasts any satisfying answer about why it happened.',
        'Imagine a volunteer who knows the next shift will bring more suffering. Their work is worthwhile in part because it helps particular people today. At the same time, Camus’s later concern with solidarity asks what people owe one another beyond their private projects.',
        'Why would the volunteer’s work still make sense if it fails to end the epidemic?',
        'The volunteer can reduce a particular person’s suffering or share a burden that others have been carrying. Those effects are real even when the larger situation remains unresolved.'],
      ['Make the case for revolt',
        'A group of students objects to a rule that excludes some classmates from a debate. They can organize an appeal, or they can retaliate by publicly humiliating the students who support the rule. Both options express anger. The choice tests what the group’s revolt actually stands for.',
        'A Camus-inspired argument connects refusal to a limit. The group rejects treating people as disposable, so how it protests must reflect that judgment. Critics can ask whether such limits make resistance too weak when institutions ignore appeals. A strong reply has to take that practical objection seriously.',
        'Write a short argument for one response. State what the students are refusing, what value their refusal implies, and where you would draw a line.',
        'One answer defends organized pressure because it confronts the exclusion while giving people room to change their minds. It draws the line at humiliation that treats opponents as disposable. An appeal alone might be ineffective, so the students could make their case publicly and recruit allies.']
    ]
  },
  buddhism: {
    author: 'The Buddha', reference: 'buddha',
    lessons: [
      ['Where feeling becomes craving',
        'Suppose you see a message you were hoping to get. It feels pleasant. A few minutes later, you are checking repeatedly for a follow-up. The pleasure and the demand for more are distinguishable. In early Buddhist accounts, feeling can condition craving. The point of noticing the connection is to see where a sequence might unfold differently.',
        'Dependent arising describes events coming about through conditions. Several conditions can support the same habit: expectations, an available phone, and a pleasant feeling. This simple example illustrates the kind of relation at work. The traditional teaching also addresses suffering, rebirth, and liberation.',
        'You’re irritated by a loud room and start thinking, “Everyone must be quiet right now.” Identify the feeling and the craving.',
        'The irritation or unpleasant experience is the feeling. The demand that the experience go away immediately illustrates craving directed against what is happening. You can still take a reasonable step, such as moving rooms.'],
      ['Intention and the habits we build',
        'Two people deliver the same correction. One wants to prevent a teammate from making a costly mistake. The other hopes to embarrass them. A Buddhist analysis attends to intentions and mental habits as well as what another person can observe.',
        'Karma in early Buddhist teaching concerns intentional action and its consequences, including across lifetimes. Repeated intentions have an everyday effect you can examine directly: practicing resentment tends to make resentful reactions easier to repeat. Equally, a well-meant action can cause harm, giving you a reason to examine your judgment and repair the damage.',
        'You pass along a rumor because you genuinely think it will protect a friend. What two things should you examine afterward?',
        'Ask what moved you and whether the information was reliable enough to share. A protective motive matters, and so do the effects of spreading something false. A change in future practice might be to verify first or tell your friend exactly what is uncertain.'],
      ['Work through a difficult conversation',
        'A friend says something unfair about you in front of others. There is the unpleasant feeling, the urge to retaliate, and the thought that this moment defines how everyone sees you. Following those in sequence makes it easier to see what can change and what has already happened.',
        'Connect three ideas from the path. Conditionality helps explain why the reaction arose. The teaching of non-self challenges taking a passing experience as a fixed identity. Right speech and goodwill guide what to say next. An honest private conversation can be firmer and more helpful than a public comeback.',
        'Describe your response in three parts: what you notice, what you refrain from doing, and what you choose to say.',
        'Notice the unpleasant feeling and the wish to retaliate. Refrain from sending a message while angry. Later, state what happened and why it felt unfair, then ask the friend to clarify or correct it. That response puts attention and ethical intention to work together.']
    ]
  },
  stoicism: {
    author: 'Epictetus', reference: 'stoicism',
    lessons: [
      ['Things worth preferring',
        'Stoics distinguish virtue, which they regard as good in the strict sense, from things such as health and material resources, which are ordinarily worth choosing. They call many of the latter preferred indifferents. The term describes their relationship to virtue. Having resources gives someone options, but it does not make their actions just.',
        'Suppose a friend can get a desirable internship through a dishonest recommendation. The position is worth wanting. The friend’s judgment about what to sacrifice in order to get it reveals an important difference between valuing an opportunity and taking it as the measure of a good life.',
        'Why would a Stoic bother getting medical care if health is an indifferent?',
        'Health is normally worth protecting. Getting care is a reasonable use of judgment, even if recovery depends on events outside your control. The ethical question concerns how you choose and act while pursuing it.'],
      ['Why duties extend beyond yourself',
        'Stoic accounts of oikeiosis begin with the ways living beings are drawn to care for themselves. In humans, the development of reason and social attachments opens the possibility of recognizing claims beyond the immediate self and family.',
        'You might have a special role in helping a sibling, while still treating a stranger fairly. Practice becomes demanding when convenience and a duty conflict. Ask what a reasonable member of a community owes to people who cannot offer anything in return.',
        'You can help your sibling finish a project by taking supplies reserved for another group. What might a Stoic consider?',
        'Your role gives you a reason to help your sibling. Justice gives you a reason to respect the other group’s claim. Helping them find an alternative honors the first duty without ignoring the second.'],
      ['Put judgment to work under pressure',
        'Your team loses a competition after a teammate makes the final mistake. You feel the first jolt of anger and think, “They ruined everything.” Identify the result, the impression, and the judgment you are tempted to endorse. The distinction gives you a moment to decide how to respond.',
        'Now add a duty and a preferred outcome. As a teammate, you owe a fair review. You also want to win next time. Those concerns can guide the same action: examine your own contribution and suggest something specific to practice.',
        'Write a two-sentence response to the teammate that applies both the distinction about control and the Stoic concern with justice.',
        '“The result is decided, but we can review what happened together. I’ll look at my own choices as well, and then we can pick one thing to practice before the next match.”']
    ]
  },
  existentialism: {
    author: 'Simone de Beauvoir', reference: 'beauvoir',
    lessons: [
      ['Facticity and possibility',
        'Facticity names the facts and circumstances you find yourself in, such as your past choices, social conditions, and obligations. Transcendence, in this context, is your ability to take up those circumstances in pursuit of possibilities. Both belong to the same person.',
        'A student who works evenings has less time for an extracurricular project. Pretending that time is unlimited evades a real constraint. Assuming that a tight schedule determines everything also closes possibilities too quickly. The student might negotiate a smaller role, ask for help, or choose another project.',
        'Name one constraint in the example, one possibility, and one new fact that could make the possibility unavailable.',
        'Evening work constrains the available hours. A smaller role may be possible if the group can divide its work. If the role requires everyone to attend nightly meetings, that solution may fail. The exercise shows why choices need to be grounded in actual conditions.'],
      ['Living with ambiguity',
        'For Beauvoir, we are beings who pursue projects and depend on a world we never fully control. That ambiguity is part of ethical life. Pursuing your freedom can enable others to act or can narrow their possibilities.',
        'Suppose you lead a club and want it to do serious work. Dictating every choice may produce short-term order. It can also make everyone else dependent on your permission. Inviting members to shape the project risks disagreement and gives them genuine responsibility.',
        'What would distinguish a meaningful choice for club members from a choice offered only for show?',
        'Members need actual alternatives, useful information, and some influence over the result. Letting them choose the color of a poster while one person controls every substantive decision gives them a narrower kind of freedom.'],
      ['Defend a choice without a script',
        'One student has promised to help run a community event and gets a last-minute invitation to an opportunity that matters deeply to them. Keeping the promise and pursuing the opportunity each express a value. The situation calls for judgment even if no rule ranks those values for this exact case.',
        'An existentialist analysis asks what your decision commits you to and whose possibilities it affects. A reasoned choice acknowledges loss and looks for ways to take responsibility. Declaring “I had no choice” may conceal a decision you are unwilling to own.',
        'Make a case for either option. Name the constraint, the value you would act on, who bears the cost, and how you would respond to them.',
        'One answer keeps the promise because other volunteers planned around it. The student owns the cost of missing the opportunity and asks whether a future opening is possible. Choosing the opportunity instead calls for explaining the decision and arranging a replacement where possible.']
    ]
  },
  daoism: {
    author: 'Laozi and Zhuangzi', reference: 'daoism',
    lessons: [
      ['Cook Ding and trained ease',
        'In a story from the Zhuangzi, Cook Ding carves an ox by following the spaces between its joints. The cook explains that years of practice changed what he notices. At a difficult spot he slows down. Ease here depends on attention to the material and on knowing when the usual movement will fail.',
        'Think of a musician who learns to hear where an ensemble is pulling ahead. The beginner tries to fix the tempo by playing louder. The experienced musician may change the timing of a single entrance and let the group respond. Their apparent effortlessness reflects a skill for noticing where intervention will help.',
        'What detail in the story suggests that trained ease includes caution?',
        'The cook slows down when he meets a difficult joint. He changes his action when the conditions demand it. Repeating the same motion everywhere would miss the point of his expertise.'],
      ['Who decides what counts as useful?',
        'A story in the Zhuangzi describes a large tree whose wood a carpenter rejects. Its unsuitability for lumber helps it survive. The judgment “useless” makes sense from the carpenter’s point of view. The life of the tree and the shade it offers suggest ways that point of view can be too narrow.',
        'Try separating a description from the goal behind it. “This wood twists as it dries” describes a property. “This tree is useless” quietly turns one goal into the only measure. Daoist writing often uses shifts like this to loosen the hold of inherited distinctions.',
        'A sketchbook page looks like a failed drawing. Give two plausible perspectives from which its value changes.',
        'A person judging finished work may reject it. A student studying their mistakes may find that the same page shows exactly which technique needs practice. The second perspective adds a purpose the first judgment left out.'],
      ['Change the conditions, then observe',
        'Consider a group project where one person decides everything because the others seldom contribute. More reminders produce more silence. Use what the path has taught about forcing, usefulness, and room to act. Ask whether the way the work is organized helps create the very response the leader wants to fix.',
        'One experiment is to give each member a small task they can choose and complete independently. Another is to remove an unnecessary approval step. A less forceful approach still calls for intervention if the deadline or someone’s safety is at stake.',
        'Choose one intervention. What would you change, what would you observe, and when would further intervention be appropriate?',
        'Let members pick from clearly described tasks. Watch whether people start work without repeated prompts and whether tasks are distributed fairly. If a core task remains uncovered near the deadline, address that obstacle directly.']
    ]
  },
  confucianism: {
    author: 'Confucius', reference: 'confucius',
    lessons: [
      ['Names and the duties behind them',
        'In the Analects, Confucius links the use of names to the ability to order public life. Consider a captain who demands deference while refusing to do any of the work that earns trust. The title invites expectations about conduct. If nobody can say what the responsibilities are, it becomes difficult to identify when someone has failed them.',
        'This way of thinking about names connects language to practice. A teacher, for example, has reasons to act differently toward a student than a competitor would. Thinking about what the role calls for gives us grounds to evaluate a particular teacher’s choices.',
        'What should change if someone called a mentor takes credit for a beginner’s work?',
        'It helps to name the expectation precisely. A mentor should help the beginner grow and give them credit. The gap between the role and the conduct gives others a reason to ask for a correction.'],
      ['Respect and disagreement',
        'The Analects describes respectful remonstrance when a parent may be wrong. For a Confucian reader, a close relationship can give you a reason to speak and a reason to think carefully about your manner of speaking. The two reasons can be hard to combine.',
        'Imagine someone you respect dismisses a younger family member’s concern. Quiet deference leaves that harm in place. A public accusation might harden the disagreement. Asking a careful question in private can communicate care while opening a chance for correction. Serious harm may call for firmer action.',
        'Write one sentence you could use to raise the concern without turning it into a contest over status.',
        '“I know you wanted to help, but I think they felt dismissed. Could we ask what they were trying to tell us?” This gives a specific observation and a constructive next step.'],
      ['Repair a group’s habits',
        'In a study group, the same student takes notes every week, one member dominates discussion, and newer people feel unable to object. Use humaneness to identify who needs attention, ritual to design a better repeated practice, and leadership by example to make the practice credible.',
        'A one-time apology can matter. A routine can change what happens the following week: rotate note-taking, hear each person before voting, and invite someone with less experience to lead with support. The routine expresses care when it responds to actual needs.',
        'Design one repeated practice and explain how you would tell whether it was cultivating humaneness.',
        'Rotate responsibility for opening meetings and give each person uninterrupted time to speak. Check whether quieter members contribute, get heard, and gain real responsibility. If participation stays unequal, revisit the practice with them.']
    ]
  },
  utilitarianism: {
    author: 'John Stuart Mill', reference: 'mill-moral-political',
    lessons: [
      ['Whose welfare counts?',
        'Utilitarian reasoning asks whose interests are affected and treats them impartially. Impartiality does not make everyone’s benefit identical in size. A bus-route change may save a few minutes for people with several alternatives and cost a much longer walk for those with limited mobility.',
        'Write both effects down before comparing options. Include those who cannot easily complain, effects that accumulate over time, and alternatives such as a modified route. Counting the number of people on each side is a start. The effect on each person’s welfare is the next question.',
        'Why is a poll showing that most riders favor the change insufficient to settle the choice?',
        'The poll records each preference once. It leaves out the size and duration of the benefits and harms, and it may miss people who will stop using the bus. A welfare analysis needs those facts and the likely effects of alternatives.'],
      ['How demanding can morality be?',
        'Suppose skipping a leisure purchase and donating the money would help someone much more than the purchase would help you. If maximizing welfare is always required, the same reasoning may apply to many later purchases and hours of free time. This is the demandingness objection.',
        'A utilitarian can consider fatigue, relationships, and the value of a practice people can sustain. A critic can still ask whether a reliable exception for personal projects follows whenever giving more would actually help more. The disagreement concerns the authority of ordinary commitments when they compete with greater welfare.',
        'Give one welfare-based reason to preserve free time and one way a critic might answer it.',
        'Rest can keep someone effective and avoid burnout. The critic can grant that point and ask about cases where one additional sacrifice would do substantial good without impairing the person’s ability to help later.'],
      ['Choose a policy under uncertainty',
        'A school has funding for either a quiet study room or a late bus. The room helps many students concentrate. The bus could give a smaller group access to activities and tutoring they would otherwise miss. There is a third possibility: pilot each option on different days before committing.',
        'Compare the size, probability, duration, and distribution of the effects. Think about indirect consequences and whose needs might go unrecorded. Sensitivity matters: if a small change in one estimate would reverse your decision, the next step may be to gather better evidence.',
        'Choose an option, state an assumption that drives your judgment, and say what evidence could change your mind.',
        'One answer favors the late bus if many students currently have no workable ride and the bus reliably reaches them. A short pilot could count new participants and survey those still excluded. Weak uptake despite effective outreach would make the study room or a different route more attractive.']
    ]
  },
  'virtue-ethics': {
    author: 'Aristotle', reference: 'aristotle-ethics',
    lessons: [
      ['Doing the right thing for the right reasons',
        'Two students return money they found. One does so only because a camera is pointed at them. The other recognizes that the money belongs to someone else and would return it privately, too. Aristotle’s account distinguishes an outwardly right action from acting out of a settled virtue.',
        'Acting virtuously involves knowing what you are doing, choosing the action for its own sake, and acting from an established character. A beginner can copy a good action before having the virtue. Repetition, feedback, and reflection help bring the choice and its reasons together.',
        'Can someone who does the honest thing reluctantly still make progress toward honesty?',
        'Yes. A person can practice acting honestly while their habits and desires catch up. Mature virtue requires more than a single action. It involves coming to see why honesty matters and acting on that understanding reliably.'],
      ['Luck and the goods we need',
        'Aristotle’s flourishing consists in excellent activity over a life. Opportunities for activity depend partly on conditions people do not choose. Someone might show courage and generosity during hard times while losing friendships, resources, or opportunities that would have enriched their life.',
        'This creates a tension: character matters profoundly, and a life can go worse because of events beyond character. Recall Stoicism’s stronger claim that virtue is sufficient for happiness. The two schools can agree on the value of acting well under pressure while disagreeing about how much adversity can damage flourishing.',
        'Give an example of a loss that could make someone’s life worse on Aristotle’s account while leaving their character intact.',
        'A person can lose a close friend and still act with courage and care. Friendship is itself a good in Aristotle’s account. Its loss removes a form of worthwhile shared activity, even if the person responds admirably.'],
      ['Work through a conflict of virtues',
        'A friend asks you to read their speech. One section includes an unfair story about a classmate. Honesty gives you a reason to point it out, friendship shapes how you speak, and justice directs your attention to the classmate’s interests.',
        'Practical wisdom asks what features of this case matter. Is there time to revise? Was the story shared in confidence? Would it be fair to keep the anecdote if identifying details were removed? The answer should shape both what you tell your friend and how you help fix the problem.',
        'Draft what you would say. Explain which virtues guide the response and why this setting is appropriate.',
        '“That story makes your point, but it also makes our classmate look bad over something they told you privately. Can we replace it with an example that keeps the point?” Saying it before the speech, in private, makes correction possible while treating both people with care.']
    ]
  }
};

// A worked distinction for each of the original readings, in route order.
const originalLessonExamples = {
  absurdism: [
    ['An unanswered question', 'A rejected application can have an ordinary explanation. The absurd concerns the demand for a final reason why our lives matter at all. A specific setback and that wider question can come apart.'],
    ['A commitment without guarantees', 'A musician keeps rehearsing even if the performance may be canceled. This models what it means to act while a question remains open. It illustrates the attitude of refusing premature closure, rather than supplying a theory about the universe.'],
    ['What changes on the descent?', 'The rock’s position resets each time. On the descent Sisyphus becomes conscious of his situation. Compare this with a worker who understands the conditions of a repetitive task. New awareness can change how the person relates to the task while the task itself remains.'],
    ['From my limits to ours', 'A worker protests an arbitrary punishment and discovers that the same standard would protect a colleague. The protest can move from a private complaint to a claim others can share. Ask what makes that step legitimate.'],
    ['When the response contradicts the claim', 'If you object to officials treating people as expendable, treating innocent bystanders as expendable in response creates a tension in your own position. The principle you invoke supplies a reason to limit what you do.']
  ],
  buddhism: [
    ['Pleasure and its conditions', 'Enjoying a visit with a close friend and demanding that the visit never end are different. The first can be pleasant. The second makes your satisfaction depend on an experience remaining fixed.'],
    ['A pattern can persist through change', 'An injury can change what your body can do while childhood memories remain. A Buddhist analysis asks which changing feature could be taken as an unchanging self. Everyday continuity and an independently permanent self are two different claims.'],
    ['Three kinds of training', 'Before responding to an insult, notice the impulse, consider why you want to retaliate, and choose your words carefully. This connects attention, understanding, and ethical conduct in a single ordinary action.'],
    ['Find a place where the sequence could change', 'A pleasant notification gives rise to anticipation, and anticipation makes frequent checking more likely. Removing alerts can change one condition. Noticing the urge before opening the app addresses another.'],
    ['Goodwill and boundaries', 'You can want a classmate who hurt you to find a better way to act while still declining to work with them again. Goodwill concerns what you wish for others. A boundary concerns what you agree to do.']
  ],
  stoicism: [
    ['Influence and control', 'A clear application can improve your chances of admission. The decision remains with someone else. Put effort into what your judgment and action can affect while recognizing that success is shared with other causes.'],
    ['Impression and assent', 'An unanswered text can immediately seem like a snub. The impression appeared quickly. Taking it as true is a further step. Before acting on it, consider what evidence would distinguish a snub from a busy afternoon.'],
    ['One result, two characters', 'Two people win the same competition. One cheats and one acts fairly. The result is identical, but their choices show why the Stoics give character an ethical importance that winning cannot supply.'],
    ['Duties can meet in one decision', 'As a friend you want to protect a teammate. As a judge you owe every competitor a fair hearing. Helping the teammate understand the rules can honor friendship while applying the rules consistently honors your public role.'],
    ['Rehearsal as preparation', 'Before a hard conversation, imagine being interrupted. Rehearse asking to finish your sentence calmly. This identifies a usable response in advance and leaves room to listen if the conversation goes differently.']
  ],
  existentialism: [
    ['An identity shaped by choices', 'Someone begins to think of themselves as a musician after repeatedly making time to practice and play with others. The label expresses a pattern of commitments. Future choices can sustain or revise it.'],
    ['Two ways of evading a choice', '“I always do what the job requires” can hide the judgment a role still demands. “The rules do not apply to me” can ignore responsibilities you have already taken on. Both can evade the actual situation.'],
    ['The conditions for another person to act', 'Tutoring can expand someone’s options by helping them understand a problem. Giving them all the answers may get them through one assignment while leaving their ability to solve the next problem unchanged.'],
    ['Compare actual alternatives', 'Leaving a job may be costly when someone supports a family. Other actions, such as documenting a concern or coordinating with coworkers, may be available in some workplaces. The analysis starts by investigating the actual options and their costs.'],
    ['Reasons can guide an uncertain choice', 'You can choose a project because you value whom it serves even if success is uncertain. Commitment involves what you are willing to do, how you will respond to setbacks, and whose interests you will consider along the way.']
  ],
  daoism: [
    ['What the label leaves out', 'Calling a field a building site highlights a construction opportunity. Calling it a wetland highlights a different set of relationships. A name can be useful while directing attention away from important features.'],
    ['Use the existing conditions', 'If people keep cutting across grass, a path along their route may work better than repeated warnings. The path is an intentional intervention that works with a pattern already present.'],
    ['Flexibility takes observation', 'Someone leading a discussion changes the order of questions when a participant raises an important problem. The original plan can bend without giving up the purpose of the conversation.'],
    ['An opening can do work', 'Leaving a few seconds of silence after a question can let someone think before answering. The space helps partly because the leader resists filling it immediately.'],
    ['Rules and room for judgment', 'A clear deadline can help a team coordinate. Requiring approval for every minor decision can slow it down. Ask which constraint supports independent action and which one keeps people waiting.']
  ],
  confucianism: [
    ['Care has a particular recipient', 'Welcoming a new student requires noticing whether they need an introduction, practical help, or space. Humaneness involves attending to how the other person is situated.'],
    ['A form that expresses respect', 'Learning how to greet someone can give you a reliable way to show regard. Repeating the greeting while consistently ignoring them empties the practice of its purpose.'],
    ['Take the other person’s place', 'Before teasing someone in public, ask whether you would accept it from a person with the same social influence. The comparison can reveal a power difference your original joke overlooked.'],
    ['Make correction specific', 'After talking over a teammate, notice what triggered the interruption and try taking notes instead. Asking whether you understood their point shows whether the change has improved your attention.'],
    ['A leader’s conduct changes expectations', 'A captain who credits a beginner encourages others to notice contributions. If the captain praises generosity while claiming every success, the behavior teaches a competing lesson.']
  ],
  utilitarianism: [
    ['Trace both effects', 'Moving a meeting earlier can help daytime staff and exclude people who need childcare. List who benefits, who loses, and which remedies are available before judging the change.'],
    ['Quality and duration', 'An entertaining evening and a practice that builds a lasting skill can contribute to well-being differently. Mill’s account invites a comparison of kinds of enjoyment as well as their amount.'],
    ['Why privacy matters over time', 'Using a private message to settle one disagreement might help in the moment. A practice of exposing private messages could undermine trust and make people less willing to seek help later.'],
    ['Judge the choice with the evidence available', 'Taking a slightly longer route after seeing reliable news of a closure can be reasonable even if the closure is removed before you arrive. The outcome, the evidence, and the decision can be evaluated separately.'],
    ['Count intensity as well as people', 'A few minutes saved by many people may be a weak reason for permanently blocking access for a smaller group. Describe the size and duration of the effects and check whether a third option can preserve access.']
  ],
  'virtue-ethics': [
    ['A good week and a good life', 'A week of relaxation can feel good. Aristotle’s question concerns the worthwhile activities and relationships a person sustains across a life. Enjoyment can accompany those activities without fully defining them.'],
    ['Practice before it feels natural', 'A person can initially share credit because a teacher prompts them. Repeating the practice and seeing why it matters can help them become someone who shares credit reliably.'],
    ['The mean depends on the circumstances', 'Entering a dangerous building with training and equipment can express courage. Doing so with neither may put rescuers at greater risk. Courage responds to the particular risk and reasons for facing it.'],
    ['Notice the relevant details', 'A rule about honesty gives you a reason to speak. Practical wisdom asks whom to tell, when to tell them, and how much detail is needed. Each choice affects the people involved.'],
    ['Friendship and shared activity', 'Friends may begin by helping each other study. Over time they can come to care about how the other person is doing even when there is no assignment to finish. That concern changes what the relationship is for.']
  ]
};
