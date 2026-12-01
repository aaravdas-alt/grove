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
        links: [['existentialism', 'Compare how existentialists respond to the loss of inherited answers']]
      },
      {
        id: 'phenomenology', title: 'Phenomenology', names: 'Edmund Husserl · Martin Heidegger',
        idea: 'Begin by describing how the world appears in lived experience.',
        concepts: [
          ['Intentionality', 'An experience is typically directed at something. Remembering a room, imagining it, and standing in it are different ways of experiencing the same room.'],
          ['Being-in-the-world', 'Heidegger emphasizes our practical involvement in a world already full of purposes. You usually encounter a door by opening it, long before you consider what kind of object it is.']
        ],
        read: ['Read about phenomenology', 'https://plato.stanford.edu/entries/phenomenology/'],
        links: [['existentialism', 'Follow phenomenology into Sartre’s account of experience']]
      },
      {
        id: 'existentialism', history: 'existentialism', title: 'Existentialism',
        concepts: [
          ['Freedom and responsibility', 'Sartre asks how a choice can take responsibility for a situation we did not choose. Trying to live as though our roles decide everything can be a form of bad faith.'],
          ['Faith and commitment', 'Kierkegaard, a precursor to existentialism, explores the difficulty of committing oneself in faith when detached reasoning alone cannot settle what to do.'],
          ['Situated freedom', 'Beauvoir asks how other people and institutions shape the possibilities through which a person can exercise freedom.']
        ],
        links: [['absurdism', 'Compare Camus on living without an ultimate answer'], ['beauvoir', 'Follow Beauvoir into questions about society']]
      },
      {
        id: 'absurdism', history: 'absurdism', title: 'Absurdism',
        concepts: [
          ['The absurd', 'The tension between wanting the world to explain our lives and finding that it offers no answer we can verify.'],
          ['Revolt', 'Camus asks how to keep living and acting with that tension still in view. His image of Sisyphus returning down the hill gives the idea a concrete form.']
        ],
        links: [['virtue', 'Compare Camus and Aristotle on the value of an activity']]
      },
      {
        id: 'buddhism', history: 'buddhism', title: 'Buddhist philosophy',
        concepts: [
          ['Nonself', 'Consider a feeling you cannot keep from changing. Early Buddhist texts ask whether something like that could be an enduring self.'],
          ['Craving', 'Notice the difference between enjoying a good experience and insisting that it stay exactly as it is.']
        ],
        links: [['stoicism', 'Compare craving and judgment as sources of distress']]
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
        links: [['empiricism', 'Compare reason and experience as starting points'], ['idealism', 'Follow Kant’s response to questions about reason and experience']]
      },
      {
        id: 'empiricism', history: 'hume', title: 'Empiricism', names: 'John Locke · George Berkeley · David Hume',
        concepts: [
          ['Ideas from experience', 'Locke distinguishes sensation from reflection on what our minds do. He uses both to explain how we acquire ideas.'],
          ['The limits of expectation', 'Hume asks what supports our expectation that familiar patterns will continue. Repeated observation explains the expectation and leaves a question about its justification.']
        ],
        links: [['idealism', 'Follow the problem of experience into Kant’s reply']]
      },
      {
        id: 'idealism', title: 'Idealism', names: 'Immanuel Kant · G. W. F. Hegel',
        idea: 'How does the structure of thought shape the world we can experience or understand?',
        concepts: [
          ['Transcendental idealism', 'Kant asks which features of experience depend on how our minds organize what is given to us. Space and time are central examples.'],
          ['Absolute idealism', 'Hegel explores how a form of thought reveals its own limits and can develop into a richer account. His project extends to history and social life.']
        ],
        read: ['Read about Kant’s transcendental idealism', 'https://plato.stanford.edu/entries/kant-transcendental-idealism/'],
        links: [['rationalism', 'Return to the role of reason'], ['empiricism', 'Return to what experience can supply']]
      },
      {
        id: 'pragmatism', title: 'Pragmatism', names: 'Charles S. Peirce · William James · John Dewey',
        idea: 'Clarify an idea by asking what practical difference accepting it would make.',
        concepts: [
          ['The pragmatic maxim', 'Peirce asks what possible effects we would expect if a concept applied. If two explanations make exactly the same practical difference, ask what their disagreement amounts to.'],
          ['Inquiry through practice', 'Dewey treats inquiry as a response to a troublesome situation. Form a proposal, try it, and use what happens to decide what to revise.']
        ],
        read: ['Read about pragmatism', 'https://plato.stanford.edu/entries/pragmatism/'],
        links: [['utilitarianism', 'Compare practical consequences in inquiry and in ethics']]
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
        links: [['stoicism', 'Compare two accounts of virtue'], ['care', 'Compare character and attention to relationships']]
      },
      {
        id: 'stoicism', history: 'stoicism', title: 'Stoicism',
        concepts: [
          ['What is up to us', 'Epictetus separates the judgment or choice we can work on from an outcome that also depends on other people and events.'],
          ['Virtue and judgment', 'A setback can be painful and still leave room for a just or courageous response. Ask what responding well would demand today.']
        ],
        links: [['virtue', 'Compare Stoic virtue with Aristotle’s flourishing']]
      },
      {
        id: 'duty', history: 'kant', title: 'Duty and universal rules',
        concepts: [
          ['Maxims', 'A maxim states the policy you are following. For a false promise, spell out the conditions, the act, and what you hope it will accomplish.'],
          ['Universal law', 'Ask whether you could will that everyone follow the same policy in those conditions. Does it undermine the very practice on which it relies?']
        ],
        links: [['utilitarianism', 'Compare Kant and Mill on promises and outcomes']]
      },
      {
        id: 'utilitarianism', history: 'utilitarianism', title: 'Utilitarianism',
        concepts: [
          ['The greatest happiness principle', 'The effects on everyone involved matter. Count indirect costs such as lost trust, and ask whom the first calculation leaves out.'],
          ['Quality of pleasures', 'Mill argues that kinds of enjoyment can differ in quality. This makes comparing outcomes more involved than counting how often people feel pleased.']
        ],
        links: [['duty', 'Compare an outcome-based account with a duty-based one']]
      },
      {
        id: 'daoism', history: 'daoism', title: 'Daoism',
        concepts: [['Acting without forcing', 'The Dao De Jing uses water to show how yielding and persistence can work together. Apply the image to a leader tempted to solve every problem personally.']],
        links: [['confucianism', 'Compare two approaches to leadership']]
      }
    ]
  },
  {
    id: 'society', title: 'Society & power', question: 'How do ideas, institutions, and relationships shape our lives?',
    nodes: [
      {
        id: 'beauvoir', history: 'beauvoir', title: 'Situated freedom', lesson: 'opportunity',
        concepts: [['Conditions of choice', 'Beauvoir asks what it takes to support another person’s freedom. An institution can give someone permission and still deny them the resources to act on it.']],
        links: [['existentialism', 'Return to existential freedom and responsibility'], ['care', 'Compare freedom and dependence']]
      },
      {
        id: 'justice', history: 'justice', title: 'Justice as fairness',
        concepts: [['The original position', 'Imagine choosing social rules before finding out where you will stand within them. Which protections would you insist on if you could end up in the least advantaged position?']],
        links: [['utilitarianism', 'Compare fairness with maximizing overall welfare']]
      },
      {
        id: 'care', history: 'care', title: 'Care ethics',
        concepts: [['Attention and dependence', 'A good response starts by understanding the person’s particular circumstances. Try asking them what help would actually change their situation.']],
        links: [['virtue', 'Return to the role of judgment and character']]
      },
      {
        id: 'confucianism', history: 'confucianism', title: 'Confucianism',
        concepts: [['Humaneness and ritual', 'A greeting or an invitation gives care a recognizable form. The Analects asks what a gesture expresses when the person performing it lacks concern for others.']],
        links: [['daoism', 'Compare example and restraint in leadership'], ['care', 'Explore another account of relationships and responsibility']]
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
        links: [['idealism', 'Compare with ambitious accounts of reason and history'], ['justice', 'Ask what makes a principle for society legitimate']]
      }
    ]
  }
];

const ideaMap = (() => {
  const historical = new Map(philosophyHistory.flatMap(era => era.nodes.map(node => [node.id, node])));
  const entries = new Map(ideaGroups.flatMap(group => group.nodes.map(node => [
    node.id, { ...historical.get(node.history), ...node }
  ])));
  const questions = new Map(treeBranches.flatMap(branch => branch.forks.map(fork => [fork.id, fork.title])));
  const href = id => '#tree/ideas/' + id;
  let currentMap;
  let heading;
  const cardsById = new Map();

  function conceptList(concepts) {
    const list = pathElement('dl', '', 'idea-concepts');
    for (const [term, explanation] of concepts) {
      const item = pathElement('div');
      item.append(pathElement('dt', term), pathElement('dd', explanation));
      list.append(item);
    }
    return list;
  }

  function connectionList(node) {
    const list = pathElement('ul', '', 'idea-connections');
    list.setAttribute('aria-label', 'Connections from ' + node.title);
    for (const [id, label] of node.links) {
      const item = pathElement('li');
      const link = pathLink(entries.get(id).title, href(id));
      link.setAttribute('aria-label', entries.get(id).title + ' · ' + label);
      item.append(link);
      list.append(item);
    }
    return list;
  }

  function ideaCard(id) {
    const node = entries.get(id);
    const item = pathElement('li', '', 'idea-card');
    const details = pathElement('details');
    const summary = pathElement('summary', '', 'idea-summary');
    summary.id = 'idea-node-' + id;
    summary.append(pathElement('span', node.title, 'idea-name'), pathElement('span', node.names, 'idea-thinkers'));

    const body = pathElement('div', '', 'idea-card-body');
    body.append(pathElement('p', node.idea, 'idea-description'), conceptList(node.concepts));
    const [readLabel, readHref] = node.read;
    const reading = readHref.startsWith('#')
      ? pathLink(readLabel, readHref + '?tree=ideas/' + id)
      : pathSource(readLabel, readHref);
    const readings = pathElement('div', '', 'idea-reading-links');
    readings.append(reading);
    if (node.lesson) {
      readings.append(pathLink(questions.get(node.lesson), '#tree/' + node.lesson));
    }
    body.append(readings, connectionList(node));
    details.append(summary, body);
    item.append(details);
    cardsById.set(id, details);
    return item;
  }

  function groupSection(group) {
    const section = pathElement('section', '', 'idea-group');
    section.dataset.theme = group.id;
    const title = pathElement('h2', group.title);
    title.id = 'idea-group-' + group.id;
    section.setAttribute('aria-labelledby', title.id);
    const branch = pathElement('details', '', 'idea-branch');
    branch.open = true;
    const header = pathElement('summary', '', 'idea-group-header');
    header.append(title, pathElement('p', group.question));
    const cards = pathElement('ul', '', 'idea-cards');
    cards.append(...group.nodes.map(node => ideaCard(node.id)));
    branch.append(header, cards);
    section.append(branch);
    return section;
  }

  function drawTree() {
    const map = pathElement('div', '', 'idea-atlas');
    heading = pathElement('h1', 'The Tree');
    const masthead = pathElement('header', '', 'idea-masthead');
    const intro = pathElement('div');
    intro.append(heading, pathElement('p', 'Open a branch or an idea to follow it down to its concepts and readings.'));
    masthead.append(intro, pathLink('Browse by era', '#tree/history', 'idea-era-link'));

    const root = pathElement('h2', 'How should we understand and live in the world?', 'idea-root');
    const trunk = pathElement('div', '', 'idea-trunk');
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 800 80');
    svg.setAttribute('preserveAspectRatio', 'none');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    for (const [index] of ideaGroups.entries()) {
      const destination = (index + 0.5) * 800 / ideaGroups.length;
      const curve = document.createElementNS(svg.namespaceURI, 'path');
      curve.setAttribute('d', 'M400 0 C400 48 ' + destination + ' 25 ' + destination + ' 80');
      curve.setAttribute('vector-effect', 'non-scaling-stroke');
      svg.append(curve);
    }
    trunk.append(svg);
    const branches = pathElement('div', '', 'idea-branches');
    branches.append(...ideaGroups.map(groupSection));
    map.append(masthead, root, trunk, branches);
    return map;
  }

  function render(id) {
    currentMap ||= drawTree();
    if (!currentMap.isConnected) get('tree').replaceChildren(currentMap);
    const card = cardsById.get(id);
    if (card) {
      card.closest('.idea-branch').open = true;
      card.open = true;
      const target = card.firstElementChild;
      requestAnimationFrame(() => {
        if (!target.isConnected) return;
        target.focus({ preventScroll: true });
        target.scrollIntoView({ block: 'center' });
      });
    }
    return heading;
  }

  return { has: id => entries.has(id), render };
})();
