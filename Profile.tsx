import React, { useState } from 'react';
import {
  Container,
  Paper,
  Typography,
  Avatar,
  Box,
  Divider,
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';

function Profile() {
  const [user, setUser] = useState({
    name: 'Sasi_Mini',
    email: 'sasi@gmail.com',
    avatar: 'avatar1.jpg', // Make sure this image is inside public folder
  });

  const [isEditing, setIsEditing] = useState(false);
  const [tempData, setTempData] = useState({ ...user });
  const [logoutDialog, setLogoutDialog] = useState(false);

  const handleEditToggle = () => {
    setTempData({ ...user }); // Reset temp data to current user
    setIsEditing(true);
  };

  const handleEditSave = () => {
    setUser(tempData);
    setIsEditing(false);
  };

  const handleLogout = () => {
    setLogoutDialog(true);
  };

  const confirmLogout = () => {
    setLogoutDialog(false);
    window.close(); // May only work if opened via JavaScript
  };

  const cancelLogout = () => {
    setLogoutDialog(false);
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 6 }}>
      <Paper elevation={3} sx={{ p: 4, borderRadius: 4 }}>
        <Box display="flex" flexDirection="column" alignItems="center">
          <Avatar
            src={user.avatar}
            alt={user.name}
            sx={{ width: 100, height: 100, mb: 2 }}
          />
          <Typography variant="h5" fontWeight="bold" gutterBottom>
            {user.name}
          </Typography>
          <Typography variant="body1" color="textSecondary">
            {user.email}
          </Typography>

          <Divider sx={{ width: '100%', my: 3 }} />

          <Box display="flex" justifyContent="space-around" width="100%">
            <Button variant="contained" color="primary" onClick={handleEditToggle}>
              Edit Profile
            </Button>
            <Button variant="outlined" color="error" onClick={handleLogout}>
              Logout
            </Button>
          </Box>
        </Box>
      </Paper>

      {/* Edit Dialog */}
      <Dialog open={isEditing} onClose={() => setIsEditing(false)}>
        <DialogTitle>Edit Profile</DialogTitle>
        <DialogContent>
          <TextField
            label="Name"
            fullWidth
            margin="normal"
            value={tempData.name}
            onChange={(e) => setTempData({ ...tempData, name: e.target.value })}
          />
          <TextField
            label="Email"
            fullWidth
            margin="normal"
            value={tempData.email}
            onChange={(e) => setTempData({ ...tempData, email: e.target.value })}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setIsEditing(false)}>Cancel</Button>
          <Button onClick={handleEditSave} variant="contained">
            Save
          </Button>
        </DialogActions>
      </Dialog>

      {/* Logout Confirmation Dialog */}
      <Dialog open={logoutDialog} onClose={cancelLogout}>
        <DialogTitle>Confirm Logout</DialogTitle>
        <DialogContent>
          <Typography>Are you sure you want to logout?</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={cancelLogout}>Cancel</Button>
          <Button onClick={confirmLogout} color="error" variant="outlined">
            Logout
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}

export default Profile;

