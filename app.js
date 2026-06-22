const express = require('express');
const app = express();

app.get('/users', (req, res) => {

  const query =
    `SELECT * FROM users WHERE id=${req.query.id}`;
    const users = await db.query(query);

  res.send(query);
});

app.listen(3000);