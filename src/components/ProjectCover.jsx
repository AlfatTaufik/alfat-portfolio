// Real image when the project has one, otherwise a typographic cover in the site's palette.
// `poster` picks the designed cover where the card shows no title over the image.
export default function ProjectCover({ project, className = '', eager = false, poster = false }) {
  const src = (poster && project.poster) || project.cover
  if (src) {
    return <img className={className} src={src} alt="" loading={eager ? 'eager' : 'lazy'} />
  }
  const word = project.title.split(/[—:]/)[0].trim()
  return (
    <div className={`type-cover ${className}`} aria-hidden="true">
      <span className="type-cover__word">{word}</span>
      <span className="type-cover__tag">{project.tag}</span>
    </div>
  )
}
