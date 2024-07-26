import {LazyLoadImage} from 'react-lazy-load-image-component'
import {ImageProps} from './types'

const CustomLoader = ({src}: {src: string}) => <img src={src} alt="Loading..." style={{filter: 'blur(20px)'}} />

export const Image = ({...image}: ImageProps) => {
  return (
    <LazyLoadImage
      alt={image.alt}
      height={image.height}
      src={image.src}
      width={image.width}
      effect={image.effect ? 'blur' : undefined}
      placeholder={<CustomLoader src={image.src} />}
      crossOrigin="anonymous"
      className={image.className}
    />
  )
}
