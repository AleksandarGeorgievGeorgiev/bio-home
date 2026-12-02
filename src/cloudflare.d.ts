// Минимални типове за Cloudflare runtime-а, които ползваме в /api/quote.
// Пълните workers-types не се включват, защото се бият с DOM типовете в браузърните скриптове.

interface EmailAddress {
  name: string;
  email: string;
}

interface SendEmail {
  send(message: {
    from: string | EmailAddress;
    to: string | EmailAddress | (string | EmailAddress)[];
    subject: string;
    replyTo?: string | EmailAddress;
    text?: string;
    html?: string;
  }): Promise<{ messageId: string }>;
}

declare module "cloudflare:workers" {
  export const env: Cloudflare.Env;
}
