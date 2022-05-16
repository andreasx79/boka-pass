import { useState } from 'react'
import { Type } from 'typescript'

interface Query {
  where?: Where[]
  orderBy?: OrderBy[]
  limit?: number
}

type Where = [
  string | number | boolean,
  '<' | '<=' | '==' | '>' | '>='  | '!=' 
    | 'array-contains' | 'array-contains-any'
    | 'in' | 'not-in',
  string | number
]

type OrderBy = [
  string | number,
  'asc' | 'desc'
]


const asdf: Query = {
  where: [
    ['help', 'in', 'array']
  ],
  orderBy: [
    ['help', 'asc']
  ],
  limit: 5
}

function parseQuery({ where, orderBy, limit }: Query) {
  return 
}


export async function useGetCollection(type: Type) {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [data, setData] = useState({})

  setLoading(true)

  return console.log([loading, error, data])
}

export async function useGetDocument() {
  return (
    <></>
  )
}

export async function useSetDocument() {
  return (
    <></>
  )
}

export async function useAddDocument() {
  return (
    <></>
  )
}

export async function useUpdateDocument() {
  return (
    <></>
  )
}

export async function useDeleteDocument() {
  return (
    <></>
  )
}

