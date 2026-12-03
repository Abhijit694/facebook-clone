import React from 'react'
import FriendCard from './FriendCard'
import { useSelector } from 'react-redux'

const AllFriends = () => {

  const { user } = useSelector(state => state.auth)

  return (
    <div className='bg-green-200'>
      {
        user?.friends?.map((friend) => {
          return (<div>
            {/* here the FriendCard requires some props */}
            <FriendCard />
          </div>)
        })
      }
    </div>
  )
}

export default AllFriends