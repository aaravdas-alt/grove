'use strict';

// Definitions are scoped to the thinker or reading path in which they apply.
const philosophyGlossary = [
  {
    id: 'argument',
    term: 'Argument',
    forms: ['argument', 'arguments', 'argumentation'],
    authors: [],
    paths: [],
    definition: 'A set of reasons offered in support of a claim. Reading an argument involves asking whether those reasons support what the author concludes.',
    example: 'You support moving a meeting by explaining that several members cannot attend at its current time.',
    query: 'reasoning evidence argument'
  },
  {
    id: 'premise',
    term: 'Premise',
    forms: ['premise', 'premises'],
    authors: [],
    paths: [],
    definition: 'A statement used as a reason in an argument. A reader can question both its truth and the role it plays in supporting the conclusion.',
    example: 'In an argument for moving a meeting, the claim that three members have class at that time is a premise.',
    query: 'premises reasoning'
  },
  {
    id: 'conclusion',
    term: 'Conclusion',
    forms: ['conclusion', 'conclusions'],
    authors: [],
    paths: [],
    definition: 'The claim an argument aims to establish. It can appear before or after the reasons supporting it.',
    example: 'After describing the scheduling conflicts, you conclude that the group should meet later.',
    query: 'argument conclusions'
  },
  {
    id: 'assumption',
    term: 'Assumption',
    forms: ['assumption', 'assumptions'],
    authors: [],
    paths: [],
    definition: 'Something an argument takes for granted. Making an unstated assumption explicit can help you see what would have to be true for the reasoning to work.',
    example: 'A proposal to meet later may assume that the room is available then.',
    query: 'assumptions reasoning'
  },
  {
    id: 'examined-life',
    term: 'Examined life',
    forms: ['examined life', 'unexamined life'],
    authors: ['Plato', 'Socrates'],
    paths: [],
    definition: 'In the Apology, a life shaped by questioning beliefs, values, and conduct. Socrates treats this ongoing inquiry as central to living well.',
    example: 'You ask why you value a particular achievement and consider whether your reasons withstand criticism.',
    query: 'Socrates examined life'
  },
  {
    id: 'plato-piety',
    term: 'Piety',
    forms: ['piety', 'pious', 'impious'],
    authors: ['Plato', 'Socrates'],
    paths: [],
    definition: 'Conduct properly concerned with religious obligations and the gods. In the Euthyphro, Socrates asks what makes all pious actions pious.',
    example: 'Euthyphro offers a religiously significant action, and Socrates asks for the feature that makes it pious.',
    query: 'Euthyphro piety'
  },
  {
    id: 'plato-essence',
    term: 'Essence',
    forms: ['essence'],
    authors: ['Plato', 'Socrates'],
    paths: [],
    definition: 'What makes something the kind of thing it is. A question about essence seeks an account applying to all cases of the thing under discussion.',
    example: 'An account of piety must explain what different pious actions have in common.',
    query: 'Plato essence definition'
  },
  {
    id: 'plato-virtue',
    term: 'Virtue',
    forms: ['virtue', 'virtues', 'virtuous'],
    authors: ['Plato', 'Socrates'],
    paths: [],
    definition: 'An excellence of character or conduct, such as justice or courage. Socratic questioning examines what these excellences are and how someone could live by them.',
    example: 'Someone who wants to be courageous asks when standing firm is justified.',
    query: 'Socrates virtue'
  },
  {
    id: 'methodic-doubt',
    term: 'Methodic doubt',
    forms: ['methodic doubt', 'methodical doubt', 'doubt', 'doubting'],
    authors: ['Descartes'],
    paths: [],
    definition: 'Descartes uses doubt to test whether a belief can survive possible sources of error. He temporarily suspends uncertain beliefs while searching for a secure starting point.',
    example: 'The possibility of dreaming gives him a reason to reconsider what he thinks he sees.',
    query: 'Descartes doubt certainty'
  },
  {
    id: 'cogito',
    term: 'Cogito',
    forms: ['cogito', 'I think, therefore I am'],
    authors: ['Descartes'],
    paths: [],
    definition: 'The name for Descartes’s recognition that his act of thinking establishes his existence while he thinks. Trying to doubt his existence is itself an instance of thinking.',
    example: 'Even if the room is part of a dream, considering that possibility is an act of thought.',
    query: 'Descartes cogito'
  },
  {
    id: 'first-principle',
    term: 'First principle',
    forms: ['first principle', 'first principles'],
    authors: ['Descartes'],
    paths: [],
    definition: 'A starting claim from which further reasoning can proceed. Descartes wants this starting point to remain secure through his strongest doubts.',
    example: 'He treats his existence as a thinker as a foundation for the inquiry that follows.',
    query: 'Descartes first principle'
  },
  {
    id: 'descartes-substance',
    term: 'Substance',
    forms: ['substance', 'substances'],
    authors: ['Descartes'],
    paths: [],
    definition: 'Something capable of existing independently of other created things. Descartes distinguishes thinking and extended substance while holding that created substances depend on God.',
    example: 'In his account, thought characterizes mind, while extension in space characterizes bodily substance.',
    query: 'Descartes mind body substance'
  },
  {
    id: 'spinoza-substance',
    term: 'Substance',
    forms: ['substance', 'substances'],
    authors: ['Spinoza'],
    paths: [],
    definition: 'What exists in itself and can be understood through itself. Spinoza argues that there is one infinite substance, which he calls God or Nature.',
    example: 'A particular tree belongs to the one natural order and is understood through that order.',
    query: 'Spinoza substance nature'
  },
  {
    id: 'spinoza-mode',
    term: 'Mode',
    forms: ['mode', 'modes'],
    authors: ['Spinoza'],
    paths: [],
    definition: 'A particular way substance exists. A mode depends on substance for both its existence and its explanation.',
    example: 'A particular human body is a finite mode considered under the attribute of extension.',
    query: 'Spinoza modes'
  },
  {
    id: 'aristotle-virtue',
    term: 'Virtue',
    forms: ['virtue', 'virtues', 'virtuous', 'excellence'],
    authors: ['Aristotle'],
    paths: ['virtue-ethics'],
    definition: 'An excellence that enables a person to think, feel, and act well. Moral virtue develops through habituation and involves choosing well with an established character.',
    example: 'A dependable friend comes to recognize why honesty matters and acts on that understanding consistently.',
    query: 'Aristotle virtue character'
  },
  {
    id: 'eudaimonia',
    term: 'Eudaimonia',
    forms: ['eudaimonia', 'flourishing', 'happiness'],
    authors: ['Aristotle'],
    paths: ['virtue-ethics'],
    definition: 'Often translated as happiness or flourishing, it concerns a human life going well through excellent activity over time. Aristotle also considers the relationships and circumstances such activity requires.',
    example: 'A fulfilling friendship involves shared activities and care sustained across a life.',
    query: 'Aristotle flourishing good life'
  },
  {
    id: 'habituation',
    term: 'Habituation',
    forms: ['habituation', 'habit', 'habits', 'habituated'],
    authors: ['Aristotle'],
    paths: ['virtue-ethics'],
    definition: 'The formation of dispositions through repeated action and education. Developing virtue also involves learning to choose and appreciate good actions for their reasons.',
    example: 'Keeping promises repeatedly can help a beginner develop the judgment and desire to become dependable.',
    query: 'Aristotle habit virtue'
  },
  {
    id: 'aristotle-mean',
    term: 'Mean',
    forms: ['mean state', 'the mean', 'a mean'],
    authors: ['Aristotle'],
    paths: ['virtue-ethics'],
    definition: 'The fitting response between excess and deficiency, relative to the person and situation. Finding it requires sound judgment about what the circumstances call for.',
    example: 'Courage can require facing a serious danger when the reason is sufficient and avoiding a needless risk.',
    query: 'Aristotle courage mean'
  },
  {
    id: 'practical-wisdom',
    term: 'Practical wisdom',
    forms: ['practical wisdom', 'phronesis', 'practically wise'],
    authors: ['Aristotle'],
    paths: ['virtue-ethics'],
    definition: 'The ability to deliberate well about living and acting well in particular circumstances. It connects understanding of what matters with judgment about the available actions.',
    example: 'You consider the timing, audience, and likely effect before giving a friend difficult feedback.',
    query: 'Aristotle practical wisdom'
  },
  {
    id: 'stoic-virtue',
    term: 'Virtue',
    forms: ['virtue', 'virtues', 'virtuous'],
    authors: ['Epictetus', 'Marcus Aurelius', 'Seneca'],
    paths: ['stoicism'],
    definition: 'Excellence of rational character, expressed in wisdom, justice, courage, and moderation. The Stoics locate the good life in making sound judgments and choices.',
    example: 'You correct undeserved praise because fairness gives you a reason to do so.',
    query: 'Stoic virtue'
  },
  {
    id: 'stoic-impression',
    term: 'Impression',
    forms: ['impression', 'impressions', 'semblance', 'appearances'],
    authors: ['Epictetus', 'Marcus Aurelius', 'Seneca'],
    paths: ['stoicism'],
    definition: 'How something presents itself to the mind, sometimes with an immediate judgment about its significance. Stoic practice includes examining an impression before accepting it.',
    example: 'A friend passes silently and you initially take the silence as a sign of anger.',
    query: 'Epictetus impressions assent'
  },
  {
    id: 'stoic-assent',
    term: 'Assent',
    forms: ['assent', 'assenting'],
    authors: ['Epictetus', 'Marcus Aurelius', 'Seneca'],
    paths: ['stoicism'],
    definition: 'Accepting an impression as true. The distinction between an impression and assent creates room to ask whether your interpretation is justified.',
    example: 'You check whether the friend saw you before accepting that their silence was deliberate.',
    query: 'Epictetus assent judgment'
  },
  {
    id: 'stoic-aversion',
    term: 'Aversion',
    forms: ['aversion', 'aversions'],
    authors: ['Epictetus', 'Marcus Aurelius', 'Seneca'],
    paths: ['stoicism'],
    definition: 'An impulse to avoid something taken to be bad. Epictetus asks readers to examine what they direct their aversion toward and what lies within their own choice.',
    example: 'You can direct effort toward avoiding an unfair action when you cannot guarantee avoiding criticism.',
    query: 'Epictetus desire aversion'
  },
  {
    id: 'preferred-indifferents',
    term: 'Preferred indifferents',
    forms: ['preferred indifferents', 'preferred indifferent', 'indifferents', 'indifferent'],
    authors: ['Epictetus', 'Marcus Aurelius', 'Seneca'],
    paths: ['stoicism'],
    definition: 'Things such as health and resources that are ordinarily worth choosing, while virtue determines whether their use is good. Their value gives a Stoic reasons to pursue them thoughtfully.',
    example: 'Getting medical care is a reasonable choice even when the eventual recovery is uncertain.',
    query: 'Stoic preferred indifferents'
  },
  {
    id: 'oikeiosis',
    term: 'Oikeiosis',
    forms: ['oikeiosis', 'oikeiōsis'],
    authors: ['Epictetus', 'Marcus Aurelius', 'Seneca'],
    paths: ['stoicism'],
    definition: 'A Stoic account of the development of concern, beginning with attachment to oneself and extending through reason and social relationships to others.',
    example: 'Care for a sibling can develop alongside recognition of what fairness requires toward strangers.',
    query: 'Stoic oikeiosis concern others'
  },
  {
    id: 'dukkha',
    term: 'Dukkha',
    forms: ['dukkha', 'unsatisfactoriness'],
    authors: ['Buddha', 'Sujato', 'Thanissaro'],
    paths: ['buddhism'],
    definition: 'Often translated as suffering or unsatisfactoriness, it includes pain and the strain of relying on changing experiences for lasting satisfaction. Understanding it is a task in the Four Noble Truths.',
    example: 'Praise feels pleasant, while the demand that approval continue creates additional strain.',
    query: 'Buddhist suffering dukkha'
  },
  {
    id: 'buddhist-craving',
    term: 'Craving',
    forms: ['craving', 'cravings', 'tanha', 'taṇhā'],
    authors: ['Buddha', 'Sujato', 'Thanissaro'],
    paths: ['buddhism'],
    definition: 'A thirst for pleasure, continued existence, or nonexistence that contributes to suffering. In the lessons, notice how a feeling can develop into an insistence that an experience continue or disappear.',
    example: 'After a pleasant message arrives, you repeatedly check your phone because you need another one.',
    query: 'Buddhist craving suffering'
  },
  {
    id: 'buddhist-nonself',
    term: 'Nonself',
    forms: ['nonself', 'non-self', 'not-self', 'anatta', 'anattā'],
    authors: ['Buddha', 'Sujato', 'Thanissaro'],
    paths: ['buddhism'],
    definition: 'The teaching that changing aspects of experience should be examined as unsuitable for identification as a permanent, fully controlled self. The discourse considers bodily form, feeling, perception, formations, and consciousness.',
    example: 'An angry feeling changes even when you describe it as an essential part of who you are.',
    query: 'Buddhist nonself identity'
  },
  {
    id: 'dependent-origination',
    term: 'Dependent origination',
    forms: ['dependent origination', 'dependent arising', 'conditionality'],
    authors: ['Buddha', 'Sujato', 'Thanissaro'],
    paths: ['buddhism'],
    definition: 'An account of things arising through conditions. In early Buddhist teaching, the traditional sequence explains the arising and cessation of suffering and renewed existence.',
    example: 'Contact with criticism can give rise to an unpleasant feeling, craving, and clinging to a defensive story.',
    query: 'Buddhist dependent origination'
  },
  {
    id: 'metta',
    term: 'Mettā',
    forms: ['mettā', 'metta', 'goodwill', 'loving-kindness'],
    authors: ['Buddha', 'Sujato', 'Thanissaro'],
    paths: ['buddhism'],
    definition: 'The cultivation of wishing for beings to be well. The discourse on goodwill extends that concern to beings near and far, familiar and unfamiliar.',
    example: 'You wish a difficult classmate well while speaking firmly about conduct that caused harm.',
    query: 'Buddhist goodwill metta'
  },
  {
    id: 'karma',
    term: 'Karma',
    forms: ['karma', 'kamma'],
    authors: ['Buddha', 'Sujato', 'Thanissaro'],
    paths: ['buddhism'],
    definition: 'Intentional action and its consequences within early Buddhist teaching, including across lifetimes. The lessons use everyday examples to examine how repeated intentions also shape habits.',
    example: 'Correcting someone to help them and correcting them to embarrass them involve different intentions.',
    query: 'Buddhist karma intention'
  },
  {
    id: 'eightfold-path',
    term: 'Noble Eightfold Path',
    forms: ['Noble Eightfold Path', 'Eightfold Path'],
    authors: ['Buddha', 'Sujato', 'Thanissaro'],
    paths: ['buddhism'],
    definition: 'A path of practice linking understanding, ethical conduct, and mental training. Its eight factors guide view, intention, speech, action, livelihood, effort, mindfulness, and concentration.',
    example: 'Pausing before a reply connects awareness of your reaction with your intention and your choice of words.',
    query: 'Buddhist eightfold path'
  },
  {
    id: 'camus-absurd',
    term: 'The absurd',
    forms: ['the absurd', 'absurd', 'absurdity'],
    authors: ['Camus'],
    paths: ['absurdism'],
    definition: 'The encounter between the human demand for ultimate meaning or intelligibility and a world that offers no adequate answer. Camus examines what follows from keeping both sides of this encounter in view.',
    example: 'A familiar routine suddenly prompts you to ask what could justify your life as a whole.',
    query: 'Camus absurd meaning'
  },
  {
    id: 'camus-revolt',
    term: 'Revolt',
    forms: ['revolt', 'rebellion', 'rebel'],
    authors: ['Camus'],
    paths: ['absurdism'],
    definition: 'In the early essay, an ongoing effort to face the absurd and continue living consciously. In The Rebel, refusal of intolerable treatment also raises questions about shared dignity and the limits of resistance.',
    example: 'A group opposes exclusion while examining whether its own methods respect the dignity it demands.',
    query: 'Camus revolt rebellion'
  },
  {
    id: 'camus-solidarity',
    term: 'Solidarity',
    forms: ['solidarity'],
    authors: ['Camus'],
    paths: ['absurdism'],
    definition: 'A shared concern that can arise when refusing an injury affirms something owed to other people as well. Camus connects this movement beyond individual refusal to rebellion.',
    example: 'You oppose a humiliating rule for classmates you have never met because its treatment of people is objectionable.',
    query: 'Camus solidarity dignity'
  },
  {
    id: 'camus-nihilism',
    term: 'Nihilism',
    forms: ['nihilism', 'nihilistic'],
    authors: ['Camus'],
    paths: ['absurdism'],
    definition: 'In these lessons, the rejection of values or reasons to act. Camus investigates how commitments and limits can remain meaningful while ultimate explanations are uncertain.',
    example: 'Someone reasons that a promise has no value because they cannot establish a cosmic purpose for life.',
    query: 'Camus nihilism values'
  },
  {
    id: 'existence-precedes-essence',
    term: 'Existence precedes essence',
    forms: ['existence precedes essence', 'essence'],
    authors: ['Sartre', 'Beauvoir'],
    paths: ['existentialism'],
    definition: 'Sartre’s claim that a person has no predetermined definition or purpose that settles how to live. People give their lives a direction through projects and actions in their situations.',
    example: 'Calling yourself a loyal friend gains substance through the choices you make when loyalty is inconvenient.',
    query: 'Sartre existence essence'
  },
  {
    id: 'bad-faith',
    term: 'Bad faith',
    forms: ['bad faith', 'self-deception'],
    authors: ['Sartre', 'Beauvoir'],
    paths: ['existentialism'],
    definition: 'A way of evading the relationship between freedom and the facts of one’s situation. A person may treat a role as a complete excuse or imagine possibilities while ignoring actual commitments.',
    example: 'After breaking a promise repeatedly, someone says that their personality settles what they can do.',
    query: 'Sartre bad faith'
  },
  {
    id: 'facticity',
    term: 'Facticity',
    forms: ['facticity'],
    authors: ['Sartre', 'Beauvoir'],
    paths: ['existentialism'],
    definition: 'The facts and conditions already belonging to a situation, including one’s past, social circumstances, and obligations. Choices take these conditions up in pursuing possibilities.',
    example: 'An evening job limits the hours a student can give to a club project.',
    query: 'Sartre facticity situation'
  },
  {
    id: 'existential-transcendence',
    term: 'Transcendence',
    forms: ['transcendence'],
    authors: ['Sartre', 'Beauvoir'],
    paths: ['existentialism'],
    definition: 'A person’s capacity to reach toward possibilities through projects. In these lessons, transcendence works within the facts of a situation and can sometimes change their significance.',
    example: 'A student with limited free time negotiates a smaller role in a project they care about.',
    query: 'Sartre transcendence facticity'
  },
  {
    id: 'beauvoir-ambiguity',
    term: 'Ambiguity',
    forms: ['ambiguity', 'ambiguous'],
    authors: ['Beauvoir'],
    paths: ['existentialism'],
    definition: 'The human condition of pursuing projects while also depending on others and a world beyond complete control. Beauvoir places ethical action within that tension and its uncertainty.',
    example: 'You start a student group whose future depends on how other members take up and reshape it.',
    query: 'Beauvoir ambiguity freedom'
  },
  {
    id: 'dao',
    term: 'Dao',
    forms: ['Dao', 'Tao', 'the Way'],
    authors: ['Laozi', 'Lao Tzu', 'Zhuangzi', 'Chuang Tzu'],
    paths: ['daoism'],
    definition: 'Often translated as the Way, a central term for the course or way of things. The Dao De Jing questions how fully names and fixed descriptions can capture it.',
    example: 'A description of how a group works can miss changes that become visible only through careful attention.',
    query: 'Dao Tao Way'
  },
  {
    id: 'wu-wei',
    term: 'Wu wei',
    forms: ['wu wei', 'nonaction', 'non-action'],
    authors: ['Laozi', 'Lao Tzu', 'Zhuangzi', 'Chuang Tzu'],
    paths: ['daoism'],
    definition: 'Often translated as nonaction, it can describe acting without unnecessary forcing. The lessons connect it with attention, restraint, skill, and responsiveness to conditions.',
    example: 'Someone loosens a knot by finding its slack and moving one strand carefully.',
    query: 'Daoism wu wei'
  },
  {
    id: 'ziran',
    term: 'Ziran',
    forms: ['ziran', 'spontaneity', 'of ourselves'],
    authors: ['Laozi', 'Lao Tzu', 'Zhuangzi', 'Chuang Tzu'],
    paths: ['daoism'],
    definition: 'Often rendered as naturalness or being so of itself. It directs attention to how things can develop through their own tendencies and conditions.',
    example: 'A leader creates room for members to coordinate a task and recognize their own contribution.',
    query: 'Daoism naturalness ziran'
  },
  {
    id: 'ren',
    term: 'Ren',
    forms: ['ren', 'humaneness', 'benevolence', 'perfect virtue'],
    authors: ['Confucius', 'Zengzi', 'Mencius'],
    paths: ['confucianism'],
    definition: 'Often translated as humaneness or benevolence, an excellence developed in responding well to others. The Analects explores it through relationships, conduct, and attention to others’ needs.',
    example: 'While trying to establish yourself in a group, you also help a newcomer gain confidence and responsibility.',
    query: 'Confucius ren humaneness'
  },
  {
    id: 'li',
    term: 'Li',
    forms: ['li', 'ritual', 'propriety'],
    authors: ['Confucius', 'Zengzi', 'Mencius'],
    paths: ['confucianism'],
    definition: 'Ritual and forms of appropriate conduct that can cultivate respectful, attentive relationships. The lessons ask how repeated practices express and develop humaneness.',
    example: 'A meeting routine gives each member time to speak and teaches participants to listen.',
    query: 'Confucius ritual propriety'
  },
  {
    id: 'shu',
    term: 'Shu',
    forms: ['shu', 'reciprocity'],
    authors: ['Confucius', 'Zengzi', 'Mencius'],
    paths: ['confucianism'],
    definition: 'Often translated as reciprocity, a practice of considering others through reflection on one’s own experience. In the cited passage, it directs attention to treatment one would reject for oneself.',
    example: 'Before embarrassing someone publicly, you consider how you would receive the same treatment.',
    query: 'Confucius reciprocity shu'
  },
  {
    id: 'rectification-of-names',
    term: 'Rectification of names',
    forms: ['rectification of names', 'names'],
    authors: ['Confucius'],
    paths: ['confucianism'],
    definition: 'Attention to how names and roles fit conduct and responsibilities. In the lesson, a title makes expectations intelligible and allows people to question failures to meet them.',
    example: 'Calling someone a mentor gives others grounds to expect support and proper credit for a beginner’s work.',
    query: 'Confucius names duties'
  },
  {
    id: 'remonstrance',
    term: 'Remonstrance',
    forms: ['remonstrance', 'remonstrate'],
    authors: ['Confucius', 'Zengzi', 'Mencius'],
    paths: ['confucianism'],
    definition: 'Raising a concern or objection with someone to whom one owes respect. Confucian discussions examine how care for a relationship can shape both the reason to speak and the manner of speaking.',
    example: 'You privately explain to a respected relative how a younger family member felt dismissed.',
    query: 'Confucius remonstrance respect'
  },
  {
    id: 'kant-maxim',
    term: 'Maxim',
    forms: ['maxim', 'maxims'],
    authors: ['Kant'],
    paths: [],
    definition: 'The principle on which a person acts, including what they propose to do and why. Kant asks whether that principle can be willed as a universal law.',
    example: 'Someone proposes to make a promise they intend to break whenever doing so gets them money.',
    query: 'Kant maxim universal law'
  },
  {
    id: 'categorical-imperative',
    term: 'Categorical imperative',
    forms: ['categorical imperative', 'universal law'],
    authors: ['Kant'],
    paths: [],
    definition: 'A moral requirement that applies regardless of a person’s particular desires. One formulation asks whether the principle of an action could be willed as a universal law.',
    example: 'Kant tests a false promise by considering what would happen if everyone followed the proposed principle.',
    query: 'Kant categorical imperative'
  },
  {
    id: 'kant-autonomy',
    term: 'Autonomy',
    forms: ['autonomy', 'autonomous'],
    authors: ['Kant'],
    paths: [],
    definition: 'The rational will’s capacity to give itself a universally binding moral law. Kant connects freedom to acting under laws reason can recognize as its own.',
    example: 'You examine whether a rule could bind everyone when deciding whether it can justify your own conduct.',
    query: 'Kant autonomy reason'
  },
  {
    id: 'mill-utility',
    term: 'Utility',
    forms: ['utility', 'utilitarianism', 'greatest happiness principle'],
    authors: ['John Stuart Mill', 'Bentham'],
    paths: ['utilitarianism'],
    definition: 'The tendency to promote happiness, understood by Mill in terms of pleasure and freedom from pain. Utilitarian evaluation considers the effects on everyone affected.',
    example: 'A bus-route decision considers how much help or difficulty each proposed route creates for its passengers.',
    query: 'Mill utility happiness'
  },
  {
    id: 'harm-principle',
    term: 'Harm principle',
    forms: ['harm principle'],
    authors: ['John Stuart Mill'],
    paths: ['utilitarianism'],
    definition: 'Mill’s principle for considering when coercion over an individual may be justified to prevent harm to others. Applying it requires examining what counts as harm and which interests are at stake.',
    example: 'A dispute about restricting conduct asks who else is harmed and how the restriction would prevent that harm.',
    query: 'Mill harm principle liberty'
  },
  {
    id: 'mill-impartiality',
    term: 'Impartiality',
    forms: ['impartiality', 'impartial', 'disinterested'],
    authors: ['John Stuart Mill', 'Bentham'],
    paths: ['utilitarianism'],
    definition: 'Giving the interests of each affected person appropriate consideration without giving one’s own happiness a special claim simply because it is one’s own.',
    example: 'When sharing a limited resource, you consider a stranger’s need along with your friend’s need.',
    query: 'Mill impartiality happiness'
  },
  {
    id: 'mill-quality-of-pleasure',
    term: 'Quality of pleasure',
    forms: ['quality', 'higher pleasures', 'higher pleasure'],
    authors: ['John Stuart Mill'],
    paths: ['utilitarianism'],
    definition: 'Mill’s claim that pleasures can differ in their value as kinds of experience as well as their amount. He appeals to the judgments of people acquainted with both kinds being compared.',
    example: 'A person familiar with easy entertainment and demanding study may value what the latter makes possible even when it is difficult.',
    query: 'Mill quality pleasures'
  },
  {
    id: 'wollstonecraft-virtue',
    term: 'Virtue',
    forms: ['virtue', 'virtues', 'virtuous'],
    authors: ['Wollstonecraft'],
    paths: [],
    definition: 'Qualities of character developed through reason and responsible conduct. Wollstonecraft argues that educational opportunities matter for cultivating these capacities in women as well as men.',
    example: 'A student develops judgment by being allowed to examine reasons and take responsibility for decisions.',
    query: 'Wollstonecraft virtue education'
  },
  {
    id: 'wollstonecraft-self-government',
    term: 'Self-government',
    forms: ['self-government', 'understanding'],
    authors: ['Wollstonecraft'],
    paths: [],
    definition: 'The ability to direct one’s conduct through one’s own reason and judgment. Wollstonecraft connects its development with education and opportunities to exercise understanding.',
    example: 'Someone is taught to evaluate a choice and its consequences, then given real responsibility for deciding.',
    query: 'Wollstonecraft reason independence'
  },
  {
    id: 'hume-liberty',
    term: 'Liberty',
    forms: ['liberty', 'freedom', 'free will', 'determinations of the will'],
    authors: ['Hume'],
    paths: [],
    definition: 'In the cited discussion, the ability to act or refrain from acting according to what one chooses. Hume asks whether a person could act as they chose without an external constraint preventing them.',
    example: 'You are free to leave a room when you can leave if you choose to do so.',
    query: 'Hume liberty necessity'
  },
  {
    id: 'hume-necessity',
    term: 'Necessity',
    forms: ['necessity', 'uniformity'],
    authors: ['Hume'],
    paths: [],
    definition: 'In Hume’s treatment of action, the regular connection between circumstances, motives, and conduct, together with the inferences we make from those patterns. He argues that this can coexist with liberty.',
    example: 'Knowing a friend’s values can help you predict their decision even when they act voluntarily.',
    query: 'Hume necessity causes choices'
  }
];
