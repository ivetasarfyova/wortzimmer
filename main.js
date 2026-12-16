import { matchesWord, words as german } from './words.js'
import { slovak } from './slovak.js'
import { buildRoom } from './room.js'
import { buildOmaRoom } from './oma.js'
import { kitchenWords } from './kitchen-words.js'
import { buildKitchen } from './kitchen.js'
import { createViewer } from './viewer.js'

const icons = {
  book: 'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
  map: 'M2 9h6v6H2z M16 3h6v6h-6z M16 15h6v6h-6z M8 12h4 M16 6h-4v12h4',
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

const rooms = {
  home: {
    title: 'Das Wohnzimmer', subtitle: 'The living room', lang: 'de', target: 'en',
    language: 'German', search: 'Search in German or English', audio: 'audio',
    words: german, build: buildRoom, explored: new Set(),
  },
  oma: {
    title: 'Babkina obývačka', subtitle: 'Omas Wohnzimmer', lang: 'sk', target: 'de',
    language: 'Slovak', search: 'Search in Slovak or German', audio: 'audio/sk',
    words: slovak, build: buildOmaRoom, explored: new Set(),
  },
  kitchen: {
    title: 'Babkina kuchyňa', subtitle: 'Omas Küche', lang: 'sk', target: 'de',
    language: 'Slovak', search: 'Search in Slovak or German', audio: 'audio/sk',
    words: kitchenWords, build: buildKitchen, explored: new Set(),
  },
}
const dialog = $('#wordList')
const synonymMap = $('#synonymMap')
const details = $('#details')
const search = $('input')
const pronunciation = $('#pronunciation')
let room, keys
let viewer

function switchRoom(id) {
  room = rooms[id]
  keys = Object.keys(room.words)
  for (const button of document.querySelectorAll('[data-room]')) {
    button.setAttribute('aria-pressed', String(button.dataset.room === id))
  }
  $('h1').textContent = room.title
  $('#room').ariaLabel = `3D ${room.subtitle}. Select an object or choose a word from the word list.`
  $('.heading p').textContent = room.subtitle
  $('.heading p').lang = $('#meaning').lang = room.target
  $('h1').lang = $('#word').lang = pronunciation.lang = room.lang
  $('#speak').ariaLabel = $('#speak').title = `Hear ${room.language} pronunciation`
  search.placeholder = search.ariaLabel = room.search
  viewer?.showRoom(room)
  select(room.current ?? keys[0])
}

$('nav').onclick = event => {
  const button = event.target.closest('[data-room]')
  if (button && rooms[button.dataset.room] !== room) switchRoom(button.dataset.room)
}

function select(key, object) {
  pronunciation.pause()
  pronunciation.src = `${import.meta.env.BASE_URL}${room.audio}/${key}.wav`
  room.current = key
  const { words, lang, target, explored } = room
  const word = words[key]
  const article = lang === 'de' ? word.de.split(' ')[0] : null
  const gender = word.gender ?? { der: 'Masculine', die: 'Feminine', das: 'Neuter' }[article]
  explored.add(key)
  $('#position').textContent = `Word ${String(keys.indexOf(key) + 1).padStart(2, '0')} / ${keys.length}`
  $('#count').textContent = `${explored.size} / ${keys.length} explored`
  $('progress').max = keys.length
  $('progress').value = explored.size
  $('#word').innerHTML = article ? `<span>${article}</span> ${word.de.slice(4)}` : word[lang]
  $('#meaning').textContent = word[target]
  $('#grammar').innerHTML = `<strong>${gender}</strong> · Plural: <span lang="${lang}">${article ? 'die ' : ''}${word.plural}</span>`
  $('#examples ol').innerHTML = word.examples.map(([sentence, translation]) =>
    `<li><p lang="${lang}">${sentence}</p><p lang="${target}">${translation}</p></li>`).join('')
  $('.card').scrollTop = 0
  $('#audioError').hidden = true
  viewer?.select(key, object)
}

$('#next').onclick = () => select(keys[(keys.indexOf(room.current) + 1) % keys.length])
$('#prev').onclick = () => select(keys[(keys.indexOf(room.current) + keys.length - 1) % keys.length])
details.onclick = () => {
  const open = $('#examples').hidden
  $('#examples').hidden = !open
  $('.card').classList.toggle('expanded', open)
  details.setAttribute('aria-expanded', String(open))
  $('#details span').textContent = open ? 'Hide details' : 'More details'
  $('.card').scrollTop = 0
  if (open) $('.card').scrollIntoView({ block: 'nearest' })
}

$('#speak').onclick = async () => {
  const message = $('#audioError')
  message.hidden = true
  pronunciation.currentTime = 0
  try {
    await pronunciation.play()
  } catch (error) {
    if (error.name === 'AbortError') return // The learner switched words during loading.
    console.error(`Could not play ${room.language} pronunciation`, error)
    message.textContent = `Could not play the ${room.language} audio. Check that this site can play sound, then try again.`
    message.hidden = false
  }
}

function mapNode(node) {
  const { relation = 'Original', links } = node
  return `<li>
    <div class="map-node" data-relation="${relation}">
      <small>${relation}</small>
      <strong lang="${room.lang}">${node[room.lang]}</strong>
      <span lang="${room.target}">${node[room.target]}</span>
    </div>
    ${links.length ? `<ul>${links.map(mapNode).join('')}</ul>` : ''}
  </li>`
}

$('#openMap').onclick = () => {
  const graph = $('.synonym-graph')
  graph.innerHTML = `<ul>${mapNode(room.words[room.current])}</ul>`
  synonymMap.showModal()
  graph.scrollTop = 0
}
$('#closeMap').onclick = () => synonymMap.close()
synonymMap.onkeydown = event => {
  if (event.key === 'Escape') {
    event.preventDefault()
    synonymMap.close()
  }
}

function showList() {
  const { words, lang, target, current, explored } = room
  const query = search.value.trim().toLowerCase()
  const matches = keys.filter(key => matchesWord(words[key], query))
  $('#entries').innerHTML = matches.map(key => `
    <button data-key="${key}" aria-current="${current === key}">
      <span lang="${lang}">${words[key][lang]}</span><span lang="${target}">${words[key][target]}</span>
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
switchRoom('home')
