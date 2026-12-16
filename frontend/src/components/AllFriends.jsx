import React from 'react'
import { useSelector } from 'react-redux'

const AllFriends = () => {

  const { user } = useSelector(state => state.auth)

  return (
    <div className='bg-green-200 h-[calc(100vh-100px)] overflow-y-auto'>
      {
        user?.friends?.length === 0 ? (<div className='w-full h-full flex justify-center items-center text-lg font-semibold'>No Friends</div>)
        : (
          user?.friends?.map((friend) => {
            return (<div>
              <div className='h-75 w-45 rounded-xl bg-white overflow-hidden shadow-sm'>
                <div className='h-[60%] w-full' >
                  <img
                    className='w-full h-full object-cover'
                    src={friend?.profilePicture} />
                </div>
                <div>
                  <span>{friend?.firstname} {friend?.lastname}</span>
                </div>
              </div>
            </div>)
          })
        )
      }
    </div>
  )
}

export default AllFriends