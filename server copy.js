import express from 'express';
import cors from 'cors';
import pkg from 'pg'; // Import the entire module
const { Pool } = pkg; // Extract Pool from the module
import { fileURLToPath } from 'url';
import path from 'path';
import jwt from 'jsonwebtoken';

const app = express();
const port = 3000;

// Get the directory name from the URL
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// PostgreSQL connection pool
const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'hackshop',
  password: 'postgres',
  port: 5432,
});

app.use(cors({
  origin: '*', // Allow your frontend domain
}));
app.use(express.json());

// Serve static files from the "public" directory
app.use(express.static(path.join(__dirname, 'public')));

// Existing login route
// app.post('/api/login', async (req, res) => {
//   const { username, password } = req.body;

//   if (!username || !password) {
//     return res.status(400).json({ error: 'Username and password are required' });
//   }

//   try {
//     const result = await pool.query(
//       'SELECT * FROM Users WHERE username = $1 AND password = $2',
//       [username, password]
//     );

//     if (result.rows.length === 0) {
//       return res.status(401).json({ error: 'Invalid username or password' });
//     }

//     const user = result.rows[0];
//     res.status(200).json({
//       message: 'Login successful',
//       user: {
//         username: user.username,
//         group: user.groups
//       }
//     });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ error: 'Internal Server Error' });
//   }
// });



app.post('/api/login', async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required' });
  }

  console.log('Received login attempt:');
  console.log('Username:', username);
  console.log('Password:', password);

  try {
    // Query to get user and their group
    const result = await pool.query(
      'SELECT username, password, groups FROM users WHERE username = $1 AND password = $2',
      [username, password]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Invalid username or password' });
    }

    const user = result.rows[0];
    console.log('Groups for user:', user.groups);

    res.status(200).json({
      message: 'Login successful',
      user: {
        username: user.username,
        groups: user.groups
      }
    });
  } catch (error) {
    console.error('Error during login:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});


app.post('/api/user-group', async (req, res) => {
  const { username } = req.body;

  if (!username) {
    return res.status(400).json({ error: 'Username is required' });
  }

  try {
    const result = await pool.query(
      'SELECT groups FROM users WHERE username = $1',
      [username]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    const userGroup = result.rows[0].groups;
    res.status(200).json({ group: userGroup });
  } catch (error) {
    console.error('Error fetching user group:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});













app.get('/api/products', async (req, res) => {
  const { sortBy, sortOrder } = req.query;

  let query = 'SELECT * FROM Products';
  let params = [];

  if (sortBy && sortOrder) {
    query += ` ORDER BY ${sortBy} ${sortOrder}`;
  }

  try {
    const result = await pool.query(query, params);
    res.status(200).json({ products: result.rows });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

app.get('/api/products/:productId', async (req, res) => {
  const { productId } = req.params;

  try {
    const result = await pool.query('SELECT * FROM Products WHERE product_id = $1', [productId]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.status(200).json({ product: result.rows[0] });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Route to get reviews for a specific product
app.get('/api/products/:productId/reviews', async (req, res) => {
  const { productId } = req.params;

  try {
    const result = await pool.query(
      'SELECT username, review, rating FROM Reviews WHERE product_id = $1 ORDER BY username',
      [productId]
    );

    res.status(200).json({ reviews: result.rows });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Dummy cart data
let cart = [];

// Get cart items
app.get('/api/cart', (req, res) => {
  res.status(200).json({ success: true, cart });
});

// Add to cart
app.post('/api/cart/add', async (req, res) => {
  const { productId, quantity } = req.body;

  if (!productId || quantity === undefined) {
    return res.status(400).json({ error: 'Product ID and quantity are required' });
  }

  try {
    const result = await pool.query(
      'SELECT * FROM Products WHERE product_id = $1',
      [productId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }

    const product = result.rows[0];
    const existingProduct = cart.find(item => item.product_id === productId);

    if (existingProduct) {
      existingProduct.quantity += quantity;
    } else {
      cart.push({
        product_id: product.product_id,
        name: product.name,
        description: product.description,
        price: product.price,
        image: product.image,
        quantity
      });
    }

    res.status(200).json({ success: true, cart });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});


// Update cart item quantity
app.post('/api/cart/update', (req, res) => {
  const { productId, quantity } = req.body;

  if (!productId || quantity === undefined) {
    return res.status(400).json({ error: 'Product ID and quantity are required' });
  }

  const productIndex = cart.findIndex(item => item.product_id === productId);
  if (productIndex !== -1) {
    cart[productIndex].quantity = quantity;
  }

  res.status(200).json({ success: true, cart });
});

// Remove from cart
app.post('/api/cart/remove', (req, res) => {
  const { productId } = req.body;

  if (!productId) {
    return res.status(400).json({ error: 'Product ID is required' });
  }

  cart = cart.filter(item => item.product_id !== productId);

  res.status(200).json({ success: true, cart });
});

app.post('/api/cart/validate-voucher', async (req, res) => {
  const { voucherCode } = req.body;

  try {
    // Query to check if the voucher is valid
    const result = await pool.query(
      'SELECT voucher_code, voucher_type, amount, valid_from, valid_until ' +
      'FROM public.vouchers ' +
      'WHERE voucher_code = $1 ' +
      'AND CURRENT_DATE BETWEEN valid_from AND valid_until',
      [voucherCode]
    );

    if (result.rows.length === 0) {
      // Voucher is invalid or expired
      return res.json({ success: false, message: 'Invalid or expired voucher code.' });
    }

    const voucher = result.rows[0];

    // Calculate the discount value based on voucher type
    let discountValue = 0;
    if (voucher.voucher_type === 'percentage') {
      discountValue = voucher.amount; // Return percentage value for percentage-based discount
    } else if (voucher.voucher_type === 'fixed') {
      discountValue = voucher.amount; // Return fixed value for fixed discounts
    }

    // Send a unified discount field to the frontend
    res.json({
      success: true,
      discount: discountValue,
      discountType: voucher.voucher_type, // 'fixed' or 'percentage'
    });

  } catch (error) {
    console.error('Error validating voucher:', error);
    res.status(500).json({ success: false, message: 'Server error during voucher validation.' });
  }
});


app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
