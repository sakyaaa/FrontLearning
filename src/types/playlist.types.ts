import type { IBase, IUser } from './main.types'
import type { ITrack } from './music.types'

export interface IPlaylist extends IBase {
  name: string
  description?: string
  imageUrl?: URL
  tracks: ITrack[]
  isPublished: boolean
  owner: IUser
}
