// Remembers that the visitor just pressed the language button. The page is rebuilt in the new language,
// so a component can't keep this in its own state. Example: null -> "en" on click -> null once used.
let switchedTo: string | null = null

export const getSwitchedLanguage = () => switchedTo

export const setSwitchedLanguage = (locale: string | null) => {
  switchedTo = locale
}
