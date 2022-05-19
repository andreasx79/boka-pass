import { 
  query as q, 
  where as w,
  orderBy as o,
  limit as l,
  collection,
  FieldPath,
  WhereFilterOp,
  OrderByDirection
} from 'firebase/firestore'
import { useState } from 'react'
import { firestore } from '..'

interface Query {
  type: 'collection' | 'doc'
  path: string
  where?: Where[]
  orderBy?: OrderBy[]
  limit?: number
}

type Where = [
  string | FieldPath,
  WhereFilterOp,
  unknown
]

type OrderBy = [
  string | FieldPath,
  OrderByDirection
]

const asdf: Query = {
  where: [
    ['help', 'in', 'array']
  ],
  orderBy: [
    ['help', 'asc']
  ],
  limit: 5,
  type: 'collection',
  path: ''
}

function parseQuery({ where = [], orderBy = [], limit }: Query): any {
  let args = where.length > 0 ? where.map(i => w(i[0], i[1], i[2]),) : []
  args = [...args, ...orderBy.length > 0 ? orderBy.map(i => o(i[0], i[1]),) : []]
  /*let q = query(
    where.map(i => w(i[0], i[1], i[2]),)
  )*/

  return q(collection(firestore, '/hello'), ...args)  
}


export async function useGetCollection(type?: any, query?: Query) {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [data, setData] = useState({})

  console.log(parseQuery(asdf))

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

