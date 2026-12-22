# Grove curriculum map

## Starting point

Grove has eight guided reading paths with close readings, context, and reflections. The Tree has an idea map, a historical atlas, and qualitative five-step lessons. These are useful entry points and primary-text companions. The reading-path progress meter records steps completed. The Tree's connections describe comparisons and intellectual relationships without specifying what a learner should be able to do before tackling the next topic.

The curriculum adds a shared sequence, explicit dependencies, worked arguments, and evidence of learning. A reader can open any published lesson and browse the original readings and maps.

| Level | Work the learner does | Published | Mapped next |
| --- | --- | --- | --- |
| 1 · Foundations | Turn a question into claims, reconstruct an argument, and test the kind of support offered | Inquiry, premises and conclusions, validity and soundness, deduction and induction, fallacies, skeptical alternatives | Analogy, causal inference, and probability |
| 2 · Fundamental Questions | Draw distinctions and test proposed answers against cases | Meaning and value, free choice and determinism, knowledge and skeptical closure | Reality, moral rightness, identity, and justice |
| 3 · Philosophical Schools | Reconstruct and compare competing traditions | Existentialism and absurdism, Humean compatibilism, rationalism and empiricism | Stoicism, idealism, pragmatism, utilitarianism, deontology, virtue ethics, Buddhism, Confucianism, Daoism, and critiques of modernity |
| 4 · Advanced Philosophy | Identify disputed bridge principles, build counterexamples, and defend revisions | Revolt and its limits, sourcehood and alternatives, induction and scientific inference | Metaethics, mind, language, science, religion, political philosophy, phenomenology, decision theory, and further epistemology and metaphysics |
| 5 · Philosophical Synthesis | Defend an account across cases, answer objections, and identify conditions for revision | Three capstones in meaning, moral responsibility, and knowledge | Seven additional capstones and a cross-path seminar |

## Published paths

- **Understanding the Meaning of Life.** Foundations → lives and ultimate purpose → Beauvoir and Camus → revolt, creation, and political limits → defend an account of meaning across contrasting lives.
- **The Problem of Free Will.** Foundations → choice and determinism → Hume and reasons-responsiveness → the consequence argument, Frankfurt cases, and sourcehood → defend a theory of responsibility across paired cases.
- **Knowledge, Truth, and Skepticism.** Foundations → epistemic luck and skeptical closure → rationalism and empiricism → Hume's problem and scientific inference → design and defend a standard for acting on uncertain evidence.

## Planned paths

| Path | Starting point and prerequisites | Milestone | Synthesis goal |
| --- | --- | --- | --- |
| The Nature of Reality | Argument structure and skepticism → appearance and reality | Compare idealism and scientific realism using one case | Defend what a successful explanation commits us to |
| Ethics and Moral Responsibility | Argument structure and free choice → the right act | Apply consequence, duty, and character accounts to one act, then ask what makes a moral claim true | Defend a judgment and the conditions for holding someone responsible |
| Consciousness and Personal Identity | Argument structure → experience and identity | Compare dualism and physicalism, then psychological continuity and bodily accounts | Test an account against duplication and consciousness cases |
| Political Philosophy and Justice | Argument structure and moral judgment → fair rules | Compare Rawls, rights-based accounts, and capabilities | Design a fair institution and answer an objection from someone affected |
| Eastern Philosophy | Philosophical inquiry → early Buddhist, Confucian, and Daoist texts in context | Compare nonself, role ethics, and non-coercive action | Defend a practice and explain where the source traditions diverge |
| Philosophy of Science | Deduction and induction → testable explanations | Compare falsification, confirmation, and inference to the best explanation | Defend the conclusion warranted by a noisy case and design a test |
| Logic and Rational Thinking | Claims and reasons → formalize an argument | Test validity, analogy, and causal reasoning | Audit an argument and repair its inference |

## Authoring and progress

The plan defines modules, levels, paths, and Tree links. Content files supply lesson text, reconstructed arguments, exercises, and references. Lesson IDs are stable across paths. A prerequisite points to an earlier lesson by ID. Each capstone draws on several modules.

Recognition and application checks award evidence after a correct answer and give feedback for each choice. Learners review comprehension, evaluation, and synthesis work against explicit criteria and compare a worked example. Those results are self-assessed. Opening a lesson never produces mastery evidence. Recommendations follow dependencies and use assessment evidence.

Progress, drafts, and review selections are stored in this browser under keys separate from existing reading-path progress. Published paths have lessons, assessments, and a capstone. Planned paths have an outline and an entry point in existing material.

## Connected learning

The eight philosophy reading paths remain linear and freely navigable. Each lesson now has an optional, context-specific branch into a canonical term or curriculum lesson. `concept-network.js` defines these bridges and two-way concept comparisons using stable internal lesson routes. Write the actual reason for the connection and distinguish comparison, opposition, conceptual connection, extension, and useful preparation; do not infer intellectual influence from mere similarity. Branches are disclosures, so the next core lesson remains the default action.

The Tree retains six main branches, with twelve additional topics in `tree-expansion.js`. Each topic has an original worked example, explanation, further reading, and two term lessons with specific exercises and model reasoning. The map projects selected lesson relationships onto topic connections, and library results include exact term routes. Its layout grows as branches open. Exploration history in internal links preserves a bounded trail and the original reading-path return marker. Browser-local explored shading indicates an opened lesson or term, not mastery or a graded result. Curriculum assessment evidence remains separate.

When adding a concept, give it a stable term route, an explanation, a worked practice response, and a credible source. Add a carefully framed bridge from an existing reading-path lesson or related term. Run `node --test tests/*.cjs` to validate the destinations, connection types, and return routes.
