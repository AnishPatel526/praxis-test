export const maxAge: number = 3000;

export function authenticate(token: string): boolean {
  if (!token) return false;
  return token.length > 0;
}
