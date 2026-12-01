'use strict';

const passageAssistant = (() => {
  const questionSuggestions = [
    'Can you explain this in plain language?',
    'What is the main argument?',
    'Which term matters most here?'
  ];
  let worker;
  let active;
  let idleTimer;

  function stop(message = 'Stopped.') {
    clearTimeout(idleTimer);
    if (!active) return;
    const previous = active;
    active = null;
    worker?.terminate();
    worker = null;
    previous.finish(message);
  }

  function watchActivity() {
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => {
      stop('The assistant stopped responding. Check your connection and try again.');
    }, 120_000);
  }

  function receive({ data, currentTarget }) {
    if (!active || currentTarget !== worker) return;
    watchActivity();
    if (data.type === 'loading') {
      const percent = Number.isFinite(data.progress) ? Math.floor(Math.max(0, Math.min(1, data.progress)) * 100) : 0;
      active.status.textContent = percent > 0 && percent < 100
        ? 'Loading the model · ' + percent + '%'
        : 'Preparing the model…';
    } else if (data.type === 'answering') {
      active.status.textContent = 'Writing an answer…';
    } else if (data.type === 'text') {
      active.answer.hidden = false;
      active.answer.append(data.text);
    } else if (data.type === 'done') {
      const finished = active;
      active = null;
      clearTimeout(idleTimer);
      finished.finish(finished.answer.textContent ? 'Answer ready.' : 'The model returned an empty answer. Try rephrasing the question.');
      finished.showReferences();
    } else if (data.type === 'unsupported') {
      stop('This browser couldn’t start WebGPU. Try a WebGPU-enabled browser or device.');
    } else if (data.type === 'error') {
      stop('The on-device model couldn’t run. Check your connection or try a device with more available memory.');
    }
  }

  function start(request, prompt) {
    stop();
    active = request;
    try {
      if (!worker) {
        worker = new Worker('passage-model.js?v=6', { type: 'module' });
        worker.addEventListener('message', receive);
        worker.addEventListener('error', (event) => {
          if (event.currentTarget === worker) stop('The assistant couldn’t load. Try again.');
        });
      }
      watchActivity();
      worker.postMessage({ prompt });
    } catch {
      stop('This browser couldn’t start the assistant.');
    }
  }

  function panel(title, getContext) {
    const details = document.createElement('details');
    details.className = 'passage-assistant';
    details.innerHTML = [
      '<summary>Ask about this passage</summary>',
      '<div class="assistant-body">',
      '<p class="assistant-description"></p>',
      '<form class="assistant-form">',
      '<label>Question<textarea rows="2" maxlength="500" placeholder="What does the author mean here?" required></textarea></label>',
      '<div class="assistant-suggestions" aria-label="Suggested questions"></div>',
      '<div class="assistant-actions">',
      '<button class="primary" type="submit">Ask</button>',
      '<button class="read-link assistant-stop" type="button" hidden>Stop</button>',
      '</div></form>',
      '<p class="assistant-status" role="status"></p>',
      '<div class="assistant-answer" role="region" aria-label="Assistant answer" hidden></div>',
      '<div class="assistant-references" hidden></div>',
      '</div>'
    ].join('');

    const description = details.querySelector('.assistant-description');
    const form = details.querySelector('form');
    const input = details.querySelector('textarea');
    const suggestions = details.querySelector('.assistant-suggestions');
    const ask = form.querySelector('[type="submit"]');
    const stopButton = details.querySelector('.assistant-stop');
    const status = details.querySelector('.assistant-status');
    const answer = details.querySelector('.assistant-answer');
    const references = details.querySelector('.assistant-references');

    if (!navigator.gpu || typeof Worker !== 'function') {
      description.textContent = 'The assistant needs WebGPU. Try opening this page in a browser and on a device that support it.';
      form.hidden = true;
      return details;
    }

    description.textContent = 'The first use downloads about 1 GB. Questions and answers stay on this device. Check answers against the text.';
    for (const question of questionSuggestions) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'topic-chip';
      button.textContent = question;
      button.addEventListener('click', () => {
        input.value = question;
        input.focus();
      });
      suggestions.append(button);
    }

    stopButton.addEventListener('click', () => stop());
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const question = input.value.trim();
      if (!question || ask.disabled) return;

      const { passages, context = '', focus = false } = getContext();
      const excerpts = passages.map((passage, index) => '[' + (index + 1) + '] ' + passage);
      const prompt = [
        'Reading: ' + title,
        focus && 'Base your answer on a sentence in passage [1]. Other passages only help explain it.',
        ...excerpts,
        context && 'Guide context: ' + context,
        'Reader’s question: ' + question
      ].filter(Boolean).join('\n\n');

      ask.disabled = true;
      stopButton.hidden = false;
      status.textContent = 'Preparing the assistant…';
      answer.replaceChildren();
      answer.hidden = true;
      references.replaceChildren();
      references.hidden = true;

      start({
        status, answer,
        finish(message) {
          ask.disabled = false;
          stopButton.hidden = true;
          status.textContent = message;
        },
        showReferences() {
          if (!answer.textContent) return;
          const cited = new Set();
          for (const [, group] of answer.textContent.matchAll(/\[([\d,\s–-]+)\]/g)) {
            for (const reference of group.split(',')) {
              const [first, last = first] = reference.split(/[-–]/).map(Number);
              for (let index = Math.max(1, first); index <= Math.min(last, excerpts.length); index++) cited.add(index);
            }
          }
          const label = document.createElement('p');
          label.className = 'assistant-reference-label';
          label.textContent = cited.size ? 'Referenced passages' : 'Passages provided to the assistant';
          references.append(label);
          const displayed = cited.size ? [...cited].map((index) => excerpts[index - 1]) : excerpts;
          for (const excerpt of displayed) {
            const quote = document.createElement('blockquote');
            quote.textContent = excerpt;
            references.append(quote);
          }
          references.hidden = false;
        }
      }, prompt);
    });
    return details;
  }

  return { panel, stop };
})();
