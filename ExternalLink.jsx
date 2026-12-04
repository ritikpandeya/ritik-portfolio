import { ArrowUpRight } from 'lucide-react'

// Opens in a new tab safely.
export default function ExternalLink({ href, children, className = 'link', icon = true, ...rest }) {
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
      {icon && <ArrowUpRight size={15} aria-hidden="true" />}
    </a>
  )
}
