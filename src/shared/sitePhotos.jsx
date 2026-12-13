const widths = [640, 1100, 1600]
const sizedPhoto = /^(\/media\/v1\/[a-z-]+)-(?:640|1100|1600)\.webp$/

export const homeHeroPhoto = '/media/v1/buildings-1100.webp'

export function photoAtSize(source, width) {
  const match = sizedPhoto.exec(source)
  return match ? `${match[1]}-${width}.webp` : source
}

export function ResponsivePhoto({ source, sizes, alt, ...props }) {
  const sourceSet = sizedPhoto.test(source)
    ? widths
        .map((width) => `${photoAtSize(source, width)} ${width}w`)
        .join(', ')
    : undefined

  return (
    <img
      src={source}
      srcSet={sourceSet}
      sizes={sourceSet ? sizes : undefined}
      alt={alt}
      decoding="async"
      {...props}
    />
  )
}
