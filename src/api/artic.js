// requests go through the proxy from vite.config.js
const API_URL = '/artic-api/api/v1/artworks'
// value of config.iiif_url in the API responses
const IIIF_URL = 'https://www.artic.edu/iiif/2'
const SEARCH_FIELDS = 'id,title,artist_display,date_display,image_id,thumbnail'
const DETAIL_FIELDS =
  'id,title,artist_display,date_display,medium_display,dimensions,description,image_id,thumbnail,is_public_domain'
// the API does not return more than 10,000 search results
const MAX_RESULTS = 10000

export const PAGE_SIZE = 12

async function request(url) {
  const response = await fetch(url)

  if (!response.ok) {
    const error = new Error(`Cererea a eșuat (${response.status})`)
    error.status = response.status
    throw error
  }

  return response.json()
}

// the description comes as HTML, we only keep the text
function toPlainText(html) {
  if (!html) return ''
  return new DOMParser().parseFromString(html, 'text/html').body.textContent.trim()
}

function normaliseArtwork(item) {
  return {
    id: item.id,
    title: item.title ?? '',
    artist: item.artist_display ?? '',
    date: item.date_display ?? '',
    medium: item.medium_display ?? '',
    dimensions: item.dimensions ?? '',
    description: toPlainText(item.description),
    imageId: item.image_id ?? null,
    altText: item.thumbnail?.alt_text ?? '',
    // a tiny blurred version of the image that comes inside the API response
    preview: item.thumbnail?.lqip ?? null,
    isPublicDomain: item.is_public_domain ?? false,
  }
}

export function getImageUrl(imageId) {
  if (!imageId) return null
  return `${IIIF_URL}/${imageId}/full/843,/0/default.jpg`
}

export async function searchArtworks(query, page) {
  const params = new URLSearchParams({
    q: query,
    page,
    limit: PAGE_SIZE,
    fields: SEARCH_FIELDS,
  })
  const data = await request(`${API_URL}/search?${params}`)

  return {
    artworks: data.data.map(normaliseArtwork),
    totalPages: Math.min(data.pagination.total_pages, Math.floor(MAX_RESULTS / PAGE_SIZE)),
  }
}

export async function getArtwork(id) {
  const params = new URLSearchParams({ fields: DETAIL_FIELDS })
  const data = await request(`${API_URL}/${id}?${params}`)

  return normaliseArtwork(data.data)
}