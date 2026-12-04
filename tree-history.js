'use strict';

// Dates mark the period of the examples, and connections name the kind of relationship.
const philosophyHistory = [
  {
    id: 'origins', title: 'Ancient beginnings', period: 'c. 6th–4th century BCE', tone: 'jade',
    intro: 'Thinkers in Greece, India, and China asked what makes a life go well, and how we could know.',
    nodes: [
      {
        id: 'confucianism', title: 'Confucianism', names: 'Confucius · Mengzi', date: 'Classical China',
        idea: 'We learn to treat people well through relationships, practice, and example.',
        detail: 'Confucius asks what makes a ritual humane. In the Analects, the same gesture can express genuine regard or become an empty performance. Mengzi later argues that people have beginnings of compassion that can be cultivated.',
        art: 'confucianism', read: ['Read the Analects', '#read/confucius-reciprocity'],
        lesson: 'character', related: ['daoism', 'Compare approaches to leadership']
      },
      {
        id: 'buddhism', title: 'Early Buddhism', names: 'The Buddha · Early Buddhist communities', date: 'Ancient India',
        idea: 'When life changes, craving can add strain to an experience that already hurts.',
        detail: 'The Four Noble Truths identify suffering, its arising, its cessation, and a path of practice. The teaching on nonself asks us to examine whether changing aspects of experience can serve as a permanent self.',
        art: 'buddhism', read: ['Read the first discourse', '#path/buddhism/1/context'],
        lesson: 'praise', related: ['stoicism', 'Compare responses to distress']
      },
      {
        id: 'socrates', title: 'Socratic inquiry', names: 'Socrates · Plato', date: 'Classical Athens',
        idea: 'An answer gets clearer when you ask what it explains and where it breaks down.',
        detail: 'In Plato’s Euthyphro, Socrates asks for an account of piety. The dialogue turns on a question about explanation: do the gods love pious acts because they are pious, or are those acts pious because the gods love them?',
        read: ['Read Plato’s Euthyphro', '#read/what-makes-it-right'],
        lesson: 'doubt', related: ['aristotle', 'Follow Plato’s student Aristotle']
      },
      {
        id: 'daoism', title: 'Classical Daoism', names: 'The Dao De Jing · Zhuangzi', date: 'Classical China',
        idea: 'Good action can begin by noticing where trying to force things creates friction.',
        detail: 'The Dao De Jing often uses water to illustrate how yielding can accomplish things. Zhuangzi’s stories use changing perspectives to unsettle judgments that once seemed obvious or final.',
        art: 'daoism', read: ['Read the Dao De Jing in context', '#path/daoism/3/context'],
        lesson: 'leading', related: ['confucianism', 'Compare the Analects on example and ritual']
      }
    ]
  },
  {
    id: 'classical', title: 'Schools of the good life', period: '4th century BCE–2nd century CE', tone: 'gold',
    intro: 'Practices of friendship, judgment, and character became the focus of distinct schools.',
    nodes: [
      {
        id: 'aristotle', title: 'Aristotle and virtue', names: 'Aristotle', date: '4th century BCE',
        idea: 'A good life takes shape through what we do well over time.',
        detail: 'Aristotle treats flourishing as an activity over a whole life. Learning to act well takes practice and judgment. Courage, for example, depends on knowing what is worth facing and how much risk a situation warrants.',
        art: 'virtue-ethics', read: ['Read the Nicomachean Ethics', '#read/good-life'],
        lesson: 'character', related: ['virtue-revival', 'Follow the revival of virtue ethics']
      },
      {
        id: 'stoicism', title: 'Stoicism', names: 'Zeno · Epictetus · Marcus Aurelius', date: 'From c. 300 BCE',
        idea: 'Examine your judgment about what happened, then act where your choices can make a difference.',
        detail: 'The Stoics make virtue central to living well. Epictetus begins his handbook by distinguishing what is up to us from what falls outside our power. That distinction shapes how he advises people to meet loss, criticism, or uncertainty.',
        art: 'stoicism', read: ['Read the Enchiridion', '#read/within-your-control'],
        lesson: 'praise', related: ['buddhism', 'Compare judgment and craving']
      },
      {
        id: 'epicurus', title: 'Epicureanism', names: 'Epicurus · Lucretius', date: 'From c. 300 BCE',
        idea: 'Simple pleasures and good friends can offer more peace than desires that keep growing.',
        detail: 'Epicurus evaluates desires by asking what meeting them actually changes. Basic needs have limits. A desire for status can keep demanding more. His school treated friendship and freedom from disturbance as central to a pleasant life.',
        read: ['Read the Letter to Menoeceus', 'https://classics.mit.edu/Epicurus/menoec.html'],
        related: ['utilitarianism', 'Compare two roles for pleasure']
      },
      {
        id: 'skepticism', title: 'Pyrrhonian skepticism', names: 'Pyrrho · Sextus Empiricus', date: 'Hellenistic and Roman worlds',
        idea: 'When opposing arguments are evenly matched, suspend judgment and keep investigating.',
        detail: 'Sextus describes a practice of setting appearances and arguments against one another. Where neither side wins, the skeptic suspends judgment. That practice opens the question of how someone can still act in ordinary life.',
        read: ['Read about Pyrrhonian skepticism', 'https://plato.stanford.edu/entries/sextus-empiricus/'],
        lesson: 'doubt', related: ['descartes', 'Compare two uses of doubt']
      }
    ]
  },
  {
    id: 'transmission', title: 'Ideas in translation', period: 'c. 8th–13th century', tone: 'coral',
    intro: 'Translations and commentaries carried arguments between languages and religious traditions.',
    nodes: [
      {
        id: 'avicenna', title: 'Arabic-language philosophy', names: 'Al-Fārābī · Ibn Sīnā', date: '9th–11th centuries',
        idea: 'What something is leaves open the question of whether it exists.',
        detail: 'Ibn Sīnā develops a distinction between essence and existence. You can understand what a horse is without knowing whether any particular horse exists. This distinction helps frame his account of why some things depend on causes for their existence.',
        read: ['Read about Ibn Sīnā’s metaphysics', 'https://plato.stanford.edu/entries/ibn-sina-metaphysics/'],
        related: ['scholasticism', 'Follow the argument into Latin philosophy']
      },
      {
        id: 'scholasticism', title: 'Latin scholasticism', names: 'Thomas Aquinas', date: '13th century',
        idea: 'Work through a disputed question by hearing objections and answering them one at a time.',
        detail: 'Aquinas’s Summa often begins an article with objections to the position he will defend. His reply then makes a distinction or introduces a reason, and he returns to the objections to show what the proposed answer can handle.',
        read: ['Read the Summa Theologiae', 'https://www.newadvent.org/summa/'],
        related: ['avicenna', 'Trace the Arabic–Latin exchange']
      }
    ]
  },
  {
    id: 'modern', title: 'Reason, experience, and duty', period: '17th–18th centuries', tone: 'jade',
    intro: 'Thinkers reconsidered what justifies a belief, a moral rule, or a social arrangement.',
    nodes: [
      {
        id: 'descartes', title: 'Methodical doubt', names: 'René Descartes', date: '17th century',
        idea: 'Set aside beliefs that can be doubted and see what survives.',
        detail: 'Descartes worries that a dream could feel as real as waking life. Even if he is mistaken about what he sees, the activity of doubting is happening. He uses that limited certainty as the starting point for a larger project.',
        read: ['Read the Discourse on the Method', '#read/what-can-i-know'],
        lesson: 'doubt', related: ['skepticism', 'Compare suspension and certainty']
      },
      {
        id: 'hume', title: 'Experience and causation', names: 'David Hume', date: '18th century',
        idea: 'Repeated experience teaches us what to expect. How far does that expectation take us?',
        detail: 'Hume asks why we expect familiar patterns to continue. Observing one thing regularly follow another gives us a habit of expectation. In his discussion of human actions, regular patterns can help us explain choices without settling the question of whether they are free.',
        read: ['Read Hume on liberty and necessity', '#read/choices-and-causes'],
        lesson: 'freedom', related: ['existentialism', 'Compare two accounts of choice']
      },
      {
        id: 'kant', title: 'Duty and universal rules', names: 'Immanuel Kant', date: '1785',
        idea: 'Ask whether you could will the rule behind your action as a rule for everyone.',
        detail: 'Kant’s false-promise example asks you to formulate the policy behind a decision. If promising without an intention to repay were a general policy in those circumstances, making a promise would lose the assurance the borrower depends on.',
        read: ['Read the Groundwork', '#read/kant-universal-rule'],
        lesson: 'promise', related: ['utilitarianism', 'Compare duties and consequences']
      },
      {
        id: 'wollstonecraft', title: 'Education and equality', names: 'Mary Wollstonecraft', date: '1792',
        idea: 'People need opportunities to develop judgment if they are to exercise it freely.',
        detail: 'Wollstonecraft argues that social expectations and a narrow education teach women to seek approval. She asks what independence and virtue would look like if people had the chance to reason and act for themselves.',
        read: ['Read A Vindication of the Rights of Woman', '#read/wollstonecraft-equal-education'],
        lesson: 'opportunity', related: ['beauvoir', 'Compare accounts of socially constrained freedom']
      }
    ]
  },
  {
    id: 'modern-ethics', title: 'Liberty, welfare, and meaning', period: '19th–mid-20th centuries', tone: 'coral',
    intro: 'Questions about institutions and welfare met questions about freedom, commitment, and meaning.',
    nodes: [
      {
        id: 'utilitarianism', title: 'Utilitarianism', names: 'Jeremy Bentham · John Stuart Mill', date: '19th century',
        idea: 'Judge a choice by its consequences for everyone affected.',
        detail: 'Mill asks readers to look at the quality as well as the amount of enjoyment. In practice, assessing consequences involves uncertainty, the effects of shared rules, and the risks of overlooking people who bear the cost.',
        art: 'utilitarianism', read: ['Read Mill’s Utilitarianism', '#read/mill-greatest-happiness'],
        lesson: 'promise', related: ['kant', 'Compare Mill with Kant’s test for promises']
      },
      {
        id: 'liberty', title: 'Individual liberty', names: 'John Stuart Mill', date: '1859',
        idea: 'Ask what harm to other people would justify restricting someone’s freedom.',
        detail: 'In On Liberty, Mill examines when society may use coercion against a competent adult. He also pays attention to social pressure. Someone may be legally free to speak and still face a community determined to silence dissent.',
        read: ['Read On Liberty', '#read/limits-of-freedom'],
        lesson: 'opportunity', related: ['wollstonecraft', 'Compare protection with opportunity']
      },
      {
        id: 'existentialism', title: 'Existentialism', names: 'Jean-Paul Sartre · Simone de Beauvoir', date: '20th century',
        idea: 'We shape who we become through choices made in circumstances we may have inherited.',
        detail: 'Sartre explores how we avoid responsibility by treating a social role as if it settled who we are. Existentialist accounts of choice also take seriously the concrete situation in which a person acts.',
        art: 'existentialism', read: ['Read Sartre on bad faith', '#path/existentialism/2/context'],
        lesson: 'freedom', related: ['beauvoir', 'Follow the question into situated freedom']
      },
      {
        id: 'absurdism', title: 'The absurd', names: 'Albert Camus', date: '1942',
        idea: 'The human desire for an ultimate answer meets a world that offers none we can establish.',
        detail: 'Camus’s Sisyphus knows exactly what awaits him when he walks back to the rock. Camus asks what kind of freedom and attachment to life can persist once someone sees that their task has no final victory.',
        art: 'absurdism', read: ['Read Camus’s Sisyphus in context', '#path/absurdism/3/context'],
        lesson: 'work', related: ['aristotle', 'Compare two ways an activity can matter']
      }
    ]
  },
  {
    id: 'continuations', title: 'Debates that continue', period: 'Mid-20th century onward', tone: 'gold',
    intro: 'Earlier arguments return in debates about character, social conditions, and justice.',
    nodes: [
      {
        id: 'beauvoir', title: 'Situated freedom', names: 'Simone de Beauvoir', date: '1940s onward',
        idea: 'Our choices affect the conditions in which other people exercise their freedom.',
        detail: 'Beauvoir asks how one person’s pursuit of a project can support or constrain another person. Freedom is exercised through relationships and institutions, which can open possibilities or make them far harder to pursue.',
        read: ['Read Beauvoir on other people’s freedom', '#path/existentialism/3/context'],
        lesson: 'freedom', related: ['wollstonecraft', 'Look back at access to education and judgment']
      },
      {
        id: 'virtue-revival', title: 'Modern virtue ethics', names: 'G. E. M. Anscombe · Philippa Foot', date: 'From the 1950s',
        idea: 'Ask what kind of person sees the situation clearly and knows how to respond.',
        detail: 'Anscombe called for greater attention to motives and virtues in moral philosophy. Much later work returns to Aristotle’s question of flourishing and asks how judgment, practice, and character help explain why an action is good.',
        read: ['Read about the revival of virtue ethics', 'https://plato.stanford.edu/entries/ethics-virtue/'],
        lesson: 'character', related: ['aristotle', 'Return to Aristotle’s account of flourishing']
      },
      {
        id: 'justice', title: 'Justice as fairness', names: 'John Rawls', date: '1971 onward',
        idea: 'Choose principles for society without knowing which place in it you will occupy.',
        detail: 'Rawls’s original position is a thought experiment. Imagine selecting principles while unaware of facts such as your social status or natural advantages. The restriction is meant to prevent participants from designing institutions around their own position.',
        read: ['Read about the original position', 'https://plato.stanford.edu/entries/original-position/'],
        related: ['liberty', 'Compare two approaches to political freedom']
      },
      {
        id: 'care', title: 'Care ethics', names: 'Carol Gilligan · Nel Noddings', date: 'From the 1980s',
        idea: 'Taking responsibility starts with seeing the particular person who depends on you.',
        detail: 'Care ethics takes relationships and dependency seriously as sources of moral concern. Caring well can require attention to a person’s concrete circumstances and a willingness to check whether the care offered helps them.',
        read: ['Read about feminist ethics and care', 'https://plato.stanford.edu/entries/feminism-ethics/'],
        related: ['confucianism', 'Compare the ethical role of relationships']
      }
    ]
  }
];

const historyMap = (() => {
  const entries = new Map(philosophyHistory.flatMap(era => era.nodes.map(node => [node.id, node])));
  const destinations = new Set([...entries.keys(), ...philosophyHistory.map(era => era.id)]);
  const href = id => '#tree/map/' + id;

  const branchColors = { meaning: '--b-existence', knowledge: '--b-knowledge', ethics: '--b-ethics', society: '--b-society', freedom: '--b-freedom', mind: '--b-mind' };
  let branchOf;
  function colorFor(id) {
    // Tie each movement to the Tree branch it grows on, when it has one.
    branchOf ||= new Map(ideaGroups.flatMap(group => group.nodes.map(node => [node.history || node.id, group])));
    const group = branchOf.get(id);
    return group ? { color: 'var(' + branchColors[group.id] + ')', title: group.title } : null;
  }

  function movement(node) {
    const card = pathElement('details', '', 'history-node');
    const branch = colorFor(node.id);
    if (branch) {
      card.style.setProperty('--c', branch.color);
      card.dataset.branch = branch.title;
    }
    const anchor = pathElement('summary', '', 'history-node-summary');
    anchor.id = 'history-' + node.id;
    const heading = pathElement('span', '', 'history-node-heading');
    const label = pathElement('span', '', 'history-node-label');
    label.append(pathElement('span', node.date, 'history-date'),
      pathElement('span', node.title, 'history-node-title'),
      pathElement('span', node.names.replaceAll(' · ', ', '), 'history-names'));
    if (node.art) {
      const art = pathElement('img', '', 'history-portrait');
      art.src = 'path-art/' + node.art + '.webp?v=grove-15';
      art.alt = '';
      art.width = 60;
      art.height = 60;
      art.loading = 'lazy';
      heading.append(art);
    }
    heading.append(label);
    anchor.append(heading, pathElement('span', node.idea, 'history-idea'));

    const body = pathElement('div', '', 'history-node-body');
    const [readLabel, readHref] = node.read;
    const reading = readHref.startsWith('#')
      ? pathLink(readLabel, readHref + '?tree=map/' + node.id)
      : pathSource(readLabel, readHref);
    const start = ideaTree.startLesson('map', node);
    body.append(pathElement('p', node.detail), start, reading);
    if (node.lesson && start.hash !== '#tree/' + node.lesson) {
      body.append(pathLink('Work through the five-step question', '#tree/' + node.lesson));
    }
    const [target, connection] = node.related;
    body.append(pathLink(connection, href(target), 'history-connection'));
    card.append(anchor, body);
    return card;
  }

  function eraSection(era) {
    const section = pathElement('section', '', 'history-era');
    section.dataset.color = era.tone;
    const title = pathElement('h2', era.title);
    title.id = 'history-' + era.id;
    section.setAttribute('aria-labelledby', title.id);
    const header = pathElement('header', '', 'history-era-header');
    header.append(pathElement('p', era.period, 'history-date'), title, pathElement('p', era.intro, 'history-era-intro'));
    const nodes = pathElement('ul', '', 'history-nodes');
    for (const node of era.nodes) {
      const item = pathElement('li');
      item.append(movement(node));
      nodes.append(item);
    }
    section.append(header, nodes);
    return section;
  }

  function render(targetId) {
    const map = pathElement('div', '', 'history-map');
    const heading = pathElement('h1', 'The Tree');
    const header = pathElement('header', '', 'history-masthead');
    const movements = philosophyHistory.reduce((count, era) => count + era.nodes.length, 0);
    header.append(heading, pathElement('p',
      'The same ideas in the order they appeared: ' + movements + ' movements across ' + philosophyHistory.length
      + ' eras, from ancient questions to current debates.',
      'history-intro'));

    const index = pathElement('nav', '', 'history-index');
    index.setAttribute('aria-label', 'Jump to an era');
    const links = pathElement('ul');
    for (const era of philosophyHistory) {
      const item = pathElement('li');
      item.append(pathLink(era.title, href(era.id)));
      links.append(item);
    }
    index.append(links);

    const timeline = pathElement('div', '', 'history-timeline');
    timeline.append(...philosophyHistory.map(eraSection));
    const note = pathElement('p',
      'This timeline follows a selection of ideas, not every movement. A coloured dot shows which branch of The Tree a movement belongs to.',
      'history-note');
    map.append(header, index, timeline, note);
    get('tree').replaceChildren(map);

    if (destinations.has(targetId)) {
      const target = get('history-' + targetId);
      if (entries.has(targetId)) target.parentElement.open = true;
      if (!entries.has(targetId)) target.tabIndex = -1;
      requestAnimationFrame(() => {
        if (!target.isConnected) return;
        target.focus({ preventScroll: true });
        target.scrollIntoView({ block: 'center' });
      });
    }
    return heading;
  }

  return { has: id => destinations.has(id), entry: id => entries.get(id), render };
})();
