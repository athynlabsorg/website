/** Links that leave the site (the booking page, LinkedIn) open in a new tab without handing over window.opener. */
export function linkProps(href: string): { target?: "_blank"; rel?: string } {
  return /^https?:\/\//.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {};
}
