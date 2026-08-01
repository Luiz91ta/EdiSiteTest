import { useState } from 'react'
import { siteMedia } from '../data/media'

export default function NewsImage({ item, className = '', eager = false }) {
  const [source, setSource] = useState(item.image || siteMedia.news.defaultImage)

  return (
    <img
      className={className}
      src={source}
      alt={item.imageAlt || item.title}
      loading={eager ? 'eager' : 'lazy'}
      onError={() => {
        if (source !== siteMedia.news.defaultImage) setSource(siteMedia.news.defaultImage)
      }}
    />
  )
}
