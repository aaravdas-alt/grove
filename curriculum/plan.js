'use strict';

const curriculumPlan = {
  levels: [
    ['Foundations', 'Find the claim, reconstruct the reasons, and test the inference.'],
    ['Fundamental Questions', 'Use distinctions and counterexamples to test a first answer.'],
    ['Philosophical Schools', 'Read rival accounts in context and identify where they part company.'],
    ['Advanced Philosophy', 'Challenge the premise that carries an argument and defend a revision.'],
    ['Philosophical Synthesis', 'Build an account, apply it to contrasting cases, and answer its strongest objection.']
  ],
  modules: [
    { id: 'arguments', level: 1, title: 'Questions and arguments', lessons: ['question-and-argument', 'deduction'] },
    { id: 'evidence', level: 1, title: 'Evidence and doubt', lessons: ['induction', 'skeptical-alternatives'] },
    { id: 'meaning', level: 2, title: 'Meaning in a life', lessons: ['felt-and-worthwhile', 'the-cosmic-question'] },
    { id: 'existential', level: 3, title: 'Existentialism and absurdism', lessons: ['situated-projects', 'the-absurd'] },
    { id: 'revolt', level: 4, title: 'Living with the absurd', lessons: ['revolt-and-creation', 'limits-of-revolt'] },
    { id: 'agency', level: 2, title: 'Choice and causation', lessons: ['what-counts-as-choice', 'determinism'] },
    { id: 'compatibility', level: 3, title: 'Compatibilism', lessons: ['hume-on-liberty', 'reasons-and-control'] },
    { id: 'responsibility', level: 4, title: 'Who could have done otherwise?', lessons: ['consequence-argument', 'frankfurt-and-sourcehood'] },
    { id: 'knowledge', level: 2, title: 'Belief, luck, and knowledge', lessons: ['epistemic-luck', 'skeptical-closure'] },
    { id: 'sources-of-knowledge', level: 3, title: 'Reason and experience', lessons: ['cartesian-reason', 'empiricist-challenge'] },
    { id: 'inference', level: 4, title: 'The reach of evidence', lessons: ['humes-problem', 'testing-explanations'] },
    { id: 'synthesis', level: 5, title: 'Capstone seminars', lessons: ['meaning-capstone', 'freedom-capstone', 'knowledge-capstone'] }
  ],
  foundations: ['arguments', 'evidence'],
  paths: [
    {
      id: 'meaning', title: 'Understanding the Meaning of Life',
      objective: 'Separate cosmic purpose from meaning within a life, then defend an account of worthwhile commitment.',
      modules: ['meaning', 'existential', 'revolt'],
      milestones: ['Distinguish fulfillment, worth, and ultimate purpose.', 'Compare Beauvoir’s situated freedom with Camus’s refusal of final answers.', 'Test lucid revolt against artistic and political cases.'],
      capstone: 'meaning-capstone', art: 'absurdism'
    },
    {
      id: 'freedom', title: 'The Problem of Free Will',
      objective: 'Distinguish kinds of control, then defend an account of when people are morally responsible.',
      modules: ['agency', 'compatibility', 'responsibility'],
      milestones: ['Separate coercion, predictability, and causal determination.', 'Compare conditional liberty with reasons-responsive control.', 'Test alternatives and sourcehood against paired cases.'],
      capstone: 'freedom-capstone', art: 'stoicism'
    },
    {
      id: 'knowledge', title: 'Knowledge, Truth, and Skepticism',
      objective: 'Separate true belief from knowledge, then argue for how far evidence can take us beyond observation.',
      modules: ['knowledge', 'sources-of-knowledge', 'inference'],
      milestones: ['Diagnose epistemic luck and reconstruct skeptical closure.', 'Compare the work experience and reasoning each do.', 'Test a generalization against rival explanations.'],
      capstone: 'knowledge-capstone', art: 'daoism'
    },
    {
      id: 'reality', title: 'The Nature of Reality', objective: 'Compare what experience reveals on idealist and realist views.',
      before: ['deduction', 'skeptical-alternatives'], entry: ['Idealism', '#tree/ideas/idealism'],
      milestone: 'Compare idealism and scientific realism using one case.',
      project: 'Defend what a successful explanation commits us to.'
    },
    {
      id: 'ethics', title: 'Ethics and Moral Responsibility', objective: 'Separate judgments about right actions from judgments about responsible agents.',
      before: ['deduction', 'what-counts-as-choice'], entry: ['Duty and universal rules', '#tree/ideas/duty'],
      milestone: 'Apply consequence, duty, and character accounts to the same act.',
      project: 'Defend a judgment and say what licenses holding someone responsible.'
    },
    {
      id: 'identity', title: 'Consciousness and Personal Identity', objective: 'Distinguish what it is to have an experience from what makes a person persist.',
      before: ['question-and-argument', 'deduction'], entry: ['Identity and self', '#tree/ideas/identity'],
      milestone: 'Compare dualism and physicalism, then test accounts of persistence.',
      project: 'Defend an account against both duplication and consciousness cases.'
    },
    {
      id: 'justice', title: 'Political Philosophy and Justice', objective: 'Defend fair institutions from the perspectives of people who live under them.',
      before: ['question-and-argument', 'deduction'], entry: ['Justice as fairness', '#tree/ideas/justice'],
      milestone: 'Compare fairness, rights, and capabilities.',
      project: 'Design a fair institution and answer an objection from someone affected.'
    },
    {
      id: 'eastern', title: 'Eastern Philosophy', objective: 'Compare early Buddhist, Confucian, and Daoist arguments in their own settings.',
      before: ['question-and-argument'], entry: ['Buddhist philosophy', '#tree/ideas/buddhism'],
      milestone: 'Distinguish nonself, role ethics, and non-coercive action.',
      project: 'Defend a practice while explaining where its possible justifications diverge.'
    },
    {
      id: 'science', title: 'Philosophy of Science', objective: 'Ask what a successful prediction establishes about a theory.',
      before: ['deduction', 'induction'], entry: ['Test an explanation', '#curriculum/lesson/testing-explanations'],
      milestone: 'Compare falsification, confirmation, and inference to the best explanation.',
      project: 'Defend an inference from noisy evidence and design a test that can distinguish rivals.'
    },
    {
      id: 'logic', title: 'Logic and Rational Thinking', objective: 'Evaluate an argument’s structure and the evidence available for its premises.',
      before: ['question-and-argument'], entry: ['Deduction', '#curriculum/lesson/deduction'],
      milestone: 'Distinguish validity, strong analogy, and warranted causal inference.',
      project: 'Audit a real argument and repair its weakest inference.'
    }
  ],
  tree: {
    'meaning-in-life': ['felt-and-worthwhile', 'the-cosmic-question'],
    existentialism: ['situated-projects'],
    beauvoir: ['situated-projects'],
    absurdism: ['the-absurd', 'revolt-and-creation', 'limits-of-revolt'],
    'free-will': ['what-counts-as-choice', 'consequence-argument'],
    compatibilism: ['hume-on-liberty', 'reasons-and-control'],
    determinism: ['determinism', 'consequence-argument'],
    autonomy: ['reasons-and-control'],
    responsibility: ['frankfurt-and-sourcehood', 'freedom-capstone'],
    skepticism: ['skeptical-alternatives', 'skeptical-closure'],
    epistemology: ['epistemic-luck', 'skeptical-closure'],
    induction: ['induction', 'humes-problem'],
    rationalism: ['cartesian-reason'],
    empiricism: ['empiricist-challenge', 'humes-problem'],
    realism: ['testing-explanations']
  }
};

const curriculumSources = {
  apology: ['Primary text', 'Plato, Apology, 21b–23b and 38a (trans. Benjamin Jowett)', 'https://www.gutenberg.org/files/1656/1656-h/1656-h.htm'],
  hume: ['Primary text', 'David Hume, An Enquiry Concerning Human Understanding', 'https://www.gutenberg.org/files/9662/9662-h/9662-h.htm'],
  aristotle: ['Primary text', 'Aristotle, Nicomachean Ethics, Book I (trans. W. D. Ross)', 'https://classics.mit.edu/Aristotle/nicomachaen.1.i.html'],
  descartes: ['Primary text', 'René Descartes, Meditations on First Philosophy (adapted by Jonathan Bennett)', 'https://www.earlymoderntexts.com/assets/pdfs/descartes1641.pdf'],
  wolf: ['Primary text', 'Susan Wolf, Meaning in Life and Why It Matters', 'https://press.princeton.edu/books/ebook/9781400834594/meaning-in-life-and-why-it-matters-pdf'],
  sartre: ['Primary text', 'Jean-Paul Sartre, Existentialism Is a Humanism', 'https://yalebooks.yale.edu/book/9780300115468/existentialism-humanism/'],
  beauvoir: ['Primary text', 'Simone de Beauvoir, The Ethics of Ambiguity', 'https://openroadmedia.com/ebook/the-ethics-of-ambiguity/9781504054218'],
  sisyphus: ['Primary text', 'Albert Camus, The Myth of Sisyphus', 'https://www.penguinrandomhouse.com/books/23470/the-myth-of-sisyphus-by-albert-camus/9780525564454/'],
  rebel: ['Primary text', 'Albert Camus, The Rebel', 'https://www.penguinrandomhouse.com/books/23475/the-rebel-by-albert-camus/9780307827838/'],
  gettier: ['Primary text', 'Edmund Gettier, “Is Justified True Belief Knowledge?”', 'https://doi.org/10.1093/analys/23.6.121'],
  frankfurt: ['Primary text', 'Harry Frankfurt, “Alternate Possibilities and Moral Responsibility”', 'https://doi.org/10.2307/2023833'],
  consequence: ['Primary text', 'Peter van Inwagen, “The Incompatibility of Free Will and Determinism”', 'https://personal.lse.ac.uk/robert49/teaching/ph103/pdf/vaninwagen1974.pdf'],
  argument: ['Further reading', 'Stanford Encyclopedia of Philosophy, “Argument and Argumentation”', 'https://plato.stanford.edu/entries/argument/'],
  fallacies: ['Further reading', 'Stanford Encyclopedia of Philosophy, “Fallacies”', 'https://plato.stanford.edu/entries/fallacies/'],
  skepticism: ['Further reading', 'Stanford Encyclopedia of Philosophy, “Skepticism”', 'https://plato.stanford.edu/entries/skepticism/'],
  analysis: ['Further reading', 'Stanford Encyclopedia of Philosophy, “The Analysis of Knowledge”', 'https://plato.stanford.edu/entries/knowledge-analysis/'],
  induction: ['Further reading', 'Stanford Encyclopedia of Philosophy, “The Problem of Induction”', 'https://plato.stanford.edu/entries/induction-problem/'],
  reason: ['Further reading', 'Stanford Encyclopedia of Philosophy, “Rationalism vs. Empiricism”', 'https://plato.stanford.edu/entries/rationalism-empiricism/'],
  science: ['Further reading', 'Stanford Encyclopedia of Philosophy, “Scientific Method”', 'https://plato.stanford.edu/entries/scientific-method/'],
  meaning: ['Further reading', 'Stanford Encyclopedia of Philosophy, “The Meaning of Life”', 'https://plato.stanford.edu/entries/life-meaning/'],
  existentialism: ['Further reading', 'Stanford Encyclopedia of Philosophy, “Existentialism”', 'https://plato.stanford.edu/entries/existentialism/'],
  camus: ['Further reading', 'Stanford Encyclopedia of Philosophy, “Albert Camus”', 'https://plato.stanford.edu/entries/camus/'],
  determinism: ['Further reading', 'Stanford Encyclopedia of Philosophy, “Causal Determinism”', 'https://plato.stanford.edu/entries/determinism-causal/'],
  freewill: ['Further reading', 'Stanford Encyclopedia of Philosophy, “Free Will”', 'https://plato.stanford.edu/entries/freewill/'],
  compatibilism: ['Further reading', 'Stanford Encyclopedia of Philosophy, “Compatibilism”', 'https://plato.stanford.edu/entries/compatibilism/'],
  responsibility: ['Further reading', 'Stanford Encyclopedia of Philosophy, “Moral Responsibility”', 'https://plato.stanford.edu/entries/moral-responsibility/']
};
