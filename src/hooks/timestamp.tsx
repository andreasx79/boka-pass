import { Timestamp } from 'firebase/firestore'
import ts from 'typescript'

interface DateObject {
  day: {
    number: string
    name: string
  },
  month: {
    number: string
    name: string
  },
  year: {
    short: string
    long: string
  }
}

function parseDay(day: number) {
  switch (day) {
    case 1:
      return 'Måndag'
    case 2:
      return 'Tisdag'
    case 3:
      return 'Onsdag'
    case 4:
      return 'Torsdag'
    case 5:
      return 'Fredag'
    case 6:
      return 'Lördag'
    default: 
      return 'Söndag'
  }
}

function parseMonth(month: number) {
  switch (month) {
    case 1:
      return 'februari'
    case 2:
      return 'mars'
    case 3:
      return 'april'
    case 4:
      return 'maj'
    case 5:
      return 'juni'
    case 6:
      return 'juli'
    case 7:
      return 'augusti'
    case 8:
      return 'september'
    case 9:
      return 'oktober'
    case 10:
      return 'november'
    case 11:
      return 'december'
    default: 
      return 'januari'
  }
}

export default function useTimestamp(timestamp: Timestamp): DateObject {
  const tsDate = timestamp.toDate()

  return {
    day: {
      number: tsDate.getDate() < 10 
        ? '0' + tsDate.getDate().toString() 
        : tsDate.getDate().toString(),
      name: parseDay(tsDate.getDay())
    },
    month: {
      number: tsDate.getMonth() < 10 
        ? '0' + (tsDate.getMonth() + 1).toString() 
        : (tsDate.getMonth() + 1).toString(),
      name: parseMonth(tsDate.getMonth())
    },
    year: {
      short: tsDate.getFullYear().toString().slice(2),
      long: tsDate.getFullYear().toString()
    }
  }
}
