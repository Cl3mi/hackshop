// // Middleware to check if the user is an admin
// const checkAdmin = async (req, res, next) => {
//     const { username } = req.body;
  
//     try {
//       const result = await pool.query('SELECT groups FROM Users WHERE username = $1', [username]);
  
//       if (result.rows.length === 0) {
//         return res.status(404).json({ error: 'User not found' });
//       }
  
//       const user = result.rows[0];
  
//       if (user.groups === 'admin') {
//         next();
//       } else {
//         res.status(403).json({ error: 'Access denied' });
//       }
//     } catch (error) {
//       console.error(error);
//       res.status(500).json({ error: 'Internal Server Error' });
//     }
//   };
  
//   // Route to get admin status
//   app.get('/api/check-admin', checkAdmin, (req, res) => {
//     res.status(200).json({ message: 'You are an admin!' });
//   });
  