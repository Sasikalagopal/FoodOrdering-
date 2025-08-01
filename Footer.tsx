import React from 'react';
import { Box, Typography, IconButton, Stack, Link } from '@mui/material';
import { Facebook, Instagram, Twitter } from '@mui/icons-material';

function Footer() {
  return (
    <Box
      sx={{
        backgroundImage: 'linear-gradient(to right, #f2709c, #ff9472)',
        color: 'white',
        textAlign: 'center',
        p: 3,
        mt: 4,
      }}
    >
      {/* Social Icons */}
      <Stack direction="row" spacing={2} justifyContent="center" mb={1}>
        <IconButton
          component="a"
          href="https://facebook.com"
          target="_blank"
          rel="noopener"
          sx={{ color: 'white' }}
        >
          <Facebook />
        </IconButton>
        <IconButton
          component="a"
          href="https://instagram.com"
          target="_blank"
          rel="noopener"
          sx={{ color: 'white' }}
        >
          <Instagram />
        </IconButton>
        <IconButton
          component="a"
          href="https://twitter.com"
          target="_blank"
          rel="noopener"
          sx={{ color: 'white' }}
        >
          <Twitter />
        </IconButton>
      </Stack>

      {/* Contact & Website Info */}
      <Typography variant="body2" sx={{ mb: 0.5 }}>
        📞 +91 98765 43210 | ✉️ support@pizzahunt.com
      </Typography>
      <Typography variant="body2" sx={{ mb: 1 }}>
        🌐 <Link href="https://www.pizzahunt.com" color="inherit" underline="hover">www.pizzahunt.com</Link>
      </Typography>

      {/* Copyright */}
      <Typography variant="body2">
        &copy; {new Date().getFullYear()} PizzaHunt. All rights reserved.
      </Typography>
    </Box>
  );
}

export default Footer;

