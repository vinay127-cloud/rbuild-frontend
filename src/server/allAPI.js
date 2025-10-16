import commonAPI from "./commonAPI";    
import { serverURL } from "./serverURL";

// add resume to the server-POST-reqBody ----its called by steps component

export const addResumeAPI = async(resumeData)=>{
    return await commonAPI('POST',`${serverURL}/resumes`,resumeData)

    
}

// add resume to the server-POST-reqBody ----its called by preview component

export const addHistoryAPI= async(resumeData)=>{
    return await commonAPI('POST',`${serverURL}/history`,resumeData)

    
}
// get resume to the server-GET- ----its called by history component

export const getHistoryAPI= async()=>{
    return await commonAPI('GET',`${serverURL}/history`,{})

    
}

// delete resume to the server-DELETE- ----its called by history component

export const deleteHistoryAPI= async(id)=>{
    return await commonAPI('DELETE',`${serverURL}/history/${id}`,{})

    
}


// get a particular resume to the server-GET (/history- ----its called by history component

export const getAResumeHistoryAPI= async(id)=>{
    return await commonAPI('GET',`${serverURL}/history/${id}`,{})

    
}
