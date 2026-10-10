import { Box, Container, Typography } from '@mui/material'
import React from 'react'
import img from '../../assets/HomePage/img5.png'
import starImg from '../../assets/HomePage/starmedium 4.png'
import img1 from '../../assets/HomePage/img1.png'
import img2 from '../../assets/HomePage/img2.png'
import img3 from '../../assets/HomePage/img3.png'
import img4 from '../../assets/HomePage/img4.png'

const HomeSection3 = () => {
    return (
        <Container sx={{ width: '100%', mt: 5 }}>
            <Typography
                data-aos="zoom-up"
                data-aos-duration="1000"
                variant='h5' sx={{ mt: 5, textAlign: 'start', fontWeight: "600", borderBottom: "2px solid grey", width: "35%",  borderImage: 'linear-gradient(to right, black, white) 10' }}
                 >
                Nordic Sea - Best for June 2025
            </Typography>
            {/* Main Box */}
            <Box sx={{
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                gap: 2,
                width: '100%',
                height: 'auto',
                mt: 5,
                boxShadow: 3,
                p: 0,
                borderRadius: 2,
            }}>
                {/* Section1 */}
                <Box sx={{ width: { xs: '100%', sm: '60%' }, display: 'flex', flexDirection: 'row', gap: 2, paddingTop: "10px", paddingBottom: "10px" }} >
                    {/* Box-col-1 */}
                    <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 2, p: 2 }} data-aos="zoom-in-down">
                        <Box sx={{ height: { xs: '150px', sm: '60%' }, backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.7)), url(${img1})`, backgroundSize: 'cover', backgroundPosition: 'center', borderRadius: 2, p: 2, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', pb: 2, position: "relative", overflow: 'hidden' }}>
                            <Box component="img" src={starImg} sx={{ width: "150px", height: "150px", position: "absolute", margin: 0, top: 0, right: 0, opacity: 0.8 }} />

                            <Typography sx={{ color: 'white', fontWeight: 'bold', zIndex: 1 }}>Explore Nordic Sea</Typography>
                            <Typography sx={{ color: '#E0E0E0', zIndex: 1 }}>Enjoy cold breeze of Nordic seas</Typography>
                        </Box>
                        <Box sx={{ height: { xs: '150px', sm: '40%' }, backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.6)), url(${img2})`, backgroundSize: 'cover', backgroundPosition: 'center', borderRadius: 2, p: 2, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', pb: 2, overflow: 'hidden' }}>
                            <Typography sx={{ color: 'white', fontWeight: 'bold', zIndex: 1 }}>Wilderness</Typography>
                            <Typography sx={{ color: '#E0E0E0', zIndex: 1 }}>Embrace the Wild Wilderness</Typography>
                        </Box>
                    </Box>
                    {/* Box-col-2 */}
                    <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 2, p: 1 }} data-aos="zoom-in-down">
                        <Box sx={{ width: '100%', height: { xs: '150px', sm: '40%' }, backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.6)), url(${img3})`, backgroundSize: 'cover', backgroundPosition: 'center', borderRadius: 2, p: 2, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', pb: 2, overflow: 'hidden' }}>
                            <Typography sx={{ color: 'white', fontWeight: 'bold', zIndex: 1 }}>Wilderness</Typography>
                            <Typography sx={{ color: '#E0E0E0', zIndex: 1 }}>Embrace the Wild Wilderness</Typography>
                        </Box>
                        <Box sx={{ width: '100%', height: { xs: '150px', sm: '60%' }, backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.7)), url(${img4})`, backgroundSize: 'cover', backgroundPosition: 'center', borderRadius: 2, p: 2, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', pb: 2, position: "relative", overflow: 'hidden' }}>
                            <Box component="img" src={starImg} sx={{ width: "150px", height: "150px", position: "absolute", margin: 0, top: 0, right: 0, opacity: 0.8 }} />

                            <Typography sx={{ color: 'white', fontWeight: 'bold', zIndex: 1 }}>Explore Nordic Sea</Typography>
                            <Typography sx={{ color: '#E0E0E0', zIndex: 1 }}>Enjoy cold breeze of Nordic seas</Typography>
                        </Box>
                    </Box>
                </Box>
                {/* Section 2 */}
                <Box sx={{ width: { xs: '100%', sm: '40%' }, height: 'auto', paddingTop: "10px", paddingBottom: "10px", paddingRight: "10px", display: "flex", justifyContent: { xs: "center", sm: "end" } }}  >
                    <Box component='img' src={img} sx={{ width: '80%', height: '100%', objectFit: 'contain' }} data-aos="zoom-in-up" />
                </Box>
            </Box>
        </Container>
    )
}

export default HomeSection3
