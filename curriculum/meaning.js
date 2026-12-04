'use strict';

const meaningLessons = [
  {
    id: 'felt-and-worthwhile', title: 'What makes a life meaningful?', before: ['skeptical-alternatives'],
    objective: 'Compare fulfillment, objective worth, and Susan Wolf’s hybrid account.',
    problem: 'Two people work equally hard. One loves a game that generates points for a company. The other helps preserve a language they do not care about. Which activity gives its participant more meaning?',
    initial: 'Choose a case or reject the comparison. Write what would make your judgment change.',
    sections: [
      ['Three questions about a life', 'Happiness concerns how well life feels or goes for someone, depending on one’s theory of well-being. Morality asks what a person owes to others. Meaning can concern what is worth giving oneself to. An exhausting rescue effort could be meaningful without being pleasant. A quietly perfected craft could be meaningful without being a moral obligation.'],
      ['Wolf’s hybrid account', 'Susan Wolf’s 2010 book gives a role to both engagement and the worth of what engages us. If engagement alone were sufficient, total absorption in an arbitrary task would automatically make it meaningful. If worth alone were sufficient, someone assigned to a worthwhile project under conditions of alienation would gain meaning to the same extent as a devoted participant. Wolf uses the pressure from both directions to defend a hybrid account.'],
      ['Where rival views disagree', 'A subjectivist can say that reflection and wholehearted commitment explain why the project matters to the person. An objectivist can allow that raising children or uncovering a truth matters even when the participant feels estranged. The disagreement concerns whether worth, engagement, or their combination explains meaning and whether either condition can sometimes make up for the absence of the other.']
    ],
    argument: {
      premises: ['Some absorbed activities appear to lack enough value to confer much meaning.', 'Making a valuable contribution can leave a person alienated from the activity itself.'],
      assumption: 'These cases isolate engagement and worth rather than confusing meaning with status, scale, or pleasantness.',
      conclusion: 'Wolf’s account explains meaning through active engagement with projects that have worth beyond the participant’s liking.'
    },
    example: 'Consider someone transcribing recordings from a disappearing local dialect because it was the only job they could find. Over time they come to care about keeping these stories available. The public value might have been present all along. The change in engagement tests what the hybrid view adds.',
    objection: 'Who decides what counts as worthwhile? The hybrid account could repeat a culture’s prejudices about ordinary interests.',
    response: 'A hybrid theorist can distinguish worth from prestige. Caring relationships and local art can have worth without institutional approval. The theory still owes an account of value that can handle disagreement between people whose lives are organized around different goods.',
    checks: {
      recognition: ['What does Wolf’s account require together?', ['Engagement and worth beyond one’s liking.', 'Both dimensions contribute to meaning on the hybrid account.', true], ['Social approval and income.', 'These are possible signs of recognition, not Wolf’s conditions.'], ['Pleasure and moral duty.', 'Meaning can come from pursuits that are demanding and optional.']],
      application: ['A volunteer finds an assigned project alienating, then discovers why it matters to her while its effects stay constant. What changed on the hybrid account?', ['Its public value increased solely because she now cares.', 'The case holds the project’s effects constant.'], ['Her engagement with a worthwhile activity increased.', 'The change concerns her relationship to an activity whose worth may have been present before.', true], ['Her work became a moral duty.', 'Increased engagement alone does not create that duty.']]
    },
    writing: 'Compare a private hobby and a valuable job done reluctantly. Explain how a subjectivist and a hybrid theorist might judge each. Identify one detail your own account needs before reaching a verdict.',
    review: { comprehension: ['I used the same distinction between engagement and worth in both cases.'], evaluation: ['I identified a detail that could change the verdict on at least one account and explained why.'] },
    model: 'A hobbyist cataloging distant radio signals could find the task absorbing. A subjectivist can start from that commitment. A hybrid theorist may ask whether the work develops a skill or contributes to a shared inquiry. A job done reluctantly may have genuine worth, yet the hybrid account asks whether the worker can take any part of the activity as their own.',
    revisit: 'Would one judgment survive if nobody ever learned about either project? The next lesson asks whether meaning within a life depends on an ultimate purpose.',
    sources: [['wolf', 'Start with the first lecture, “Meaning in Life.”'], ['meaning', 'Read the discussion of subjectivism, objectivism, and hybrid views.']]
  },
  {
    id: 'the-cosmic-question', title: 'Must a life serve an ultimate purpose?', before: ['felt-and-worthwhile'],
    objective: 'Separate a justification inside a life from a proposed justification of life as a whole.',
    problem: 'An archive will preserve a town’s stories for fifty years. Its founder worries that even fifty meaningful years will eventually be forgotten. Is that a reason to abandon it?',
    initial: 'Write whether a future limit on the archive changes its value for the people it helps now.',
    sections: [
      ['Ends and instruments', 'In Nicomachean Ethics Book I, Aristotle examines how arts and actions aim at ends. A bridle is made for riding, and particular crafts can be ordered under larger aims. He argues that there must be some end we desire for itself to avoid a regress in which everything is chosen only for something else. His proposed human good, flourishing, is an activity across a life. It does not require that later centuries remember that life.'],
      ['The shift of scale', 'An ultimate-purpose theorist may ask why the whole network of human ends matters at all. This is a different demand from asking why the archive matters to the town. A reply at the human scale can appeal to understanding, memory, and care. The ultimate-purpose theorist can acknowledge these effects while denying that they settle the larger demand.'],
      ['Test the permanence premise', 'A finite concert can be valuable while it happens. The permanence condition says this is insufficient for meaning, even if the performance matters deeply to its participants. To defend that condition, explain what continuation supplies. Endless repetition could fail to supply value, so permanence alone cannot explain why an activity matters. A serious objector may instead appeal to a final ground for value and owe an account of why that ground gives particular people reasons.']
    ],
    argument: {
      premises: ['Helping people understand their past can be worth doing for its own sake.', 'Finite activities can realize that good for the people who take part.'],
      assumption: 'Meaning in a life can come from goods realized in that life or in its relationships.',
      conclusion: 'An activity may give a life meaning even if its effects eventually disappear.'
    },
    example: 'Imagine a relationship that lasts a year and neither partner later remembers because of separate illnesses. Compare the claim that its meaning was lost with the claim that its meaning was never real. The latter requires an additional theory of what meaning depends on.',
    objection: 'Treating local goods as sufficient simply assumes the most important point. What makes them goods at all if nothing has ultimate value?',
    response: 'An Aristotelian reply can appeal to the kinds of activity that realize human capacities. A person can question whether every account of value must be grounded outside the practices and lives that make the value intelligible. This leaves a substantive disagreement about the foundations of value.',
    checks: {
      recognition: ['Which claim adds a requirement about life as a whole?', ['The archive preserves a language for fifty years.', 'This describes a finite result.'], ['Meaning requires a purpose that justifies human life itself.', 'This goes beyond the purposes served by particular activities.', true], ['Preserving language matters to the community.', 'This gives a reason at the scale of a particular community.']],
      application: ['A skeptical critic grants that a temporary theater helps a town but denies it can make its director’s life meaningful. What premise would explain the disagreement?', ['Temporary theaters can help people.', 'Both sides already agree about that.'], ['The director should sell tickets.', 'This does not connect finite value to the question of meaning.'], ['Goods with finite effects cannot confer meaning on a life.', 'This is the bridge from temporary effects to the critic’s verdict.', true]]
    },
    writing: 'Construct the strongest argument you can for requiring an ultimate purpose. Then test its key premise with a finite case whose value you can defend.',
    review: { comprehension: ['I distinguished finite value, permanence, and ultimate grounding.'], evaluation: ['I explained how a defender of the premise could answer my case.'] },
    model: 'Someone might demand a reason that survives even when human preferences change. A short-lived friendship challenges the demand if its value comes from mutual care, which can be real regardless of what outsiders later prefer. The critic might distinguish value in the friendship from ultimate grounding for that value. The case alone does not settle the second issue.',
    revisit: 'Would a guarantee of remembrance answer what troubles the founder? Beauvoir and Camus offer different ways to think about projects without a guarantee.',
    sources: [['aristotle', 'Book I, chapters 1–2 and 7. Follow the shift from subordinate arts to the proposed human good.'], ['meaning', 'Read the contrast between supernaturalist and naturalist accounts.']]
  },
  {
    id: 'situated-projects', title: 'Freedom in a world already underway', before: ['the-cosmic-question'],
    objective: 'Compare Sartre’s account of self-definition with Beauvoir’s account of freedom under material and social constraints.',
    problem: 'Two people can serve the same cause in principle. One has money, transport, and free time. The other has a job, care responsibilities, and unreliable transport. What would it mean to call both free?',
    initial: 'Distinguish an option each can imagine from an option each can actually take. Does responsibility depend on the distinction?',
    sections: [
      ['The historical problem', 'French existentialist writing took shape around wartime occupation and its aftermath, where choices could be constrained and morally fraught. Sartre’s public lecture, delivered in 1945, argues against the idea that a preset human nature can settle how an individual should live. The commitments we act on help constitute the person we become.'],
      ['The reality of a situation', 'Sartre discusses a student torn between joining the Free French and caring for his mother. A general maxim does not mechanically settle what each commitment demands. Beauvoir, writing in The Ethics of Ambiguity, emphasizes how freedom can become effective through conditions people share and shape. Someone can exercise judgment in adverse conditions while lacking the means to pursue options available to others.'],
      ['An ethical disagreement within a tradition', 'A reading centered on self-definition stresses the agent’s responsibility for taking a stand. Beauvoir’s argument presses a further question: what happens when my projects close off other people’s possibilities? She treats the freedom of others as implicated in my own pursuit of freedom. This is an ethical claim that needs defense, since from the mere fact that everyone chooses it does not follow that everyone must help others choose.']
    ],
    argument: {
      premises: ['We pursue projects through a world of material conditions and other people.', 'Oppressive arrangements can close off practical possibilities and prevent reciprocal action.'],
      assumption: 'To value freedom consistently, one must also value the conditions under which other people can act as agents.',
      conclusion: 'One Beauvoirian reconstruction makes support for others’ concrete freedom part of an ethical life.'
    },
    example: 'A school says anyone can run for its council, then schedules all campaigning during an unpaid break unavailable to working students. Formal permission exists. Changing the schedule can enlarge actual options without choosing the students’ projects for them.',
    objection: 'Helping people be free may become paternalism if I substitute my judgment about a worthy life for theirs.',
    response: 'Distinguish widening practical options from making the choice. Accessible transport gives people room to take up or refuse many projects. A further test asks whether the people affected can weigh in on the support offered and revise it.',
    checks: {
      recognition: ['What is a situated account of freedom asking us to notice?', ['A person’s options depend partly on conditions shared with others.', 'This is the practical dimension of freedom at issue.', true], ['An authentic choice ignores every limit.', 'Pretending limits do not exist evades the situation.'], ['Material limits make all reflection impossible.', 'A person may still interpret conditions and choose within them.']],
      application: ['A museum invites submissions but requires an expensive proprietary program. Which change most directly expands concrete freedom?', ['Tell artists to want the opportunity more.', 'The cost barrier survives.'], ['Award the same prize to everyone who can already submit.', 'This leaves the entrance barrier in place.'], ['Offer accessible tools and accept interoperable files.', 'The change widens options while leaving artists to choose what to make.', true]]
    },
    writing: 'Use a workplace, school, or community example to distinguish formal permission, practical options, and owned commitment. Defend one change and answer a charge of paternalism.',
    review: { comprehension: ['I explained the difference between having an option on paper and being able to act on it.'], evaluation: ['I addressed whether the change expands options or substitutes a decision.'] },
    model: 'Calling a meeting open to everyone grants permission. Providing a remote option changes who can participate. Giving everyone a script to read in the meeting could substitute a decision. Invite participants to set access needs and let them participate or decline.',
    revisit: 'Does losing confidence in a final moral answer make choices arbitrary? Camus asks whether a lucid life can keep that question open.',
    sources: [['sartre', 'Follow the example of the student choosing between his mother and the Resistance.'], ['beauvoir', 'Part II, “Personal Freedom and Others.”'], ['existentialism', 'Read the discussion of freedom and ethical existence.']]
  },
  {
    id: 'the-absurd', perspective: 'absurdism', title: 'Camus and the demand for an answer', before: ['situated-projects', 'skeptical-alternatives'],
    objective: 'Reconstruct the absurd as a relation and compare Camus’s response with existentialist alternatives.',
    problem: 'Suppose every event in your life can be explained by history and science. Would those explanations answer what your life is for?',
    initial: 'Name one explanation you would accept as accurate but incomplete and say what question it leaves open.',
    sections: [
      ['The historical question', 'Camus published The Myth of Sisyphus in 1942, in a European climate of war and crisis. The book investigates whether life can be lived without appeal to a final justification. Its starting point differs from common uses of absurd to mean funny or irrational.'],
      ['A relation, not a property', 'The absurd arises in a confrontation. Human beings want a final intelligible answer and encounter a world that offers no such answer in experience. A causal account of a storm can be excellent science while doing no work as a final account of why one’s life matters. Remove the demand for ultimate clarity or grant the final answer, and the confrontation as Camus describes it changes.'],
      ['Why he refuses a leap', 'Camus criticizes approaches he reads as turning the limits of reason into grounds for a transcendent assurance, including his treatment of Kierkegaard’s faith. Faith on Kierkegaard’s terms need not claim scientific proof, and his defenders can question Camus’s standard of evidence. Sartre’s secular existentialism is a different comparison: both can reject a given purpose, while Sartre emphasizes commitment and self-constitution and Camus asks how to sustain lucidity without resolving the tension.']
    ],
    argument: {
      premises: ['Human beings can demand a final account of how to live.', 'Experience and explanatory reason do not supply such an account on Camus’s reading.', 'A response should preserve what made the problem visible.'],
      assumption: 'Assenting to a transcendent guarantee would close the question without sufficient warrant.',
      conclusion: 'Camus favors living lucidly within the tension rather than resolving it by an appeal beyond experience.'
    },
    example: 'A system reconstructs every event that led a painter to choose their craft. It explains the choice in detail. Ask whether even that success tells the painter what deserves commitment, and what premise would turn the first kind of explanation into the second.',
    objection: 'If a demand for ultimate explanation creates the problem, why not stop making that demand? A change of question could dissolve the absurd.',
    response: 'A Camusian can argue that the demand returns when familiar purposes are interrupted and that facing it is part of lucidity. That does not show every person experiences it as fundamental. The objector can accept limited knowledge and treat the continuing demand as a revisable habit.',
    checks: {
      recognition: ['Where does the absurd arise for Camus?', ['In imperfect scientific technique.', 'Scientific advances can leave the existential demand untouched.'], ['In the confrontation between a human demand for final intelligibility and the world’s silence on that demand.', 'Both sides of the confrontation matter.', true], ['In the mere fact that people can choose.', 'Choice can be part of living through the problem, but it does not define it.']],
      application: ['A predictive system accurately explains why you chose a career. What follows about Camus’s question?', ['The explanation establishes what makes the career worth choosing.', 'That conclusion requires a premise about worth.'], ['Camus must deny that the prediction is accurate.', 'His issue concerns a different demand.'], ['You can accept the prediction and still ask what justifies your commitment.', 'A causal account and a final justification answer distinct questions.', true]]
    },
    writing: 'Paraphrase the two sides of the absurd. Compare Camus’s refusal of a leap with a secular existentialist response or a defense of faith. Identify one question the competing response can raise about Camus.',
    review: { comprehension: ['I kept the demand for final intelligibility separate from ordinary reasons and explanations.'], evaluation: ['I presented a rival as its defender could recognize it and identified a disputed assumption.'] },
    model: 'A defender of faith might grant that evidence does not demonstrate a divine purpose and argue that faith can be a mode of commitment rather than a conclusion from scientific evidence. Camus can still ask whether it gives an assurance the original confrontation does not warrant. They disagree about what kind of commitment counts as evasion.',
    revisit: 'Which part of your first answer was a request for knowledge, and which for guidance? The next lesson tests how freedom and creation work while the question remains open.',
    sources: [['sisyphus', 'Read “Absurd Walls” and “Philosophical Suicide.”'], ['camus', 'Read the discussion of The Myth of Sisyphus and Camus’s quarrel with existentialism.']]
  },
  {
    id: 'revolt-and-creation', title: 'What can creation do without a guarantee?', before: ['the-absurd'],
    objective: 'Distinguish revolt, finite freedom, and creation in Camus’s response to the absurd.',
    problem: 'A musician knows that their work will eventually disappear. They still write a piece that brings a neglected sound to public attention. How might making it be a philosophical response?',
    initial: 'Write what would make the act more than a distraction from the musician’s unease.',
    sections: [
      ['Revolt as an activity', 'In The Myth of Sisyphus, revolt is repeatedly maintaining contact with the tension that constitutes the absurd. It involves acting without the promise that action will receive an ultimate explanation. Sisyphus’s return down the mountain matters because he is conscious of his condition. Treating the rock as a generic symbol of perseverance loses this emphasis on lucid return.'],
      ['Freedom and its bounds', 'Rejecting a supposedly mandatory cosmic script can open room to pursue finite projects. This practical point does not prove a thesis about whether causal determinism is true. Camus’s attention to experience and passion concerns how one lives when assurances about a larger purpose are withheld. Lively experience is compatible with commitments that take years.'],
      ['The craft of showing', 'Camus’s discussion of absurd creation asks how an artwork can render experience perceptible without posing as a final explanation of it. A story can put contradictory perspectives side by side and make the conflict harder to dismiss. An artist can acknowledge that composing, revising, and sharing are finite acts. That distinguishes creation from using an artwork as evidence that the world guarantees redemption.']
    ],
    argument: {
      premises: ['Lucidity requires acknowledging the limits of ultimate explanation.', 'An act can engage and disclose experience while acknowledging those limits.'],
      assumption: 'An activity can matter in practice without solving the question that motivated it.',
      conclusion: 'Creation can enact revolt when it sustains rather than conceals the unresolved confrontation.'
    },
    example: 'Compare a short film about a closed factory that leaves workers’ losses and solidarity in tension with one that promises every loss will be rewarded by history. Their subjects can match while their claims about what the art establishes differ.',
    objection: 'Art can absorb an audience so fully that it becomes consolation. Why count it as revolt?',
    response: 'Attend to what the work asks of its audience. Consolation can accompany a work that still refuses to explain away loss. If its point depends on a reassuring outcome rendered inevitable, the work may stop being an example of revolt on this reading.',
    checks: {
      recognition: ['What does revolt preserve in this account?', ['The expectation that history will reward effort.', 'This adds a guarantee Camus challenges.'], ['The unresolved confrontation while one continues to act.', 'Revolt requires renewed lucidity in action.', true], ['The conclusion that choices have no consequences.', 'Finite consequences are compatible with the absence of a final guarantee.']],
      application: ['Which exhibit best illustrates the claim about creation?', ['A display says its photographs prove that every loss was necessary.', 'It explains away the tension by supplying a total story.'], ['A display removes records of disagreements to reassure visitors.', 'The reassurance depends on concealing relevant experience.'], ['A display keeps survivors’ disagreements visible without promising the losses can be made good.', 'The exhibit makes experience legible while keeping the conflict open.', true]]
    },
    writing: 'Compare two ways of making the same film, game, or exhibition. Explain why one could sustain lucidity better than the other. Give a test that could show your distinction fails.',
    review: { comprehension: ['I linked my example to the role of creation in keeping the confrontation visible.'], evaluation: ['I applied a test that could count against my preferred example.'] },
    model: 'A play about a flood can preserve conflicting testimony about what people saved and why. A version can also force every loss into a moral lesson. My preference for the first would need revision if its staging turned grief into atmosphere while leaving viewers unable to understand any of the concrete losses.',
    revisit: 'Does your first answer say what attention a project requires? Next, ask whether revolt can bind people to one another.',
    sources: [['sisyphus', 'Read “Absurd Freedom,” “Absurd Creation,” and the closing essay.'], ['camus', 'Follow the discussion of the absurd and the use of Sisyphus.']]
  },
  {
    id: 'limits-of-revolt', title: 'Does saying no imply a shared limit?', before: ['revolt-and-creation'],
    objective: 'Identify the bridge from individual refusal to solidarity and evaluate its political limits.',
    problem: 'Workers refuse an order that treats them as replaceable. As their power grows, organizers propose treating opponents as expendable to secure a victory. Is this consistent with the original refusal?',
    initial: 'Say whether the workers’ refusal asserts a limit anyone could claim or only a claim about their own treatment.',
    sections: [
      ['From lucidity to solidarity', 'In The Rebel (1951), Camus explores a dimension of rebellion that the solitary figure of Sisyphus does not settle. Saying that someone has gone too far can assert a limit to what may be done to a person. If the reason is that persons have a standing that cannot be erased for convenience, the refusal also makes a claim for other persons.'],
      ['The bridge is contestable', 'A refusal can arise from private interest, loyalty to a group, or resentment. None of those motives alone establishes a universally shared standing. The strongest reconstruction therefore asks what someone is committed to by the reason they give for refusal, rather than treating any act of rebellion as evidence of solidarity.'],
      ['Ends and methods', 'Camus criticizes political reasoning that treats a promised future as an unlimited warrant for current harm. A critic can reply that refusing some harms may leave an oppressive arrangement standing. This disagreement turns on what counts as an inviolable limit, what exceptions can be justified publicly, and whether an exception erodes the value invoked in the first place.']
    ],
    argument: {
      premises: ['The workers justify refusal by citing a standing that persons have as persons.', 'A principle grounded in that standing applies to others in relevantly similar circumstances.'],
      assumption: 'The standing invoked constrains the means of pursuing political ends, including means used against opponents.',
      conclusion: 'The workers owe an explanation if their tactics treat others as expendable while claiming a common limit.'
    },
    example: 'An online community resists collective punishment, then proposes automatically expelling every member who previously joined an opposing group. The rule may protect the community quickly. Ask which individuals are accountable, what evidence matters, and whether a tailored exclusion respects the refused limit.',
    objection: 'A general limit may favor the powerful if the powerful can violate it with impunity and the resistance alone obeys it.',
    response: 'A reply can distinguish effective constraint from indiscriminate harm. A defender must still show that bounded measures can work or say what a genuine emergency exception would require, including how the exception ends and who can contest it.',
    checks: {
      recognition: ['Which additional principle turns the refusal into a case for solidarity?', ['People similarly situated can claim the same limit.', 'This takes the justification beyond the speaker’s interests.', true], ['Whatever a successful group does is justified.', 'This leaves no shared constraint on the group.'], ['Every rebellion is caused by the same emotion.', 'A common cause alone does not establish a common entitlement.']],
      application: ['A union rejects blanket penalties and proposes one against a rival group. What is the most direct Camusian question?', ['Will the rule sound forceful?', 'The rhetoric does not assess consistency.'], ['Can the union defend the rule while preserving the standing it claimed for itself?', 'The tactic should be tested against the justification of the refusal.', true], ['Does the rival group share the union’s exact aims?', 'A limit grounded in persons applies across some differences in aims.']]
    },
    writing: 'Name the reason behind a concrete public refusal. State who else can claim it. Evaluate one effective but morally costly response and write the strongest objection to your own proposal.',
    review: { comprehension: ['I stated the bridge from the particular refusal to a more general limit.'], evaluation: ['I compared the cost of respecting the limit with the cost of an exception and explained my verdict.'] },
    model: 'If employees contest arbitrary discipline because each deserves a chance to answer, they should extend that chance when a manager is accused. An immediate temporary reassignment might prevent further harm if it has a time limit and a real hearing follows. The objection is that a temporary measure can stigmatize someone even after exoneration.',
    revisit: 'Does your original position need a principle for extending its limits to other people? Use the capstone to test your account across individual and collective projects.',
    sources: [['rebel', 'Start with Part I, “The Rebel,” then compare it with the final discussion of limits.'], ['camus', 'Read the discussion of rebellion, solidarity, and politics.']]
  }
];
