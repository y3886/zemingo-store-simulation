import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Box,
  Typography,
  TextField,
  Button,
  MenuItem,
  Alert,
  CircularProgress,
  AppBar,
  Toolbar,
  IconButton,
  Divider,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import {
  ArrowBack,
  Add,
  Inventory as InventoryIcon,
  Delete,
  RemoveCircle,
  AddCircle,
  RestartAlt,
} from '@mui/icons-material';
import { useStore } from '../context/StoreContext';
import { InventoryItem } from '../types';

/**
 * Inventory Management Page
 * Demonstrates advanced UI patterns with:
 * - Material-UI DataTable
 * - Context API for state management
 * - Confirmation dialogs
 * - Real-time quantity controls
 */
const InventoryPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    products,
    fetchProducts,
    inventory,
    inventoryLoading,
    inventoryError,
    fetchInventory,
    updateInventory,
    replaceInventory,
    resetInventory: resetInventoryAPI,
  } = useStore();

  const [selectedProduct, setSelectedProduct] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [successMessage, setSuccessMessage] = useState('');
  const [resetDialogOpen, setResetDialogOpen] = useState(false);

  useEffect(() => {
    fetchProducts();
    fetchInventory();
  }, [fetchProducts, fetchInventory]);

  const handleAddItem = async () => {
    if (!selectedProduct) {
      return;
    }

    const newItem: InventoryItem = {
      name: selectedProduct,
      quantity: quantity,
    };

    const success = await updateInventory([newItem]);
    if (success) {
      setSuccessMessage(`Added ${quantity} unit(s) of ${selectedProduct}!`);
      setSelectedProduct('');
      setQuantity(1);
      setTimeout(() => setSuccessMessage(''), 3000);
    }
  };

  const handleUpdateQuantity = async (name: string, currentQuantity: number, delta: number) => {
    const newQuantity = currentQuantity + delta;
    if (newQuantity < 1) return;

    const updatedInventory = inventory.map((item) =>
      item.name === name ? { ...item, quantity: newQuantity } : item
    );
    const success = await replaceInventory(updatedInventory);
    if (!success) {
      // If failed, refetch to sync with server
      await fetchInventory();
    }
  };

  const handleDeleteItem = async (name: string) => {
    const updatedInventory = inventory.filter((item) => item.name !== name);
    const success = await replaceInventory(updatedInventory);
    if (success) {
      setSuccessMessage(`Removed ${name} from inventory!`);
      setTimeout(() => setSuccessMessage(''), 3000);
    }
  };

  const handleReset = async () => {
    const success = await resetInventoryAPI();
    if (success) {
      setSuccessMessage('Inventory reset successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
    }
    setResetDialogOpen(false);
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
          <InventoryIcon sx={{ mr: 2 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Inventory Management
          </Typography>
          <Button color="inherit" onClick={() => navigate('/products')} sx={{ mr: 2 }}>
            Products
          </Button>
          <Button
            color="inherit"
            startIcon={<RestartAlt />}
            onClick={() => setResetDialogOpen(true)}
            disabled={inventory.length === 0}
          >
            Reset
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        {/* Add Item Form */}
        <Card elevation={3} sx={{ mb: 4 }}>
          <CardContent>
            <Typography variant="h5" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
              <Add sx={{ mr: 1 }} />
              Add to Inventory
            </Typography>
            <Divider sx={{ mb: 3 }} />

            <Box display="flex" gap={2} alignItems="flex-start">
              <TextField
                select
                fullWidth
                label="Select Product"
                value={selectedProduct}
                onChange={(e) => setSelectedProduct(e.target.value)}
                disabled={inventoryLoading}
                sx={{ flex: 2 }}
              >
                <MenuItem value="">
                  <em>Choose a product...</em>
                </MenuItem>
                {products.map((product) => (
                  <MenuItem key={product.name} value={product.name}>
                    {product.name}
                  </MenuItem>
                ))}
              </TextField>

              <TextField
                type="number"
                label="Quantity"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                disabled={inventoryLoading}
                inputProps={{ min: 1 }}
                sx={{ flex: 1 }}
              />

              <Button
                variant="contained"
                onClick={handleAddItem}
                disabled={inventoryLoading || !selectedProduct}
                startIcon={<Add />}
                sx={{ height: 56 }}
              >
                Add
              </Button>
            </Box>

            {successMessage && (
              <Alert severity="success" sx={{ mt: 2 }}>
                {successMessage}
              </Alert>
            )}

            {inventoryError && (
              <Alert severity="error" sx={{ mt: 2 }}>
                {inventoryError}
              </Alert>
            )}
          </CardContent>
        </Card>

        {/* Inventory Table */}
        <Card elevation={3}>
          <CardContent>
            <Typography variant="h5" gutterBottom>
              Current Inventory
            </Typography>
            <Divider sx={{ mb: 2 }} />

            {inventoryLoading && !inventory.length ? (
              <Box display="flex" justifyContent="center" p={4}>
                <CircularProgress />
              </Box>
            ) : inventory.length === 0 ? (
              <Box textAlign="center" p={4}>
                <Typography variant="body1" color="text.secondary">
                  No items in inventory. Add your first item above!
                </Typography>
              </Box>
            ) : (
              <TableContainer component={Paper} variant="outlined">
                <Table>
                  <TableHead>
                    <TableRow sx={{ backgroundColor: 'action.hover' }}>
                      <TableCell>
                        <strong>Product Name</strong>
                      </TableCell>
                      <TableCell align="center">
                        <strong>Quantity</strong>
                      </TableCell>
                      <TableCell align="center">
                        <strong>Actions</strong>
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {inventory.map((item) => (
                      <TableRow key={item.name} hover>
                        <TableCell>{item.name}</TableCell>
                        <TableCell align="center">
                          <Box display="flex" alignItems="center" justifyContent="center" gap={1}>
                            <IconButton
                              size="small"
                              onClick={() => handleUpdateQuantity(item.name, item.quantity, -1)}
                              disabled={item.quantity <= 1}
                            >
                              <RemoveCircle />
                            </IconButton>
                            <Typography variant="h6" sx={{ minWidth: 40, textAlign: 'center' }}>
                              {item.quantity}
                            </Typography>
                            <IconButton
                              size="small"
                              onClick={() => handleUpdateQuantity(item.name, item.quantity, 1)}
                            >
                              <AddCircle />
                            </IconButton>
                          </Box>
                        </TableCell>
                        <TableCell align="center">
                          <IconButton
                            color="error"
                            onClick={() => handleDeleteItem(item.name)}
                            size="small"
                          >
                            <Delete />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </CardContent>
        </Card>
      </Container>

      {/* Reset Confirmation Dialog */}
      <Dialog open={resetDialogOpen} onClose={() => setResetDialogOpen(false)}>
        <DialogTitle>Reset Inventory?</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to reset the entire inventory? This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setResetDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleReset} color="error" variant="contained">
            Reset
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default InventoryPage;
