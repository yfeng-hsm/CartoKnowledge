const data = window.CARTO_MODEL_COMPARISON
const mapsElement = document.querySelector('#maps')
const displayMode = document.querySelector('#displayMode')
const filterSummary = document.querySelector('#filterSummary')
const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
})[char])

function renderModel(model, className) {
  const rounds = model.rounds.map(round => `
    <div class="round">
      <span class="status ${escapeHtml(round.status)}">${escapeHtml(round.status)}</span>
      <span>${escapeHtml(round.value)}</span>
      <p class="evidence">${escapeHtml(round.evidence)}</p>
    </div>`).join('')

  return `<div class="model-cell ${className}">
    <span class="status ${escapeHtml(model.status)}">${escapeHtml(model.status)}</span>
    <div class="value">${escapeHtml(model.value)}</div>
    <p class="evidence">${escapeHtml(model.evidence)}</p>
    <details><summary>Show all three calls</summary>${rounds}</details>
  </div>`
}

function isDifferent(qwen, deepseek) {
  return qwen.status !== deepseek.status || qwen.value !== deepseek.value
}

function renderField(field) {
  const qwen = field.models.qwen
  const deepseek = field.models.deepseek
  const flagged = qwen.status === 'FLAG' || deepseek.status === 'FLAG'
  const different = isDifferent(qwen, deepseek)

  return `<div class="check-row" data-flagged="${flagged}" data-different="${different}">
    <div class="rule-cell">
      <span class="rule-id">${escapeHtml(field.id)} · ${escapeHtml(field.field)}</span>
      <p>${escapeHtml(field.rule)}</p>
    </div>
    ${renderModel(qwen, 'qwen')}
    <div class="divider" aria-hidden="true"></div>
    ${renderModel(deepseek, 'deepseek')}
  </div>`
}

function renderMap(map) {
  const {flags} = map
  const differentFields = map.fields.filter(field => isDifferent(field.models.qwen, field.models.deepseek))
  const matchingFields = map.fields.filter(field => !isDifferent(field.models.qwen, field.models.deepseek))
  const qwenDescription = map.descriptions.qwen[0]
  const deepseekDescription = map.descriptions.deepseek[0]
  const qwenRounds = map.descriptions.qwen
  const deepseekRounds = map.descriptions.deepseek

  return `<article class="map-card">
    <div class="map-heading">
      <img loading="lazy" src="lit/${escapeHtml(map.image)}" alt="${escapeHtml(map.title)} map">
      <div>
        <small>${escapeHtml(map.image)}</small>
        <h2>${escapeHtml(map.title)}</h2>
        <p class="flag-summary">Consensus FLAGs · Qwen ${flags.qwen} · DeepSeek ${flags.deepseek} · Shared ${flags.shared} · Qwen only ${flags.qwenOnly} · DeepSeek only ${flags.deepseekOnly}</p>
      </div>
    </div>
    <div class="description-grid">
      <div><h3>Qwen 4 · map summary</h3><p>${escapeHtml(qwenDescription)}</p>${renderDescriptionRounds(qwenRounds)}</div>
      <div class="divider" aria-hidden="true"></div>
      <div><h3>DeepSeek V4.1 Flash · map summary</h3><p>${escapeHtml(deepseekDescription)}</p>${renderDescriptionRounds(deepseekRounds)}</div>
    </div>
    <section class="check-group" data-group="different">
      <h3>Different · ${differentFields.length} check items</h3>
      ${renderCheckHeading()}
      ${differentFields.map(renderField).join('')}
    </section>
    <section class="check-group" data-group="matching">
      <h3>Same · ${matchingFields.length} check items</h3>
      ${renderCheckHeading()}
      ${matchingFields.map(renderField).join('')}
    </section>
    <p class="empty" hidden>No checks match this filter for this map.</p>
  </article>`
}

function renderCheckHeading() {
  return `<div class="check-heading">
    <div>Check item</div><div>Qwen 4</div><div class="divider" aria-hidden="true"></div><div>DeepSeek V4.1 Flash</div>
  </div>`
}

function renderDescriptionRounds(descriptions) {
  if (new Set(descriptions).size < 2) return ''
  return `<details><summary>Compare all three descriptions</summary>${descriptions.map((text, index) =>
    `<p class="round"><b>Round ${index + 1}:</b> ${escapeHtml(text)}</p>`
  ).join('')}</details>`
}

function updateFilter() {
  const mode = displayMode.value
  let visibleRows = 0

  document.querySelectorAll('.map-card').forEach(card => {
    let visibleInMap = 0
    card.querySelectorAll('.check-row').forEach(row => {
      const visible = mode === 'all'
        || (mode === 'flags' && row.dataset.flagged === 'true')
        || (mode === 'differences' && row.dataset.different === 'true')
      row.hidden = !visible
      if (visible) {
        visibleInMap += 1
        visibleRows += 1
      }
    })
    card.querySelectorAll('.check-group').forEach(group => {
      group.hidden = group.querySelectorAll('.check-row:not([hidden])').length === 0
    })
    card.querySelector('.empty').hidden = visibleInMap > 0
  })

  const labels = {
    flags: 'Showing checks where either model flags a rule.',
    differences: 'Showing checks where the majority status or observed value differs.',
    all: 'Showing different checks first, followed by checks with matching status and value.'
  }
  filterSummary.textContent = `${labels[mode]} ${visibleRows} rows across six maps.`
}

if (!data || !Array.isArray(data.maps) || data.maps.length !== 6) {
  throw new Error('Model comparison data is missing or incomplete.')
}

mapsElement.innerHTML = data.maps.map(renderMap).join('')
displayMode.addEventListener('change', updateFilter)
updateFilter()
