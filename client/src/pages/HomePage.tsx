import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { 
  Container, 
  Box, 
  Typography, 
  Card, 
  CardContent, 
  CardActionArea,
  Stack
} from '@mui/material';
import { Inventory, ShoppingCart } from '@mui/icons-material';

function HomePage() {
  return (
    <Box sx={{ 
      minHeight: '100vh', 
      bgcolor: '#f5f5f5',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      py: 4
    }}>
      <Container maxWidth="md">
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 600, color: '#1976d2' }}>
            Store Management System
          </Typography>
          <Typography variant="h6" color="text.secondary">
            Comprehensive inventory and product management solution
          </Typography>
        </Box>

        <Stack 
          direction={{ xs: 'column', md: 'row' }} 
          spacing={3}
        >
          <Box sx={{ flex: 1 }}>
            <Card elevation={2} sx={{ height: '100%', transition: 'transform 0.2s', '&:hover': { transform: 'translateY(-4px)' } }}>
              <CardActionArea component={RouterLink} to="/products" sx={{ height: '100%', p: 3 }}>
                <CardContent sx={{ textAlign: 'center' }}>
                  <ShoppingCart sx={{ fontSize: 60, color: '#1976d2', mb: 2 }} />
                  <Typography variant="h5" component="h2" gutterBottom>
                    Product Management
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    Create and manage your product catalog
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          </Box>

          <Box sx={{ flex: 1 }}>
            <Card elevation={2} sx={{ height: '100%', transition: 'transform 0.2s', '&:hover': { transform: 'translateY(-4px)' } }}>
              <CardActionArea component={RouterLink} to="/inventory" sx={{ height: '100%', p: 3 }}>
                <CardContent sx={{ textAlign: 'center' }}>
                  <Inventory sx={{ fontSize: 60, color: '#1976d2', mb: 2 }} />
                  <Typography variant="h5" component="h2" gutterBottom>
                    Inventory Management
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    Track and update stock quantities
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          </Box>
        </Stack>

        <Box sx={{ textAlign: 'center', mt: 6 }}>
          <Typography variant="body2" color="text.secondary">
            Built with React, TypeScript, Material-UI, and Node.js
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}

export default HomePage;