import baseUrl from "./baseurl"
import commonApi from "./commonApi"


// addResumeAPI - POST
export const addResumeAPI=async(resume)=>{
    return await commonApi('POST',`${baseUrl}/resumes`,resume)
}

// editResumeAPI -PUT
export const editResumeAPI=async(id,resume)=>{
    return await commonApi('PUT',`${baseUrl}/resumes/${id}`,resume)
}


//  addDownloadHistoryAPI - POST
export const addDownloadHistoryAPI=async(resume)=>{
    return await commonApi('POST',`${baseUrl}/history`,resume)
}


//  getHistoryAPI - POST
export const getHistoryAPI=async()=>{
    return await commonApi('GET',`${baseUrl}/history`,{})
}
//  deleteHistoryAPI - POST
export const deleteHistoryAPI=async(id)=>{
    return await commonApi('DELETE',`${baseUrl}/history/${id}`,{})
}

// getResumeAPI
export const getResumeAPI=async(id)=>{
    return await commonApi("GET",`${baseUrl}/resumes/${id}`,{})
}
