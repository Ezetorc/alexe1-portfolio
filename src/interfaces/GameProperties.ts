import { GameIdentifier } from "../types/GameIdentifier"

export default interface GameProperties {
  links: {
    playstore?: string
    itchio?: string
    privacy?: string
    gamejolt?: string
  }
  identifier: GameIdentifier
  privacyText?: string
}
