import React, { useContext} from 'react'
import GrandChild from './GrandChild'

const Child = () => {
  return (
    <div><GrandChild/></div>
  )
}

export default Child