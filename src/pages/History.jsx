import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import { deleteHistoryAPI, getHistoryAPI } from '../server/allAPI'
import { Paper, Stack } from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete';
function History() {

  const [resume, setResume] = useState([])

const deleteHistory= async(id)=>{
  const response = await deleteHistoryAPI(id)
  console.log(response);

  getHistory()
  
}

  const getHistory = async () => {
    try {
      const response = await getHistoryAPI()
      console.log(response);
      setResume(response.data)
    }

    catch (err) {
      console.log(err);


    }
  }

  useEffect(() => {
    getHistory()
  }, [])



  return (
    <div>
      <Stack
  direction="column"
  spacing={2}
  sx={{
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 10
  }}
>
<h1>Resume Details</h1>
{resume.length>0
?
resume.map((item)=>(
  <div>
    <Stack
  direction="row"
  spacing={2}
  sx={{
    justifyContent: "center",
    alignItems: "center",
  }}
  
>
  <button onClick={()=>deleteHistory(item.id)}> <DeleteIcon /> </button>
  <Paper>

 <img src={item.imgUrl} width={300} height={400} alt="" />
  </Paper>
 
</Stack>
  </div>
))
:"no historyy"}
</Stack>
    </div>
  )
}

export default History
