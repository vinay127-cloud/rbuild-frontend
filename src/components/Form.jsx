import React from 'react'
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import Steps from './Steps';

import Preview from './Preview';
import { useState } from 'react';
function Form() {
const [isFinished,setIsFinished]=useState(false)
const [resumeId,setResumeId]=useState("")
  const [resumeData,setResumeData]=useState({
    personalDetails: {
      fullName: "",
      jobTitle: "",
      location: "",
      email: "",
      phoneNumber: "",
      github: "",
      linkedIn: "",
      portfolio: "",
    },

    educationDetails: {
      course: "",
      college: "",
      university: "",
      passout: "",

    },
    workExperience: {
      jobTitle: "",
      company: "",
      location: "",
      duration: "",

    },
    skills: [],
    summary: ""


  })



  return (
    <div>
     {
      isFinished? 
      <Stack
  direction="column"
  spacing={2}
  sx={{
    justifyContent: "center",
    alignItems: "center",
  }}
>
 <Box>
          <Preview resumeData={resumeData} setResumeData={setResumeData} resumeId={resumeId} setResumeId={setResumeId} />
        </Box>
</Stack>
      : <Stack
        direction="row"
        spacing={2}
        sx={{
          justifyContent: "space-around",
          alignItems: "center",
          marginTop: 10,
        }}
      >
        <Box>
          <Steps resumeData={resumeData} setResumeData={setResumeData} setIsFinished={setIsFinished}/>
        </Box>

        <Box>
          <Preview resumeData={resumeData} setResumeData={setResumeData}  />
        </Box>

      </Stack>
     }
    </div>
  )
}

export default Form
