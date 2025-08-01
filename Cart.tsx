import React, { useState } from 'react';
import {
  Container,
  Typography,
  Button,
  Select,
  MenuItem,
  Box,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';

import SearchComponent from './SearchComponent.tsx';
import ShowCourseComponent from './ShowCourseComponent.tsx';
import UserCartComponent from './UserCartComponent.tsx';

function MenuPage({ cartItems, setCartItems }) {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('');

  const menuItems = [
    { id: 1, name: 'Margherita Pizza', description: 'Classic delight.', image: '/pizza2.jpg', price: 250 },
    { id: 2, name: 'Pepperoni Pizza', description: 'Spicy pepperoni.', image: '/pizza3.jpg', price: 320 },
    { id: 3, name: 'chicken sasusage', description: 'Fresh veggies.', image: '/pizza4.jpg', price: 270 },
    { id: 4, name: 'veggie cheescorn pizza', description: 'Fresh veggies.', image: '/pizza5.jpg', price: 270 },
    { id: 5, name: 'chicken pizza', description: 'Fresh veggies.', image: '/pizza6.jpg', price: 245 },
    { id: 6, name: 'chicken valcano pizza', description: 'Fresh veggies.', image: '/pizza7.jpg', price: 270 },
    { id: 7, name: 'Barbecue pizza', description: 'Fresh veggies.', image: '/pizza8.jpg', price: 270 },
    { id: 8, name: 'Veggie mushroom Pizza', description: 'Fresh veggies.', image: '/pizza9.jpg', price: 270 },
    { id: 9, name: 'mixed Veggie Pizza', description: 'Fresh veggies.', image: '/pizza10.jpg', price: 270 },
    { id: 10, name: 'bread omlet', description: 'Fresh veggies.', image: '/bread omlet.jpg', price: 120 },
    { id: 11, name: 'chees paastha', description: 'Fresh veggies.', image: '/chees paastha.jpg', price: 65 },

    { id: 17, name: 'chicken momos(fried)', description: 'Fresh veggies.', image: '/momos4.jpg', price: 120 },
  ];

  const filteredItems = menuItems.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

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

  const handlePlaceOrder = () => {
    if (!paymentMethod) {
      alert('Please select a payment method.');
      return;
    }
    alert(`Order placed successfully with ${paymentMethod === 'cod' ? 'Cash on Delivery' : 'Online Payment'}!`);
    setCartItems([]);
    setPaymentMethod('');
    navigate('/');
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        backgroundImage: 'linear-gradient(to right, #f2709c, #ff9472)',
        paddingY: 4,
      }}
    >
      <Container>
        <Typography variant="h4" gutterBottom align="center">
          
        </Typography>

        <SearchComponent searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

        <ShowCourseComponent
          menuItems={filteredItems}
          handleAddToCart={handleAddToCart}
        />

        <Button
          variant="contained"
          color="success"
          fullWidth
          sx={{ mt: 4 }}
          onClick={() => navigate('/cart')}
          disabled={cartItems.length === 0}
        >
          Go to Cart ({cartItems.length} items)
        </Button>

        <UserCartComponent cartItems={cartItems} setCartItems={setCartItems} />

        {cartItems.length > 0 && (
          <>
            <Typography variant="h6" sx={{ mt: 4 }}>
              Select Payment Method:
            </Typography>

            <Select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
              displayEmpty
              fullWidth
              sx={{ mt: 2 }}
            >
              <MenuItem value="">-- Choose Payment Method --</MenuItem>
              <MenuItem value="cod">Cash on Delivery</MenuItem>
              <MenuItem value="online">Online Payment</MenuItem>
            </Select>

            <Button
              variant="contained"
              color="primary"
              fullWidth
              sx={{ mt: 2 }}
              onClick={handlePlaceOrder}
            >
              Place Order
            </Button>
          </>
        )}
      </Container>
    </Box>
  );
}

export default MenuPage;


