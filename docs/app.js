const score = document.querySelector('#score');
const clearProgress = document.querySelector('#clear');
const solved = new Set();
const storageKey = 'five-am.solved.v1';
const lessons = Array.from(document.querySelectorAll('.lesson'));
const search = document.querySelector('input[type=search]');
const filters = document.querySelector('.filters');
const empty = document.querySelector('#empty');
let category = 'All';

function updateProgress() {
  score.max = lessons.length;
  score.value = solved.size;
  document.querySelector('label[for=score]').textContent = solved.size + ' of ' + lessons.length + ' solved';
  clearProgress.hidden = !solved.size;
  for (const lesson of lessons) {
    const badge = lesson.querySelector('.num');
    badge.classList.toggle('done', solved.has(lesson.id));
    badge.textContent = solved.has(lesson.id) ? '✓' : lesson.id.slice(0, 2);
    badge.setAttribute('aria-label', solved.has(lesson.id) ? 'Solved' : 'Exercise ' + badge.textContent);
  }
  try {
    localStorage.setItem(storageKey, JSON.stringify([...solved]));
  } catch {
    // Privacy modes may disable persistent storage.
  }
}

try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (Array.isArray(saved)) {
    for (const lesson of lessons) {
      if (saved.includes(lesson.id)) solved.add(lesson.id);
    }
  }
} catch {
  // An unreadable progress record starts a new session.
}
updateProgress();

clearProgress.onclick = () => {
  solved.clear();
  for (const lesson of lessons) {
    lesson.querySelector('[role=status]').textContent = '';
    lesson.querySelector('.key').open = false;
    lesson.querySelectorAll('[data-choice]').forEach(button => button.removeAttribute('aria-pressed'));
  }
  updateProgress();
};

function filterLessons() {
  const query = search.value.trim().toLowerCase();
  for (const lesson of lessons) {
    const matches = category === 'All' || category === lesson.dataset.category;
    lesson.hidden = !matches || !lesson.textContent.toLowerCase().includes(query);
  }
  for (const button of filters.children) {
    button.setAttribute('aria-pressed', String(button.textContent === category));
  }
  empty.hidden = lessons.some(lesson => !lesson.hidden);
}

for (const label of new Set(['All', ...lessons.map(lesson => lesson.dataset.category)])) {
  const button = document.createElement('button');
  button.textContent = label;
  button.onclick = () => {
    category = label;
    filterLessons();
  };
  filters.append(button);
}

function resetFilters() {
  search.value = '';
  category = 'All';
  filterLessons();
}

function openLesson() {
  const lesson = document.getElementById(location.hash.slice(1));
  if (!lesson?.classList.contains('lesson')) return;
  resetFilters();
  lesson.open = true;
  lesson.scrollIntoView();
}

async function copyText(button, value) {
  try {
    await navigator.clipboard.writeText(value);
    const label = button.textContent;
    button.disabled = true;
    button.textContent = 'Copied';
    setTimeout(() => {
      button.textContent = label;
      button.disabled = false;
    }, 1600);
  } catch {
    const dialog = document.querySelector('dialog');
    const field = dialog.querySelector('textarea');
    field.value = value;
    dialog.showModal();
    field.select();
    dialog.onclose = () => { field.value = ''; };
  }
}

for (const lesson of lessons) {
  for (const button of lesson.querySelectorAll('.copy')) {
    button.onclick = () => copyText(button, button.closest('section').querySelector('pre').textContent);
  }
  const share = lesson.querySelector('.share');
  share.onclick = () => copyText(share, location.href.split('#')[0] + '#' + lesson.id);
  const quiz = lesson.querySelector('fieldset');
  for (const option of quiz.querySelectorAll('button')) {
    option.onclick = () => {
      for (const sibling of quiz.querySelectorAll('button')) {
        sibling.setAttribute('aria-pressed', String(option === sibling));
      }
      const correct = option.dataset.choice === quiz.dataset.correct;
      if (correct) {
        solved.add(lesson.id);
        updateProgress();
      }
      quiz.querySelector('[role=status]').textContent = correct
        ? 'Correct. Open the answer to see why.'
        : 'Try another answer or check the explanation below.';
    };
  }
}

document.querySelector('#reset').onclick = resetFilters;
search.oninput = filterLessons;
window.addEventListener('hashchange', openLesson);
document.querySelector('.start').onclick = event => {
  if (event.currentTarget.hash === location.hash) openLesson();
};
filterLessons();
openLesson();

const fields = Array.from(document.querySelectorAll('.fields textarea'));
const draft = document.querySelector('#draft');
const copyDraft = document.querySelector('#copy-draft');
const defaults = [
  'Students choosing a hackathon in Chennai and Los Angeles.',
  'Design a filter for open events closing today, using each visitor’s local date.',
  'Registration closes at 8 PM in Los Angeles on 10 January 2027. Twelve hours earlier, only Los Angeles should see the label. At the cutoff, neither city should see it.',
  'Show both local timestamps and expected visibility twelve hours before, one hour before and at closing.'
];

function renderDraft() {
  const parts = fields.map(field => field.value.trim());
  const labels = ['Audience', 'Task', 'Edge case', 'Verification'];
  draft.textContent = parts.map((part, i) => labels[i] + ': ' + (part || '[' + fields[i].placeholder + ']'))
    .join('\n\n') + '\n\nState your assumptions. Separate observed results from predictions. Flag anything you cannot verify.';
  copyDraft.disabled = parts.some(part => !part);
}

for (const field of fields) {
  field.value = '';
  field.addEventListener('input', renderDraft);
}
document.querySelector('#sample').onclick = () => {
  fields.forEach((field, i) => { field.value = defaults[i]; });
  renderDraft();
};
document.querySelector('#blank').onclick = () => {
  fields.forEach(field => { field.value = ''; });
  renderDraft();
  fields[0].focus();
};
copyDraft.onclick = () => copyText(copyDraft, draft.textContent);
document.querySelector('#close').onclick = () => document.querySelector('dialog').close();
renderDraft();
