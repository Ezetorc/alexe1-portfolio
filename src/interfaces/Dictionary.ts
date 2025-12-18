interface GameDictionary {
  name: string
  description: string
}

export default interface Dictionary {
  sections: {
    home: string
    games: string
    contact: string
    about: string
  }
  games: {
    krypto: GameDictionary
    theNorisProject: GameDictionary
  }
  credits: string
  name: string
  email: string
  info: string
  privacy: string
  aboutMe: string
  aboutInfo1: string
  aboutInfo2: string
}
