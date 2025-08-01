import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Button,
  TextField,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';

function MenuPage({ cartItems, setCartItems }) {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const menuItems = [
    { id: 1, name: 'Margherita Pizza', description: 'Classic delight with 100% real mozzarella cheese.', image: '/pizza2.jpg', price: 250 },
    { id: 2, name: 'Cheese Pepperoni Pizza', description: 'Loaded with spicy pepperoni and extra cheese.', image: '/pizza3.jpg', price: 320 },
    { id: 3, name: 'Chicken Sausage', description: 'Sausage pizza with melted mozzarella.', image: '/pizza4.jpg', price: 270 },
    { id: 10, name: 'Bread Omelet', description: 'Street-style egg sandwich.', image: '/bread omlet.jpg', price: 120 },
    { id: 11, name: 'Cheese Pasta', description: 'Creamy cheese-loaded pasta.', image: '/chees paastha.jpg', price: 65 },
    { id: 12, name: 'Chicken Maggi', description: 'Indian-style chicken maggi.', image: '/chicken maggi.jpg', price: 70 },
    { id: 13, name: 'Paneer Maggi', description: 'Maggi with paneer chunks.', image: '/panner magi.jpg', price: 120 },
    { id: 14, name: 'Veg Momos (Steamed)', description: 'Steamed dumplings with veggies.', image: '/momos1.jpg', price: 120 },
    { id: 15, name: 'Veg Momos (Fried)', description: 'Crispy fried veg momos.', image: '/momos2.jpg', price: 120 },
    { id: 16, name: 'Chicken Momos (Steamed)', description: 'Steamed chicken dumplings.', image: '/momos3.jpg', price: 120 },
    { id: 17, name: 'Chicken Momos (Fried)', description: 'Crispy fried chicken momos.', image: '/momos4.jpg', price: 120 },
  ];

  const handleAddToCart = (item) => {
    const exists = cartItems.find((cartItem) => cartItem.id === item.id);
    if (exists) {
      setCartItems(cartItems.map((cartItem) =>
        cartItem.id === item.id
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      ));
    } else {
      setCartItems([...cartItems, { ...item, quantity: 1 }]);
    }
  };

  const goToCartPage = () => {
    navigate('/cart');
  };

  const filteredItems = menuItems.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    
  <Box
    sx={{
      py: 5,
      backgroundImage: `linear-gradient(to right, rgba(242, 112, 156, 0.6), rgba(255, 148, 114, 0.6)), url('/bg-img.jpg')`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      minHeight: '100vh',
    }}
  >
    <Container maxWidth="lg">
      <Typography variant="h4" align="center" gutterBottom fontWeight="bold">
        Explore Our Menu
      </Typography>

        <TextField
          label="Search for items..."
          variant="outlined"
          fullWidth
          sx={{ mb: 4, backgroundColor: '#fff' }}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        <Grid container spacing={4}>
          {filteredItems.length > 0 ? (
            filteredItems.map((item) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={item.id}>
                <Box display="flex" justifyContent="center">
                  <Card
                    elevation={4}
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
                      height="180"
                      image={item.image}
                      alt={item.name}
                      sx={{ objectFit: 'cover', borderTopLeftRadius: 12, borderTopRightRadius: 12 }}
                    />
                    <CardContent sx={{ flexGrow: 1 }}>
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
            <Typography variant="h6" align="center" sx={{ mt: 4, width: '100%' }}>
              No items found
            </Typography>
          )}
        </Grid>

        <Button
          variant="contained"
          color="success"
          fullWidth
          sx={{
            mt: 5,
            py: 1.5,
            fontWeight: 'bold',
            borderRadius: '10px',
            fontSize: '16px',
          }}
          onClick={goToCartPage}
          disabled={cartItems.length === 0}
        >
          Go to Cart ({cartItems.length} items)
        </Button>
      </Container>
    </Box>
  );
}

export default MenuPage;




