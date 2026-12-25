import api from "./axios.js"


export const sendFriendRequest = async (receiverId) => {
    const { data } = await api.post(`/request/${receiverId}`)
    return data
}

export const acceptFriendRequest = async (senderId) => {
    const { data } = await api.put(`/accept/${senderId}`)
    return data
}

export const deleteFriendRequest = async (senderId) => {
    const { data } = await api.delete(`/request/received/${senderId}`)
    return data
}

export const cancelFriendRequest = async (receiverId) => {
    const { data } = await api.delete(`/request/sent/${receiverId}`)
    return data
}

export const getAllFriendRequests = async (page = 1, limit = 10) => {
    const { data } = await api.get(`/requests/received?page=${page}&limit=${limit}`)
    return data     // Returns { success,friendRequests,totalPages,totalReceivedRequests,hasmore,currentPage,itemsPerPage,message }
}

export const getAllSentRequests = async (page = 1, limit = 10) => {
    const { data } = await api.get(`/requests/sent?page=${page}&limit=${limit}`)
    return data     // Returns { success,friendRequests,totalPages,totalReceivedRequests,hasmore,currentPage,itemsPerPage,message }
}

export const getAllFriends = async (page = 1, limit = 10) => {
    const { data } = await api.get(`/friends?page=${page}&limit=${limit}`)
    return data     // Returns { success,friendRequests,totalPages,totalReceivedRequests,hasmore,currentPage,itemsPerPage,message }
}