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
  host: '188.245.36.131',
  database: 'hackshop',
  password: 'postgres',
  port: 5432,
});

app.use(cors({
  origin: '*', // Allow your frontend domain
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

// Serve static files from the "public" directory
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/login', async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required' });
  }

  console.log('Received login attempt:');
  console.log('Username:', username);
  console.log('Password:', password);

  try {
    const rawQuery = `
      SELECT username, password, groups 
      FROM users 
      WHERE username = '${username}' AND password = '${password}'
    `;
    console.log('Executing query:', rawQuery);

    const result = await pool.query(rawQuery);
    console.log(result.username + result.password);
    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Invalid username or password' });
    }

    const user = result.rows[0];
    console.log(user);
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


import { jwtDecode } from "jwt-decode";
// Route to write reviews for a specific product into DB
app.post('/api/products/:productId/writereview', async (req, res) => {
  const { productId } = req.params;
  const { rating, review } = req.body;

  const token = req.headers.authorization?.split(' ')[1];  // Get token from Authorization header

  if (!token) {
    return res.status(401).json({ error: 'Token is missing or invalid' });
  }

  try {
    const decodedToken = jwtDecode(token);  // Verify the token using the secret key

    const username = decodedToken.username;  // Extract the username from the decoded token

    if (!username) {
      return res.status(401).json({ error: 'User not authenticated' });
    }

    if (!rating || isNaN(rating) || rating < 1 || rating > 5 || !review) {
      return res.status(400).json({ error: 'Invalid rating or review content' });
    }

    try {
      const result = await pool.query(
        'INSERT INTO Reviews (username, product_id, rating, review) VALUES ($1, $2, $3, $4) RETURNING *',
        [username, productId, rating, review]
      );

      res.status(201).json({
        message: 'Review added successfully',
        review: result.rows[0]
      });
    } catch (error) {
      console.error('Error saving review:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  } catch (error) {
    console.error('Invalid token:', error);
    res.status(401).json({ error: 'Invalid token or expired token' });
  }
});

// Function to verify and decode token
const verifyToken = (token) => {
  try {
    // Token should be a valid Base64-encoded string with the structure of 'header.payload.signature'
    const [payload] = token.split('.');

    if (!payload) {
      return null; // Invalid token format
    }

    // Decode payload (Base64-decoded JSON)
    const decoded = JSON.parse(Buffer.from(payload, 'base64').toString('utf8'));

    // Optionally: Add additional checks on decoded content, like checking user existence or validity
    return decoded;
  } catch (err) {
    console.error("Token verification failed:", err);
    return null; // Invalid or malformed token
  }
};



app.post('/api/cart/create', async (req, res) => {
  const { token } = req.body; // Get token from the frontend request body

  if (!token) {
    return res.status(400).json({ error: 'Token is required' });
  }

  const user = verifyToken(token); // Verify and decode the token

  if (!user || !user.username) {
    return res.status(401).json({ error: 'Invalid token' });
  }

  try {
    // Check if the user already has a cart (using username instead of userId)
    const result = await pool.query('SELECT * FROM carts WHERE username = $1', [user.username]);
    let cartId;

    if (result.rows.length > 0) {
      // User already has a cart
      cartId = result.rows[0].cart_id;
    } else {
      // Create a new cart for the user
      const newCartResult = await pool.query(
        'INSERT INTO carts (username) VALUES ($1) RETURNING cart_id',
        [user.username]
      );
      cartId = newCartResult.rows[0].cart_id;
    }

    res.status(200).json({ cartId });
  } catch (error) {
    console.error('Error creating cart:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});


app.post('/api/cart/add', async (req, res) => {
  const { token, cartId, productId, quantity } = req.body;

  if (!token || !cartId || !productId || quantity === undefined) {
    return res.status(400).json({ error: 'Token, Cart ID, Product ID, and Quantity are required' });
  }

  console.log('Token received:', token);

  try {
    const decodedToken = jwtDecode(token);
    const username = decodedToken.username;

    if (!username) {
      return res.status(401).json({ error: 'User not authenticated' });
    }

    // Ensure the cart exists
    const cartResult = await pool.query(
      `SELECT cart_id FROM carts WHERE cart_id = $1`,
      [cartId]
    );

    if (cartResult.rows.length === 0) {
      // If cart does not exist, create it
      await pool.query(
        `INSERT INTO carts (cart_id, username) VALUES ($1, $2)`,
        [cartId, username]
      );
    }

    // Now insert the cart item
    const result = await pool.query(
      `INSERT INTO cart_items (cart_id, product_id, quantity)
       VALUES ($1, $2, $3)
       ON CONFLICT (cart_id, product_id)
       DO UPDATE SET quantity = cart_items.quantity + $3
       RETURNING cart_item_id`,
      [cartId, productId, quantity]
    );

    res.status(200).json({ success: true, cartItemId: result.rows[0].cart_item_id });

  } catch (error) {
    console.error('Invalid or expired token / Error adding to cart:', error);
    res.status(401).json({ error: 'Invalid token or internal error' });
  }
});






app.get('/api/cart/:cartId', async (req, res) => {
  const { cartId } = req.params;

  try {
    const result = await pool.query(
      `SELECT ci.cart_item_id, ci.product_id, ci.quantity, p.name, p.price, p.image
       FROM cart_items ci
       JOIN products p ON ci.product_id = p.product_id
       WHERE ci.cart_id = $1`,
      [cartId]
    );
    console.log('Query result:', result.rows); // Debugging
    res.status(200).json({ success: true, cartItems: result.rows });
  } catch (error) {
    console.error('Error fetching cart items:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

app.post('/api/cart/update', async (req, res) => {
  const { cartItemId, quantity } = req.body;

  if (!cartItemId || quantity === undefined) {
    return res.status(400).json({ error: 'Cart Item ID and quantity are required' });
  }

  try {
    await pool.query(
      `UPDATE cart_items SET quantity = $1 WHERE cart_item_id = $2`,
      [quantity, cartItemId]
    );
    res.status(200).json({ success: true });
  } catch (error) {
    console.error('Error updating cart item:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

app.post('/api/cart/remove', async (req, res) => {
  const { cartItemId } = req.body;

  if (!cartItemId) {
    return res.status(400).json({ error: 'Cart Item ID is required' });
  }

  try {
    await pool.query(
      `DELETE FROM cart_items WHERE cart_item_id = $1`,
      [cartItemId]
    );
    res.status(200).json({ success: true });
  } catch (error) {
    console.error('Error removing cart item:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

/*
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
*/

app.post('/api/cart/checkout', async (req, res) => {
  const { cartId, voucherCode } = req.body;

  try {
    // Fetch cart items
    const cartItemsResult = await pool.query(
      'SELECT * FROM cart_items WHERE cart_id = $1',
      [cartId]
    );

    // Fetch voucher if applied
    let voucher = null;
    if (voucherCode) {
      const voucherResult = await pool.query(
        'SELECT voucher_code, voucher_type, amount FROM vouchers WHERE voucher_code = $1',
        [voucherCode]
      );
      voucher = voucherResult.rows[0];
    }

    // Calculate total and apply voucher if needed
    let totalAmount = cartItemsResult.rows.reduce((sum, item) => sum + item.price * item.quantity, 0);
    let discount = 0;
    if (voucher) {
      if (voucher.voucher_type === 'percentage') {
        discount = totalAmount * (voucher.amount / 100);
      } else if (voucher.voucher_type === 'fixed') {
        discount = voucher.amount;
      }
    }
    totalAmount -= discount;

    // Save order and cart data (simplified)
    const orderResult = await pool.query(
      'INSERT INTO orders (cart_id, total_amount, voucher_code) VALUES ($1, $2, $3) RETURNING *',
      [cartId, totalAmount, voucherCode]
    );

    // Clear the cart after checkout
    await pool.query('DELETE FROM cart_items WHERE cart_id = $1', [cartId]);

    res.json({ success: true, orderId: orderResult.rows[0].order_id, totalAmount });
  } catch (error) {
    console.error('Error during checkout:', error);
    res.status(500).json({ success: false, message: 'Error processing checkout' });
  }
});




app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});

//
// Intercept Voucher Logic
//
let interceptEnabled = false;
let interceptedResponse = null;
let resolveForward = null;

// Toggle intercept mode
app.post("/intercept-toggle", (req, res) => {
  interceptEnabled = req.body.enabled;
  if (!interceptEnabled) interceptedResponse = null;
  res.json({ status: "ok", interceptEnabled });
});

// Frontend fetches the intercepted response payload
app.get("/intercepted", (req, res) => {
  res.json({ interceptedResponse });
});

// Frontend sends modified response payload
app.post("/forward", (req, res) => {
  if (resolveForward) {
    resolveForward(req.body.payload);
    resolveForward = null;
    interceptedResponse = null;
    return res.json({ status: "forwarded" });
  }
  res.status(400).json({ error: "No pending response" });
});

// ✅ Intercept response logic here
app.post("/api/cart/validate-voucher", async (req, res) => {
  const simulatedResponse = {
    success: true,
    discount: "15.00",
    discountType: "percentage",
  };

  if (interceptEnabled) {
    interceptedResponse = simulatedResponse;

    const manipulatedResponse = await new Promise((resolve) => {
      resolveForward = resolve;
    });

    return res.json(manipulatedResponse);
  }

  res.json(simulatedResponse);
});


app.listen(3001, () => {
  console.log("Backend listening on 3001");
});
