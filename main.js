import { words } from './words.js'
import { createViewer } from './viewer.js'

const icons = {
  book: 'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
  prev: 'm15 6-6 6 6 6',
  next: 'm9 6 6 6-6 6',
  sound: 'M3 9h4l5-4v14l-5-4H3z M16 9q3 3 0 6 M19 5q7 7 0 14',
  down: 'm6 9 6 6 6-6',
  close: 'm6 6 12 12M6 18 18 6',
  left: 'M3 11a9 9 0 1 1 2 7 M3 4v7h7',
  right: 'M21 11a9 9 0 1 0-2 7 M21 4v7h-7',
  plus: 'M5 12h14M12 5v14',
  minus: 'M5 12h14',
  reset: 'M3 9V4h5M16 4h5v5M21 15v5h-5M8 20H3v-5M8 12h8M12 8v8',
  drag: 'M12 2v20M2 12h20M8 6l4-4 4 4M6 8l-4 4 4 4M18 8l4 4-4 4M8 18l4 4 4-4',
  check: 'm4 12 5 5L20 6',
}
const icon = name => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
  stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="${icons[name]}"/></svg>`

const $ = selector => document.querySelector(selector)
for (const element of document.querySelectorAll('[data-icon]')) {
  element.insertAdjacentHTML('afterbegin', icon(element.dataset.icon))
  if (element.ariaLabel) element.title = element.ariaLabel
}

const keys = Object.keys(words)
const explored = new Set()
const dialog = $('dialog')
const details = $('#details')
const search = $('input')
let current = keys[0]
let viewer

function select(key, object) {
  current = key
  const { de, en, plural, examples } = words[key]
  const article = de.split(' ')[0]
  const gender = { der: 'Masculine', die: 'Feminine', das: 'Neuter' }[article]
  explored.add(key)
  $('#position').textContent = `Word ${String(keys.indexOf(key) + 1).padStart(2, '0')} / ${keys.length}`
  $('#count').textContent = `${explored.size} / ${keys.length} explored`
  $('progress').max = keys.length
  $('progress').value = explored.size
  $('#word').innerHTML = `<span>${article}</span> ${de.slice(4)}`
  $('#english').textContent = en
  $('#grammar').innerHTML = `<strong>${gender}</strong> · Plural: <span lang="de">die ${plural}</span>`
  $('#examples ol').innerHTML = examples.map(([german, english]) =>
    `<li><p lang="de">${german}</p><p>${english}</p></li>`).join('')
  $('.card').scrollTop = 0
  $('#audioError').hidden = true
  viewer?.select(key, object)
}

$('#next').onclick = () => select(keys[(keys.indexOf(current) + 1) % keys.length])
$('#prev').onclick = () => select(keys[(keys.indexOf(current) + keys.length - 1) % keys.length])
details.onclick = () => {
  const open = $('#examples').hidden
  $('#examples').hidden = !open
  $('.card').classList.toggle('expanded', open)
  details.setAttribute('aria-expanded', String(open))
  $('#details span').textContent = open ? 'Hide details' : 'More details'
  $('.card').scrollTop = 0
  if (open) $('.card').scrollIntoView({ block: 'nearest' })
}

$('#speak').onclick = () => {
  const error = $('#audioError')
  error.hidden = true
  if ('speechSynthesis' in window) {
    const speech = new SpeechSynthesisUtterance(words[current].de)
    speech.lang = 'de-DE'
    speech.rate = 0.87
    speech.onerror = event => {
      if (['canceled', 'interrupted'].includes(event.error)) return
      error.textContent = 'German audio unavailable. Check your device’s speech settings.'
      error.hidden = false
    }
    speechSynthesis.cancel()
    speechSynthesis.speak(speech)
  } else {
    error.textContent = 'Speech is unavailable in this browser.'
    error.hidden = false
  }
}

function showList() {
  const query = search.value.trim().toLowerCase()
  const matches = keys.filter(key => {
    const { de, en, plural } = words[key]
    return `${de} ${en} ${plural}`.toLowerCase().includes(query)
  })
  $('#entries').innerHTML = matches.map(key => `
    <button data-key="${key}" aria-current="${current === key}">
      <span lang="de">${words[key].de}</span><span>${words[key].en}</span>
      ${explored.has(key) ? icon('check') : ''}
    </button>`).join('') || '<p>No words found.</p>'
}
$('#list').onclick = () => {
  search.value = ''
  showList()
  dialog.showModal()
}
search.oninput = showList
$('#close').onclick = () => dialog.close()
$('#entries').onclick = event => {
  const button = event.target.closest('button')
  if (!button) return
  dialog.close()
  select(button.dataset.key)
}
dialog.onclick = event => {
  if (event.target === dialog && !dialog.matches(':hover')) dialog.close()
}

try {
  viewer = createViewer(select)
} catch (error) {
  console.error(error)
  $('#notice').textContent = 'The 3D room could not load. Enable WebGL 2 and reload, or use the word list.'
  $('#notice').hidden = false
  $('.preview').hidden = true
  $('.controls').hidden = true
}
select(current)
