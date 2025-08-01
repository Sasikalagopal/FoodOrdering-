import React, { useState } from 'react';
import {
  Container,
  TextField,
  Button,
  Typography,
  Checkbox,
  FormControlLabel,
  Box,
  Paper,
  Tabs,
  Tab,
  Link,
} from '@mui/material';

function LoginRegisterPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    createPassword: '',
    confirmPassword: '',
    rememberMe: false,
  });

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLogin) {
      alert(`Login:\nEmail: ${formData.email}\nPassword: ${formData.password}`);
    } else {
      if (formData.createPassword !== formData.confirmPassword) {
        alert('Passwords do not match!');
        return;
      }
      alert(`Register:\nEmail: ${formData.email}`);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundImage: 'linear-gradient(to right, #f2709c, #ff9472)',
        padding: 2,
      }}
    >
      <Container maxWidth="sm">
        <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
          <Tabs
            value={isLogin ? 0 : 1}
            onChange={(e, val) => setIsLogin(val === 0)}
            centered
          >
            <Tab label="Login" />
            <Tab label="Register" />
          </Tabs>

          <form onSubmit={handleSubmit}>
            <Box sx={{ mt: 3 }}>
              <TextField
                fullWidth
                label="Email ID"
                name="email"
                value={formData.email}
                onChange={handleChange}
                type="email"
                required
                margin="normal"
              />

              {isLogin ? (
                <>
                  <TextField
                    fullWidth
                    label="Password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    type="password"
                    required
                    margin="normal"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        name="rememberMe"
                        checked={formData.rememberMe}
                        onChange={handleChange}
                      />
                    }
                    label="Remember Me"
                  />
                  <Box textAlign="right">
                    <Link href="#" underline="hover">
                      Forgot Password?
                    </Link>
                  </Box>
                </>
              ) : (
                <>
                  <TextField
                    fullWidth
                    label="Create Password"
                    name="createPassword"
                    value={formData.createPassword}
                    onChange={handleChange}
                    type="password"
                    required
                    margin="normal"
                  />
                  <TextField
                    fullWidth
                    label="Confirm Password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    type="password"
                    required
                    margin="normal"
                  />
                </>
              )}

              <Button
                type="submit"
                variant="contained"
                color="primary"
                fullWidth
                sx={{ mt: 3 }}
              >
                {isLogin ? 'Login' : 'Register'}
              </Button>
            </Box>
          </form>
        </Paper>
      </Container>
    </Box>
  );
}

export default LoginRegisterPage;


