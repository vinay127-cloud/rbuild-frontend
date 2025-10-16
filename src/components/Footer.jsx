import React from 'react'
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import EmailIcon from '@mui/icons-material/Email';
import PhoneAndroidIcon from '@mui/icons-material/PhoneAndroid';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import './Footer.css' 

function Footer() {
  return (
    <div>
<section >
<Box id='bg'>
    <Stack
  direction="column"
  spacing={3}
  sx={{
    justifyContent: "center",
    alignItems: "center",
    
  }}
>

 <h2>Contact us</h2> 
 <h6><EmailIcon /> rbuilder@gmail.com</h6>
 <h6><PhoneAndroidIcon/>7907956989</h6>
<h4>Connect With us</h4>
<h6><WhatsAppIcon/>  <InstagramIcon/> <LinkedInIcon></LinkedInIcon></h6>



</Stack>
</Box>
</section>
      
    </div>
  )
}

export default Footer
