const data = window.CARTO_MODEL_COMPARISON
const mapsElement = document.querySelector('#maps')
const comparisonStats = document.querySelector('#comparisonStats')
const filterButtons = [...document.querySelectorAll('.filter-button')]
const filterSummary = document.querySelector('#filterSummary')
let displayMode = 'all'
const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
})[char])

function renderModelSummary(model, className) {
  return `<div class="model-cell ${className}">
    <span class="status ${escapeHtml(model.status)}">${escapeHtml(model.status)}</span>
    <div class="value">${escapeHtml(model.value)}</div>
  </div>`
}

function renderModelRounds(model, className, label) {
  const rounds = model.rounds.map(round => `
    <div class="round">
      <div class="round-meta">
        <span>Call ${escapeHtml(round.round)}</span>
        <span class="status ${escapeHtml(round.status)}">${escapeHtml(round.status)}</span>
      </div>
      <div class="value">${escapeHtml(round.value)}</div>
      <p class="evidence">${escapeHtml(round.evidence || 'No evidence recorded.')}</p>
    </div>`).join('')

  return `<div class="rounds-model ${className}">
    <h4>${escapeHtml(label)}</h4>
    ${rounds}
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

  return `<details class="check-row" data-flagged="${flagged}" data-different="${different}">
    <summary class="check-summary">
      <div class="rule-cell">
        <span class="rule-id">${escapeHtml(field.id)} · ${escapeHtml(field.field)}</span>
        <span class="difference-badge">${different ? 'DIFFERENT' : 'MATCH'}</span>
        <p>${escapeHtml(field.rule)}</p>
        <span class="inspect-hint">Inspect three calls</span>
      </div>
      ${renderModelSummary(qwen, 'qwen')}
      <div class="divider" aria-hidden="true"></div>
      ${renderModelSummary(deepseek, 'deepseek')}
    </summary>
    <div class="round-detail">
      <div class="round-detail-intro"><strong>Call-by-call evidence</strong><span>Compare each call and its evidence for both models.</span></div>
      <div class="rounds-grid">
        ${renderModelRounds(qwen, 'qwen', 'Qwen 4')}
        <div class="divider" aria-hidden="true"></div>
        ${renderModelRounds(deepseek, 'deepseek', 'DeepSeek V4.1 Flash')}
      </div>
    </div>
  </details>`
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
    <details class="description-details">
      <summary>Compare both model map summaries</summary>
      <div class="description-grid">
        <div><h3>Qwen 4 · map summary</h3><p>${escapeHtml(qwenDescription)}</p>${renderDescriptionRounds(qwenRounds)}</div>
        <div class="divider" aria-hidden="true"></div>
        <div><h3>DeepSeek V4.1 Flash · map summary</h3><p>${escapeHtml(deepseekDescription)}</p>${renderDescriptionRounds(deepseekRounds)}</div>
      </div>
    </details>
    <section class="check-group" data-group="different">
      <h3>Different · ${differentFields.length} check items</h3>
      ${renderCheckHeading()}
      ${differentFields.map(renderField).join('')}
    </section>
    <details class="check-group matching-group" data-group="matching">
      <summary class="group-summary">
        <span>Same · ${matchingFields.length} check items</span>
        <span class="group-toggle" aria-hidden="true"></span>
      </summary>
      ${renderCheckHeading()}
      ${matchingFields.map(renderField).join('')}
    </details>
    <p class="empty" hidden>No checks match this filter for this map.</p>
  </article>`
}

function renderCheckHeading() {
  return `<div class="check-heading" aria-hidden="true">
    <div>Check item</div><div>Qwen 4</div><div class="divider" aria-hidden="true"></div><div>DeepSeek V4.1 Flash</div>
  </div>`
}

function renderDescriptionRounds(descriptions) {
  if (new Set(descriptions).size < 2) return ''
  return `<details><summary>Compare all three descriptions</summary>${descriptions.map((text, index) =>
    `<p class="round"><b>Round ${index + 1}:</b> ${escapeHtml(text)}</p>`
  ).join('')}</details>`
}

function renderOverview() {
  const fields = data.maps.flatMap(map => map.fields)
  const differentCount = fields.filter(field => isDifferent(field.models.qwen, field.models.deepseek)).length
  const flaggedCount = fields.filter(field =>
    field.models.qwen.status === 'FLAG' || field.models.deepseek.status === 'FLAG'
  ).length
  const sameCount = fields.length - differentCount

  comparisonStats.innerHTML = `
    <div class="stat-card stat-different"><strong>${differentCount}</strong><span>different checks</span></div>
    <div class="stat-card stat-same"><strong>${sameCount}</strong><span>matching checks</span></div>
    <div class="stat-card stat-flag"><strong>${flaggedCount}</strong><span>checks with a FLAG</span></div>`
  filterButtons.forEach(button => {
    const count = button.dataset.mode === 'all'
      ? fields.length
      : button.dataset.mode === 'differences'
        ? differentCount
        : flaggedCount
    const label = button.dataset.mode === 'all'
      ? 'All checks'
      : button.dataset.mode === 'differences'
        ? 'Differences'
        : 'FLAGs'
    button.innerHTML = `${label}<span class="filter-count">${count}</span>`
  })
}

function updateFilter() {
  const mode = displayMode
  let visibleRows = 0

  filterButtons.forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.mode === mode))
  })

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
    const matchingGroup = card.querySelector('.matching-group')
    if (mode === 'flags' && matchingGroup.querySelector('.check-row:not([hidden])')) {
      matchingGroup.open = true
    }
    card.querySelector('.empty').hidden = visibleInMap > 0
  })

  const labels = {
    flags: 'Checks are shown when either model flags a rule.',
    differences: 'Checks are shown when the majority status or observed value differs.',
    all: 'All checks are available; matching sections are collapsed by default.'
  }
  filterSummary.textContent = `${labels[mode]} ${visibleRows} checks across six maps.`
}

if (!data || !Array.isArray(data.maps) || data.maps.length !== 6) {
  throw new Error('Model comparison data is missing or incomplete.')
}

renderOverview()
mapsElement.innerHTML = data.maps.map(renderMap).join('')
filterButtons.forEach(button => button.addEventListener('click', () => {
  displayMode = button.dataset.mode
  updateFilter()
}))
updateFilter()
