import type { ITrack } from './music.types'

// Player functions
export const play = (track: ITrack): void => {
  console.log('playing', track)
}

export const resume = (): void => {
  console.log('resuming')
}

export const pause = (): void => {
  console.log('paused')
}

export const setVolume = (volume: number): void => {
  if (volume < 0 || volume > 100) {
    throw new Error('Громкость должна быть между 0 и 100')
  }

  console.log('setting volume', volume)
}

export const setRepeatMode = (mode: 'off' | 'one' | 'all'): void => {
  console.log('setting repeat mode', mode)
}

export const setShuffleMode = (mode: boolean): void => {
  console.log('setting shuffle mode', mode)
}

// Queue functions
export const addToQueue = (track: ITrack): void => {
  console.log('adding to queue', track)
}

export const removeFromQueue = (track: ITrack): void => {
  console.log('removing from queue', track)
}

export const clearQueue = (): void => {
  console.log('clearing queue')
}
