import { CheckCircle2 } from 'lucide-react'
import { toast } from 'react-toastify'

function FormSuccessToast({ message }) {
  return (
    <div className="form-toast">
      <span className="form-toast__icon" aria-hidden="true"><CheckCircle2 /></span>
      <span className="form-toast__copy">
        <small>{message.eyebrow}</small>
        <strong>{message.title}</strong>
        <span>{message.description}</span>
      </span>
    </div>
  )
}

export function notifyFormSuccess(type, t) {
  const message = t(`forms.success.${type}`, { returnObjects: true })
  toast(<FormSuccessToast message={message} />, {
    ariaLabel: message.title,
    icon: false,
  })
}
