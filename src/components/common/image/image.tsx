import * as LazyLoadImageComponent from 'react-lazy-load-image-component'

const LazyLoadImage = LazyLoadImageComponent.LazyLoadImage as unknown as React.FC<any>
import {ImageProps} from './types'

export const Image = ({...image}: ImageProps) => {
  return (
    <LazyLoadImage
      alt={image.alt}
      height={image.height}
      src={image.src}
      width={image.width}
      effect={image.effect ? 'blur' : undefined}
      placeholderSrc={image.src}
      crossOrigin="anonymous"
      className={image.className}
    />
  )
}
