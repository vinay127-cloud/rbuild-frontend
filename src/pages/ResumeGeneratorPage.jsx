import React from 'react'
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import FormatListBulletedAddIcon from '@mui/icons-material/FormatListBulletedAdd';
import DownloadForOfflineIcon from '@mui/icons-material/DownloadForOffline';
import './ResumePage.css'
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';  
function ResumeGeneratorPage() {
  return (
    <div>
      <section>
        <Stack
  direction="row"
  spacing={2}
  sx={{
    justifyContent: "center",
    alignItems: "center",
    margin:10
  }}
>
  <h2>Create a job winning resume in minutes</h2>
</Stack>


<Stack
  direction="row"
  spacing={2}
  sx={{
    justifyContent: "space-around",
    alignItems: "center",
    marginBottom:10
  }}
>

  <Stack id="box"
  direction="column"
  spacing={2}
  sx={{
    justifyContent: "center",
    alignItems: "center",
    marginTop:10,
    marginBottom:10
  }}
><br />
    <FormatListBulletedAddIcon/>
    <h3 id="h3">Add Your Information</h3>
    <h3>Step1</h3>
    <br />
</Stack>
 

 
<Stack id="box"
  direction="column"
  spacing={2}
  sx={{
    justifyContent: "center",
    alignItems: "center",
  }}
><br />
        <DownloadForOfflineIcon/>
 <h3 id='h3'>Download Your Resume</h3>
  <h3>Step2</h3> 
  <br />
</Stack>


    
</Stack>



<Stack
  direction="row"
  spacing={2}
  sx={{
    justifyContent: "center",
    alignItems: "center",
    margin:10
  }}

>
  <Link to="/form" >  <Button color="primary" variant="contained">Lets Start</Button>
</Link>
</Stack>
      </section>
    </div>
  )
}

export default ResumeGeneratorPage
