'use strict';

const readingPaths = [
  {
    id: 'absurdism',
    author: 'Albert Camus',
    title: 'Absurdism',
    description: 'Camus on how to live when the world offers no final answer to our search for meaning.',
    steps: [
      {
        title: 'Where the absurd begins',
        paragraphs: [
          'Albert Camus locates the absurd in a clash. We want our lives to make sense as a whole, yet the world offers no clear answer to that demand. The absurd arises when we recognize both sides of the clash at once.',
          'A person can care deeply about a friendship, a craft, or a promise and still wonder whether life has an ultimate purpose. Ordinary commitments can matter to us even while that larger question stays open.',
          'The word absurd describes a relation between the person asking and a world that does not answer in the way they want. A broken machine is frustrating because there is a specific job it was meant to do. Camus is asking what happens when we look for that kind of purpose for life as a whole.',
          'Notice how the demand can come into focus in an ordinary routine. On a commute you have made hundreds of times, you suddenly ask what the repetition is for. You may have several good answers about work or family. The absurd appears when you ask what justifies the whole pattern and find that those answers leave the larger question open.'
        ],
        excerpt: ["the human need and the unreasonable silence of the world", "Albert Camus · The Myth of Sisyphus, trans. Justin O’Brien", "https://files.blogs.baruch.cuny.edu/wp-content/blogs.dir/2418/files/2013/04/Albert-Camus-The-Myth-of-Sisyphus.pdf"],
        source: ['Albert Camus · The Myth of Sisyphus, as discussed in the Stanford Encyclopedia of Philosophy', 'https://plato.stanford.edu/entries/camus/'],
        prompt: 'Think of something that matters to you. Would it need an ultimate purpose to be worth doing?'
      },
      {
        title: 'Living with the question',
        paragraphs: [
          'Camus calls his response revolt. In this context, revolt means continuing to live and act while keeping the tension in view. It takes a kind of honesty to admit that an answer is unavailable and still commit yourself to what you do today.',
          'Suppose a project you care about falls apart. You can acknowledge that the loss may have no larger explanation and still decide which part of the work is worth picking up tomorrow.',
          'Revolt has two parts in this early essay. The first is lucidity, the effort to see the problem clearly and keep it in view. The second is an active refusal to let an unresolved question decide everything about how you live. Both matter. Continuing out of habit alone would leave out the awareness that gives the response its point.',
          'This is why Camus is suspicious of resolving the tension by appeal to a certainty you cannot establish. Imagine someone assuring you that every setback belongs to a plan you will understand eventually. The comfort might be real, yet Camus wants to know whether you can live honestly while that explanation remains unproven.'
        ],
        excerpt: ["Living is keeping the absurd alive.", "Albert Camus · The Myth of Sisyphus, trans. Justin O’Brien", "https://files.blogs.baruch.cuny.edu/wp-content/blogs.dir/2418/files/2013/04/Albert-Camus-The-Myth-of-Sisyphus.pdf"],
        source: ['Albert Camus · Absurdity and revolt in the Stanford Encyclopedia of Philosophy', 'https://plato.stanford.edu/entries/camus/'],
        prompt: 'What would it look like to keep going without pretending the setback happened for a reason?'
      },
      {
        title: 'Sisyphus on the way down',
        paragraphs: [
          'In the Greek myth, Sisyphus pushes a rock uphill and watches it roll back down, over and over. Camus lingers on the walk back to the rock, when Sisyphus has time to recognize what his situation is.',
          'Camus imagines that this clear awareness can give Sisyphus a way to claim his life as his own. The hill and the rock are still there. The question is what Sisyphus can do with the knowledge of what awaits him.',
          'The descent matters because it interrupts the physical struggle. While Sisyphus is pushing, attention can be absorbed by the work. On the way down, he can see the task as a whole and recognize what the gods have imposed on him. Camus places his freedom in how he faces that knowledge.',
          'The story ends with a deliberately difficult suggestion about happiness. There is no easy victory in the plot, and the labor remains exhausting. Ask what sort of happiness Camus is picturing. It might involve an undeceived attachment to living, even when the work offers no final accomplishment.'
        ],
        excerpt: ["One must imagine Sisyphus happy.", "Albert Camus · The Myth of Sisyphus, trans. Justin O’Brien", "https://files.blogs.baruch.cuny.edu/wp-content/blogs.dir/2418/files/2013/04/Albert-Camus-The-Myth-of-Sisyphus.pdf#page=78"],
        source: ['Albert Camus · The closing image of The Myth of Sisyphus in the Stanford Encyclopedia of Philosophy', 'https://plato.stanford.edu/entries/camus/'],
        prompt: 'Can knowing that a task will repeat change how you live through it? What would Camus say?'
      },
      {
        title: 'From revolt to solidarity',
        paragraphs: [
          'In The Rebel, Camus asks what a person affirms when they finally refuse to tolerate a humiliation. Someone who has obeyed for years may draw a line and say that what is being demanded exceeds what anyone should have to accept. The refusal contains a claim about what the person is owed.',
          'That claim can reach beyond the individual. If I object to humiliation because it violates something a person deserves, I have a reason to object when it happens to someone else. Camus uses this movement from a personal refusal toward a shared claim to connect revolt with solidarity.',
          'There is a difficulty here. Refusing an injustice can bring people together, yet their agreement may end when they have to decide what to build in its place. Read Camus with that gap in mind. A common refusal can begin a political relationship, and the people involved still have to work out its limits and obligations.'
        ],
        excerpt: ["I rebel therefore we exist.", "Albert Camus · The Rebel, trans. Anthony Bower", "https://thephilosopher.net/camus/wp-content/uploads/sites/94/2025/07/The-Rebel-Albert-Camus.pdf#page=26"],
        source: ['Albert Camus · The Rebel, discussed in the Stanford Encyclopedia of Philosophy', 'https://plato.stanford.edu/entries/camus/'],
        prompt: 'If you object to the treatment of someone you have never met, what value does your objection assume you share with them?'
      },
      {
        title: 'When revolt needs limits',
        paragraphs: [
          'Revolt starts by placing a limit on how people can be treated. Camus then turns that limit back on the rebel. If a movement demands dignity for people in the present, can it set aside that demand whenever doing so might bring about a better future?',
          'Think about a group opposing unfair treatment that begins humiliating anyone who questions its leadership. The tactic may keep members in line, and it can also reproduce the treatment that brought the group together. Camus is especially wary of stories about history that promise an eventual victory and make present injuries seem like temporary costs.',
          'The Sisyphus essay asks how to act without certainty about ultimate meaning. The later work asks how to act together when a hoped-for outcome offers no guarantee. Bring the two together by asking what you can commit yourself to now, including the ways you are willing to act in pursuit of it.'
        ],
        excerpt: ["But what will justify the end? To that question, which historical thought leaves pending, rebellion replies: the means.", "Albert Camus · The Rebel, trans. Anthony Bower", "https://thephilosopher.net/camus/wp-content/uploads/sites/94/2025/07/The-Rebel-Albert-Camus.pdf"],
        source: ['Albert Camus · Revolt and revolution in the Stanford Encyclopedia of Philosophy', 'https://plato.stanford.edu/entries/camus/'],
        prompt: 'Suppose a movement could advance its cause by publicly lying about an opponent. How would you decide whether that tactic betrays the reason the movement exists?'
      }
    ]
  },
  {
    id: 'buddhism',
    title: 'Buddhism',
    description: 'Early Buddhist teachings on suffering, craving, and the habits that can loosen their grip.',
    steps: [
      {
        title: 'What makes life unsatisfying?',
        paragraphs: [
          'A starting point in early Buddhist teaching is dukkha, often translated as suffering or unsatisfactoriness. Pain and loss are examples. So is the strain of asking something that changes, such as praise or a pleasant feeling, to keep us satisfied.',
          'The Four Noble Truths give this observation a practical shape. They identify dukkha, trace its arising to craving, teach that it can cease, and describe a path of practice toward that cessation.',
          'Craving has a more specific role than simply wanting something. It can appear as the insistence that a good feeling continue, that an unpleasant one disappear immediately, or that we become a certain kind of person. It is worth looking for the extra strain that comes from insisting that a changing experience conform to those demands.',
          'The discourse gives the reader a different task for each truth. Dukkha is to be understood, its origin abandoned, its cessation realized, and the path developed. That structure makes the teaching more like a program of inquiry and practice than a list of ideas to memorize.'
        ],
        excerpt: ["the craving that leads to future lives", "Setting in Motion the Wheel of the Dhamma · SN 56.11, trans. Bhikkhu Sujato", "https://suttacentral.net/sn56.11/en/sujato"],
        source: ['Setting in Motion the Wheel of the Dhamma · SN 56.11, translated by Bhikkhu Sujato', 'https://suttacentral.net/SN56.11/en/sujato'],
        prompt: 'Recall a pleasant experience you wanted to last. What happened when you tried to hold on to it?'
      },
      {
        title: 'What can you call your self?',
        paragraphs: [
          'In the discourse on nonself, the Buddha asks whether we can command the body or our feelings to be exactly as we wish. The discourse examines five aspects of experience we tend to identify with. These are bodily form, feeling, perception, mental formations, and consciousness.',
          'A feeling can be vivid and real while it lasts and still change on its own. The teaching asks what happens when we stop treating changing processes as a fixed self we can own or control.',
          'The argument moves from lack of control to change and vulnerability. A perception or feeling may arise under conditions we only partly understand. It can shift even when we want it to remain. The discourse asks whether something with those features can be taken as a stable basis for identity.',
          'Try looking at a memory from childhood. You can use it to tell a coherent story about your life, even though the body, habits, and perceptions of the child have changed. The question here is what happens when that helpful story hardens into an expectation that one element of experience must stay fixed.'
        ],
        excerpt: ["If form were the self, this form would not lend itself to dis-ease.", "The Not-Self Characteristic · SN 22.59, trans. Thanissaro Bhikkhu", "https://accesstoinsight.org/tipitaka/sn/sn22/sn22.059.than.html"],
        source: ['The Discourse on the Not-Self Characteristic · SN 22.59, translated by Thanissaro Bhikkhu', 'https://accesstoinsight.org/tipitaka/sn/sn22/sn22.059.than.html'],
        prompt: 'When you say “I am angry,” what changes if you describe the anger as an experience that is happening right now?'
      },
      {
        title: 'Putting the path into practice',
        paragraphs: [
          'The Noble Eightfold Path links understanding, conduct, and mental training. Its eight factors are right view, right intention, right speech, right action, right livelihood, right effort, right mindfulness, and right concentration.',
          'Before answering an irritating message, notice the impulse to strike back. Then ask what intention would guide your reply and whether the words you are about to send would help. That one moment brings mindfulness, intention, and speech into the same decision.',
          'The factors can support one another in practice. A view about what causes harm shapes your intentions. Those intentions guide speech and action. The habits you build through effort, mindfulness, and concentration can make it easier to notice an old reaction before it becomes a choice.',
          'In the message example, a mindful pause could still lead you to disagree firmly. Right speech would invite you to examine what you are saying, whether it is true, and what you hope it will do. The point of pausing is to make the connection between attention, intention, and conduct visible.'
        ],
        excerpt: ["right view, right purpose, right speech, right action, right livelihood, right effort, right mindfulness, and right immersion.", "Setting in Motion the Wheel of the Dhamma · SN 56.11, trans. Bhikkhu Sujato", "https://suttacentral.net/sn56.11/en/sujato"],
        source: ['The Noble Eightfold Path · SN 56.11, translated by Bhikkhu Sujato', 'https://suttacentral.net/SN56.11/en/sujato'],
        prompt: 'Which part of the path would change the way you handle your next disagreement?'
      },
      {
        title: 'How suffering takes shape',
        paragraphs: [
          'Dependent origination describes phenomena arising in dependence on conditions. In the discourse linked below, the Buddha gives a longer account that includes the conditions for suffering and renewed existence. A useful place to start is the sequence connecting contact, feeling, craving, and clinging.',
          'Imagine hearing criticism. The contact gives rise to an unpleasant feeling. There may then be a wish to get rid of it and a growing attachment to the story that you always need to be right. By the time you answer, several processes have helped shape what feels like one immediate reaction.',
          'This example illuminates a portion of the teaching. Look at how the discourse describes the cessation of the sequence as well as its arising. If the reaction depends on conditions, changing a condition can change what follows. The practical work begins with noticing those conditions clearly enough to respond to them.'
        ],
        excerpt: ["Contact is a requirement for feeling. Feeling is a requirement for craving.", "Analysis of Dependent Origination · SN 12.2, trans. Bhikkhu Sujato", "https://suttacentral.net/sn12.2/en/sujato/"],
        source: ['Analysis of Dependent Origination · SN 12.2, translated by Bhikkhu Sujato', 'https://suttacentral.net/sn12.2/en/sujato/'],
        prompt: 'Take a recent frustration and trace feeling, craving, and clinging. Where could a different response have become possible?'
      },
      {
        title: 'Goodwill beyond your own circle',
        paragraphs: [
          'Mettā, often translated as goodwill or loving-kindness, is the practice of wishing for beings to be well. The discourse on goodwill extends this wish across familiar divisions, including beings near and far, seen and unseen. Its scope makes it a demanding exercise in attention.',
          'You can begin with an ordinary contrast. When someone you love makes a mistake, their situation comes to mind quickly. When a stranger inconveniences you, their circumstances are easier to overlook. Practicing goodwill creates room to consider what another person needs, even when you feel irritated or have reason to set a boundary.',
          'Return to the earlier lesson on speech. Mindfulness can help you notice anger as it develops. Goodwill gives that pause an ethical direction by asking what you want for the people involved. Together they can change the purpose of a hard conversation, even when the disagreement remains.'
        ],
        excerpt: ["May all beings be happy at heart.", "The Discourse on Goodwill · Sn 1.8, trans. Thanissaro Bhikkhu", "https://www.dhammatalks.org/suttas/KN/StNp/StNp1_8.html"],
        source: ['The Discourse on Goodwill · Sn 1.8, translated by Thanissaro Bhikkhu', 'https://www.dhammatalks.org/suttas/KN/StNp/StNp1_8.html'],
        prompt: 'Choose someone you find difficult. What would it mean to wish them well while still responding firmly to conduct that causes harm?'
      }
    ]
  },
  {
    id: 'stoicism',
    author: 'Epictetus',
    title: 'Stoicism',
    description: 'Epictetus on judgment, character, and what remains yours to decide.',
    steps: [
      {
        title: 'What depends on you?',
        paragraphs: [
          'Epictetus opens the Enchiridion by drawing a line between our judgments and choices and things like reputation or wealth. You can prepare for a conversation and speak honestly. How the other person responds depends on them as well.',
          'The distinction gives you a place to direct your effort. Think about a competition. The result matters to you, but your preparation and conduct are the parts you can take responsibility for.',
          'Epictetus is interested in the difference between exercising a choice and securing its result. You can give a well-prepared argument, and a listener can still be distracted or disagree. Your responsibility for preparing well remains intelligible even in a case where persuasion fails.',
          'This distinction still gives outcomes a role in planning. A runner needs to know the course and a friend needs to consider whether a conversation will help. The exercise is to choose thoughtfully using that information and recognize which part of the situation belongs to other people or to chance.'
        ],
        excerpt: ["There are things which are within our power, and there are things which are beyond our power.", "Epictetus · Enchiridion §1, trans. Thomas Wentworth Higginson", "https://www.gutenberg.org/files/45109/45109-h/45109-h.htm"],
        source: ['Epictetus · Enchiridion, §1', 'https://www.gutenberg.org/ebooks/45109'],
        prompt: 'Pick an outcome you’re worried about. Which specific choice is yours to make today?'
      },
      {
        title: 'Pause at the first impression',
        paragraphs: [
          'Imagine that a friend walks past without saying hello. The event is simple. Your first impression might be that they meant to ignore you. Epictetus advises pausing before accepting an impression as an accurate account of what happened.',
          'The pause gives you room to separate what you observed from what you inferred. You might still decide the friend acted badly, but you will have reasons for the judgment beyond the first rush of feeling.',
          'The Stoic vocabulary distinguishes the impression that presents itself from assent, which is accepting that impression as true. The first can feel immediate. The second is a point where you can ask whether your interpretation fits the evidence and whether acting on it would be fair.',
          'Try stating the event and the interpretation separately. “My friend passed me without speaking” describes what you saw. “They are angry at me” adds an explanation. It could be true, but checking it creates a chance to respond to the friend you actually have, rather than the one your first impression supplied.'
        ],
        excerpt: ["Men are disturbed not by things, but by the views which they take of things.", "Epictetus · Enchiridion §5, trans. Thomas Wentworth Higginson", "https://www.gutenberg.org/files/45109/45109-h/45109-h.htm"],
        source: ['Epictetus · Enchiridion, §§1 and 5', 'https://www.gutenberg.org/ebooks/45109'],
        prompt: 'What is one alternative explanation you could check before acting on your first impression?'
      },
      {
        title: 'The character of your response',
        paragraphs: [
          'For the Stoics, virtue is central to living well. Having a difficult situation go your way is one thing. Acting with justice, courage, or good judgment in that situation is a different kind of success.',
          'Think about receiving credit for work someone else did. You cannot decide what others believe about you, but you can correct the record. That choice is where the earlier lessons about control and judgment come together.',
          'Stoics distinguish things that are worth choosing, such as health, from the kind of good they locate in virtue. Health can improve your circumstances, yet it can be used well or badly. Practical wisdom and justice concern the use you make of those circumstances.',
          'This makes the school’s standard demanding. Correcting the record might cost a prize or a promotion you genuinely wanted. If the result goes against you, a Stoic can still ask whether you had something worth choosing in that moment, namely the chance to act fairly when fairness cost you something.'
        ],
        excerpt: ["if the essence of good consists in things within our own power, there will be no room for envy or emulation.", "Epictetus · Enchiridion §19, trans. Thomas Wentworth Higginson", "https://www.gutenberg.org/files/45109/45109-h/45109-h.htm"],
        source: ['Stoicism · Ethics in the Stanford Encyclopedia of Philosophy', 'https://plato.stanford.edu/entries/stoicism/#Eth'],
        prompt: 'What would a fair response cost you in this example, and why might a Stoic choose it anyway?'
      },
      {
        title: 'Duties in the roles we occupy',
        paragraphs: [
          'Epictetus compares a person to an actor who has been given a part. The length and circumstances of the part are outside the actor’s choosing. What the actor does with it is where skill and judgment enter. Elsewhere he asks us to consider what different relationships call on us to do.',
          'Think about being the experienced member of a team. You may have little control over which newcomers arrive or how quickly they learn. You can show them how the work is done, give them a real task, and pay attention to when they need help. The role helps make those duties visible.',
          'Roles can also pull in different directions. A teammate may expect loyalty when they have acted unfairly toward someone else. The earlier lesson on justice gives you a way to examine what loyalty requires in this situation. Playing a part well can involve questioning what other people expect from it.'
        ],
        excerpt: ["Remember that you are an actor in a drama of such sort as the Author chooses", "Epictetus · Enchiridion §17, trans. Thomas Wentworth Higginson", "https://www.gutenberg.org/files/45109/45109-h/45109-h.htm"],
        source: ['Epictetus · Enchiridion, §§17 and 30', 'https://www.gutenberg.org/ebooks/45109'],
        prompt: 'Choose a role you have in a group. What duty comes with it, and how would you recognize a demand that exceeds that duty?'
      },
      {
        title: 'Rehearse a difficult day',
        paragraphs: [
          'Epictetus recommends preparing for common disturbances before you enter a situation. His example is a public bath, where you can expect some jostling, splashing, and rude behavior. You go in with two aims in mind. You want to bathe, and you want to exercise your judgment well while you are there.',
          'Translate the exercise to a group presentation. A device might fail or a teammate might lose their place. You can prepare a backup and decide how you want to respond if someone makes a mistake. That second aim gives you a concrete standard for what to do after the first plan is disrupted.',
          'Afterward, review the event using the ideas from this path. What impression did you accept too quickly? What did your role call for? What happened because of another person’s choice? A specific review can make your next attempt better even if you cannot arrange an easier day.'
        ],
        excerpt: ["When you set about any action, remind yourself of what nature the action is.", "Epictetus · Enchiridion §4, trans. Thomas Wentworth Higginson", "https://www.gutenberg.org/files/45109/45109-h/45109-h.htm"],
        source: ['Epictetus · Enchiridion, §4', 'https://www.gutenberg.org/ebooks/45109'],
        prompt: 'Pick a plan that might go wrong tomorrow. Write down the outcome you want and one standard for your conduct that you can keep if it goes badly.'
      }
    ]
  },
  {
    id: 'existentialism',
    author: 'Jean-Paul Sartre',
    title: 'Existentialism',
    description: 'Sartre and Beauvoir on choice, responsibility, and living with other people’s freedom.',
    steps: [
      {
        title: 'Becoming who you are',
        paragraphs: [
          'Jean-Paul Sartre’s phrase “existence precedes essence” means that a person has no fixed definition that tells them in advance how to live. Who you become takes shape through the commitments you make and carry out.',
          'Someone can call themselves a loyal friend. The label becomes meaningful through what they do when loyalty is inconvenient. Sartre’s version of existentialism makes those choices central to understanding the person.',
          'Sartre illustrates the point with manufactured objects. A maker can design a tool for a purpose before it exists. His account of human beings starts with people already in the world, having to work out what to make of their lives through projects and actions.',
          'The choice is always made from somewhere. A person already has a past, relationships, and material limits. A student who wants to act loyally may have work or family obligations that complicate what they can offer. The philosophical question is how the student takes up those conditions and what commitment becomes possible in them.'
        ],
        excerpt: ["Man is nothing else but that which he makes of himself.", "Jean-Paul Sartre · Existentialism Is a Humanism, trans. Philip Mairet", "https://www.marxists.org/reference/archive/sartre/works/exist/sartre.htm"],
        source: ['Existentialism · Sartre on freedom and self-definition in the Stanford Encyclopedia of Philosophy', 'https://plato.stanford.edu/entries/existentialism/'],
        prompt: 'What choice would give substance to a quality you want to have?'
      },
      {
        title: 'Bad faith',
        paragraphs: [
          'Sartre uses bad faith to describe ways we hide our freedom from ourselves. A role can become an excuse if we say it dictates everything we do. The opposite evasion is to act as though our past, obligations, and circumstances place no limits on us.',
          'Think of someone who says, “That’s just the kind of person I am,” after repeatedly breaking a promise. An existentialist might ask what the person could still choose to do within the situation they have made.',
          'Sartre calls the facts of our situation facticity. Transcendence is our capacity to reach beyond those facts by pursuing possibilities. Bad faith exploits the movement between the two. A person may cite their past as a complete excuse in one moment and promise to become entirely different in the next.',
          'Notice how a promise to change can itself become evasive. Someone says they will be more dependable, then takes no step to change the conditions under which they keep letting people down. A concrete action, like renegotiating an obligation they cannot meet, tests whether the promise has become a project.'
        ],
        excerpt: ["a dissimulation of man’s complete liberty of commitment", "Jean-Paul Sartre · Existentialism Is a Humanism, trans. Philip Mairet", "https://www.marxists.org/reference/archive/sartre/works/exist/sartre.htm"],
        source: ['Existentialism · Bad faith in the Stanford Encyclopedia of Philosophy', 'https://plato.stanford.edu/entries/existentialism/'],
        prompt: 'Where do you have a real choice in a situation you usually describe as fixed?'
      },
      {
        title: 'Other people’s freedom',
        author: 'Simone de Beauvoir',
        paragraphs: [
          'Simone de Beauvoir takes freedom into relationships and social life. Our ability to act depends partly on the conditions in which we live. Some people have far more room to make meaningful choices than others.',
          'For Beauvoir, taking freedom seriously also means caring about whether other people can pursue projects of their own. Ask who can actually speak, leave, or disagree in a group that claims to give everyone the same choice.',
          'Beauvoir calls the human condition ambiguous because we are subjects who pursue projects and also vulnerable beings who depend on others. We can start things, yet their meaning and consequences often outlast our control. Ethical life takes place in that uncertainty.',
          'Take a club that lets every member vote, while only a few members know when decisions are being planned. Everyone has a formal choice on voting day. Sharing information early would make it possible for more members to propose alternatives. Beauvoir’s approach gives us a reason to pay attention to that difference.'
        ],
        excerpt: ["To will oneself free is also to will others free.", "Simone de Beauvoir · The Ethics of Ambiguity, Part II, trans. Bernard Frechtman", "https://www.marxists.org/reference/subject/ethics/de-beauvoir/ambiguity/ch02.htm"],
        source: ['Simone de Beauvoir · The Ethics of Ambiguity in the Stanford Encyclopedia of Philosophy', 'https://plato.stanford.edu/entries/beauvoir/'],
        prompt: 'What could you change about a group decision so others have a genuine chance to shape it?'
      },
      {
        title: 'Choosing under real constraints',
        paragraphs: [
          'Freedom in existentialism takes place in a situation. A student considering whether to leave a job might need the income, lack transportation to another workplace, and feel responsible to coworkers. These conditions help determine which projects are available and what each decision will cost.',
          'Facticity names the facts already in place. A project can change how some of those facts matter, and it can change some of the facts themselves over time. Saving money, asking about another shift, or finding people who can share transport can open options that were out of reach before.',
          'This also shows why the language of choice can become unfair if used carelessly. Two people may be able to describe the same option while only one can afford to take it. Bring Beauvoir’s attention to other people’s freedom into your analysis by asking which conditions someone would need before an option became real.'
        ],
        excerpt: ["man’s fundamental situation in the universe", "Jean-Paul Sartre · Existentialism Is a Humanism, trans. Philip Mairet", "https://www.marxists.org/reference/archive/sartre/works/exist/sartre.htm"],
        source: ['Existentialism · Freedom and situation in the Stanford Encyclopedia of Philosophy', 'https://plato.stanford.edu/entries/existentialism/'],
        prompt: 'Choose a difficult decision. Identify one limit you can change, one you may need help to change, and one you have to work with for now.'
      },
      {
        title: 'Commitment without certainty',
        author: 'Simone de Beauvoir',
        paragraphs: [
          'Beauvoir’s idea of ambiguity concerns the tension between our freedom to act and the limits on what we can know or control. A project has to begin before all its consequences are available. Other people will encounter it from positions that differ from your own, and they can carry it forward in ways you did not plan.',
          'Suppose you organize a club to give more students a voice. You will have to make choices about meetings and leadership before you know who will come. You can make the project more accountable by sharing how decisions are made and giving others real room to change it.',
          'This is a useful closing test for the path. Sartre asks what actions give a commitment substance. Beauvoir adds a question about what that commitment makes possible for others. You can take responsibility for a choice and keep listening when the people affected show you something you missed.'
        ],
        excerpt: ["at each particular moment we must, in any case, maneuver in a state of doubt.", "Simone de Beauvoir · The Ethics of Ambiguity, Part III, trans. Bernard Frechtman", "https://www.marxists.org/reference/subject/ethics/de-beauvoir/ambiguity/ch03.htm"],
        source: ['Simone de Beauvoir · The Ethics of Ambiguity in the Stanford Encyclopedia of Philosophy', 'https://plato.stanford.edu/entries/beauvoir/'],
        prompt: 'Think of a commitment you would make without knowing whether it will work. What would make you revise it, and who should have a say?'
      }
    ]
  },
  {
    id: 'daoism',
    author: 'Laozi',
    title: 'Daoism',
    description: 'Read the Dao De Jing on naming, acting without force, and leaving room for others to act.',
    steps: [
      {
        title: 'The limits of a name',
        paragraphs: [
          'The Dao De Jing opens by questioning whether the Dao, often translated as the Way, can be captured by a name. Naming helps us distinguish things, but a name can make a changing situation look more settled than it is.',
          'Consider calling a classmate “quiet.” The word points to something you have observed. It may also keep you from noticing when they speak freely in a setting where they feel at home.',
          'The opening pairs what can be named with what resists naming. The point is difficult partly because the text uses the word Dao while questioning the adequacy of words. Read that tension as an invitation to notice what a description brings into view and what it leaves outside the frame.',
          'The label “quiet” might help a teacher notice who has been overlooked. It might also become a prediction the teacher takes for granted. The usefulness of a name depends partly on whether the person using it can still attend to the situation when it departs from their description.'
        ],
        excerpt: ["The name that can be named is not the enduring and unchanging name.", "Laozi · Dao De Jing, ch. 1, trans. James Legge", "https://www.gutenberg.org/ebooks/216"],
        source: ['Dao De Jing · Chapter 1, translated by James Legge', 'https://www.gutenberg.org/ebooks/216'],
        prompt: 'When has a useful label made it harder for you to notice a change?'
      },
      {
        title: 'Acting without forcing',
        paragraphs: [
          'Wu wei is often translated as nonaction. In the Dao De Jing, it can suggest acting without imposing unnecessary force. Someone who knows how to untie a knot may loosen one strand and let the rest move.',
          'Chapter 37 connects this idea to governing. It asks what happens when a leader leaves room for people and situations to develop on their own, instead of trying to dictate every result.',
          'The knot is a useful picture because knowing when to stop pulling is itself a skill. Before acting, the person has to see how the strands cross and where there is already slack. Wu wei can involve close attention, restraint, and a well-timed action.',
          'The political passage raises a question about feedback. A ruler who keeps intervening may create problems that seem to demand even more rules. A less intrusive decision may give a community room to resolve something locally. That possibility still depends on seeing when people genuinely have the means to act.'
        ],
        excerpt: ["The Tao in its regular course does nothing (for the sake of doing it), and so there is nothing which it does not do.", "Laozi · Dao De Jing, ch. 37, trans. James Legge", "https://www.gutenberg.org/ebooks/216"],
        source: ['Dao De Jing · Chapter 37, translated by James Legge', 'https://www.gutenberg.org/ebooks/216'],
        prompt: 'Where might a smaller intervention do more good than another rule?'
      },
      {
        title: 'What water can do',
        paragraphs: [
          'The Dao De Jing uses water to show how yielding can have power. Water moves into low places and gives way around obstacles, yet over time it can wear down hard material.',
          'This image changes the question you ask when you meet resistance. Alongside “How can I push harder?” consider “Where is there already room to move?”',
          'Chapter 8 connects water to benefiting other things and occupying low places that people tend to avoid. Chapter 78 turns to its ability to overcome what is hard. Reading them together gives the image an ethical dimension alongside the lesson about adaptability.',
          'Think about a disagreement in which nobody will be the first to back down. Moving the discussion to a smaller question can open a way forward without deciding everything at once. Read the water image as a way to ask what the situation allows before assuming that the strongest response is the most forceful one.'
        ],
        excerpt: ["The highest excellence is like (that of) water.", "Laozi · Dao De Jing, ch. 8, trans. James Legge", "https://www.gutenberg.org/ebooks/216"],
        source: ['Dao De Jing · Chapters 8 and 78, translated by James Legge', 'https://www.gutenberg.org/ebooks/216'],
        prompt: 'What is one conflict where changing course might accomplish more than holding your position?'
      },
      {
        title: 'What an empty space makes possible',
        paragraphs: [
          'Chapter 11 looks at a wheel, a vessel, and a room. In each case, some of its usefulness comes from what is left open. A vessel holds water because the clay has been shaped around a hollow. A room can be entered because a doorway interrupts the wall.',
          'This extends the earlier lesson about naming. We tend to describe a thing by listing what it contains or what it is made of. The chapter asks you to account for the space that lets those parts serve a purpose. An open interval in a schedule, for example, can absorb a delay that would otherwise disrupt the rest of the day.',
          'There is still a craft to leaving space. Too many gaps in a wall can make it unstable. The examples invite you to look for the relationship between shape and openness, then ask what would be lost if you tried to fill every gap.'
        ],
        excerpt: ["it is on the empty space (for the axle), that the use of the wheel depends.", "Laozi · Dao De Jing, ch. 11, trans. James Legge", "https://www.gutenberg.org/ebooks/216"],
        source: ['Dao De Jing · Chapter 11, translated by James Legge', 'https://www.gutenberg.org/ebooks/216'],
        prompt: 'Choose a room, schedule, or group project. What would you leave open so it could do its job better?'
      },
      {
        title: 'Leave room for people to act',
        paragraphs: [
          'The Dao De Jing brings restraint into its account of government. Chapter 17 describes a leader whose presence is barely felt by the people. They experience what gets done as something they have accomplished themselves. Chapter 57 questions what happens when a government relies heavily on prohibitions and interventions.',
          'Take a smaller example. A leader might impose a reporting form to solve confusion about who is doing what. The form could help. It could also make people spend their time satisfying the form while the original confusion remains. The Daoist question is what structure the group actually needs in order to coordinate.',
          'Return to the knot, water, and empty vessel. Each image makes attention to the situation part of good action. A leader can use this approach to notice an intervention’s effects, leave room for others to respond, and simplify the arrangement when more effort is creating more friction.'
        ],
        excerpt: ["We are as we are, of ourselves!", "Laozi · Dao De Jing, ch. 17, trans. James Legge", "https://www.gutenberg.org/ebooks/216"],
        source: ['Dao De Jing · Chapters 17 and 57, translated by James Legge', 'https://www.gutenberg.org/ebooks/216'],
        prompt: 'Think of a rule you would remove or simplify. What would you watch for to tell whether the change was helping?'
      }
    ]
  },
  {
    id: 'confucianism',
    author: 'Confucius',
    title: 'Confucianism',
    description: 'Confucius on becoming a person others can count on through practice and relationships.',
    steps: [
      {
        title: 'Practicing humaneness',
        paragraphs: [
          'Ren, often translated as humaneness or benevolence, is a central term in the Analects. Confucius explores it through how you respond to family, friends, strangers, and people who depend on you.',
          'In one exchange, a student asks about ren and hears that someone who wants to establish themselves also helps others establish themselves. Your own development gives you a way to understand what others might need.',
          'Ren is a capacity to be cultivated in concrete relationships. A student might show it by noticing when a classmate needs an explanation, then offering enough help for that person to take the next step themselves. The details of what is helpful depend on what the classmate already knows and what they are trying to do.',
          'The Analects often approaches an idea through exchanges with students. Pay attention to the situation behind the question. The answer about helping others establish themselves suggests that understanding your own aspirations can train your attention to someone else’s, provided you make the effort to see their situation.'
        ],
        excerpt: ["wishing to be established himself, seeks also to establish others", "Confucius · Analects 6.30, trans. James Legge", "https://www.gutenberg.org/ebooks/3330"],
        source: ['Confucius · Analects 6.30, translated by James Legge', 'https://www.gutenberg.org/ebooks/3330'],
        prompt: 'When has someone helped you succeed in a way you could pass on to another person?'
      },
      {
        title: 'Why rituals matter',
        paragraphs: [
          'Li includes rites, conventions, and the forms of conduct that show respect. Repeated practices such as greeting a guest or making time to mourn can train your attention toward what another person or occasion calls for.',
          'Confucius also asks what ritual amounts to in someone who lacks humaneness. A carefully phrased apology loses something if the person saying it is indifferent to the harm.',
          'Consider the difference between feeling respect and having a form that expresses it reliably. Greeting someone by name takes little effort, yet the practice makes recognition part of how a group welcomes people. A form can also guide action on a day when your attention or patience is poor.',
          'That still leaves a question about the form itself. A courtesy that once communicated respect might become exclusionary if it assumes everyone knows the same rules. Reading the passages together invites you to ask what kind of attention a practice cultivates and how you would know when it has stopped doing so.'
        ],
        excerpt: ["To subdue one's self and return to propriety, is perfect virtue.", "Confucius · Analects 12.1, trans. James Legge", "https://www.gutenberg.org/ebooks/3330"],
        source: ['Confucius · Analects 3.3 and 12.1, translated by James Legge', 'https://www.gutenberg.org/ebooks/3330'],
        prompt: 'Choose an ordinary courtesy. What makes it sincere, and what could make it empty?'
      },
      {
        title: 'Reciprocity in everyday life',
        paragraphs: [
          'A student asks for a principle that could guide a whole life. Confucius points toward reciprocity and asks us to refrain from treating others in ways we would resent ourselves.',
          'Try it on a specific choice, such as sharing an embarrassing story about a friend. Imagining yourself on the receiving end can reveal a cost you had overlooked. Knowing how the friend sees the situation can sharpen that judgment further.',
          'Reciprocity starts from a familiar case and extends your attention outward. Because you know how humiliating a public mistake can feel, you have a reason to pause before making someone else’s mistake a joke. It matters how that person understands the situation and what they have agreed to share.',
          'This is a practical exercise in judgment. One friend might appreciate a blunt correction while another would prefer a private conversation. You can use your own experience to recognize that dignity matters and then use your knowledge of the other person to decide how to respect theirs.'
        ],
        excerpt: ["What you do not want done to yourself, do not do to others.", "Confucius · Analects, Book XV, trans. James Legge", "https://www.gutenberg.org/ebooks/3330"],
        source: ['Confucius · Analects, Book XV, guided reading on Grove', '#read/confucius-reciprocity'],
        prompt: 'How should reciprocity work when another person wants something different from what you would want?'
      },
      {
        title: 'Learning to correct yourself',
        paragraphs: [
          'In the Analects, Zengzi describes examining himself about his conduct toward other people and his practice of what he has learned. The questions are specific enough to uncover a failure. He asks about doing his best for others, keeping faith with friends, and putting instruction into practice.',
          'Confucius also pairs learning with reflection. Learning gives you examples and standards to work with. Reflection lets you see what an example demands in a new situation. Someone who has learned a form of courtesy may need to think about how it lands when a guest has different expectations.',
          'Choose a practice from the earlier readings and try reviewing it this way. If you want to become more trustworthy, recall an actual promise you made. Ask whether you kept it, whether you communicated when you could not, and what would make your next promise easier to rely on.'
        ],
        excerpt: ["I daily examine myself on three points", "Zengzi · Analects 1.4, trans. James Legge", "https://www.gutenberg.org/ebooks/3330"],
        author: 'Zengzi',
        source: ['Confucius · Analects 1.4 and 2.15, translated by James Legge', 'https://www.gutenberg.org/ebooks/3330'],
        prompt: 'Choose one repeated interaction and pick a question you could ask yourself afterward to see whether your conduct is improving.'
      },
      {
        title: 'Leading by example',
        paragraphs: [
          'Analects 2.3 contrasts government through punishment with leadership through virtue and ritual. Punishment can discourage a prohibited act. Confucius asks what would make people develop their own sense of why the conduct is wrong, including when nobody is there to enforce a rule.',
          'Analects 12.19 uses an image of wind moving over grass to picture the influence of a leader’s conduct. A manager who admits mistakes and makes it safe to correct them can give that practice credibility. A manager who demands honesty while punishing anyone who brings bad news teaches a different lesson through their actions.',
          'This connects government to self-cultivation. If conduct gives public meaning to a shared rule, the example set by the person with authority matters every day. It also leaves a practical challenge. You need to notice how the people with the least power experience that example.'
        ],
        excerpt: ["If they be led by virtue, and uniformity sought to be given them by the rules of propriety, they will have the sense of shame", "Confucius · Analects 2.3, trans. James Legge", "https://www.gutenberg.org/ebooks/3330"],
        source: ['Confucius · Analects 2.3 and 12.19, translated by James Legge', 'https://www.gutenberg.org/ebooks/3330'],
        prompt: 'Imagine you lead a team where people hide errors. What could you do repeatedly to make honesty a practice people trust?'
      }
    ]
  },
  {
    id: 'utilitarianism',
    author: 'John Stuart Mill',
    title: 'Utilitarianism',
    description: 'John Stuart Mill on judging choices by their effects on everyone who is affected.',
    steps: [
      {
        title: 'Start with the consequences',
        paragraphs: [
          'In Utilitarianism, Mill judges actions by their tendency to promote happiness or produce suffering. The point is to ask who is affected and what each choice is likely to do for them.',
          'Imagine deciding how to use a small community budget. A concert might bring many people a few hours of enjoyment. Fixing a broken ramp might help fewer people much more, every day. Counting the number of beneficiaries would miss the difference in the kind and size of the benefit.',
          'The principle is impartial. The pleasure or suffering of someone you never meet can matter as much as a comparable effect on a friend. In the budget example, you would ask how often the ramp is used, how difficult the existing route is, and what access would change in people’s lives.',
          'The decision also involves uncertainty. You may know a concert will draw an audience while lacking good information about who is currently excluded by the broken ramp. Taking consequences seriously means doing the work to find out whose interests are at stake, especially when they are less visible.'
        ],
        excerpt: ["actions are right in proportion as they tend to promote happiness", "John Stuart Mill · Utilitarianism, ch. II", "https://www.gutenberg.org/files/11224/11224-h/11224-h"],
        source: ['John Stuart Mill · Utilitarianism, Chapter II', 'https://www.gutenberg.org/ebooks/11224'],
        prompt: 'What would you need to know about each option before choosing?'
      },
      {
        title: 'What kind of happiness?',
        paragraphs: [
          'Mill argues that pleasures can differ in quality as well as quantity. He looks to people who know both experiences to judge which they would prefer when they can make an informed comparison.',
          'A quick distraction and a demanding conversation can both be enjoyable. Mill gives us a way to ask whether the second might be more valuable even when it takes more effort and brings fewer easy moments.',
          'Mill appeals to people with experience of both pleasures because someone who knows only one has little basis for comparison. A person who understands the effort and enjoyment of playing music, for instance, is better placed to compare it with another way of spending the same evening.',
          'This introduces a difficult test. People may prefer an easier pleasure when tired and still judge a more demanding activity worth choosing in general. Read Mill’s comparison with this distinction in mind, then ask how you would tell the difference between a considered preference and deference to what others say is superior.'
        ],
        excerpt: ["quality is considered as well as quantity", "John Stuart Mill · Utilitarianism, ch. II", "https://www.gutenberg.org/files/11224/11224-h/11224-h"],
        source: ['John Stuart Mill · Utilitarianism, Chapter II, guided reading on Grove', '#read/mill-greatest-happiness'],
        prompt: 'What activity would you choose even if a different one was easier and more immediately pleasant?'
      },
      {
        title: 'Why rights can matter to outcomes',
        paragraphs: [
          'A group might benefit in the short term from breaking a promise to one person. Mill’s discussion of justice asks us to think about what people gain from dependable protections, including the security of knowing others cannot casually set aside their claims.',
          'That broader view makes trust and reliable rules part of the consequences we count. It also raises a difficult question when a particular case seems to favor an exception.',
          'Security has a special importance in Mill’s argument. Planning even a small part of your future depends on being able to rely on other people to respect certain claims. Someone can take a job, lend a tool, or share information because they expect that agreements will have force tomorrow.',
          'Imagine a club tempted to publish private feedback because the comments might make a meeting more productive. A utilitarian has to count what disclosure would do to future candor as well as what it might achieve at the meeting. The interests of people who rely on confidentiality belong inside the calculation.'
        ],
        excerpt: ["When we call anything a person's right, we mean that he has a valid claim on society to protect him in the possession of it", "John Stuart Mill · Utilitarianism, ch. V", "https://www.gutenberg.org/files/11224/11224-h/11224-h"],
        source: ['John Stuart Mill · Utilitarianism, Chapter V', 'https://www.gutenberg.org/ebooks/11224'],
        prompt: 'How would you weigh an immediate benefit against the loss of trust that might follow a broken promise?'
      },
      {
        title: 'Expected outcomes and useful rules',
        paragraphs: [
          'A person usually has to decide before knowing what their action will actually cause. Consider a school choosing whether to close an event during a storm. The possible harm matters, along with how likely it is, how many people are exposed, and what safer options are available.',
          'Rules can help people act on accumulated experience when there is little time to calculate from scratch. Mill discusses ordinary moral principles as conclusions people can draw from past experience about what promotes well-being. They can also coordinate expectations. An organizer and a visitor can make plans because both know what a safety rule requires.',
          'Rules can come into conflict, and exceptional circumstances can give you reasons to revisit one. A careful utilitarian asks about the effects of making the exception, the risk of being mistaken, and how the decision will shape what other people expect next time.'
        ],
        excerpt: ["During all that time mankind have been learning by experience the tendencies of actions", "John Stuart Mill · Utilitarianism, ch. II", "https://www.gutenberg.org/files/11224/11224-h/11224-h"],
        source: ['John Stuart Mill · Utilitarianism, Chapter II', 'https://www.gutenberg.org/ebooks/11224'],
        prompt: 'Pick a useful rule and a case where breaking it might help. What evidence would you need before treating that case as an exception?'
      },
      {
        title: 'When costs fall on a few',
        paragraphs: [
          'Imagine a transit redesign that saves thousands of commuters a little time but removes the only nearby stop for a small group. A simple total of minutes saved looks impressive. For someone who can no longer get to work or a medical appointment, the loss is different in kind and importance.',
          'Taking everyone’s welfare seriously means measuring more than the easiest thing to count. You need to ask who has alternatives, who bears the risks, how often the costs recur, and whether there is a way to protect access. Mill’s emphasis on security also gives you reason to consider whether people can rely on the arrangements their lives depend on.',
          'A difficult question remains when a serious harm really would be outweighed by benefits to others. Use this final case to explain what a utilitarian would count, which protections Mill could justify through their wider effects, and where you think the argument still faces pressure.'
        ],
        excerpt: ["The equal claim of everybody to happiness in the estimation of the moralist and the legislator", "John Stuart Mill · Utilitarianism, ch. V", "https://www.gutenberg.org/files/11224/11224-h/11224-h"],
        source: ['John Stuart Mill · Utilitarianism, Chapter V, on justice and utility', 'https://www.gutenberg.org/ebooks/11224'],
        prompt: 'Design a fairer version of the transit plan. Which harms would you treat as most serious, and how would you justify that weighting?'
      }
    ]
  },
  {
    id: 'virtue-ethics',
    author: 'Aristotle',
    title: 'Virtue Ethics',
    description: 'Aristotle on flourishing, good habits, and what it takes to judge a difficult situation well.',
    steps: [
      {
        title: 'What is a life going well?',
        paragraphs: [
          'Aristotle begins with what our actions aim at. You might study to pass a test and pass the test to pursue a larger project. This raises a question about whether there is an end we seek for its own sake and in light of which other goals make sense.',
          'He calls that end eudaimonia, often translated as happiness or flourishing. Flourishing concerns how a life is lived across time. Aristotle connects it with activity guided by reason and carried out well. A musician’s skill comes into view through playing, and a person’s virtues come into view through the choices and activities that make up their life.',
          'The argument leaves something to examine. People can agree that excellent activity matters and still disagree about which activities deserve the most time. Read the guided passage and notice how Aristotle moves from asking what human beings do distinctively to asking what it would mean to do it well.'
        ],
        excerpt: ["for this we choose always for its own sake, and never with a view to anything further", "Aristotle · Nicomachean Ethics I.7, trans. D. P. Chase", "https://www.gutenberg.org/files/8438/8438-h/8438-h.htm"],
        source: ['Aristotle · Nicomachean Ethics I.7, with a guided reading on Grove', '#read/good-life'],
        prompt: 'What activity is worth doing for its own sake in your life? What would make it part of flourishing rather than a single pleasant moment?'
      },
      {
        title: 'How character takes shape',
        paragraphs: [
          'Aristotle says that ethical virtues develop through habituation. People learn to act justly by doing just acts, much as a skill develops through practice. The idea gives everyday choices a role in forming what you notice, what you enjoy, and what you are prepared to do the next time.',
          'Imagine someone learning to give others credit. At first they may need a reminder to name everyone who contributed. Over time they may begin to notice overlooked work on their own and feel that correcting the record is part of doing the job well. The habit changes their attention as well as their behavior.',
          'Aristotle distinguishes doing an action of the right kind from acting with settled virtue. The agent needs to understand the action, choose it for its own sake, and act from a stable disposition. Think about what would make the difference visible when nobody is around to remind them.'
        ],
        excerpt: ["by doing just actions we come to be just", "Aristotle · Nicomachean Ethics II.1, trans. D. P. Chase", "https://www.gutenberg.org/files/8438/8438-h/8438-h.htm"],
        source: ['Aristotle · Nicomachean Ethics II.1 and II.4', 'https://www.gutenberg.org/ebooks/8438'],
        prompt: 'Pick one quality you want to develop. What repeated action could train it, and how would you tell when it was becoming part of your character?'
      },
      {
        title: 'Courage between two failures',
        paragraphs: [
          'Aristotle describes many virtues as involving a mean relative to us. Courage gives a useful example. Someone can give way to fear when action is called for, or rush into a danger they have no good reason to face. The courageous response takes the actual danger and the reasons for facing it seriously.',
          'The mean is a matter of judgment. It has no fixed numerical midpoint. Speaking up when a friend is being mocked may call for a direct intervention. In a situation where an angry person is threatening someone, getting help may protect them more effectively than stepping forward alone.',
          'Aristotle also says that some kinds of actions do not admit a virtuous amount. This matters because the doctrine can otherwise sound like a general rule to split the difference. For the cases where it applies, ask which features of the situation make a response excessive, deficient, or fitting.'
        ],
        excerpt: ["Courage is a mean state in respect of objects inspiring boldness or fear", "Aristotle · Nicomachean Ethics III.7, trans. D. P. Chase", "https://www.gutenberg.org/files/8438/8438-h/8438-h.htm"],
        source: ['Aristotle · Nicomachean Ethics II.6 and III.6–9', 'https://www.gutenberg.org/ebooks/8438'],
        prompt: 'Describe a case where staying quiet would be cowardly and a case where speaking up immediately would be rash. What changes between the two?'
      },
      {
        title: 'Practical wisdom in a hard case',
        paragraphs: [
          'Practical wisdom, or phronēsis, concerns sound deliberation about action. Knowing a general principle helps, but using it well requires seeing what is significant here and now. A person can know that honesty matters and still misjudge whether a public correction would help or humiliate someone.',
          'In the feedback example, you might need to know how serious the mistake is, whether it can be corrected later, and who else will rely on it. These particulars can change which way of telling the truth best fits the occasion. Experience helps you notice them before choosing.',
          'Aristotle connects practical wisdom to character. A disposition to be fair helps a person recognize which interests deserve attention. Judgment helps them work out what fairness requires in a particular case. Read the chapter with both directions in mind and ask why either capacity on its own would be incomplete.'
        ],
        excerpt: ["to be able to deliberate well respecting what is good and expedient for himself", "Aristotle · Nicomachean Ethics VI.5, trans. D. P. Chase", "https://www.gutenberg.org/files/8438/8438-h/8438-h.htm"],
        source: ['Aristotle · Nicomachean Ethics VI.5 and VI.8', 'https://www.gutenberg.org/ebooks/8438'],
        prompt: 'Imagine a friend asks for honest feedback in front of a group. What facts would you need before deciding what to say and when to say it?'
      },
      {
        title: 'Why friendship belongs in a good life',
        paragraphs: [
          'Aristotle distinguishes friendships based on usefulness, pleasure, and appreciation of one another’s character. A study partnership can begin because both people need help. Some friendships grow from enjoying an activity together. A deeper friendship can involve wishing the other person well for their own sake and taking pleasure in who they are.',
          'This belongs in an account of flourishing because virtues have a life in relationships. Friends can recognize each other’s efforts, share worthwhile activities, and offer correction when it is needed. Friendship also tests character when being attentive or loyal requires giving up something convenient.',
          'Return to the opening question about what a life going well consists in. Aristotle’s examples make it hard to assess a life only by a list of personal achievements. Ask which activities are good to share and what kinds of character make the sharing possible over time.'
        ],
        excerpt: ["no one would choose to live without friends though he should have all the other good things in the world", "Aristotle · Nicomachean Ethics VIII.1, trans. D. P. Chase", "https://www.gutenberg.org/files/8438/8438-h/8438-h.htm"],
        source: ['Aristotle · Nicomachean Ethics VIII.1–3 and IX.9', 'https://www.gutenberg.org/ebooks/8438'],
        prompt: 'Think of a friendship that has changed over time. What do you now wish for your friend independently of what the friendship does for you?'
      }
    ]
  }
];

for (const path of readingPaths) {
  const extension = extendedPathLessons[path.id];
  for (const [title, explanation, application, prompt, answer] of extension.lessons) {
    path.steps.push({
      title,
      author: extension.author,
      paragraphs: [explanation, application],
      source: ['Further reading in the Stanford Encyclopedia of Philosophy',
        'https://plato.stanford.edu/entries/' + extension.reference + '/'],
      prompt,
      answer
    });
  }
}

function pathElement(tag, text, className) {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  if (className) element.className = className;
  return element;
}

function pathLink(text, href, className = 'read-link') {
  const link = pathElement('a', text, className);
  link.href = href;
  return link;
}

function pathHref(path, index, { context = false, origin } = {}) {
  return '#path/' + path.id + '/' + (index + 1)
    + (context ? '/context' : '') + (origin?.query || '');
}

function pathStage(path, index) {
  return index === 0 ? 'Introduction' : 'Deep dive ' + index + ' of ' + (path.steps.length - 1);
}

function pathSource(text, url) {
  const link = pathLink(text, url, 'source-link');
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  return link;
}

function pathQuotation(quotation, attribution, url) {
  const figure = pathElement('figure', '', 'path-excerpt');
  const quote = pathElement('blockquote', quotation);
  quote.cite = url;
  const caption = pathElement('figcaption');
  caption.append(pathSource(attribution, url));
  figure.append(quote, caption);
  return figure;
}

function renderPaths(target = 'paths-list') {
  const cards = readingPaths.map((path) => {
    const progress = preferences.paths[path.id];
    const last = Number.isInteger(progress?.index) && path.steps[progress.index] ? progress.index : 0;
    const complete = (progress?.completedSteps ?? 0) >= path.steps.length;
    const label = complete ? 'Read again' : progress ? 'Continue' : 'Start introduction';
    const resume = progress?.completedSteps === 5 && last < 5 ? 5 : last;
    const index = complete ? 0 : resume;
    const card = pathElement('li', '', 'path-card');
    const link = pathLink('', pathHref(path, index), 'path-card-link');
    const title = pathElement('h3', path.title);
    title.id = 'path-title-' + path.id;
    link.setAttribute('aria-labelledby', title.id);
    const status = complete ? 'Completed' : progress
      ? pathStage(path, index)
      : (path.steps.length - 1) + ' deep dives';
    const meta = pathElement('span', status, 'path-meta');
    meta.id = 'path-status-' + path.id;
    link.setAttribute('aria-describedby', meta.id);
    const footer = pathElement('div', '', 'path-card-footer');
    const action = pathElement('span', label, 'path-action');
    footer.append(meta, action);
    const image = pathElement('img', '', 'path-card-image');
    image.src = 'path-art/' + path.id + '.webp?v=grove-15';
    image.alt = '';
    image.width = 300;
    image.height = 400;
    image.loading = 'lazy';
    image.decoding = 'async';
    // On hover, the first lessons rise into the bottom of the arch.
    const peek = pathElement('ol', '', 'path-peek');
    peek.setAttribute('aria-hidden', 'true');
    for (const step of path.steps.slice(0, 3)) peek.append(pathElement('li', step.title));
    const art = pathElement('div', '', 'path-art');
    art.append(image, peek);
    const copy = pathElement('div', '', 'path-card-copy');
    copy.append(title, pathElement('p', path.description, 'path-description'), footer);
    link.append(art, copy);
    card.append(link);
    return card;
  });
  get(target).replaceChildren(...cards);
}

function renderPath(path, index, origin, returnHash) {
  const step = path.steps[index];
  const progress = { index, completedSteps: preferences.paths[path.id]?.completedSteps ?? 0 };
  // A passage opened for comparison is a side trip from the reader's own path.
  if (origin?.nav !== 'tree' && !origin?.path) {
    preferences.paths[path.id] = progress;
    persist();
  }

  const back = origin
    ? pathLink(origin.label, origin.href, 'back-link')
    : pathLink('All reading paths', '#paths', 'back-link');
  const header = pathElement('header', '', 'reader-hero path-hero');
  const heading = pathElement('h1', step.title, 'rise');
  heading.id = 'path-step-title';
  heading.style.setProperty('--d', '100ms');
  const copy = pathElement('div', '', 'reader-hero-copy');
  back.classList.add('rise');
  const label = pathElement('p', path.title, 'path-label rise');
  label.style.setProperty('--d', '60ms');
  const meta = pathElement('p', pathStage(path, index), 'path-meta rise');
  meta.style.setProperty('--d', '160ms');
  // How far along the path: one segment per lesson.
  const steps = pathElement('div', '', 'path-steps rise');
  steps.style.setProperty('--d', '220ms');
  steps.setAttribute('aria-hidden', 'true');
  for (let position = 0; position < path.steps.length; position++) {
    steps.append(pathElement('span', '', position < index ? 'done' : position === index ? 'current' : ''));
  }
  copy.append(back, label, heading, meta, steps);
  const plate = pathElement('div', '', 'reader-plate path-plate');
  plate.style.backgroundImage = 'url(path-art/' + path.id + '.webp?v=grove-15)';
  plate.setAttribute('aria-hidden', 'true');
  header.append(copy, plate);

  const content = pathElement('article', '', 'path-lesson');
  const activity = index === 0 ? perspectiveExercise.guided(path) : null;
  if (activity) content.append(activity.start);
  if (step.excerpt) {
    const [quotation, attribution, url] = step.excerpt;
    const excerpt = pathQuotation(quotation, attribution, url);
    const elaborate = pathLink('Read passage in context', pathHref(path, index, { context: true, origin }));
    const passage = pathElement('div', '', 'path-passage');
    passage.append(excerpt, elaborate);
    content.append(passage);
  }
  for (const paragraph of step.paragraphs) content.append(pathElement('p', paragraph));
  const example = originalLessonExamples[path.id][index];
  if (example) {
    const [title, explanation] = example;
    const workedExample = pathElement('section', '', 'path-example');
    workedExample.append(pathElement('h2', title), pathElement('p', explanation));
    content.append(workedExample);
  }

  if (activity) content.append(activity.finish);
  else {
    const exercise = perspectiveExercise.check(path, index);
    if (step.answer) {
      const solution = pathElement('details', '', 'path-answer');
      const worked = pathElement('details', '', 'path-answer');
      worked.append(pathElement('summary', 'See how someone could reason through it'), pathElement('p', step.answer));
      solution.append(pathElement('summary', 'Try another case'), pathElement('p', step.prompt), worked);
      exercise.append(solution);
    }
    content.append(exercise);
    if (index === path.steps.length - 1) content.append(perspectiveExercise.guided(path, true).finish);
  }

  if (step.source[1] !== step.excerpt?.[2]) {
    const source = step.source[1].startsWith('#')
      ? pathLink(step.source[0], step.source[1], 'source-link')
      : pathSource(...step.source);
    if (source.target === '_blank') source.append(icon('external'));
    content.append(source);
  }

  const dive = pathJourneys[path.id].dives[index + 1];
  if (dive) {
    const [question, connection, href] = dive;
    const deeper = pathElement('section', '', 'path-related-dive');
    deeper.append(pathElement('h2', 'Go deeper'),
      pathLink(question, readingPlace.withPathOrigin(href, returnHash)), pathElement('p', connection));
    content.append(deeper);
  }

  const controls = pathElement('nav', '', 'path-controls');
  controls.setAttribute('aria-label', 'Lesson navigation');
  if (index > 0) {
    const previous = pathLink('Previous lesson', pathHref(path, index - 1, { origin }));
    controls.append(previous);
  }
  if (index < path.steps.length - 1) {
    const next = pathLink(path.steps[index + 1].title, pathHref(path, index + 1, { origin }), 'primary');
    const onward = pathElement('div', '', 'path-onward');
    onward.append(pathElement('span', 'Next deep dive', 'path-meta'), next);
    controls.append(onward);
  } else {
    const finish = pathElement('button', 'Finish path', 'primary');
    finish.type = 'button';
    finish.addEventListener('click', () => {
      if (origin?.nav !== 'tree' && !origin?.path) {
        preferences.paths[path.id] = { index, completedSteps: path.steps.length };
        persist();
      }
      location.hash = origin?.href || '#paths';
    });
    controls.append(finish);
  }
  content.append(controls);
  const caseNotes = activity && perspectiveExercise.render(path.id, 'path', true);
  pathReflections.attach(path, index, controls, caseNotes);

  const outline = pathElement('nav', '', 'path-outline');
  outline.setAttribute('aria-label', path.title + ' contents');
  const links = pathElement('ol');
  for (const [position, entry] of path.steps.entries()) {
    const item = pathElement('li');
    const link = pathLink(entry.title, pathHref(path, position, { origin }));
    if (position === 0) link.prepend(pathElement('span', 'Introduction · ', 'visually-hidden'));
    if (position === index) link.setAttribute('aria-current', 'step');
    item.append(link);
    links.append(item);
  }
  outline.append(links);

  const contents = pathElement('details', '', 'path-contents');
  contents.open = !narrowReader.matches;
  contents.append(pathElement('summary', 'In this path'), outline);

  const layout = pathElement('div', '', 'path-layout');
  layout.append(contents, content);
  get('path-reader').replaceChildren(header, layout);
  const targets = [...content.querySelectorAll(':scope > p, .path-excerpt blockquote')];
  targets.forEach((target) => { target.dataset.studyKind = target.tagName === 'BLOCKQUOTE' ? 'quote' : 'lesson'; });
  // Study tools come after the lesson text, so the reading itself runs without interruption.
  const studyHost = content.querySelector('.path-example') || content.querySelector(':scope > p:last-of-type') || content.querySelector('.path-passage');
  studyTools.attach(get('path-reader'), studyTools.pathContext(path, index), targets, studyHost);
  return heading;
}

function renderPathContext(path, index, origin) {
  const step = path.steps[index];
  const [quotation, attribution, url] = step.excerpt;
  const context = pathContexts[path.id][index];
  const back = pathLink('Back to lesson', pathHref(path, index, { origin }), 'back-link');

  const header = pathElement('header', '', 'reader-header');
  const heading = pathElement('h1', 'Passage in context');
  heading.id = 'path-context-title';
  header.append(pathElement('p', path.title, 'path-label'), heading,
    pathElement('p', step.title, 'reader-byline'));

  const article = pathElement('article', '', 'path-lesson path-context-text');
  if (context.guide) {
    article.append(pathQuotation(quotation, attribution, url),
      pathElement('h2', 'Context in plain language'));
    for (const paragraph of context.guide) article.append(pathElement('p', paragraph));
  } else {
    article.append(pathElement('p', attribution, 'path-context-attribution'));
    const original = pathElement('blockquote', '', 'path-context-original');
    original.cite = context.url || url;
    for (const paragraph of context.paragraphs) {
      const text = pathElement('p');
      const match = paragraph.indexOf(quotation);
      if (match >= 0) {
        text.append(paragraph.slice(0, match), pathElement('mark', quotation),
          paragraph.slice(match + quotation.length));
      } else {
        text.textContent = paragraph;
      }
      original.append(text);
    }
    article.append(original);
  }

  const source = pathSource('Read at the original source', context.url || url);
  source.append(icon('external'));
  article.append(source);
  if (context.license) {
    const license = pathElement('p');
    license.append(pathSource('CC BY-NC 4.0', context.license));
    article.append(license);
  }
  get('path-context').replaceChildren(back, header, article);
  const targets = [...article.querySelectorAll('.path-excerpt blockquote, .path-context-original p, :scope > p')];
  targets.forEach((target) => { target.dataset.studyKind = context.guide && target.tagName === 'P' ? 'lesson' : 'quote'; });
  studyTools.attach(get('path-context'), studyTools.pathContext(path, index), targets, article);
  return heading;
}
