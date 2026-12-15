import { cn } from '@/lib/utils'

// The border turns amber with a hard shadow while typing, and red when the field has an error.
// inset-shadow-fill paints over the color that browsers give to fields they can fill in for you.
// Example: without it, name and email can turn green or blue while the message stays dark.
const INPUT_CLASSNAME =
  'min-h-11 w-full border-2 border-border bg-card px-3 py-2.5 text-sm text-foreground inset-shadow-fill outline-none focus:border-primary focus:shadow-pixel focus:shadow-primary aria-invalid:border-destructive'

type FormFieldProps = {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  type?: 'text' | 'email' | 'tel'
  required?: boolean
  multiline?: boolean
  error?: string
}

export default function FormField({
  id,
  label,
  value,
  onChange,
  type = 'text',
  required = false,
  multiline = false,
  error = '',
}: FormFieldProps) {
  const errorId = `${id}-error`
  const inputProps = {
    id,
    required,
    value,
    className: INPUT_CLASSNAME,
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? errorId : undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(e.target.value),
  }
  return (
    <div className={cn('flex flex-col gap-2', multiline && 'col-span-full')}>
      <label className="text-sm font-bold text-foreground" htmlFor={id}>
        {label}
        {required && '*'}
      </label>
      {multiline ? <textarea rows={5} {...inputProps} /> : <input type={type} {...inputProps} />}
      {error && (
        <p id={errorId} className="text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}
