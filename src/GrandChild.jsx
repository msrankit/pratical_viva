import React from 'react'
import { useContext } from 'react'
import { userContext } from './App'

const GrandChild = () => {
    const user = useContext(userContext)
  return (
    <div>{user.name}</div>
  )
}

export default GrandChild