export function PrimaryButton({
  label = 'Kliknij',
  href = null,
  download = null,
  type = 'button',
  size = 'md',
  variant = 'solid', // 'solid' | 'outline' | 'filter'
  className = '',
  id = '',
  onclick = '',
  target = null,
  dataFilter = null,
  dataActive = null,
} = {}) {
  const sizes = {
    sm: 'px-5 py-2 text-sm',
    md: 'px-7 py-3 text-base',
    lg: 'px-10 py-4 text-lg',
  }

  const variants = {
    solid:
      'bg-primary text-black hover:bg-primary-dark active:scale-95 shadow-lg shadow-primary/20',
    outline:
      'border-2 border-primary text-primary hover:bg-primary hover:text-black active:scale-95',
    filter:
      'border border-slate-300 text-slate-300 font-medium hover:border-primary hover:text-primary data-[active=true]:bg-primary data-[active=true]:text-white data-[active=true]:border-primary',
  }

  const base =
    'inline-flex items-center justify-center gap-2 rounded-full cursor-pointer select-none transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-slate-950 disabled:opacity-50 disabled:cursor-not-allowed'

  // filter varyantı için font-bold değil, font-medium kullan
  const fontWeight = variant === 'filter' ? '' : 'font-bold'

  const classes = `${base} ${sizes[size] || sizes.md} ${variants[variant] || variants.solid} ${fontWeight} ${className}`

  const attrs = [
    id ? `id="${id}"` : '',
    target ? `target="${target}"` : '',
    download ? `download="${download}"` : '',
    onclick ? `onclick="${onclick}"` : '',
    dataFilter ? `data-filter="${dataFilter}"` : '',
    dataActive !== null ? `data-active="${dataActive}"` : '',
  ]
    .filter(Boolean)
    .join(' ')

  if (href) {
    return `<a href="${href}" class="${classes}" ${attrs}>${label}</a>`
  }

  return `<button type="${type}" class="${classes}" ${attrs}>${label}</button>`
}