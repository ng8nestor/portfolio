export type Essay = {
  id: string
  title: string
  /** One or two sentences shown under the title. */
  summary: string
  /** ISO date, for example '2027-01-15'. */
  published: string
  url: string
}

// TODO: Add essays here as they are published. While this is empty, the section reads "Coming soon".
export const essays: Essay[] = []
