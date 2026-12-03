// Data that is not supplied yet is written as "[ISI: ...]" (PROJECT_CONTEXT §9). Links and buttons
// built from such a value would be broken, so they are only rendered once the value is real.
export function isFilled(value) {
  return typeof value === 'string' && value.trim() !== '' && !value.startsWith('[ISI')
}
