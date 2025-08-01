import React from 'react';
import {
  Typography, List, ListItem, IconButton
} from '@mui/material';
import { Add, Remove } from '@mui/icons-material';

function UserCartComponent({ cartItems, setCartItems }) {

  const handleIncrement = (index) => {
    const updatedItems = [...cartItems];
    updatedItems[index].quantity += 1;
    setCartItems(updatedItems);
  };

  const handleDecrement = (index) => {
    const updatedItems = [...cartItems];
    if (updatedItems[index].quantity > 1) {
      updatedItems[index].quantity -= 1;
    }
    setCartItems(updatedItems);
  };

  return (
    <>
      <Typography variant="h5" sx={{ mt: 4 }}>
        🛒 Your Cart
      </Typography>

      {cartItems.length === 0 ? (
        <Typography>Your cart is empty.</Typography>
      ) : (
        <List>
          {cartItems.map((item, index) => (
            <ListItem
              key={item.id}
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              {item.name} - ₹ {item.price} x {item.quantity}
              <div>
                <IconButton onClick={() => handleDecrement(index)}>
                  <Remove />
                </IconButton>
                <span>{item.quantity}</span>
                <IconButton onClick={() => handleIncrement(index)}>
                  <Add />
                </IconButton>
              </div>
            </ListItem>
          ))}
        </List>
      )}
    </>
  );
}

export default UserCartComponent;

