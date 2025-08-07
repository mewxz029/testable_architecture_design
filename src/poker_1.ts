export enum Suits {
  Spade,
  Diamond,
  Heart,
  Club
}

export class Card {
  constructor(public number: number, public suits: Suits) {}
}

export class Hand {
  constructor(public cards: Card[]) {}
}

export class Reader {
  async readFile(filePath: string) {
    const file = Bun.file(filePath)
    const isFileExists = await file.exists()
    console.log('isFileExists', isFileExists)
    if (!isFileExists) {
      throw new Error('file not exists.')
    }
    console.log(file.type)
    if (!file.type.includes('application/json')) {
      throw new Error('not_json')
    }
    const parsed = await file.json()

    if (!parsed?.player1 || !Array.isArray(parsed.player1) || !parsed?.player2 || !Array.isArray(parsed.player2)) {
      throw new Error('invalid_json_input')
    }

    const player1Cards: Card[] = []
    const player2Cards: Card[] = []

    for (let i = 0; i < parsed.player1.length; i++) {
      const curr = parsed.player1[i]
      const mappedSuits = this.mapSuits(curr.suits)
      if (typeof curr.number !== 'number') {
        throw new Error('invalid_json_input')
      }
      const card = new Card(curr.number, mappedSuits)
      player1Cards.push(card)
    }

    for (let i = 0; i < parsed.player2.length; i++) {
      const curr = parsed.player2[i]
      const mappedSuits = this.mapSuits(curr.suits)
      if (typeof curr.number !== 'number') {
        throw new Error('invalid_json_input')
      }
      const card = new Card(curr.number, mappedSuits)
      player2Cards.push(card)
    }

    const player1Hand = new Hand(player1Cards)
    const player2Hand = new Hand(player2Cards)
    
    return { player1Hand, player2Hand }
  }

  mapSuits(suits: string) {
    switch (suits) {
      case 'spade':
        return Suits.Spade
      case 'heart':
        return Suits.Heart
      case 'club':
        return Suits.Club
      case 'diamond':
        return Suits.Diamond
      default:
        throw new Error('invalid_json_input')
    }
  }
}
