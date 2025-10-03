import React from 'react';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import landingBackground from '../assets/images/landing_background.jpg';

function LandingPage() {
  return (
    <Box sx={{
      width: '100vw',
      height: '100vh',
      backgroundImage: `url(${landingBackground})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center',
      color: 'white', /* Reverted font color to white */
      textShadow: '2px 2px 4px rgba(0,0,0,0.7)', /* Reverted text shadow */
    }}>
      <Container maxWidth="md">
        <Box sx={{
          backgroundColor: 'rgba(0, 0, 0, 0.5)', /* Opaque background rectangle */
          padding: 4,
          borderRadius: 2,
          /* mb: 4, Removed as buttons are now inside */
        }}>
          <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 700, color: 'white' }}>
            Plan Your Meals, Simplify Your Life
          </Typography>
          <Typography variant="h5" component="p" paragraph sx={{ mb: 4, color: 'white' }}>
            Effortlessly organize your weekly meals, create shopping lists, and discover new recipes.
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mt: 4, justifyContent: 'center' }}>
            <Button variant="contained" color="primary" size="large">
              Plan
            </Button>
            <Button variant="contained" color="secondary" size="large">
              Cook
            </Button>
            <Button variant="contained" color="success" size="large">
              Storage
            </Button>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}

export default LandingPage;