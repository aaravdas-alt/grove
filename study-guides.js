'use strict';

// Curated study notes interpret the guided readings.
// Evidence marked as lesson comes from Grove's explanatory text.
const studyGuides = {
  "read/examined-life": {
    "claim": "Socrates treats examining our beliefs and conduct as a central human good.",
    "reason": "Giving up questioning would abandon the activity he regards as both valuable and a divine duty.",
    "assumption": "Living well requires being able to give reasons for the commitments that guide us.",
    "objection": "Could someone live generously and wisely through habits they have never examined?",
    "recall": {
      "question": "What two reasons does Socrates give for continuing to question people?",
      "answer": "He regards questioning as a duty from a god and as an especially valuable human activity. Both reasons explain why a quiet retirement would cost him something fundamental."
    },
    "evidence": {
      "text": "and if I say again that daily to discourse about virtue, and of those other things about which you hear me examining myself and others, is the greatest good of man,",
      "kind": "quote"
    }
  },
  "read/what-can-i-know": {
    "claim": "Descartes finds certainty about his existence in the act of thinking.",
    "reason": "Even a mistaken doubt is an occurrence of thought, and thinking requires existence.",
    "assumption": "The act of thinking can establish the thinker’s existence independently of sensory evidence.",
    "objection": "How much does this establish about the thinker’s identity or continued existence?",
    "recall": {
      "question": "Why does doubting help Descartes establish that he exists?",
      "answer": "Doubting is itself thinking. While he is doing it, he has evidence that he exists even if the things he doubts are misleading."
    },
    "evidence": {
      "text": "in order to think it is necessary to exist",
      "kind": "quote"
    }
  },
  "read/good-life": {
    "claim": "Aristotle understands flourishing through excellent activity sustained across a life.",
    "reason": "He connects our final aim with doing the distinctively human activity of reasoning and acting well.",
    "assumption": "An account of a characteristic human activity can help identify what makes a human life go well.",
    "objection": "Why should a shared human function determine the good of people with different capacities and projects?",
    "recall": {
      "question": "How does Aristotle move from reason to an account of flourishing?",
      "answer": "He treats reason-guided activity as distinctive of human life and asks what it means to perform that activity well. Flourishing therefore involves excellence in activity over time."
    },
    "evidence": {
      "text": "then the Good of Man comes to be “a working of the Soul in the way of Excellence,” or, if Excellence admits of degrees, in the way of the best and most perfect Excellence.",
      "kind": "quote"
    }
  },
  "read/within-your-control": {
    "claim": "Epictetus directs attention toward how we judge and respond to events.",
    "reason": "Outcomes depend on many causes, while examining our impressions can change the choices we make.",
    "assumption": "Our judgments are sufficiently open to reflection and training for this practice to help.",
    "objection": "What support is needed when strong emotions or difficult conditions make reflection hard?",
    "recall": {
      "question": "What is the difference between an event and the judgment you make about it?",
      "answer": "The event is what happened, such as a friend passing without greeting you. Calling it a deliberate insult adds a judgment that can be examined before you respond."
    },
    "evidence": {
      "text": "Men are disturbed not by things, but by the views which they take of things.",
      "kind": "quote"
    }
  },
  "read/confucius-reciprocity": {
    "claim": "Confucius offers reciprocity as guidance for everyday conduct toward others.",
    "reason": "Considering how we would receive a treatment can expose reasons to refrain from imposing it.",
    "assumption": "Our experience of receiving treatment can provide insight into another person’s interests.",
    "objection": "How should the test change when another person’s needs or preferences differ from ours?",
    "recall": {
      "question": "How does reciprocity turn a general value into a test for one action?",
      "answer": "Imagine receiving the treatment you are considering giving someone else. Then attend to the other person’s circumstances to judge what that treatment would mean for them."
    },
    "evidence": {
      "text": "What you do not want done to yourself, do not do to others.",
      "kind": "quote"
    }
  },
  "read/what-makes-it-right": {
    "claim": "Socrates argues that identifying divine approval leaves a further question about holiness.",
    "reason": "If the gods love an act because it is holy, their love presupposes the feature that needs explaining.",
    "assumption": "A definition should explain what makes something holy, beyond identifying a feature associated with it.",
    "objection": "Could Euthyphro defend a different account in which divine approval itself explains holiness?",
    "recall": {
      "question": "Why does the order of explanation matter in Socrates’s question?",
      "answer": "An act’s being loved could be the result of its holiness or could make it holy. Once Euthyphro accepts the first direction, divine love alone leaves holiness unexplained."
    },
    "evidence": {
      "text": "SOCRATES: The point which I should first wish to understand is whether the pious or holy is beloved by the gods because it is holy, or holy because it is beloved of the gods.",
      "kind": "quote"
    }
  },
  "read/kant-universal-rule": {
    "claim": "Kant tests a choice by asking whether its maxim can hold as a universal law.",
    "reason": "A false promise relies on trust that would be undermined if the same principle governed everyone’s promises.",
    "assumption": "A rational principle of action must remain coherent when extended to comparable cases.",
    "objection": "How should a maxim be described so that the test captures the actual reason for acting?",
    "recall": {
      "question": "Why does Kant’s false-promise example fail the universal-law test?",
      "answer": "The borrower plans to gain trust while intending to break the promise. Universalizing that practice would undermine the trust on which the plan depends."
    },
    "evidence": {
      "text": "the promise itself would become impossible",
      "kind": "quote"
    }
  },
  "read/mill-greatest-happiness": {
    "claim": "Mill judges actions by their tendency to promote happiness for those affected.",
    "reason": "Choices can increase pleasure or suffering, and comparable interests deserve impartial consideration.",
    "assumption": "The welfare of different people can be considered together when judging an action.",
    "objection": "How should we compare benefits that differ in kind or protect people against serious losses?",
    "recall": {
      "question": "What does an impartial spectator add to Mill’s account of consequences?",
      "answer": "The spectator gives comparable gains and losses equal consideration whoever experiences them. This guards against counting only the decision-maker’s own happiness."
    },
    "evidence": {
      "text": "a disinterested and benevolent spectator",
      "kind": "quote"
    }
  },
  "read/limits-of-freedom": {
    "claim": "Mill gives the prevention of harm to others a central role in justifying coercion of competent adults.",
    "reason": "Believing that someone would benefit from a different choice leaves their own judgment with an important claim to respect.",
    "assumption": "The person has the decision-making capacities and social standing required by Mill’s stated scope.",
    "objection": "Where should harm be distinguished from offense or a personal risk, and who gets to draw that boundary?",
    "recall": {
      "question": "Why does Mill distinguish advice from compelling a competent adult?",
      "answer": "Advice leaves the person room to decide. Coercion removes that room and, within Mill’s principle, calls for a reason concerning harm to others."
    },
    "evidence": {
      "text": "That the only purpose for which power can be rightfully exercised over any member of a civilised community, against his will, is to prevent harm to others.",
      "kind": "quote"
    }
  },
  "read/wollstonecraft-equal-education": {
    "claim": "Wollstonecraft connects equal education and freedom with the development of moral independence.",
    "reason": "Making choices and working through duties gives people practice in exercising their understanding.",
    "assumption": "Differences produced by unequal opportunities can be changed through education and independence.",
    "objection": "Which material conditions would people also need in order to use an equal education?",
    "recall": {
      "question": "What connects freedom with virtue in Wollstonecraft’s argument?",
      "answer": "Freedom gives people opportunities to practice judgment and take responsibility for choices. Education supports the understanding needed to direct their own conduct."
    },
    "evidence": {
      "text": "this exercise is the true cultivation of the understanding",
      "kind": "quote"
    }
  },
  "read/choices-and-causes": {
    "claim": "Hume understands liberty as being able to act according to one’s choice.",
    "reason": "Actions can follow motives and circumstances while still expressing what the person decides to do.",
    "assumption": "Freedom can be understood through the relationship between a person’s will and their action.",
    "objection": "Would manipulation of the will itself undermine freedom even when someone can act on it?",
    "recall": {
      "question": "Why can a caused decision still be free on Hume’s account?",
      "answer": "A motive can explain a choice while the person remains able to carry it out. Hume contrasts that ability with an external barrier such as a prisoner’s chains."
    },
    "evidence": {
      "text": "By liberty, then, we can only mean a power of acting or not acting, according to the determinations of the will; that is, if we choose to remain at rest, we may; if we choose to move, we also may.",
      "kind": "quote"
    }
  },
  "path/absurdism/1": {
    "claim": "Camus locates the absurd in the encounter between our demand for meaning and the world’s silence.",
    "reason": "The demand and the lack of an adequate answer become visible together when ordinary routines lose their familiarity.",
    "assumption": "A final explanation of existence is something people can seek even while ordinary activities matter to them.",
    "objection": "Does a lack of an ultimate answer make the demand unreasonable, or make the world absurd?",
    "recall": {
      "question": "What are the two sides of the encounter Camus calls absurd?",
      "answer": "A person seeks meaning or a final explanation, while the world supplies no answer adequate to that demand. The absurd concerns their encounter."
    },
    "evidence": {
      "text": "the human need and the unreasonable silence of the world",
      "kind": "quote"
    }
  },
  "path/absurdism/2": {
    "claim": "Camus presents revolt as continuing to act while remaining lucid about the absurd.",
    "reason": "An answerless question can remain visible as someone keeps a commitment and faces daily experience.",
    "assumption": "A person can sustain action without resolving the question of ultimate meaning.",
    "objection": "Can maintaining this awareness become exhausting or make practical commitments harder?",
    "recall": {
      "question": "What makes Camus’s revolt more than continuing out of habit?",
      "answer": "Revolt includes awareness of the unresolved encounter. Habit alone could carry a person forward without that lucidity."
    },
    "evidence": {
      "text": "Living is keeping the absurd alive.",
      "kind": "quote"
    }
  },
  "path/absurdism/3": {
    "claim": "Camus uses Sisyphus’s awareness to explore a way of owning one’s life within an imposed fate.",
    "reason": "The descent gives Sisyphus time to recognize his situation and consider his relation to the continuing task.",
    "assumption": "An attitude toward one’s circumstances can matter even when those circumstances remain fixed.",
    "objection": "How far can a changed attitude address exhausting work or conditions that should be changed?",
    "recall": {
      "question": "Why does Camus focus on the descent as well as the effort uphill?",
      "answer": "On the descent Sisyphus can recognize the whole situation that awaits him. That pause makes his awareness central to the interpretation of the myth."
    },
    "evidence": {
      "text": "One must imagine Sisyphus happy.",
      "kind": "quote"
    }
  },
  "path/absurdism/4": {
    "claim": "Camus connects a person’s refusal of humiliation with solidarity.",
    "reason": "Refusal can invoke a standard of treatment that also gives reasons to object when others are humiliated.",
    "assumption": "The value affirmed by a personal refusal can extend beyond the person making it.",
    "objection": "What warrants extending one person’s protest into a claim about what everyone deserves?",
    "recall": {
      "question": "How does a personal refusal become a reason to care about another person’s treatment?",
      "answer": "If the objection invokes something a person deserves, the same reason can apply to someone else. The protest then carries a shared claim."
    },
    "evidence": {
      "text": "I rebel therefore we exist.",
      "kind": "quote"
    }
  },
  "path/absurdism/5": {
    "claim": "Camus asks rebels to let the dignity they defend limit their methods.",
    "reason": "A movement can reproduce the very humiliation that gave people a reason to resist.",
    "assumption": "The values that justify a cause also bear on the means used to pursue it.",
    "objection": "What can a movement do when restrained methods appear unable to stop serious injustice?",
    "recall": {
      "question": "Why can the means of a rebellion conflict with its own justification?",
      "answer": "A rebellion may defend people against being treated as disposable. Tactics that treat other people that way undermine the value invoked by the cause."
    },
    "evidence": {
      "text": "But what will justify the end? To that question, which historical thought leaves pending, rebellion replies: the means.",
      "kind": "quote"
    }
  },
  "path/absurdism/6": {
    "claim": "Uncertainty about a cosmic purpose leaves open whether ordinary commitments provide reasons to act.",
    "reason": "A person can recognize a limit on their knowledge and still recognize that a friend needs help.",
    "assumption": "A practical reason can have force without depending on a final explanation of existence.",
    "objection": "How could someone justify that force to a person who doubts that anything matters?",
    "recall": {
      "question": "What further question remains after we admit uncertainty about a cosmic plan?",
      "answer": "We still need to ask whether particular relationships and needs give us reasons for action. Uncertainty about the larger question does not settle that issue."
    },
    "evidence": {
      "text": "Imagine that you discover there is no reliable way to settle whether your life fits a cosmic plan.",
      "kind": "lesson"
    }
  },
  "path/absurdism/7": {
    "claim": "A novel can examine how people act when an explanation remains unavailable.",
    "reason": "Characters respond differently to the same disaster, making commitments and their consequences visible in a shared situation.",
    "assumption": "Following a particular case can illuminate philosophical possibilities that deserve examination.",
    "objection": "How much can a fictional case establish about what people ought to do in real situations?",
    "recall": {
      "question": "What can the volunteer’s work accomplish even while the epidemic continues?",
      "answer": "The work can reduce a particular person’s suffering or share a burden. Those effects give a concrete reason for action within the unresolved larger situation."
    },
    "evidence": {
      "text": "In The Plague, people in an isolated city respond differently to a disaster.",
      "kind": "lesson"
    }
  },
  "path/absurdism/8": {
    "claim": "A protest should be evaluated by the values its response puts into practice.",
    "reason": "Organized resistance and public humiliation may express the same anger while treating people in importantly different ways.",
    "assumption": "Rejecting exclusion commits a group to considering the standing of others affected by its response.",
    "objection": "How can a protest preserve that standing while applying enough pressure to bring change?",
    "recall": {
      "question": "What must a Camus-inspired argument for protest connect?",
      "answer": "It should connect what is being refused, the value affirmed by that refusal, and a limit on the response. Those connections explain why the chosen method fits the cause."
    },
    "evidence": {
      "text": "A group of students objects to a rule that excludes some classmates from a debate.",
      "kind": "lesson"
    }
  },
  "path/buddhism/1": {
    "claim": "The Four Noble Truths connect suffering with craving and a path of practice.",
    "reason": "Changing experiences cannot provide the lasting satisfaction demanded when we cling to them.",
    "assumption": "Craving can be understood and loosened through changes in understanding, conduct, and attention.",
    "objection": "How should the account distinguish craving from ordinary needs or constructive aspirations?",
    "recall": {
      "question": "What practical task accompanies each of the Four Noble Truths in this lesson?",
      "answer": "Suffering is to be understood, its origin abandoned, its cessation realized, and the path developed. Each truth therefore directs a different part of practice."
    },
    "evidence": {
      "text": "the craving that leads to future lives",
      "kind": "quote"
    }
  },
  "path/buddhism/2": {
    "claim": "The discourse examines whether changing aspects of experience can be taken as a fixed self.",
    "reason": "Bodily form, feeling, perception, formations, and consciousness are vulnerable to change and resist complete command.",
    "assumption": "A fixed self would provide the stability and control sought when identifying with these processes.",
    "objection": "Could an account of personal identity explain continuity without requiring permanence or complete control?",
    "recall": {
      "question": "What do change and lack of command contribute to the nonself argument?",
      "answer": "They challenge treating any examined process as a permanent, fully owned basis of identity. A feeling can be real and vivid while changing beyond one’s wishes."
    },
    "evidence": {
      "text": "If form were the self, this form would not lend itself to dis-ease.",
      "kind": "quote"
    }
  },
  "path/buddhism/3": {
    "claim": "The Eightfold Path links understanding, conduct, and mental training.",
    "reason": "Attention can reveal an impulse, intention can direct a response, and speech can put that response into action.",
    "assumption": "These capacities can support one another through practice.",
    "objection": "What difficulties arise when a person’s livelihood or circumstances constrain the conduct they can choose?",
    "recall": {
      "question": "How can one pause before answering an irritating message involve several path factors?",
      "answer": "Mindfulness notices the impulse, intention concerns the aim of replying, and speech concerns the words chosen. Those factors can guide the same decision."
    },
    "evidence": {
      "text": "right view, right purpose, right speech, right action, right livelihood, right effort, right mindfulness, and right immersion.",
      "kind": "quote"
    }
  },
  "path/buddhism/4": {
    "claim": "Dependent origination describes suffering as arising through conditions.",
    "reason": "The sequence from contact through feeling, craving, and clinging identifies connections that can be investigated.",
    "assumption": "Changing a relevant condition can affect what follows from it.",
    "objection": "Which parts of a simplified everyday example capture the traditional teaching, and which require fuller context?",
    "recall": {
      "question": "Why does tracing a reaction through conditions create possibilities for responding differently?",
      "answer": "The reaction comes about through several connected processes. Noticing or changing one condition can alter what happens next."
    },
    "evidence": {
      "text": "Contact is a requirement for feeling. Feeling is a requirement for craving.",
      "kind": "quote"
    }
  },
  "path/buddhism/5": {
    "claim": "Goodwill extends concern across familiar divisions between beings.",
    "reason": "Attending to another person’s circumstances can interrupt the tendency to reserve care for those close to us.",
    "assumption": "A wish for others to be well can be cultivated alongside judgment about conduct.",
    "objection": "How should someone sustain goodwill while facing repeated harm or manipulation?",
    "recall": {
      "question": "How can goodwill and a firm boundary guide the same interaction?",
      "answer": "Goodwill concerns wishing someone well. A boundary concerns what treatment or involvement a person is willing to accept."
    },
    "evidence": {
      "text": "May all beings be happy at heart.",
      "kind": "quote"
    }
  },
  "path/buddhism/6": {
    "claim": "Feeling and craving can be distinguished within a developing reaction.",
    "reason": "A pleasant notification can be followed by a demand for more, revealing more than one stage in the experience.",
    "assumption": "Attention can make a rapidly unfolding sequence sufficiently clear to examine.",
    "objection": "What help is needed when repeated habits are difficult to interrupt through attention alone?",
    "recall": {
      "question": "In the message example, what separates the pleasant feeling from craving?",
      "answer": "The pleasant feeling is the initial experience. The demand for another message or for the pleasure to continue illustrates craving."
    },
    "evidence": {
      "text": "Suppose you see a message you were hoping to get.",
      "kind": "lesson"
    }
  },
  "path/buddhism/7": {
    "claim": "A Buddhist analysis attends to intention as well as the effects of an action.",
    "reason": "Two outwardly similar corrections can express care or a wish to embarrass, and repeated intentions can shape habits.",
    "assumption": "The mental orientation of an action matters to its ethical assessment.",
    "objection": "How should a well-meant action be assessed when its foreseeable consequences cause harm?",
    "recall": {
      "question": "Why examine both intention and reliability after sharing a harmful rumor?",
      "answer": "Intention helps explain what moved the speaker. Reliability and effects help assess whether the action was responsibly chosen and what repair is needed."
    },
    "evidence": {
      "text": "Two people deliver the same correction.",
      "kind": "lesson"
    }
  },
  "path/buddhism/8": {
    "claim": "A difficult conversation can be approached by examining the stages of a reaction and its ethical direction.",
    "reason": "Feeling, retaliation, and a fixed story about oneself can build on one another before a reply is sent.",
    "assumption": "Noticing the sequence can create room for a more considered response.",
    "objection": "How can someone combine careful attention with urgent action when waiting would permit further harm?",
    "recall": {
      "question": "How do conditionality and right speech contribute different things to the conversation example?",
      "answer": "Conditionality helps trace how the reaction arose. Right speech helps guide the purpose and wording of the response."
    },
    "evidence": {
      "text": "A friend says something unfair about you in front of others.",
      "kind": "lesson"
    }
  },
  "path/stoicism/1": {
    "claim": "Epictetus distinguishes choices we can take responsibility for from outcomes that depend on other causes.",
    "reason": "Preparing and speaking honestly can express good judgment even when the listener remains unconvinced.",
    "assumption": "The ethical value of a choice can be assessed separately from whether it secures the hoped-for result.",
    "objection": "How should responsibility account for the effects our choices predictably have on others?",
    "recall": {
      "question": "Why can a well-prepared conversation still fail without making preparation pointless?",
      "answer": "The listener’s response depends on causes beyond the speaker’s choices. Preparation still concerns what the speaker can judge and do responsibly."
    },
    "evidence": {
      "text": "There are things which are within our power, and there are things which are beyond our power.",
      "kind": "quote"
    }
  },
  "path/stoicism/2": {
    "claim": "Epictetus recommends examining an impression before assenting to it.",
    "reason": "The same event can support different interpretations, and accepting one can shape the resulting emotion and response.",
    "assumption": "Some judgments can be reconsidered even after the first emotional jolt appears.",
    "objection": "How should this practice address immediate danger or emotions that reflection cannot quickly change?",
    "recall": {
      "question": "What extra step turns seeing a friend walk past into feeling deliberately ignored?",
      "answer": "The person adds the judgment that the friend meant to ignore them. That interpretation can be tested against other explanations."
    },
    "evidence": {
      "text": "Men are disturbed not by things, but by the views which they take of things.",
      "kind": "quote"
    }
  },
  "path/stoicism/3": {
    "claim": "Stoic ethics treats the character of a response as central to living well.",
    "reason": "Winning or receiving praise can accompany unjust conduct, while a fair choice may fail to gain approval.",
    "assumption": "Virtue has an ethical importance that favorable external results cannot supply.",
    "objection": "Does this give enough weight to resources and conditions that make good action possible?",
    "recall": {
      "question": "How does comparing two winners help explain the Stoic emphasis on virtue?",
      "answer": "One winner could cheat while the other acts fairly. The shared result leaves an ethical difference in their choices."
    },
    "evidence": {
      "text": "if the essence of good consists in things within our own power, there will be no room for envy or emulation.",
      "kind": "quote"
    }
  },
  "path/stoicism/4": {
    "claim": "Epictetus uses roles to focus attention on how someone acts within circumstances they did not fully choose.",
    "reason": "An actor can perform a given part well, and relationships can bring duties that call for judgment.",
    "assumption": "A role can generate legitimate reasons for action while leaving room to examine what it demands.",
    "objection": "What should someone do when a role itself is unjust or different roles impose conflicting duties?",
    "recall": {
      "question": "What does the actor comparison say about circumstances and conduct?",
      "answer": "The actor receives the kind and length of the part. Skill concerns how the actor performs it, making room for judgment within given conditions."
    },
    "evidence": {
      "text": "Remember that you are an actor in a drama of such sort as the Author chooses",
      "kind": "quote"
    }
  },
  "path/stoicism/5": {
    "claim": "Preparing for likely disturbances can support a steadier response.",
    "reason": "Recalling what a situation commonly involves makes it easier to keep good judgment among one’s aims.",
    "assumption": "Anticipation can prepare a useful choice while allowing adjustment to what actually happens.",
    "objection": "Could repeated rehearsal become worry or distract from unexpected possibilities?",
    "recall": {
      "question": "What two aims does Epictetus bring to the example of the public bath?",
      "answer": "He aims to bathe and to exercise his judgment well. Remembering both can guide his response when ordinary disturbances arise."
    },
    "evidence": {
      "text": "When you set about any action, remind yourself of what nature the action is.",
      "kind": "quote"
    }
  },
  "path/stoicism/6": {
    "claim": "Stoic preferred indifferents can be worth pursuing while virtue remains ethically central.",
    "reason": "Health and resources create useful options, but possessing them does not establish that someone acts justly.",
    "assumption": "The value of external advantages can be distinguished from the goodness of the choices made with them.",
    "objection": "How well does the distinction capture severe deprivation that restricts a person’s opportunities?",
    "recall": {
      "question": "Why would a Stoic seek medical care while classifying health as an indifferent?",
      "answer": "Health is normally worth protecting. Seeking care can express sound judgment even though recovery depends on more than one’s choices."
    },
    "evidence": {
      "text": "Stoics distinguish virtue, which they regard as good in the strict sense, from things such as health and material resources, which are ordinarily worth choosing.",
      "kind": "lesson"
    }
  },
  "path/stoicism/7": {
    "claim": "Stoic concern can extend from self-care to duties toward a wider community.",
    "reason": "Reason and social attachments can support recognition of other people’s claims beyond one’s immediate circle.",
    "assumption": "Developing human capacities can broaden the range of people whose interests one recognizes.",
    "objection": "How should a person weigh special duties to family alongside fair treatment of strangers?",
    "recall": {
      "question": "Why can helping a sibling still require respecting another group’s supplies?",
      "answer": "The family relationship gives a reason to help, while justice gives a reason to respect others’ claims. A good response considers both."
    },
    "evidence": {
      "text": "Stoic accounts of oikeiosis begin with the ways living beings are drawn to care for themselves.",
      "kind": "lesson"
    }
  },
  "path/stoicism/8": {
    "claim": "A considered response to a teammate’s mistake can connect control, justice, and future improvement.",
    "reason": "The result is settled, but judgments about blame and choices about practice remain open.",
    "assumption": "Fairly examining one’s own contribution can improve the response to another person’s error.",
    "objection": "How should a team respond when a pattern of preventable mistakes requires accountability?",
    "recall": {
      "question": "Why separate the result, impression, and judgment after the team loses?",
      "answer": "The result is an event, the first impression is an immediate appearance, and assent accepts an interpretation. Separating them gives the teammate a chance to judge fairly before responding."
    },
    "evidence": {
      "text": "Your team loses a competition after a teammate makes the final mistake.",
      "kind": "lesson"
    }
  },
  "path/existentialism/1": {
    "claim": "Sartre connects who a person becomes with the commitments they carry out.",
    "reason": "A self-description gains substance through repeated choices and projects in an actual situation.",
    "assumption": "People take part in shaping their lives through action even within conditions they have inherited.",
    "objection": "How should the account recognize aspects of a person’s identity or opportunities that they did not choose?",
    "recall": {
      "question": "Why does calling oneself a loyal friend leave a further question for Sartre?",
      "answer": "The description has to be given substance through action. What someone does when loyalty is difficult shows how the commitment is being carried out."
    },
    "evidence": {
      "text": "Man is nothing else but that which he makes of himself.",
      "kind": "quote"
    }
  },
  "path/existentialism/2": {
    "claim": "Sartre’s bad faith describes ways of evading responsibility for freedom within a situation.",
    "reason": "Treating a role as a complete excuse or ignoring real obligations can conceal the choice that remains.",
    "assumption": "A person can partly recognize a possibility while avoiding its significance for their own conduct.",
    "objection": "How should we distinguish self-deception from a sincere mistake about the options available?",
    "recall": {
      "question": "What two features of the person does bad faith move between in this lesson?",
      "answer": "Facticity concerns facts such as past choices and obligations. Transcendence concerns the possibilities a person takes up, and either can be invoked to evade the other."
    },
    "evidence": {
      "text": "a dissimulation of man’s complete liberty of commitment",
      "kind": "quote"
    }
  },
  "path/existentialism/3": {
    "claim": "Beauvoir connects taking one’s own freedom seriously with enabling other people’s freedom.",
    "reason": "Projects depend on relationships and social conditions that can expand or restrict meaningful action.",
    "assumption": "The freedom of other subjects has ethical significance within one’s own projects.",
    "objection": "How should people respond when their projects enable one person’s freedom while limiting another’s?",
    "recall": {
      "question": "Why might giving every club member a vote leave unequal opportunities to shape a decision?",
      "answer": "Some members may lack the information or time needed to propose alternatives. Sharing information earlier can make the formal choice more meaningful."
    },
    "evidence": {
      "text": "To will oneself free is also to will others free.",
      "kind": "quote"
    }
  },
  "path/existentialism/4": {
    "claim": "An existentialist choice has to be understood in the situation from which it is made.",
    "reason": "Income, responsibilities, and available transport affect the cost and feasibility of leaving a job.",
    "assumption": "A meaningful analysis of freedom needs attention to actual alternatives and constraints.",
    "objection": "When does emphasizing choice unfairly assign responsibility for circumstances a person cannot change?",
    "recall": {
      "question": "Why can two people face the same described option but have different practical freedom?",
      "answer": "Their resources and obligations can make the option feasible for one and costly or unavailable for the other. The situation determines what pursuing it would involve."
    },
    "evidence": {
      "text": "man’s fundamental situation in the universe",
      "kind": "quote"
    }
  },
  "path/existentialism/5": {
    "claim": "Beauvoir treats responsibility as continuing within uncertainty about an action’s consequences.",
    "reason": "A project begins before all of its effects are known, and other people can develop it in unexpected ways.",
    "assumption": "A commitment can be guided by reasons and remain open to revision.",
    "objection": "How can someone distinguish responsible revision from abandoning a commitment when it becomes inconvenient?",
    "recall": {
      "question": "Why does uncertainty give a project leader a reason to remain accountable to others?",
      "answer": "Other people encounter the project from different positions and can reveal effects the leader missed. Listening gives responsibility a continuing role after the first decision."
    },
    "evidence": {
      "text": "at each particular moment we must, in any case, maneuver in a state of doubt.",
      "kind": "quote"
    }
  },
  "path/existentialism/6": {
    "claim": "Facticity and transcendence belong together in an account of situated freedom.",
    "reason": "Real constraints affect a student’s possibilities, while choices such as negotiating a smaller role can change what is possible.",
    "assumption": "Some features of a situation can be taken up or altered through projects.",
    "objection": "What should change in the analysis when every presently available option carries an unacceptable cost?",
    "recall": {
      "question": "How can taking facticity seriously help a student identify a feasible project?",
      "answer": "The student first recognizes the available time and obligations. That information can guide a smaller commitment or a request for help that fits the actual situation."
    },
    "evidence": {
      "text": "Facticity names the facts and circumstances you find yourself in, such as your past choices, social conditions, and obligations.",
      "kind": "lesson"
    }
  },
  "path/existentialism/7": {
    "claim": "Beauvoir’s ambiguity places ethical action among both dependence and initiative.",
    "reason": "A leader can pursue a project in ways that give others meaningful alternatives or make them dependent on permission.",
    "assumption": "Other people’s participation can help give a shared project its meaning.",
    "objection": "How much direction can a leader exercise while giving others genuine influence over the project?",
    "recall": {
      "question": "What makes a choice for club members meaningful in the example?",
      "answer": "They need actual alternatives, useful information, and some influence on the outcome. Those conditions give their participation practical force."
    },
    "evidence": {
      "text": "For Beauvoir, we are beings who pursue projects and depend on a world we never fully control.",
      "kind": "lesson"
    }
  },
  "path/existentialism/8": {
    "claim": "A difficult commitment calls for owning a choice and its costs to other people.",
    "reason": "A prior promise and a new opportunity can each express a value, while no rule resolves every detail of the case.",
    "assumption": "Reasons can guide a responsible choice even when some value or opportunity will be lost.",
    "objection": "How can responsibility be assessed when a person cannot adequately repair the costs their choice imposes?",
    "recall": {
      "question": "What should a reasoned choice acknowledge when two commitments conflict?",
      "answer": "It should identify the constraints, the value acted on, and who bears the cost. Taking responsibility also includes considering what response is owed to those affected."
    },
    "evidence": {
      "text": "One student has promised to help run a community event and gets a last-minute invitation to an opportunity that matters deeply to them.",
      "kind": "lesson"
    }
  },
  "path/daoism/1": {
    "claim": "The Dao De Jing questions whether a name can capture the enduring Way.",
    "reason": "Names distinguish features while directing attention toward some aspects of a changing situation.",
    "assumption": "Understanding can exceed the distinctions a useful label makes available.",
    "objection": "How can we question the limits of names while still using language to explain the point?",
    "recall": {
      "question": "Why can a useful name still limit our understanding?",
      "answer": "A name highlights certain features and purposes. Other relationships or changes may receive less attention as a result."
    },
    "evidence": {
      "text": "The name that can be named is not the enduring and unchanging name.",
      "kind": "quote"
    }
  },
  "path/daoism/2": {
    "claim": "Wu wei invites attention to action that works with conditions while avoiding unnecessary force.",
    "reason": "A small, well-chosen intervention can allow a process to move more effectively than repeated pressure.",
    "assumption": "Some conditions can support action when a person learns to notice and respond to them.",
    "objection": "How do we judge when restraint will help and when deliberate forceful intervention is needed?",
    "recall": {
      "question": "Why does the knot example illustrate acting without forcing?",
      "answer": "The person notices where loosening one strand will let the rest move. The intervention uses the knot’s conditions to make progress."
    },
    "evidence": {
      "text": "The Tao in its regular course does nothing (for the sake of doing it), and so there is nothing which it does not do.",
      "kind": "quote"
    }
  },
  "path/daoism/3": {
    "claim": "Water gives the Dao De Jing an image of how yielding can be effective.",
    "reason": "It moves around obstacles and into low places while retaining the power to shape hard material over time.",
    "assumption": "Attention to natural patterns can illuminate possibilities for human conduct.",
    "objection": "Which features of water can be carried into human judgment, and where does the analogy stop helping?",
    "recall": {
      "question": "What combination makes water a useful image in this lesson?",
      "answer": "Water yields around obstacles and benefits what it reaches. Its flexibility can coexist with considerable power over time."
    },
    "evidence": {
      "text": "The highest excellence is like (that of) water.",
      "kind": "quote"
    }
  },
  "path/daoism/4": {
    "claim": "Usefulness can depend on the open space within a formed object.",
    "reason": "A wheel, vessel, and room perform their functions through openings created by their material shape.",
    "assumption": "The contribution of an absence or opening can be assessed through what it makes possible.",
    "objection": "How should this insight be applied when an unfilled space also creates risks or missed opportunities?",
    "recall": {
      "question": "How do the vessel’s clay and its hollow contribute together to its use?",
      "answer": "The clay gives the vessel a shape that holds together. The hollow provides the space in which something can be held."
    },
    "evidence": {
      "text": "it is on the empty space (for the axle), that the use of the wheel depends.",
      "kind": "quote"
    }
  },
  "path/daoism/5": {
    "claim": "Daoist restraint in leadership can leave people room to act independently.",
    "reason": "Excessive intervention can narrow initiative, while effective conditions let people experience achievement as their own.",
    "assumption": "People can often coordinate when leaders supply appropriate conditions and exercise restraint.",
    "objection": "When does a leader’s restraint become neglect of a responsibility to act?",
    "recall": {
      "question": "What distinguishes a helpful coordinating rule from an obstacle to initiative?",
      "answer": "A helpful rule enables people to organize their work. A requirement for approval at every minor step can make their action depend continually on the leader."
    },
    "evidence": {
      "text": "We are as we are, of ourselves!",
      "kind": "quote"
    }
  },
  "path/daoism/6": {
    "claim": "Cook Ding’s ease expresses trained attention to the particular material.",
    "reason": "Years of practice let him follow the spaces between joints, and difficult places make him slow down.",
    "assumption": "Expertise can change what a person perceives and the kind of effort an activity requires.",
    "objection": "Can a skill learned in one setting become misleading when the conditions change substantially?",
    "recall": {
      "question": "Why is Cook Ding’s caution at a difficult joint important to the story?",
      "answer": "He adjusts his action to the material in front of him. His ease includes attention to where the usual movement may fail."
    },
    "evidence": {
      "text": "In a story from the Zhuangzi, Cook Ding carves an ox by following the spaces between its joints.",
      "kind": "lesson"
    }
  },
  "path/daoism/7": {
    "claim": "Judgments of usefulness depend on the purposes from which something is assessed.",
    "reason": "The tree’s unsuitability for lumber helps it survive and leaves room for other forms of value.",
    "assumption": "One practical purpose need not exhaust the ways something can matter.",
    "objection": "How can people choose between conflicting purposes once they recognize that usefulness has several perspectives?",
    "recall": {
      "question": "What hidden step occurs when a carpenter calls the tree useless?",
      "answer": "The carpenter’s purpose is treated as the measure of the tree’s value. Considering survival or shade introduces further purposes."
    },
    "evidence": {
      "text": "A story in the Zhuangzi describes a large tree whose wood a carpenter rejects.",
      "kind": "lesson"
    }
  },
  "path/daoism/8": {
    "claim": "Changing the conditions of a group’s work can be more effective than increasing pressure.",
    "reason": "Central control can help produce the silence that the leader then tries to overcome with reminders.",
    "assumption": "The organization of a task can influence how people respond to it.",
    "objection": "How should the group judge whether the experiment helps before a deadline makes delay costly?",
    "recall": {
      "question": "What should the leader investigate before adding another reminder?",
      "answer": "The leader should ask whether approvals, task design, or lack of choice are limiting participation. Those conditions may be contributing to the problem."
    },
    "evidence": {
      "text": "Consider a group project where one person decides everything because the others seldom contribute.",
      "kind": "lesson"
    }
  },
  "path/confucianism/1": {
    "claim": "Ren involves developing concern through attention to people and relationships.",
    "reason": "Helping another person establish themselves extends a person’s own concern for living and acting well.",
    "assumption": "Understanding one’s own needs can help reveal reasons to attend to another’s situation.",
    "objection": "How should care be extended when people’s needs conflict or social roles distribute care unequally?",
    "recall": {
      "question": "How does the passage connect self-development with helping others?",
      "answer": "The person who wishes to establish themselves also seeks to establish others. Their own aspirations become a point of connection with other people’s needs."
    },
    "evidence": {
      "text": "wishing to be established himself, seeks also to establish others",
      "kind": "quote"
    }
  },
  "path/confucianism/2": {
    "claim": "Li gives repeated forms of conduct a role in developing humane attention.",
    "reason": "Practices such as greeting and mourning can direct a person toward what an occasion or relationship calls for.",
    "assumption": "A practice can train understanding and concern when it is performed attentively.",
    "objection": "How can a community tell when a convention sustains respect and when it perpetuates an injustice?",
    "recall": {
      "question": "Why does the purpose of a greeting matter to the practice of li?",
      "answer": "A greeting can train and express regard for another person. Its significance depends partly on whether the person attends to that relationship."
    },
    "evidence": {
      "text": "To subdue one's self and return to propriety, is perfect virtue.",
      "kind": "quote"
    }
  },
  "path/confucianism/3": {
    "claim": "Reciprocity makes one’s own experience a starting point for judging treatment of others.",
    "reason": "Anticipating how treatment would feel to receive can reveal a reason to refrain from imposing it.",
    "assumption": "A person can use perspective-taking while attending to relevant differences in circumstance.",
    "objection": "How should reciprocity work when another person wants something the decision-maker would dislike?",
    "recall": {
      "question": "Why should a reciprocity test include attention to the other person’s circumstances?",
      "answer": "People can have different needs and social positions. Those differences affect what the same treatment means to its recipient."
    },
    "evidence": {
      "text": "What you do not want done to yourself, do not do to others.",
      "kind": "quote"
    }
  },
  "path/confucianism/4": {
    "claim": "Specific self-examination can connect learning with changes in conduct.",
    "reason": "Questions about faithfulness, sincerity, and practice can reveal failures that a vague wish to be better misses.",
    "assumption": "A person can learn from examining particular interactions and testing a change in practice.",
    "objection": "What safeguards keep repeated self-examination constructive when someone is already overly self-critical?",
    "recall": {
      "question": "What makes Zengzi’s daily examination practical?",
      "answer": "He asks about particular responsibilities toward other people and the practice of instruction. These questions can identify a specific change to make."
    },
    "evidence": {
      "text": "I daily examine myself on three points",
      "kind": "quote"
    }
  },
  "path/confucianism/5": {
    "claim": "Confucius gives virtue and ritual a role in developing a person’s own sense of proper conduct.",
    "reason": "Fear of punishment may discourage an act while leaving the person’s understanding of why it is wrong undeveloped.",
    "assumption": "Examples and repeated practices can shape moral judgment beyond the presence of an enforcer.",
    "objection": "How should just enforcement support this cultivation when leadership by example fails?",
    "recall": {
      "question": "What difference does Analects 2.3 draw between two possible effects of government?",
      "answer": "People may avoid an act to escape punishment. They may also develop their own sense of why their conduct calls for correction."
    },
    "evidence": {
      "text": "If they be led by virtue, and uniformity sought to be given them by the rules of propriety, they will have the sense of shame",
      "kind": "quote"
    }
  },
  "path/confucianism/6": {
    "claim": "A role’s name invites standards by which its holder’s conduct can be assessed.",
    "reason": "A captain’s title becomes hard to evaluate if nobody can identify the responsibilities that go with it.",
    "assumption": "Public roles should have sufficiently shared meanings to make accountability possible.",
    "objection": "How can people challenge inherited role expectations that assign unfair duties or privileges?",
    "recall": {
      "question": "Why does clarifying what a captain owes help the group?",
      "answer": "It gives members a standard for recognizing whether the role is being fulfilled. The title can then support accountability for conduct."
    },
    "evidence": {
      "text": "In the Analects, Confucius links the use of names to the ability to order public life.",
      "kind": "lesson"
    }
  },
  "path/confucianism/7": {
    "claim": "Respect in a close relationship can give reasons for carefully expressed disagreement.",
    "reason": "Concern for someone and attention to how one speaks can support an objection when they may be wrong.",
    "assumption": "A relationship’s value can include an obligation to help another person recognize a mistake.",
    "objection": "What can someone do when respectful disagreement is repeatedly dismissed by the more powerful person?",
    "recall": {
      "question": "How can a relationship provide both a reason to speak and a reason to choose one’s manner carefully?",
      "answer": "Concern can make the other person’s mistake matter to you. Respect can guide how you raise it so that the relationship supports the correction."
    },
    "evidence": {
      "text": "The Analects describes respectful remonstrance when a parent may be wrong.",
      "kind": "lesson"
    }
  },
  "path/confucianism/8": {
    "claim": "Repairing a group’s habits can join humaneness, repeated practice, and credible leadership.",
    "reason": "Unfair patterns recur through routines, so changing who speaks or takes notes can change what members experience.",
    "assumption": "A fairer repeated practice can help reshape expectations when leaders participate sincerely.",
    "objection": "What further change is needed if formal routines improve but some members still fear speaking up?",
    "recall": {
      "question": "How do humaneness and ritual play different roles in repairing the study group?",
      "answer": "Humaneness directs attention toward whose needs are being overlooked. Ritual supplies a repeated practice through which the group can respond."
    },
    "evidence": {
      "text": "In a study group, the same student takes notes every week, one member dominates discussion, and newer people feel unable to object.",
      "kind": "lesson"
    }
  },
  "path/utilitarianism/1": {
    "claim": "Mill evaluates actions through their tendency to promote happiness and reduce suffering.",
    "reason": "Different choices affect the people involved in different ways, making consequences relevant to moral assessment.",
    "assumption": "People’s welfare provides a common ground for comparing the moral importance of consequences.",
    "objection": "How can this comparison adequately protect a person facing a serious loss when many others gain a little?",
    "recall": {
      "question": "What questions should be asked before evaluating a choice by its consequences?",
      "answer": "Identify who is affected and what each available option is likely to do for them. Consider gains, losses, and possible alternatives."
    },
    "evidence": {
      "text": "actions are right in proportion as they tend to promote happiness",
      "kind": "quote"
    }
  },
  "path/utilitarianism/2": {
    "claim": "Mill allows pleasures to differ in quality as well as amount.",
    "reason": "People familiar with two experiences may prefer one even when a simple count of intensity or duration favors the other.",
    "assumption": "Informed experience can support judgments about the relative value of different pleasures.",
    "objection": "What happens when informed judges disagree, or when access to those experiences is unequal?",
    "recall": {
      "question": "Why does Mill appeal to people who know both pleasures?",
      "answer": "Their experience gives them a basis for comparing the kinds of enjoyment involved. That comparison helps assess quality alongside quantity."
    },
    "evidence": {
      "text": "quality is considered as well as quantity",
      "kind": "quote"
    }
  },
  "path/utilitarianism/3": {
    "claim": "Dependable rights can contribute to welfare through the security they provide.",
    "reason": "People gain from knowing that important claims cannot be casually set aside for an immediate advantage.",
    "assumption": "The effects of stable protections over time belong in an assessment of outcomes.",
    "objection": "Can welfare-based protection of rights withstand a case where violating one person’s right seems to improve total welfare?",
    "recall": {
      "question": "Why should a utilitarian consider more than the immediate benefit of breaking a promise?",
      "answer": "A practice of breaking promises can undermine trust and security. Those wider effects may carry substantial consequences for people’s welfare."
    },
    "evidence": {
      "text": "When we call anything a person's right, we mean that he has a valid claim on society to protect him in the possession of it",
      "kind": "quote"
    }
  },
  "path/utilitarianism/4": {
    "claim": "Decisions about consequences must use available evidence and the guidance of experience.",
    "reason": "People choose before the outcome is known, and past tendencies can help estimate risks and likely benefits.",
    "assumption": "Experience can provide useful guidance even when a particular outcome remains uncertain.",
    "objection": "How should someone act when evidence is weak or past patterns fit the present case poorly?",
    "recall": {
      "question": "Why can a reasonable choice still turn out badly?",
      "answer": "The choice is made using evidence available beforehand. An uncertain event can turn out differently from the outcome that was most reasonably expected."
    },
    "evidence": {
      "text": "During all that time mankind have been learning by experience the tendencies of actions",
      "kind": "quote"
    }
  },
  "path/utilitarianism/5": {
    "claim": "Impartial concern requires examining the size and importance of losses as well as the number of beneficiaries.",
    "reason": "A transit change can save many people a little time while removing another person’s access to important activities.",
    "assumption": "The magnitude and duration of an effect matter when comparing people’s welfare.",
    "objection": "How should different kinds of loss be compared when no shared numerical measure is adequate?",
    "recall": {
      "question": "Why is counting the number of people helped insufficient in the transit example?",
      "answer": "Benefits and losses differ in seriousness. Losing the only practical route to work can matter more to someone than a small time saving matters to another traveler."
    },
    "evidence": {
      "text": "The equal claim of everybody to happiness in the estimation of the moralist and the legislator",
      "kind": "quote"
    }
  },
  "path/utilitarianism/6": {
    "claim": "Impartial welfare assessment counts affected interests without treating all effects as equal in size.",
    "reason": "People with few alternatives may lose much more from the same policy change than those with many alternatives.",
    "assumption": "Equal consideration of people requires attention to their different circumstances.",
    "objection": "How can decision-makers gather reliable information about needs that are easy for them to overlook?",
    "recall": {
      "question": "How can impartiality require different attention to two people affected by one bus change?",
      "answer": "The change may impose a much greater burden on the person with limited mobility or few alternatives. Equal consideration takes that difference seriously."
    },
    "evidence": {
      "text": "Utilitarian reasoning asks whose interests are affected and treats them impartially.",
      "kind": "lesson"
    }
  },
  "path/utilitarianism/7": {
    "claim": "The demandingness objection asks how much sacrifice maximizing welfare can require.",
    "reason": "A reason to forgo one leisure purchase for a greater benefit to others may extend to many further purchases and uses of time.",
    "assumption": "The demand to maximize welfare applies repeatedly across a person’s choices.",
    "objection": "Could a reasonable moral theory permit personal projects while still explaining strong duties to help?",
    "recall": {
      "question": "Why does one donation example raise a broader objection about demandingness?",
      "answer": "The same reasoning may apply again to later money and time. Repetition can leave very little room for a person’s own projects."
    },
    "evidence": {
      "text": "Suppose skipping a leisure purchase and donating the money would help someone much more than the purchase would help you.",
      "kind": "lesson"
    }
  },
  "path/utilitarianism/8": {
    "claim": "Policy under uncertainty calls for comparing welfare effects and considering ways to learn more.",
    "reason": "A quiet room and a late bus may benefit different groups, while a pilot could reveal the actual effects before a lasting choice.",
    "assumption": "The information gained by a feasible pilot can justify some of its cost and delay.",
    "objection": "When would delaying a decision for more evidence impose an unacceptable cost on people who already need help?",
    "recall": {
      "question": "What extra option does the pilot introduce into the school-funding decision?",
      "answer": "The school can test the effects on different days before committing. This makes gathering evidence part of the choice itself."
    },
    "evidence": {
      "text": "A school has funding for either a quiet study room or a late bus.",
      "kind": "lesson"
    }
  },
  "path/virtue-ethics/1": {
    "claim": "Aristotle asks whether our choices point toward an end sought for its own sake.",
    "reason": "Many goals are pursued for something further, while happiness appears to organize those other aims.",
    "assumption": "An account of a final aim can help make sense of the relationship among a person’s goals.",
    "objection": "Must a good life have one organizing end, or can several valuable aims remain independent?",
    "recall": {
      "question": "What distinguishes a final end from an end pursued for something further?",
      "answer": "A final end is chosen for its own sake. A further-directed end, such as passing a test for another opportunity, takes some of its point from what follows."
    },
    "evidence": {
      "text": "for this we choose always for its own sake, and never with a view to anything further",
      "kind": "quote"
    }
  },
  "path/virtue-ethics/2": {
    "claim": "Aristotle gives repeated action a role in the formation of ethical character.",
    "reason": "Practice shapes what people notice, enjoy, and find themselves prepared to do in later situations.",
    "assumption": "Repeated actions can form dispositions when joined with learning and appropriate guidance.",
    "objection": "How can someone avoid becoming practiced in a harmful habit when their community rewards it?",
    "recall": {
      "question": "Why can one just action matter beyond its immediate outcome?",
      "answer": "It can contribute to a habit of noticing and acting justly. Repeated practice helps form the person’s future responses."
    },
    "evidence": {
      "text": "by doing just actions we come to be just",
      "kind": "quote"
    }
  },
  "path/virtue-ethics/3": {
    "claim": "Courage involves responding well to fear and danger in particular circumstances.",
    "reason": "Giving way to every fear and rushing into pointless danger each miss features that a courageous response should consider.",
    "assumption": "There can be an appropriate response relative to the agent’s abilities, reasons, and situation.",
    "objection": "How can people identify the appropriate response when experienced judges disagree about the risk?",
    "recall": {
      "question": "Why does Aristotle’s mean require more than choosing a halfway amount of fear?",
      "answer": "The response depends on the actual danger and the reasons for facing it. Training, equipment, and the purpose of acting can change what courage requires."
    },
    "evidence": {
      "text": "Courage is a mean state in respect of objects inspiring boldness or fear",
      "kind": "quote"
    }
  },
  "path/virtue-ethics/4": {
    "claim": "Practical wisdom concerns judging what matters in a particular decision.",
    "reason": "A general principle such as honesty leaves questions about whom to tell, when, and how to speak.",
    "assumption": "Experience and good character can help someone recognize the relevant features of a case.",
    "objection": "How can a person check whether their experienced judgment reflects wisdom or an entrenched bias?",
    "recall": {
      "question": "Why might honest feedback call for knowing more about the occasion?",
      "answer": "The seriousness of the mistake, who relies on it, and whether it can be corrected later affect the right way to speak. Practical wisdom considers these particulars."
    },
    "evidence": {
      "text": "to be able to deliberate well respecting what is good and expedient for himself",
      "kind": "quote"
    }
  },
  "path/virtue-ethics/5": {
    "claim": "Aristotle places friendship among the activities and relationships of a flourishing life.",
    "reason": "Friends can share worthwhile activity, recognize character, and wish one another well for their own sake.",
    "assumption": "A good life includes goods that take place in relationships with other people.",
    "objection": "How should this account understand a person whose isolation limits the friendships they can form?",
    "recall": {
      "question": "What changes when friends value one another’s character beyond a useful shared task?",
      "answer": "Each can wish the other well independently of the immediate benefit the friendship provides. That concern shapes how they share activity and respond to difficulty."
    },
    "evidence": {
      "text": "no one would choose to live without friends though he should have all the other good things in the world",
      "kind": "quote"
    }
  },
  "path/virtue-ethics/6": {
    "claim": "Aristotle distinguishes an outwardly right action from acting through a settled virtue.",
    "reason": "Returning money because of a visible camera and returning it from a stable recognition of its owner can look alike while expressing different motives.",
    "assumption": "Choice, understanding, and character matter alongside the visible action.",
    "objection": "What role can external encouragement play in helping a beginner develop a sincere virtue?",
    "recall": {
      "question": "What should be examined beyond the fact that the found money was returned?",
      "answer": "Examine whether the person understood the act, chose it for an appropriate reason, and would act reliably across situations. Those features concern acting virtuously."
    },
    "evidence": {
      "text": "Two students return money they found.",
      "kind": "lesson"
    }
  },
  "path/virtue-ethics/7": {
    "claim": "Aristotle’s account of flourishing gives circumstances a role alongside character.",
    "reason": "Excellent activities need opportunities, relationships, and resources that people cannot completely secure for themselves.",
    "assumption": "Some external goods genuinely contribute to the activities of a life going well.",
    "objection": "How should we assess someone whose excellent character persists through severe losses of opportunity?",
    "recall": {
      "question": "Why does luck matter if flourishing consists in excellent activity?",
      "answer": "Luck can affect which activities and relationships are possible. Good character can remain valuable while important opportunities are lost."
    },
    "evidence": {
      "text": "Aristotle’s flourishing consists in excellent activity over a life.",
      "kind": "lesson"
    }
  },
  "path/virtue-ethics/8": {
    "claim": "Practical wisdom helps coordinate honesty, friendship, and justice in a conflict.",
    "reason": "A friend’s unfair speech affects the friend, the classmate described, and the audience, giving several virtues something to address.",
    "assumption": "The virtues can guide a fitting response when their relevant demands are considered together.",
    "objection": "What should a person do when no available response adequately honors every relevant concern?",
    "recall": {
      "question": "How can the three virtues guide feedback on the unfair story?",
      "answer": "Honesty gives a reason to identify the problem, friendship guides how to address the speaker, and justice directs attention to the classmate’s treatment. Together they shape a considered response."
    },
    "evidence": {
      "text": "A friend asks you to read their speech.",
      "kind": "lesson"
    }
  }
};
