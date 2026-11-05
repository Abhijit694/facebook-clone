import React, { useEffect, useState } from 'react'
import { IoIosArrowForward } from "react-icons/io";
import { Outlet, useLocation, useNavigate } from 'react-router-dom';

const Friends = () => {

  const location = useLocation()
  const navigate = useNavigate()

  // Determine active icon based on current route
  const getSelectedOptionFromRoute = (pathname) => {
    if(pathname === "/friends/list") return "allFriends"
    if(pathname === "/friends/requests") return "friendRequests"
    if(pathname === "/friends/sent-requests") return "sentRequests"
    return "allFriends"  // default value
  }

  const [selectedOption, setSelectedOption] = useState(getSelectedOptionFromRoute(location.pathname))


  useEffect(() => {
    setSelectedOption(getSelectedOptionFromRoute(location.pathname))
  },[location.pathname])

  return (
    <div className='mt-14 w-full bg-white' >

      {/* Friends page Sidebar */}
      <div className='fixed top-20 left-0 w-70 h-50 p-5 bg-white rounded-md'>
        <div
          className={`${selectedOption === "allFriends" ? "bg-gray-200" : ""} h-12 flex justify-between items-center cursor-pointer hover:bg-gray-100 rounded-lg px-4`}
          onClick={() => navigate("/friends/list")}
        >
          <span>All friends</span>
          <IoIosArrowForward/>
        </div>
        <div
          className={`${selectedOption === "friendRequests" ? "bg-gray-200" : ""} h-12 flex justify-between items-center cursor-pointer hover:bg-gray-100 rounded-lg px-4`}
          onClick={() => navigate("/friends/requests")}
        >
          <span>Friend requests</span>
          <IoIosArrowForward/>
        </div>
        <div
          className={`${selectedOption === "sentRequests" ? "bg-gray-200" : ""} h-12 flex justify-between items-center cursor-pointer hover:bg-gray-100 rounded-lg px-4`}
          onClick={() => navigate("/friends/sent-requests")}
        >
          <span>Sent requests</span>
          <IoIosArrowForward/>
        </div>
      </div>

      {/* content */}
      <div className='ml-80 mt-20 w-200 bg-green-400' >
        <Outlet/>
      </div>
    </div>
  )
}

export default Friends