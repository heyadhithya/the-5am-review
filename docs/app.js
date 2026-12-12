const lessons = Array.from(document.querySelectorAll('.lesson'));
const search = document.querySelector('input[type=search]');
const filters = document.querySelector('.filters');
const empty = document.querySelector('#empty');
let category = 'All';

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
