import axios from "axios"
import { useCallback, useEffect, useState } from "react"


/*
 * usePagination - A reusable hook for pagination
 * 
 * @param {string} apiUrl - The URL to fetch data from (e.g., '/api/friends')
 * @param {number} itemsPerPage - How many items to show per page (default: 10)
 * 
 * @returns {object} - Contains data, loading state, and navigation functions
 */
const usePagination = (apiUrl, itemsPerPage = 10) => {
    // STATE VARIABLES (Things the hook remembers)
  
  // 1. The actual data from backend (array of friends/posts/etc)
  const [data, setData] =  useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)
  const [totalItems, setTotalItems] = useState(0)

  // FUNCTION TO FETCH DATA FROM BACKEND
  
  /*
   * fetchData - Calls the API and updates all the state
   * @param {number} page - Which page to fetch
   */

  const fetchData = useCallback( async (page) => {
      try {
        setLoading(true)
        // clear any previous errors
        setError(null)

        const response = await axios.get(apiUrl,{
            params: {
                page: page,
                limit: itemsPerPage
            },
            withCredentials: true
        })
        console.log("usePagination request called")

        if(response.data.success){
            console.log("usePagination success request")
            setData(response.data.data)
            setHasMore(response.data.hasMore)
            setTotalItems(response.data.totalItems)
            setCurrentPage(response.data.currentPage)
        } else {
            // If backend says success: false, throw an error
            console.log("usePagination error encountered")
            throw new Error(response.data.message || "Failed to fetch")
        }
      } catch (err) {
        // If anything goes wrong, save the error message
        setError(err.response?.data?.message || err.message || "Failed to fetch data")
        console.log("usePagination error catch block excuted")
      } finally {
        setLoading(false)
        console.log("usePagination setloading false")
      }
    },[apiUrl,itemsPerPage]);       // Recreates the function if these changes

    // AUTOMATICALLY FETCH WHEN PAGE CHANGES
  
  /**
   * useEffect - Runs automatically when dependencies change
   * Think of it like: "Whenever currentPage changes, call fetchData"
   */

  useEffect(() => {
    fetchData(currentPage)
    console.log("usePagination 1st call")
  },[fetchData,currentPage])
  // ↑ This array means: "Run this effect when fetchData or currentPage changes"

  // NAVIGATION FUNCTIONS (What user clicks)
  
  // goToPage - Go to a specific page number
  const goToPage = (page) => {
    if(page >= 1){
        setCurrentPage(page)    // this triggers use effect above
    }
  }

  // nextPage - Go to the next page
  const nextPage = () => {
    if(hasMore){
        setCurrentPage(prev => prev + 1)
    }
  }

  // prevPage - Go to the previous page
  const prevPage = () => {
    if(currentPage > 1){
        setCurrentPage(prev => prev - 1)
    }
  }

  // refresh - reload current page (useful after creating/deleting the items)
  const refresh = () => {
    setData([])         // clear old data
    setHasMore(true)    //reset hasMore
    if(currentPage === 1){
        fetchData(1)        // if currentPage === 1 then useEffect won't re-run so force refetch
    } else {
        setCurrentPage(1)   // reset to page 1
    }
    console.log("usePagination refresh")
  }

  // return everything the component needs
  return {
    data,
    loading,
    error,
    currentPage,
    hasMore,
    totalItems,
    goToPage,
    nextPage,
    prevPage,
    refresh
  }
   
}


export default usePagination;