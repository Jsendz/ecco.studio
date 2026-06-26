export const projectsQuery = `
  *[_type == "project"] | order(year desc) {
    _id,
    title,
    slug,
    year,
    sector,
    featured,
    excerpt,
    coverImage,
    heroImage
  }
`

export const featuredProjectsQuery = `
  *[_type == "project" && featured == true] | order(year desc)[0...6] {
    _id,
    title,
    slug,
    year,
    sector,
    excerpt,
    coverImage
  }
`

export const projectQuery = `
  *[_type == "project" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    year,
    sector,
    scopeOfWork,
    timeline,
    excerpt,
    heroImage,
    coverImage,
    content[] {
      ...,
      _type == "imageBlock" => { ..., image { ..., asset-> } },
      _type == "imageRow" => { ..., images[] { ..., asset-> } }
    }
  }
`

export const relatedProjectsQuery = `
  *[_type == "project" && slug.current != $slug] | order(year desc)[0...4] {
    _id,
    title,
    slug,
    year,
    sector,
    coverImage
  }
`

export const faqsQuery = `
  *[_type == "faq"] | order(order asc) {
    _id,
    question,
    answer
  }
`

export const siteSettingsQuery = `
  *[_type == "siteSettings"][0] {
    title,
    description,
    email,
    phone,
    instagram,
    behance,
    linkedin
  }
`
