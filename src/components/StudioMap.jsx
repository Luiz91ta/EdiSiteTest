import { studioMapEmbedUrl } from '../data/media'
import { useTranslation } from 'react-i18next'

export default function StudioMap({
  className = '',
  title,
}) {
  const { t } = useTranslation()
  return (
    <div className={`studio-map ${className}`.trim()}>
      <iframe
        className="studio-map__frame"
        title={title || t('common.mapTitle')}
        src={studioMapEmbedUrl}
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  )
}
