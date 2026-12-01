import React from 'react'
import userLogo from '../assets/fb-user-profile.jpg'

const FriendCard = ({profilePic,firstname,lastname}) => {

  let link = 'https://i0.wp.com/picjumbo.com/wp-content/uploads/silhouettes-of-hawaiian-palms-at-a-gorgeous-sunset-free-image.jpeg?h=800&quality=80'

  return (
    <div className='h-75 w-45 rounded-xl bg-white overflow-hidden shadow-sm' >
      <div className='h-[60%] w-full' >
        <img className='w-full h-full object-cover' src={link || userLogo} />
      </div>
      <div className='h-[40%] w-full pt-2 flex flex-col items-center gap-1.5' >
        <span className='text-sm font-semibold' >firstname lastname</span>
        <button className="bg-[#0866ff] hover:bg-[#0a54cb] w-[90%] flex items-center justify-center cursor-pointer text-white px-2.5 py-1.5 rounded-md font-medium text-sm" >Confirm</button>
        <button className="bg-gray-200 hover:bg-gray-300 dark:bg-gray-100 dark:hover:bg-gray-200 w-[90%] flex items-center justify-center cursor-pointer text-black px-2.5 py-1.5 rounded-md font-medium text-sm" >Delete</button>
      </div>
    </div>
  )
}

export default FriendCard