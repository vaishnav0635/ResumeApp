import React, { useState } from 'react'
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import Divider from '@mui/material/Divider';
import { Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import Box from '@mui/material/Box';
import { MdDownloadForOffline } from 'react-icons/md';
import { FaHistory } from 'react-icons/fa';
import Edit from './Edit'
import html2canvas from "html2canvas"
import jsPDF from "jspdf"
import { addDownloadHistoryAPI } from '../services/allAPI';



function Preview({ userInput, finish, resumeId, setUserInput }) {
  console.log(resumeId);

  const [downloadStatus, setDownloadStatus] = useState
    (false)

  const downloadCV = async () => {
    // get element to create screenshot
    const input = document.getElementById('result')
    const canvas = await html2canvas(input, { scale: 2 })
    const imgUrl = canvas.toDataURL('image/png')

    // jsPdf
    const pdf = new jsPDF()
    const pdfWidth = pdf.internal.pageSize.getWidth()
    const pdfHeight = pdf.internal.pageSize.getHeight()
    pdf.addImage(imgUrl, 'PNG', 0, 0, pdfWidth, pdfHeight)
    pdf.save('resume.pdf')

    // getTimeDate
    const localTimeData = new Date()
    const timeStamp = `${localTimeData.toLocaleDateString()},${localTimeData.toLocaleTimeString()}`

    // add history
    try {
      const result = await addDownloadHistoryAPI({ ...userInput, timeStamp, imgUrl })
      console.log(result);
      setDownloadStatus(true)

    } catch (err) {
      console.log(err);

    }
  }

  return (
    <div>


      {userInput.personalDetails.name != "" &&
        <div className="flex-column">
          {finish && <div className="d-flex justify-content-center align-items-center">

            {/* download */}
            <button onClick={downloadCV} className='btn text-primary fs-2'><MdDownloadForOffline />
            </button>

            {/* edit */}
            <div>
              <Edit resumeId={resumeId} setUpdateResume={setUserInput} />
            </div>
            {/* <button className='btn text-primary fs-1'><FaEdit />
        </button> */}

            {/* history */}
            {downloadStatus && <>
              <Link to={'/history'} className='btn text-primary fs-2'><FaHistory /></Link>
            </>}
            {/* <button className='btn text-primary fs-1'><FaHistory />
        </button> */}

            {/* back */}
            <Link to={'/resume-generator'} className='text-primary'>BACK</Link>
            {/* <button className='btn text-primary fs-1'>Back
        </button> */}

          </div>}
          <Box
            style={{ marginTop: "100px" }}>

            <Paper elevation={5} className='p-5' id='result'>
              <Typography variant="h4" align="center" component="h2">
                <h2>Name: {userInput.personalDetails.name} </h2>
              </Typography>

              <Typography variant="subtitle1" align="center" color="#00b0ff">
                <h2>job title: {userInput.personalDetails.jobTitle}</h2>
              </Typography>

              <Typography variant="body2" align="center">
                {userInput.personalDetails.email} | {userInput.personalDetails.location}  | {userInput.personalDetails.phone}
              </Typography>

              <Typography variant="body2" align="center" mb={4} >
                <Link target='_blank' href={userInput.personalDetails.github}>Github</Link>
                <Link target='_blank' href={userInput.personalDetails.linkedin}>Linkedin</Link>
                <Link target='_blank' href={userInput.personalDetails.portfolio}>Portfolio</Link>
              </Typography>

              <Divider>Summary</Divider>
              <Typography mb={3}>
                <p className='text-start' align='center'>
                  {userInput.summary}
                </p>
              </Typography>

              <Divider>Education</Divider>
              <Typography variant='h6' align='center'>
                <h5>{userInput.education.course}</h5>
                <p><span>{userInput.education.college} </span> | <span>{userInput.education.university} </span> | <span>{userInput.education.year} </span></p>
              </Typography>

              <Typography variant='body2' align='center' mb={4}></Typography>
              <Divider>Professional experience</Divider>
              <Typography variant='h6' align='center'>
                <h5>{userInput.experience.job} </h5>
                <p><span>{userInput.experience.company} </span> | <span>{userInput.experience.location} </span> | <span>{userInput.experience.duration} </span></p>
              </Typography>

              <Typography variant='body2' align='center' mb={4}></Typography>
              <Divider>Skills</Divider>
              <Stack spacing={2} direction="row" sx={{ flexWrap: 'wrap', gap: '10px', padding: '10px' }}>
                {
                  userInput.skills.map(skill => (
                    <Button variant="contained" sx={{ backgroundColor: "rgb(53,4,99)" }}>{skill}</Button>
                  ))

                }
              </Stack>
            </Paper>



          </Box>

        </div>
      }
    </div>
  )
}

export default Preview