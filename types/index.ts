export interface SanityImage {
  _type: 'image'
  asset: { _ref: string; _type: 'reference' }
  hotspot?: { x: number; y: number; width: number; height: number }
}

export interface Project {
  _id: string
  title: string
  slug: { current: string }
  year: number
  sector: string
  scopeOfWork: string
  timeline: string
  featured: boolean
  heroImage: SanityImage
  coverImage: SanityImage
  excerpt: string
  content: ContentBlock[]
}

export type ContentBlock =
  | { _type: 'block'; _key: string; children: PortableTextChild[]; style: string; markDefs: unknown[] }
  | { _type: 'imageBlock'; _key: string; image: SanityImage; caption?: string; label?: string }
  | { _type: 'imageRow'; _key: string; images: SanityImage[]; label?: string }
  | { _type: 'textBlock'; _key: string; label?: string; heading?: string; body?: string }

export interface PortableTextChild {
  _key: string
  _type: string
  text: string
  marks: string[]
}

export interface FAQ {
  _id: string
  question: string
  answer: string
  order: number
}

export interface SiteSettings {
  _id: string
  title: string
  description: string
  email: string
  phone: string
  instagram: string
  behance: string
  linkedin: string
}
