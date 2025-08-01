import React from 'react';
import { Container, Button, Typography, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const Home = () => {
  const navigate = useNavigate();

  const handleOrderNow = () => {
    navigate('/menu');
  };

  return (
    <Box
      sx={{
        backgroundImage: `linear-gradient(to right, rgba(242, 112, 156, 0.6), rgba(255, 148, 114, 0.6)), url('/bg-img.jpg')`,

        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Container
        maxWidth="md"
        sx={{
          textAlign: 'center',
          py: 5,
          color: 'white',
        }}
      >
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
        >
          <Typography variant="h3" gutterBottom>
            Welcome to Pizzahunt!
          </Typography>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.7 }}
        >
          <Typography variant="h6" paragraph>
            Enjoy the best pizzas delivered fresh to your doorstep.
          </Typography>
        </motion.div>

        

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          style={{ marginTop: '30px' }}
        >
          <Button
            variant="contained"
            color="secondary"
            onClick={handleOrderNow}
            sx={{ padding: '10px 20px', fontSize: '16px', borderRadius: '8px' }}
          >
            Order Now
          </Button>
        </motion.div>
      </Container>
    </Box>
  );
};

export default Home;
