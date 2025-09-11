import type { IBase, IUser } from './main.types'

export interface IArtist extends IBase {
  name: string
  imageUrl?: URL
  account: IUser
}

export interface ITrack extends IBase {
  name: string
  duration: number
  imageUrl?: URL
  isPublished: boolean
  artist: IArtist
}
