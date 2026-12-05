export const rendersNothing = (node: React.ReactNode) =>
  node === undefined || node === null || typeof node === 'boolean' || node === ''
