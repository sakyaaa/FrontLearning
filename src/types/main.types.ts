export interface IBase {
  id: string
  createdAt: Date
  updatedAt: Date
}

export interface IUser extends IBase {
  email: string
  name: string
  imageUrl?: URL
}
