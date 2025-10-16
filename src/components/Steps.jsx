import React, { useState } from 'react'
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import TextareaAutosize from '@mui/material/TextareaAutosize';
import button from '@mui/material/Button';
import { data } from 'react-router-dom';
import { addResumeAPI } from '../server/allAPI';  
import swal from 'sweetalert';


const steps = ['Basic Information', 'Contact Details', 'Education details', 'Work Experience', 'Skills', 'Review & Submit'];


function Steps({resumeData,setResumeData,setIsFinished }) {
console.log(resumeData);
 
  const{personalDetails,educationDetails,workExperience,skills,summary}=resumeData

//to hold data from the input box
  const[userSkills,setUserSkills]=useState("")
  console.log(userSkills);
  
const suggestions =['React','Angular','Node' ,'Express', 'MongoBD']


const addSkill=(skill)=>{
   console.log(skill);


   if(resumeData.skills.includes(skill)){
    alert("skill already exists")
   }
   else{
    setResumeData(data=>({...data,skills:[...data.skills,skill]}))
   }
}

  const [activeStep, setActiveStep] = React.useState(0);
  const [skipped, setSkipped] = React.useState(new Set());

  const isStepOptional = (step) => {
    return step === 1;
  };

  const isStepSkipped = (step) => {
    return skipped.has(step);
  };

  const handleNext = () => {
    let newSkipped = skipped;
    if (isStepSkipped(activeStep)) {
      newSkipped = new Set(newSkipped.values());
      newSkipped.delete(activeStep);
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped(newSkipped);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleSkip = () => {
    if (!isStepOptional(activeStep)) {
      // You probably want to guard against something like this,
      // it should never occur unless someone's actively trying to break something.
      throw new Error("You can't skip a step that isn't optional.");
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped((prevSkipped) => {
      const newSkipped = new Set(prevSkipped.values());
      newSkipped.add(activeStep);
      return newSkipped;
    });
  };

  const handleReset = () => {
    setActiveStep(0);
  };

  const renderStepContent = (step) => {
    switch (step) {

      case 0: return (
        <div>
          <h3>Basic Information</h3>
          <Stack
            direction="column"
            spacing={2}
            sx={{
              justifyContent: "center",
              alignItems: "flex-start",

              marginLeft: 5
            }}
          >
            <TextField onChange={e=>setResumeData({...resumeData,personalDetails:{...resumeData.personalDetails,fullName:e.target.value}})} id="standard-basic" label="Full Name" variant="standard" />
            <TextField onChange={e=>setResumeData({...resumeData,personalDetails:{...resumeData.personalDetails,jobTitle:e.target.value}})} id="standard-basic" label="Job title" variant="standard" />
            <TextField onChange={e=>setResumeData({...resumeData,personalDetails:{...resumeData.personalDetails,location:e.target.value}})} id="standard-basic" label="Location" variant="standard" />

          </Stack>
        </div>
      )

      case 1: return (
        <div>
          <h3>Contact Details</h3>
          <Stack
            direction="column"
            spacing={2}
            sx={{
              justifyContent: "center",
              alignItems: "flex-start",

              marginLeft: 5
            }}
          >
            <TextField onChange={e=>setResumeData({...resumeData,personalDetails:{...resumeData.personalDetails,email:e.target.value}})} id="standard-basic" label="Email" variant="standard" />
            <TextField onChange={e=>setResumeData({...resumeData,personalDetails:{...resumeData.personalDetails,phoneNumber:e.target.value}})} id="standard-basic" label="Phone Number" variant="standard" />
            <TextField onChange={e=>setResumeData({...resumeData,personalDetails:{...resumeData.personalDetails, github:e.target.value}})} id="standard-basic" label="Github Profile Link" variant="standard" />
            <TextField onChange={e=>setResumeData({...resumeData,personalDetails:{...resumeData.personalDetails,linkedIn:e.target.value}})} id="standard-basic" label="LinkedIn Profie Link" variant="standard" />
            <TextField onChange={e=>setResumeData({...resumeData,personalDetails:{...resumeData.personalDetails,portfolio:e.target.value}})} id="standard-basic" label="Portfolio Link" variant="standard" />

          </Stack>
        </div>
      )
      case 2: return (
        <div>
          <h3>Education details</h3>
          <Stack
            direction="column"
            spacing={2}
            sx={{
              justifyContent: "center",
              alignItems: "flex-start",

              marginLeft: 5
            }}
          >
            <TextField onChange={e=>setResumeData({...resumeData,educationDetails:{...resumeData.educationDetails, course:e.target.value}})} id="standard-basic" label="Course Name" variant="standard" />
            <TextField onChange={e=>setResumeData({...resumeData,educationDetails:{...resumeData.educationDetails,  college:e.target.value}})} id="standard-basic" label="College Name" variant="standard" />
            <TextField onChange={e=>setResumeData({...resumeData,educationDetails:{...resumeData.educationDetails, university:e.target.value}})} id="standard-basic" label="University Name" variant="standard" />
            <TextField onChange={e=>setResumeData({...resumeData,educationDetails:{...resumeData.educationDetails,  passout:e.target.value}})} id="standard-basic" label="Year Of Passout" variant="standard" />

          </Stack>
        </div>
      )
      case 3: return (
        <div>
          <h3>Professional Details</h3>
             <Stack
            direction="column"
            spacing={2}
            sx={{
              justifyContent: "center",
              alignItems: "flex-start",

              marginLeft: 5
            }}
          >
            <TextField onChange={e=>setResumeData({...resumeData, workExperience:{...resumeData. workExperience,   jobTitle:e.target.value}})} id="standard-basic" label="Job Or Internship" variant="standard"  />
            <TextField onChange={e=>setResumeData({...resumeData, workExperience:{...resumeData. workExperience, company:e.target.value}})} id="standard-basic" label="Company Name" variant="standard" />
            <TextField onChange={e=>setResumeData({...resumeData, workExperience:{...resumeData. workExperience,  location:e.target.value}})} id="standard-basic" label="Location" variant="standard" />
            <TextField onChange={e=>setResumeData({...resumeData, workExperience:{...resumeData. workExperience, duration:e.target.value}})} id="standard-basic" label="Duration" variant="standard" />

          </Stack>
        </div>
      )
      case 4: return (
        <div>
          <h3>Skills</h3>
                      <TextField onChange={e=>setUserSkills(e.target.value)} id="standard-basic" label="skills" variant="standard" />
 <Button onClick={()=>addSkill(userSkills)} variant="outlined">ADD</Button>

 <Stack
            direction="row"
            spacing={2}
            sx={{
              justifyContent: "center",
              alignItems: "flex-start",

              marginTop:2,
              marginBottom:1
            }}
          >
           {
   suggestions.length>0?
            suggestions.map(item=>(
               <Button onClick={()=>addSkill(item)} variant="outlined">{item}</Button>
            ))
             :"no suggestion"
           }
         
           
          </Stack>

        <Stack   sx={{
              justifyContent: "center",
              alignItems: "flex-start",

              marginTop:2,
              marginBottom:1,
              marginRight:2
            }}>
          
          <Typography variant='h6'>
          Added Skills
             {
            skills.length>0?
             skills.map(item=>(
               <Button variant="outlined">{item}</Button>
            ))
            
            :""
          }
          </Typography>
       
        </Stack>

        </div>
      )
      case 5: return (
        <div>
          <h3>Professional Summary</h3>
              <TextareaAutosize
      aria-label="minimum height"
      minRows={3}
      placeholder="Wite a ahort summary about yourself"
      style={{ width: 450 }}
      onChange={e=>setResumeData({...resumeData,summary :e.target.value})}
      
    />
        </div>
      )
    }
  }

const handleAddResume=async()=>{
  try{
    const response = await addResumeAPI(resumeData)
    console.log(response);
    swal({
  title: "your resume is finished!",
  text: "you can download it now!",
  icon: "success",
  button: "continue!",
});
    setIsFinished(true)
    
  }

  catch(err){
    console.log("ERROR"+err);
    
  }
}



  return (
    <Box sx={{ width: '100%' }}>
      <Stepper activeStep={activeStep}>
        {steps.map((label, index) => {
          const stepProps = {};
          const labelProps = {};
          if (isStepOptional(index)) {
            labelProps.optional = (
              <Typography variant="caption">Optional</Typography>
            );
          }
          if (isStepSkipped(index)) {
            stepProps.completed = false;
          }
          return (
            <Step key={label} {...stepProps}>
              <StepLabel {...labelProps}>{label}</StepLabel>
            </Step>
          );
        })}
      </Stepper>
      {activeStep === steps.length ? (
        <React.Fragment>
          <Typography sx={{ mt: 2, mb: 1 }}>
            All steps completed - you&apos;re finished
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
            <Box sx={{ flex: '1 1 auto' }} />
            <Button onClick={handleReset}>Reset</Button>
          </Box>
        </React.Fragment>
      ) : (
        <React.Fragment>
          <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography>
          <Box>
            {renderStepContent(activeStep)}
          </Box>

          <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
            <Button
              color="inherit"
              disabled={activeStep === 0}
              onClick={handleBack}
              sx={{ mr: 1 }}
            >
              Back
            </Button>
            <Box sx={{ flex: '1 1 auto' }} />
            {isStepOptional(activeStep) && (
              <Button color="inherit" onClick={handleSkip} sx={{ mr: 1 }}>
                Skip
              </Button>
            )}
            
              {activeStep === steps.length - 1 ?
               <Button onClick={handleAddResume}>Finish</Button> : 
               <Button onClick={handleNext}>Next</Button>
               }
       
          </Box>
        </React.Fragment>
      )}
    </Box>
  )
}

export default Steps
