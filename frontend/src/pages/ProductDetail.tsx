import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Grid,
  Typography,
  Button,
  Box,
  Card,
  CardMedia,
  TextField,
  CircularProgress,
  Chip,
} from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../store/store';
import { fetchProduct } from '../store/slices/productSlice';
import { addToCart, updateQuantity } from '../store/slices/cartSlice';
import { toast } from 'react-toastify';
import { formatPrice } from '../utils/priceFormatter';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const { product, loading } = useSelector((state: RootState) => state.products);
  const { items } = useSelector((state: RootState) => state.cart);
  const [quantity, setQuantity] = React.useState(1);

  useEffect(() => {
    if (id) {
      dispatch(fetchProduct(id));
    }
  }, [id, dispatch]);

  const cartItem = items.find((item) => item.productId === id);

  const handleAddToCart = () => {
    if (product) {
      if (cartItem) {
        dispatch(updateQuantity({ productId: product._id, quantity: cartItem.quantity + quantity }));
      } else {
        dispatch(addToCart({
          productId: product._id,
          name: product.name,
          price: product.price,
          quantity,
          image: product.image,
        }));
      }
      toast.success('Product added to cart!');
    }
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 8, textAlign: 'center' }}>
        <CircularProgress />
      </Container>
    );
  }

  if (!product) {
    return (
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Typography variant="h5">Product not found</Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Button onClick={() => navigate(-1)} sx={{ mb: 2 }}>
        ← Back
      </Button>
      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardMedia
              component="img"
              image={product.image || '/placeholder-product.jpg'}
              alt={product.name}
              sx={{ height: '500px', objectFit: 'cover' }}
            />
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Typography variant="h4" component="h1" gutterBottom>
            {product.name}
          </Typography>
          <Box sx={{ mb: 2 }}>
            <Chip label={product.category} color="primary" sx={{ mr: 1 }} />
            {product.stock > 0 ? (
              <Chip label="In Stock" color="success" />
            ) : (
              <Chip label="Out of Stock" color="error" />
            )}
          </Box>
          <Typography variant="h3" color="primary" gutterBottom>
            {formatPrice(product.price)}
          </Typography>
          <Typography variant="body1" paragraph sx={{ mb: 3 }}>
            {product.description}
          </Typography>
          <Box sx={{ mb: 3 }}>
            <Typography variant="subtitle2" gutterBottom>
              Stock Available: {product.stock}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
            <TextField
              type="number"
              label="Quantity"
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, Math.min(Number(e.target.value), product.stock)))}
              inputProps={{ min: 1, max: product.stock }}
              sx={{ width: '100px' }}
            />
            <Button
              variant="contained"
              size="large"
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              sx={{ flexGrow: 1 }}
            >
              {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
            </Button>
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
};

export default ProductDetail;

