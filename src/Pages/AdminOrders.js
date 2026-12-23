import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Card, CardContent, Typography, Select, MenuItem, Box, Avatar, Stack, Divider } from '@mui/material';

function AdminOrders() {
  const [orders, setOrders] = useState([]);

  const fetchOrders = () => {
    axios.get('https://ecommerce-backend-phi-two-16.vercel.app/orders/admin')
      .then((res) => setOrders(res.data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusChange = (id, newStatus) => {
    axios.put(`https://ecommerce-backend-phi-two-16.vercel.app/orders/${id}`, { status: newStatus })
      .then(() => fetchOrders())
      .catch((err) => console.log(err));
  };

  return (
    <Box sx={{ p: 3, maxWidth: 900, mx: 'auto' }}>
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        Admin Orders Management
      </Typography>

      {orders.length === 0 ? (
        <Typography>No customer orders yet.</Typography>
      ) : (
        orders.map((order) => (
          <Card key={order._id} sx={{ mb: 3, p: 2, borderRadius: 2, boxShadow: 2 }}>
            <CardContent>
              <Typography variant="subtitle1" color="primary" fontWeight="bold">
                Customer: {order.customerName} ({order.userEmail})
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Phone: {order.phone} | Address: {order.address}
              </Typography>

              <Divider sx={{ my: 1.5 }} />

              {/* Product Details with Pic */}
              {order.items && order.items.map((item, idx) => (
                <Stack key={idx} direction="row" spacing={2} alignItems="center" sx={{ my: 1.5 }}>
                  <Avatar
                    src={item.Image}
                    alt={item.name}
                    variant="rounded"
                    sx={{ width: 65, height: 65 }}
                  />
                  <Box>
                    <Typography variant="body1" fontWeight="bold">{item.name}</Typography>
                    <Typography variant="body2">
                      Qty: {item.qty} | Price: ₹{item.DiscountedPrice}
                    </Typography>
                  </Box>
                </Stack>
              ))}

              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mt: 2 }}>
                <Typography variant="subtitle1" fontWeight="bold">
                  Total Paid: ₹{order.totalAmount}
                </Typography>

                {/* Status Update Dropdown */}
                <Box>
                  <Typography variant="caption" display="block">Update Tracking Status:</Typography>
                  <Select
                    size="small"
                    value={order.status || 'Order Placed'}
                    onChange={(e) => handleStatusChange(order._id, e.target.value)}
                  >
                    <MenuItem value="Order Placed">Order Placed</MenuItem>
                    <MenuItem value="In Transit">In Transit</MenuItem>
                    <MenuItem value="Out for Delivery">Out for Delivery</MenuItem>
                    <MenuItem value="Delivered">Delivered</MenuItem>
                  </Select>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        ))
      )}
    </Box>
  );
}

export default AdminOrders;
