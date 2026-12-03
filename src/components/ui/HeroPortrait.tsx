import { profile } from '../../data/profile'

export function HeroPortrait() {
  const { src, srcSet, alt, width, height } = profile.portrait

  return (
    <figure className="hero-portrait">
      <div className="portrait-frame">
        <div className="portrait-media">
          <img
            src={src}
            srcSet={srcSet}
            sizes="(max-width: 740px) 540px, 700px"
            alt={alt}
            width={width}
            height={height}
            fetchPriority="high"
            decoding="async"
          />
        </div>
      </div>
    </figure>
  )
}
