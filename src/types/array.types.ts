import type { ITrack } from './music.types'

export const recentlyPlayed: ITrack[] = []
export const topTracks: Readonly<ITrack[]> = []

export type TAudioVisualizerBar = [frequency: number, amplitude: number]
export type TTimeFormat = [minutes: number, seconds: number]

export function formatDuration(duration: number): TTimeFormat {
  const minutes = Math.floor(duration / 60)
  const seconds = duration % 60
  return [minutes, seconds]
}
