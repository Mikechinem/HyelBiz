export type Product = {
  slug: string
  name: string
  image: string | null
  price: number | null
  currency: string | null
  shortDescription: string | null
  status: 'draft' | 'published'
}
