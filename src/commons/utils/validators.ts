export function isServer() {
  return typeof window === 'undefined';
}

export function isString(arg: unknown): arg is string {
  return typeof arg === 'string';
}