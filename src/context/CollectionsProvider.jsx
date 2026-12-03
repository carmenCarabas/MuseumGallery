import { CollectionsContext } from './CollectionsContext'
import { useLocalStorage } from '../hooks/useLocalStorage'

// every change to the collections goes through this function
// and returns a new array, the old state is never changed
function collectionsReducer(collections, action) {
  switch (action.type) {
    case 'CREATE_COLLECTION':
      return [...collections, { id: action.id, name: action.name, artworks: [] }]

    case 'DELETE_COLLECTION':
      return collections.filter((collection) => collection.id !== action.collectionId)

    case 'ADD_ARTWORK':
      return collections.map((collection) => {
        if (collection.id !== action.collectionId) return collection
        // the same artwork can be only once in a collection
        if (collection.artworks.some((artwork) => artwork.id === action.artwork.id)) {
          return collection
        }
        return { ...collection, artworks: [...collection.artworks, action.artwork] }
      })

    case 'REMOVE_ARTWORK':
      return collections.map((collection) =>
        collection.id === action.collectionId
          ? {
              ...collection,
              artworks: collection.artworks.filter((artwork) => artwork.id !== action.artworkId),
            }
          : collection,
      )

    default:
      throw new Error(`Unknown action: ${action.type}`)
  }
}

function CollectionsProvider({ children }) {
  const [collections, setCollections] = useLocalStorage('museum-collections', [])

  // works like the dispatch from useReducer, but the result is saved in localStorage
  const dispatch = (action) => {
    setCollections((current) => collectionsReducer(current, action))
  }

  return <CollectionsContext value={{ collections, dispatch }}>{children}</CollectionsContext>
}

export default CollectionsProvider