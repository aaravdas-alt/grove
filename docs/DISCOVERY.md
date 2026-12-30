# Discovery in Grove

Grove's primary reading experience is open exploration rather than course completion.

- The Library offers three questions at a time. The remaining questions are one action away, and unvisited questions come first. Searches and filters still show their results without the shelf.
- The ten question pages offer two approaches, source labels and two specific follow-up concepts. They do not claim that the approaches exhaust the debate.
- Each core reading has three authored connections in `discoveryReadingLinks`: a question, another reading or tradition, and an advanced concept. The reason explains why the target belongs here. Existing guided paths and Tree lessons retain their authored bridges.
- Archive passages from the eleven core source works link to their matching guided reading. This is a work-level relationship, not a claim that the displayed excerpt is the same as the guided selection. The rest of the archive retains existing search and lesson links.
- `conceptNetwork.follow` and `navigation` carry question and reading routes in the same exploration trail as lesson routes. The previous route and the original reading position remain available.
- `discovery.visit` records at most 120 distinct valid reading, question, and lesson routes in browser storage. It strips query parameters and does not store opinions, answers, or search terms. The Notebook displays recent pages and visited topics by branch. Clearing this trail does not erase notebook entries, mastery evidence, or earlier Tree visit shading.

Add new entry points and connections through the data in `questions.js` and `discovery.js`. Use specific questions, not keyword similarity or invented claims of historical influence. Verify all referenced routes and distinguish reading a page from understanding an argument. The original works and guided lessons remain the source of the philosophical content.

Run `node --test tests/*.cjs` and check the Library, question, reading, Tree, archive and Notebook at desktop and mobile widths.
