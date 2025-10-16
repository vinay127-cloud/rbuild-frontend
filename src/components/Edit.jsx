import React, { useEffect, useState } from 'react'
import Button from '@mui/material/Button';
import EditDocumentIcon from '@mui/icons-material/EditDocument';
import Tooltip from '@mui/material/Tooltip';
import Box from '@mui/material/Box';

import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';

import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import TextareaAutosize from '@mui/material/TextareaAutosize';
import { getAResumeHistoryAPI } from '../server/allAPI';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  maxHeight: '80vh',
  overflowY: 'auto',
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};
function Edit({ resumeId, resumeData, setResumeData }) {
  console.log(resumeId);
  console.log(resumeData);

  const [resumeHistory, setResumeHistory] = useState({})
  const { personalDetails, educationDetails, workExperience, skills, summary } = resumeData
 
 
  const[userSkills,setUserSkills]=useState("")
  console.log(userSkills);
  
  const suggestions =['React','Angular','Node' ,'Express', 'MongoBD']

  const addSkill=(skill)=>{
   console.log(skill);


   if(resumeHistory.skills.includes(skill)){
    alert("skill already exists")
   }
   else{
    setResumeHistory({...resumeHistory,skills:[...resumeHistory.skills,skill]})
   }
}
  
  
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const getAResume = async () => {
    const response = await getAResumeHistoryAPI(resumeId)
    console.log(response);
    setResumeHistory(response?.data)
  }
  useEffect(() => {
    getAResume(resumeId)
  }, [resumeId])

  return (
    <div>
      <Tooltip title="edit" arrow>
        <Button onClick={handleOpen}><EditDocumentIcon /></Button>
      </Tooltip>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Edit the desired parts
          </Typography>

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
              <TextField onChange={e => setResumeHistory({ ...resumeHistory, personalDetails: { ...resumeHistory.personalDetails, fullName: e.target.value } })} id="standard-basic" label="Full Name" variant="standard" value={resumeHistory?.personalDetails?.fullName} />
              <TextField onChange={e => setResumeHistory({ ...resumeHistory, personalDetails: { ...resumeHistory.personalDetails, jobTitle: e.target.value } })} id="standard-basic" label="Job title" variant="standard" value={resumeHistory?.personalDetails?.jobTitle} />
              <TextField onChange={e => setResumeHistory({ ...resumeHistory, personalDetails: { ...resumeHistory.personalDetails, location: e.target.value } })} id="standard-basic" label="Location" variant="standard" value={resumeHistory?.personalDetails?.location} />

            </Stack>
          </div>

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
              <TextField onChange={e => setResumeHistory({ ...resumeHistory, personalDetails: { ...resumeHistory.personalDetails, email: e.target.value } })} id="standard-basic" label="Email" variant="standard" value={resumeHistory?.personalDetails?.email} />
              <TextField onChange={e => setResumeHistory({ ...resumeHistory, personalDetails: { ...resumeHistory.personalDetails, phoneNumber: e.target.value } })} id="standard-basic" label="Phone Number" variant="standard" value={resumeHistory?.personalDetails?.phoneNumber} />
              <TextField onChange={e => setResumeHistory({ ...resumeHistory, personalDetails: { ...resumeHistory.personalDetails, github: e.target.value } })} id="standard-basic" label="Github Profile Link" variant="standard" value={resumeHistory?.personalDetails?.github} />
              <TextField onChange={e => setResumeHistory({ ...resumeHistory, personalDetails: { ...resumeHistory.personalDetails, linkedIn: e.target.value } })} id="standard-basic" label="LinkedIn Profie Link" variant="standard" value={resumeHistory?.personalDetails?.linkedIn} />
              <TextField onChange={e => setResumeHistory({ ...resumeHistory, personalDetails: { ...resumeHistory.personalDetails, portfolio: e.target.value } })} id="standard-basic" label="Portfolio Link" variant="standard" value={resumeHistory?.personalDetails?.portfolio} />

            </Stack>
          </div>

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
              <TextField onChange={e => setResumeHistory({ ...resumeHistory, educationDetails: { ...resumeHistory.educationDetails, course: e.target.value } })} id="standard-basic" label="Course Name" variant="standard" value={resumeHistory?.educationDetails?.course} />
              <TextField onChange={e => setResumeHistory({ ...resumeHistory, educationDetails: { ...resumeHistory.educationDetails, college: e.target.value } })} id="standard-basic" label="College Name" variant="standard" value={resumeHistory?.educationDetails?.college} />
              <TextField onChange={e => setResumeHistory({ ...resumeHistory, educationDetails: { ...resumeHistory.educationDetails, university: e.target.value } })} id="standard-basic" label="University Name" variant="standard" value={resumeHistory?.educationDetails?.university} />
              <TextField onChange={e => setResumeHistory({ ...resumeHistory, educationDetails: { ...resumeHistory.educationDetails, passout: e.target.value } })} id="standard-basic" label="Year Of Passout" variant="standard" value={resumeHistory?.educationDetails?.passout} />

            </Stack>
          </div>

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
              <TextField onChange={e => setResumeHistory({ ...resumeHistory, workExperience: { ...resumeHistory.workExperience, jobTitle: e.target.value } })} id="standard-basic" label="Job Or Internship" variant="standard" value={resumeHistory?.workExperience?.jobTitle} />
              <TextField onChange={e => setResumeHistory({ ...resumeHistory, workExperience: { ...resumeHistory.workExperience, company: e.target.value } })} id="standard-basic" label="Company Name" variant="standard" value={resumeHistory?.workExperience?.company} />
              <TextField onChange={e => setResumeHistory({ ...resumeHistory, workExperience: { ...resumeHistory.workExperience, location: e.target.value } })} id="standard-basic" label="Location" variant="standard" value={resumeHistory?.workExperience?.location} />
              <TextField onChange={e => setResumeHistory({ ...resumeHistory, workExperience: { ...resumeHistory.workExperience, duration: e.target.value } })} id="standard-basic" label="Duration" variant="standard" value={resumeHistory?.workExperience?.duration} />

            </Stack>
          </div>

          <div>
            <h3>Skills</h3>
                    <TextField onChange={e=>setUserSkills(e.target.value)} id="standard-basic" label="skills" variant="standard" />
 <Button onClick={()=>addSkill(userSkills)} variant="outlined">ADD</Button>


           

          
            <Stack>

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
                {   suggestions.length>0?
            suggestions.map(item=>(
               <Button onClick={()=>addSkill(item)} variant="outlined">{item}</Button>
            ))
             :"no suggestion"
           }
          </Stack>
          
              <Typography variant='h6'>
                Added Skills
                {
                  resumeHistory?.skills?.length > 0 ?
                    resumeHistory?.skills.map(item => (
                      <Button variant="outlined">{item}</Button>
                    ))

                    : ""
                }
              </Typography>

            </Stack>


          </div>

          <div>
            <h3>Professional Summary</h3>
            <TextareaAutosize
              aria-label="minimum height"
              minRows={3}
              placeholder="Wite a ahort summary about yourself"
              style={{ width: 450 }}
              onChange={e => setResumeHistory({ ...resumeHistory, summary: e.target.value })}
              value={resumeHistory?.summary}

            />
          </div>


        </Box>
      </Modal>
    </div>


  )
}

export default Edit
