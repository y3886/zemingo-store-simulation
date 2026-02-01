import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Box,
  Typography,
  TextField,
  Button,
  List,
  ListItem,
  ListItemText,
  Paper,
  Alert,
  CircularProgress,
  AppBar,
  Toolbar,
  IconButton,
  Divider,
  Card,
  CardContent,
} from '@mui/material';
import { ArrowBack, Add, Inventory } from '@mui/icons-material';
import { useStore } from '../context/StoreContext';

/**
 * Product Management Page
 * Demonstrates clean architecture with:
 * - Custom Hook (useStore) for business logic
 * - Material-UI for professional design
 * - Separation of concerns (presentational component)
 */
const ProductPage: React.FC = () => {
  const navigate = useNavigate();
  const { products, productsLoading, productsError, fetchProducts, addProduct } = useStore();
  
  const [productName, setProductName] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMessage('');

    if (!productName.trim()) {
      return;
    }

    const success = await addProduct(productName.trim());
    if (success) {
      setSuccessMessage(`Product "${productName}" added successfully!`);
      setProductName('');
      setTimeout(() => setSuccessMessage(''), 3000);
    }
  };

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <IconButton
            edge="start"
            color="inherit"
            onClick={() => navigate('/')}
            sx={{ mr: 2 }}
          >
            <ArrowBack />
          </IconButton>
          <Inventory sx={{ mr: 2 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Product Management
          </Typography>
          <Button color="inherit" onClick={() => navigate('/inventory')}>
            Inventory
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
        {/* Add Product Form */}
        <Card elevation={3} sx={{ mb: 4 }}>
          <CardContent>
            <Typography variant="h5" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
              <Add sx={{ mr: 1 }} />
              Add New Product
            </Typography>
            <Divider sx={{ mb: 3 }} />
            
            <Box component="form" onSubmit={handleSubmit} noValidate>
              <TextField
                fullWidth
                label="Product Name"
                variant="outlined"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                placeholder="Enter product name..."
                disabled={productsLoading}
                autoFocus
                sx={{ mb: 2 }}
              />
              
              <Button
                type="submit"
                variant="contained"
                fullWidth
                disabled={productsLoading || !productName.trim()}
                startIcon={productsLoading ? <CircularProgress size={20} /> : <Add />}
              >
                {productsLoading ? 'Adding...' : 'Add Product'}
              </Button>
            </Box>

            {successMessage && (
              <Alert severity="success" sx={{ mt: 2 }}>
                {successMessage}
              </Alert>
            )}

            {productsError && (
              <Alert severity="error" sx={{ mt: 2 }}>
                {productsError}
              </Alert>
            )}
          </CardContent>
        </Card>

        {/* Products List */}
        <Card elevation={3}>
          <CardContent>
            <Typography variant="h5" gutterBottom>
              Product Catalog
            </Typography>
            <Divider sx={{ mb: 2 }} />

            {productsLoading && !products.length ? (
              <Box display="flex" justifyContent="center" p={4}>
                <CircularProgress />
              </Box>
            ) : products.length === 0 ? (
              <Box textAlign="center" p={4}>
                <Typography variant="body1" color="text.secondary">
                  No products yet. Add your first product above!
                </Typography>
              </Box>
            ) : (
              <Paper variant="outlined">
                <List>
                  {products.map((product, index) => (
                    <React.Fragment key={index}>
                      <ListItem>
                        <ListItemText
                          primary={product.name}
                          primaryTypographyProps={{
                            variant: 'body1',
                            fontWeight: 'medium',
                          }}
                        />
                      </ListItem>
                      {index < products.length - 1 && <Divider component="li" />}
                    </React.Fragment>
                  ))}
                </List>
              </Paper>
            )}
          </CardContent>
        </Card>
      </Container>
    </>
  );
};

export default ProductPage;
