import { describe, expect, it } from 'bun:test'
import { Card, Hand, Reader, Suits } from './poker_1'

describe('Reader', () => {
  const reader = new Reader()
  
  it('it should throw error when file not exists.', () => {
    expect(async () => await reader.readFile('./src/poker_2.json')).toThrow('file not exists.')
  })

  it('it should throw error when file not json format.', () => {
    expect(async () => await reader.readFile('./src/poker_1.txt')).toThrow('not_json')
  })

  it('it should throw error when file invalid json input.', () => {
    expect(async () => await reader.readFile('./src/poker_1_invalid_1.json')).toThrow('invalid_json_input')
    expect(async () => await reader.readFile('./src/poker_1_invalid_2.json')).toThrow('invalid_json_input')
  })

  it('it should return 2 players hand object', async () => {
    const result = await reader.readFile('./src/poker_1.json')
    const wantPlayer1Cards: Card[] = [
      new Card(3, Suits.Spade),
      new Card(4, Suits.Spade),
      new Card(5, Suits.Spade),
      new Card(12, Suits.Spade),
      new Card(11, Suits.Spade),
    ]
    const wantPlayer2Cards: Card[] = [
      new Card(3, Suits.Diamond),
      new Card(3, Suits.Spade),
      new Card(3, Suits.Heart),
      new Card(12, Suits.Heart),
      new Card(11, Suits.Club),
    ]
    const wantResult = {
      player1Hand: new Hand(wantPlayer1Cards),
      player2Hand: new Hand(wantPlayer2Cards)
    }
    expect(result).toEqual(wantResult)
  })
})
