import React from 'react';
import {
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
  Box,
} from '@mui/material';

function ShowCourseComponent({ menuItems, handleAddToCart }) {
  return (
    <Grid container spacing={4}>
      {menuItems.length > 0 ? (
        menuItems.map((item) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={item.id}>
            <Box display="flex" justifyContent="center">
              <Card
                sx={{
                  maxWidth: 300,
                  width: '100%',
                  borderRadius: 3,
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <CardMedia
                  component="img"
                  height="160"
                  image={item.image}
                  alt={item.name}
                  sx={{
                    objectFit: 'cover',
                    borderTopLeftRadius: 12,
                    borderTopRightRadius: 12,
                  }}
                />
                <CardContent>
                  <Typography variant="h6">{item.name}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {item.description}
                  </Typography>
                  <Typography variant="subtitle1" sx={{ mt: 1 }}>
                    ₹ {item.price}
                  </Typography>
                  <Button
                    variant="contained"
                    color="primary"
                    fullWidth
                    sx={{ mt: 2, borderRadius: '8px' }}
                    onClick={() => handleAddToCart(item)}
                  >
                    Add to Cart
                  </Button>
                </CardContent>
              </Card>
            </Box>
          </Grid>
        ))
      ) : (
        <Typography variant="h6" align="center" sx={{ width: '100%' }}>
          No items found
        </Typography>
      )}
    </Grid>
  );
}

export default ShowCourseComponent;


