/** Części adresu e-mail. Trzymane osobno, żeby pełny adres nie trafił do HTML. */
export interface EmailParts {
  user: string;
  domain: string;
  tld: string;
}

/** Składa adres z części. Wywoływane dopiero w przeglądarce. */
export function buildEmail({ user, domain, tld }: EmailParts): string {
  if (![user, domain, tld].every((part) => /^[a-z0-9.-]+$/i.test(part))) {
    throw new Error("Nieprawidłowa część adresu e-mail");
  }
  return `${user}@${domain}.${tld}`;
}
