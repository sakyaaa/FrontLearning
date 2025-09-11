import type { IUser } from './main.types'
import type { IArtist, ITrack } from './music.types'
import type { IPlaylist } from './playlist.types'

export function getFromApi(endpoint: 'tracks', id: string): Promise<ITrack>
export function getFromApi(endpoint: 'artists', id: string): Promise<IArtist>
export function getFromApi(endpoint: 'playlists', id: string): Promise<IPlaylist>
export function getFromApi(endpoint: 'users', id: string): Promise<IUser>

export async function getFromApi(endpoint: string, id: string): Promise<unknown> {
  const res = await fetch(`${import.meta.env.VITE_API_URL}/${endpoint}/${id}`)
  return await res.json()
}
