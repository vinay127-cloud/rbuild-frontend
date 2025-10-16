import React from 'react'
import './LandingPage.css'
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';

function LandingPage() {
  return (
<div>
  
  <section id='bg1'>
<Box>
  <Stack
  direction="column"
  spacing={2}
  sx={{
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 20,
  }}
>
<h1>Resume Builder</h1>
  <h4>Your skills,Your story,Your next job-All in one</h4>
<Link to={'/ResumeGeneratorPage'} >
<Button variant="contained" color='primary'>Make Your Resume</Button>
</Link>
</Stack>
  </Box>


  </section>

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
  <h1>Tools</h1>
  
</Stack>

<Stack
  direction="row"
  spacing={2}
  sx={{
    justifyContent: "space-around",
    alignItems: "center",
    marginLeft:20,
    marginRight:20,
    marginBottom:10


  }}
>
  <div>
    <h3>Resume</h3>
    <p>create unlimitted resumes and easily edit them afterwards</p>

    <h3>Cover letters</h3>
    <p>Easily write professional cover letters</p>
    <h3>Jobs</h3>
    <p>Find the job that suits you</p>
<h3>Applications</h3>
<p>Easily go through and manage your job applications</p>
  </div>
  <div>
    <img src="https://marketplace.canva.com/EAFzfwx_Qik/4/0/1131w/canva-blue-simple-professional-cv-resume-T9RPR4DPdiw.jpg" alt="" width={500} height={600} />
  </div>
</Stack>
  </section>


  <section id='bg2'>

  </section>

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
  <h1>Testimony</h1>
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
<Box width={600}>
    <div>
    <h3>Trusted by proffessional worlwide</h3>
  <p >"This app made creating my resume incredibly simple. I was amazed at how fast I had a professional-looking document."

"The step-by-step guidance and helpful prompts were fantastic for organizing my thoughts and experiences, especially since I struggle with resume writing." 
 </p>
</div>
</Box>

<div>
<Stack
  direction="row"
  spacing={2}
  sx={{
    justifyContent: "center",
    alignItems: "center",
  }}
>
  <img src="https://www.cecyteo.edu.mx/Humanos/App_themes/Nova2016/assets/pages/media/profile/profile_user.jpg" alt="" width={100} />
  <img src="https://www.cecyteo.edu.mx/Humanos/App_themes/Nova2016/assets/pages/media/profile/profile_user.jpg" alt="" width={100} />
  <img src="https://www.cecyteo.edu.mx/Humanos/App_themes/Nova2016/assets/pages/media/profile/profile_user.jpg" alt="" width={100} />
  <img src="https://www.cecyteo.edu.mx/Humanos/App_themes/Nova2016/assets/pages/media/profile/profile_user.jpg" alt="" width={100} />






</Stack>
<Stack
  direction="row"
  spacing={2}
  sx={{
    justifyContent: "center",
    alignItems: "center",
  }}
>
  <img src="https://www.cecyteo.edu.mx/Humanos/App_themes/Nova2016/assets/pages/media/profile/profile_user.jpg" alt="" width={100} />
  <img src="https://www.cecyteo.edu.mx/Humanos/App_themes/Nova2016/assets/pages/media/profile/profile_user.jpg" alt="" width={100} />
  <img src="https://www.cecyteo.edu.mx/Humanos/App_themes/Nova2016/assets/pages/media/profile/profile_user.jpg" alt="" width={100} />
  <img src="https://www.cecyteo.edu.mx/Humanos/App_themes/Nova2016/assets/pages/media/profile/profile_user.jpg" alt="" width={100} />






</Stack>
<Stack
  direction="row"
  spacing={2}
  sx={{
    justifyContent: "center",
    alignItems: "center",
  }}
>
  <img src="https://www.cecyteo.edu.mx/Humanos/App_themes/Nova2016/assets/pages/media/profile/profile_user.jpg" alt="" width={100} />
  <img src="https://www.cecyteo.edu.mx/Humanos/App_themes/Nova2016/assets/pages/media/profile/profile_user.jpg" alt="" width={100} />
  <img src="https://www.cecyteo.edu.mx/Humanos/App_themes/Nova2016/assets/pages/media/profile/profile_user.jpg" alt="" width={100} />
  <img src="https://www.cecyteo.edu.mx/Humanos/App_themes/Nova2016/assets/pages/media/profile/profile_user.jpg" alt="" width={100} />






</Stack>
<Stack
  direction="row"
  spacing={2}
  sx={{
    justifyContent: "center",
    alignItems: "center",
  }}
>
  <img src="https://www.cecyteo.edu.mx/Humanos/App_themes/Nova2016/assets/pages/media/profile/profile_user.jpg" alt="" width={100} />
  <img src="https://www.cecyteo.edu.mx/Humanos/App_themes/Nova2016/assets/pages/media/profile/profile_user.jpg" alt="" width={100} />
  <img src="https://www.cecyteo.edu.mx/Humanos/App_themes/Nova2016/assets/pages/media/profile/profile_user.jpg" alt="" width={100} />
  <img src="https://www.cecyteo.edu.mx/Humanos/App_themes/Nova2016/assets/pages/media/profile/profile_user.jpg" alt="" width={100} />






</Stack>
</div>
</Stack>

  </section>

</div>
 


)
}

export default LandingPage
