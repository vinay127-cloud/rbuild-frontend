import React from 'react'
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import { Typography } from '@mui/material';
import Divider from '@mui/material/Divider';

import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import DownloadForOfflineIcon from '@mui/icons-material/DownloadForOffline';
import HistoryIcon from '@mui/icons-material/History';
import { Link } from 'react-router-dom';
import Tooltip from '@mui/material/Tooltip';
import Edit from './Edit';
import PhoneAndroidIcon from '@mui/icons-material/PhoneAndroid';
import EmailIcon from '@mui/icons-material/Email';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import html2canvas from 'html2canvas'
import { jsPDF } from "jspdf";
import { addHistoryAPI } from '../server/allAPI';
function Preview({resumeData,setResumeData,resumeId,setResumeId}) {

  
console.log(resumeData);
  console.log(resumeId);

  const{personalDetails,educationDetails,workExperience,skills,summary}=resumeData
  //pdf download

const handleDownload=async()=>{
  //1 get an element
  const input=document.getElementById("result")
  console.log(input);
  //2 convert as canvas

  const canvas= await html2canvas(input,{scale:2})
  console.log(canvas);// it returns a promise thats why here we use async await

  // 3 convert canvas into imageURL

  const imgUrl = canvas.toDataURL('image/png')
console.log(imgUrl);

// 4 generate pdf

const pdf = new jsPDF('p','mm','a4')
const pdfWidth= pdf.internal.pageSize.getWidth()
const pdfHeight=(canvas.height*pdfWidth)/canvas.width

// image to pdf

pdf.addImage(imgUrl,'PNG',0,0,pdfWidth,pdfHeight)
pdf.save('resume.pdf')

const current= new Date()
console.log(current);

const formattedDateTime = `${current.toLocaleDateString()} ,${current.toLocaleTimeString()}`
console.log(formattedDateTime);


try{
  const response = await addHistoryAPI({...resumeData,formattedDateTime,imgUrl})
  console.log(response);
  setResumeId(response?.data?.id)
  console.log(resumeId);
  
  
}
catch(err){
 console.log("error"+err);
 
}


}
  return (
<div>
<Box>

  <Stack
  direction="row"
  spacing={2}
  sx={{
    justifyContent: "center",
    alignItems: "center",
    marginTop:10
  }}
>
     <Tooltip title="download" arrow>
        <Button onClick={handleDownload}><DownloadForOfflineIcon/></Button>
    </Tooltip>

<Edit resumeId={resumeId} resumeData={resumeData} setResumeData={setResumeData}  />



<Link to={'/history'} >
 <Tooltip title="history" arrow>
        <Button><HistoryIcon/></Button>
    </Tooltip>
</Link>
</Stack>



</Box>




     <Box
      sx={{
        display: 'flex',
        flexWrap: 'wrap',
        '& > :not(style)': {
          m: 1,
          width: 500,
          height: 'auto',
          marginBottom:20
        },
      }}
    >
    
      <Paper id="result" elevation={8} >
<Typography variant='h4' margin={4} align='center'>{personalDetails.fullName==""?"Full Name":personalDetails.fullName}</Typography>
<Divider/>
<Typography variant='body' color='blue' margin={2} align='center' display={'flex'} justifyContent={'space-evenly'} >{personalDetails.jobTitle==""?"Title":personalDetails.jobTitle}</Typography>
<Divider/>
<Typography variant='body' color='blue' margin={2}  align='center' display={'flex'} justifyContent={'space-evenly'}  >{personalDetails.phoneNumber==""?<PhoneAndroidIcon/>:personalDetails.phoneNumber} | {personalDetails.email==""?<EmailIcon/>:personalDetails.email} | {personalDetails.location==""?<LocationOnIcon/>:personalDetails.loacation}</Typography>


<Typography variant='body' margin={2} align='center'  display={'flex'} justifyContent={'space-evenly'}   ><Link href={"#"} target='_blank'>{personalDetails.github==""?<GitHubIcon/>:personalDetails.github}</Link>
<Link href={"#"} target='_blank'>{personalDetails.portfolio==""?"portfolio":personalDetails.portfolio}</Link>
<Link href={"#"} target='_blank'>  {personalDetails.linkedIn==""?<LinkedInIcon/>:personalDetails.linkedIn}  </Link>



</Typography>

<Divider>Summary</Divider>
<Typography variant='h6' margin={2} width={450} align='center'>{summary==""?<p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Vel deleniti nisi beatae obcaecati amet deserunt voluptas explicabo optio nihil quam. Libero aliquam modi quasi ratione, aperiam adipisci molestias placeat sapiente?</p>:summary}</Typography>
<Divider>Education</Divider>
<Typography variant='body' align='center' display={'flex'} justifyContent={'space-evenly'} margin={'20'}>
{educationDetails.course==""?"Title":educationDetails.course}
<br />
{educationDetails.college==""?"College Name":educationDetails.college} | {educationDetails.university==""?"University":educationDetails.university} | {educationDetails.passout==""?"Passout":educationDetails.passout}
<br />
</Typography>
<Divider>Proffessional Experience</Divider>
<Typography variant='body' align='center' display={'flex'} justifyContent={'space-evenly'} margin={'20'}>
{workExperience.jobTitle==""?"Job Title":workExperience.jobTitle}
<br />
{workExperience.company==""?"Company":workExperience.company} | {workExperience.location==""?"Locaton":workExperience.location} | {workExperience.duration==""?"Duration":workExperience.duration}
<br />
</Typography>
<Divider>Skilss</Divider>

           <Stack
            direction="row"
            spacing={2}
            sx={{
              justifyContent: "center",
              alignItems: "flex-start",

            }}
          >
              {
            skills.length>0?
             skills.map(item=>(
               <Button variant="outlined">{item}</Button>
            ))
            
            :"Not added"
          }
         

          </Stack>

          <br />






      </Paper>
    </Box>

</div>
     
  )
}

export default Preview
