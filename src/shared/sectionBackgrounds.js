const activeCards = new WeakMap()
const cleanupDelay = 1300

export function activeBackgroundCard(section) {
  return activeCards.get(section)
}

export function showSectionBackground(card, section, variant, image) {
  if (!section) return

  activeCards.set(section, card)
  section.classList.add(variant + '-has-image')
  const layerClass = variant + '-background-dom'
  const layers = [...section.getElementsByClassName(layerClass)]
  const current = layers[layers.length - 1]

  if (current?.dataset.image === image) {
    current.classList.add('is-visible')
    return
  }

  // Keep the previous opaque layer underneath while the next one fades in.
  const visible = layers.filter((layer) =>
    layer.classList.contains('is-visible'),
  )
  const base =
    layers.find(
      (layer) =>
        layer.dataset.ready && Number(getComputedStyle(layer).opacity) > 0.01,
    ) ?? visible[0]
  layers.forEach((layer) => {
    if (layer !== base) layer.remove()
  })
  base?.classList.add('is-visible')

  const layer = document.createElement('div')
  layer.className = layerClass
  layer.dataset.image = image
  layer.style.backgroundImage =
    variant === 'opportunity'
      ? `linear-gradient(rgba(7,31,23,.62),rgba(7,31,23,.62)),url(${image})`
      : `url(${image})`
  section.append(layer)

  const settle = () => {
    if (!layer.isConnected || !layer.classList.contains('is-visible')) return
    layer.dataset.ready = 'true'
    base?.remove()
  }
  layer.addEventListener('transitionend', settle, { once: true })
  window.setTimeout(settle, cleanupDelay)
  // The layer needs a frame at opacity zero before the transition starts.
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      if (activeCards.has(section) && layer.isConnected)
        layer.classList.add('is-visible')
    }),
  )
}

export function clearSectionBackground(section, variant) {
  if (!section || !activeCards.has(section)) return

  activeCards.delete(section)
  section.classList.remove(variant + '-has-image')
  const layers = [
    ...section.getElementsByClassName(variant + '-background-dom'),
  ]
  for (const layer of layers) {
    layer.classList.remove('is-visible')
    const removeIfHidden = () => {
      if (!layer.classList.contains('is-visible')) layer.remove()
    }
    layer.addEventListener('transitionend', removeIfHidden, { once: true })
    window.setTimeout(removeIfHidden, cleanupDelay)
  }
}
