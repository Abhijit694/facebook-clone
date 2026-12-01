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
    <div className=' h-screen w-full bg-[#f2f4f7]' >

      {/* Friends page Sidebar */}
      <div className='fixed top-30 left-0 w-70 h-50 p-5 bg-white rounded-md'>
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
      <div className='pt-20 ml-80 w-200' >
        <Outlet/>
      </div>
    </div>
  )
}

export default Friends