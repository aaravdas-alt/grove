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
    node.id, { ...historical.get(node.history), ...node, group }
  ])));
  const questions = new Map(treeBranches.flatMap(branch => branch.forks.map(fork => [fork.id, fork.title])));
  const colors = { meaning: '--b-existence', knowledge: '--b-knowledge', ethics: '--b-ethics', society: '--b-society' };
  const corners = { meaning: [-1, -1], knowledge: [1, -1], ethics: [1, 1], society: [-1, 1] };
  const rootQuestion = 'How should we understand and live in the world?';
  const W = 1200, H = 820, CX = W / 2, CY = H / 2;
  const svgNS = 'http://www.w3.org/2000/svg';
  const names = text => (text || '').replaceAll(' · ', ', ');
  const color = group => 'var(' + colors[group.id] + ')';
  const state = { open: new Set(), selected: null };
  let view;
  let heading;
  let sheet;
  let scrim;
  let returnFocus;

  // Positions on the map, in stage units (W by H). Each branch sits off the root
  // toward a corner, and its ideas stack in a column on its outer side.
  const geometry = new Map();
  const dotInset = 15;
  for (const group of ideaGroups) {
    const [sx, sy] = corners[group.id];
    const branch = { x: CX + sx * 235, y: CY + sy * 190 };
    const gap = 50;
    const ideas = group.nodes.map((node, index) => {
      const y = branch.y + (index - (group.nodes.length - 1) / 2) * gap + sy * 20;
      const x = CX + sx * 385;
      return { id: node.id, x, y, side: sx < 0 ? 'left' : 'right', end: x - sx * dotInset };
    });
    geometry.set(group.id, { branch, ideas });
  }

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
        const [sx, sy] = corners[group.id];
        parent = svgElement('g', { class: 'tree-drawing-branch' });
        parent.append(svgElement('rect', { x: sx < 0 ? 0 : CX, y: sy < 0 ? 0 : CY, width: CX, height: CY, class: 'tree-hit' }));
        svg.append(parent);
      }
      parent.append(svgElement('path', { d: curve(CX, CY, branch.x, branch.y), class: 'tree-trunk', style: 'stroke:' + stroke, pathLength: 1 }));
      ideas.forEach((idea, index) => {
        parent.append(svgElement('path', {
          d: curve(branch.x, branch.y, idea.end, idea.y), class: 'tree-twig', pathLength: 1,
          'data-branch': group.id, style: 'stroke:' + stroke + ';--delay:' + (index * 50) + 'ms'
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
    const svg = lines(true);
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
    wrap.append(stage);
    const svg = lines(false);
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

    const concepts = pathElement('dl', '', 'sheet-concepts');
    for (const [term, explanation] of node.concepts) {
      const item = pathElement('div');
      item.append(pathElement('dt', term), pathElement('dd', explanation));
      concepts.append(item);
    }
    parts.push(pathElement('h3', 'Key concepts'), concepts);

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

    if (node.links?.length) {
      const links = pathElement('ul', '', 'sheet-connections');
      for (const [id, label] of node.links) {
        const target = entries.get(id);
        if (!target) continue;
        const item = pathElement('li');
        const button = pathElement('button', '', 'sheet-connection');
        button.type = 'button';
        button.dataset.go = id;
        button.style.setProperty('--c', color(target.group));
        const text = pathElement('span');
        text.append(pathElement('span', target.title, 'sheet-connection-title'), pathElement('span', label, 'sheet-connection-label'));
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

  function sync(focusSheet) {
    const node = state.selected && entries.get(state.selected);
    const linked = new Set(node?.links?.map(([id]) => id) || []);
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
    view.querySelectorAll('.tree-idea').forEach((element) => {
      element.setAttribute('aria-pressed', String(element.dataset.idea === state.selected));
      element.dataset.linked = String(linked.has(element.dataset.idea));
    });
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
    for (const [linkedId] of node.links || []) {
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
      + ' branches. Open a branch to see its ideas, then choose one to read about it.', 'tree-intro rise');
    intro.style.setProperty('--d', '200ms');
    const tools = pathElement('div', '', 'tree-tools rise');
    tools.style.setProperty('--d', '320ms');
    const grow = pathElement('button', 'Open every branch', 'btn-ghost is-dark');
    grow.type = 'button';
    grow.dataset.action = 'grow';
    const prune = pathElement('button', 'Close every branch', 'btn-ghost');
    prune.type = 'button';
    prune.dataset.action = 'prune';
    tools.append(grow, prune, pathLink('Browse by era', '#tree/history', 'lk'));
    header.append(heading, intro, tools);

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
      for (const [linkedId] of node.links || []) if (entries.has(linkedId)) state.open.add(entries.get(linkedId).group.id);
      returnFocus = view.querySelector('.tree-stage [data-idea="' + id + '"]');
    }
    sync();
    return state.selected ? sheet.querySelector('h2') : heading;
  }

  const ideas = () => [...entries.values()].map(node => ({ id: node.id, title: node.title, names: names(node.names), branch: node.group.title }));
  return { has: id => entries.has(id), render, drawing, ideas };
})();
