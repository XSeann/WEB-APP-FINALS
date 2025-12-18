const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const jwt = require('jsonwebtoken');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: '127.0.0.1',
    user: 'root',
    password: '',
    database: 'web_app_finals',
    port: 3306
});

db.connect((err) => {
    if (err) {
        console.error('Error connecting to the database:', err);
        return;
    }

    console.log('Connected to the MySQL database.');
});

function createToken(user) {
    return jwt.sign({ id: user.id, email: user.email }, 'hahahaha', { expiresIn: '1h' });
}

//Users DB

app.get('/api/getInfo/:id', (req, res) => {
    const userEmail = req.params.id;
    const query = 'SELECT * FROM users WHERE email = ? LIMIT 1';

    db.query(query, [userEmail], (err, results) => {
        if (err) {
            console.error('Error executing query:', err);
            res.status(500).json({ emi: 'Database query failed' });
            return;
        }
        if (results.length === 0) {
            res.status(404).json({ message: 'Item not found' });
            return;
        }
        res.json({user: results[0].email, address: results[0].address, contactNumber: results[0].contactNumber});
    });
});

app.post('/signup', (req, res) => {
    const { email, password, surname, firstName, age, address, contactNumber } = req.body;
    const query = 'INSERT INTO users (email, password, surname, firstName, age, address, contactNumber) VALUES (?, ?, ?, ?, ?, ?, ?)';
    const values = [email, password, surname, firstName, age, address, contactNumber];
    db.query(query, values, (err, results) => {
        if (err) {
            console.error('Error executing query:', err);
            res.status(500).json({ emi: 'Database insert failed' });
            return;
        }
        res.status(201).json({ emi: 'Data inserted successfully', id: results.insertId });
    });
});

app.post('/login', (req, res) => { 
    const { email, password } = req.body;

    // basic validation
    if (!email || !password) {
        return res.status(400).json({ message: "Email and password required" });
    }

    const userChecker = () => {
        
        const queryUser = 'SELECT * FROM users WHERE email = ?';

        db.query(queryUser, [email], (err, userResults) => {
            if (err) {
                console.error('Error executing query:', err);
                res.status(500).json({ emi: 'Database query failed' });
                return;
            }
            if (userResults.length > 0) {
                const queryPassword = 'SELECT * FROM users WHERE password = ?';

                db.query(queryPassword, [password], (err, resultsByPassword) => {
                    if (err) {
                        console.error('Error executing query:', err);
                        res.status(500).json({ emi: 'Database query failed' });
                        return;
                    }
                    if (resultsByPassword.length > 0) {
                        const token = createToken(userResults[0]);
                        res.json({ emi: 'Login successful', user: userResults[0].email, token: token, isAdmin: false });
                    }
                    else {
                        res.status(401).json({ emi: 'Password is incorrect' });
                    }
                });
            } else {
                res.status(401).json({ emi: 'Email not found' });
            }
        });
    }

    const queryEmail = 'SELECT * FROM admin WHERE email = ?';

    db.query(queryEmail, [email], (err, results) => {
        if (err) {
            console.error('Error executing query:', err);
            res.status(500).json({ emi: 'Database query failed' });
            return;
        }

        if (results.length > 0) {

            const queryPassword = 'SELECT * FROM admin WHERE password = ?';

            db.query(queryPassword, [password], (err, resultsByPassword) => {
                if (err) {
                    console.error('Error executing query:', err);
                    res.status(500).json({ emi: 'Database query failed' });
                    return;
                }
                if (resultsByPassword.length > 0) {
                    const token = createToken(results[0]);
                    res.json({ emi: 'Login successful', user: results[0].email, token: token, isAdmin: true });
                }
                else {
                    res.status(401).json({ emi: 'Password is incorrect' });
                }
            });
        } else {
            userChecker();
        }
    });
});

//Orders DB

app.get('/api/getOrders', (req, res) => {
    const query = 'SELECT * FROM orders';

    db.query(query, (err, results) => {
        if (err) {
            console.error('Error executing query:', err);
            res.status(500).json({ emi: 'Database query failed' });
            return;
        }
        res.json(results);
    });
});

app.get('/api/getOrders/:id', (req, res) => {
    const userEmail = req.params.id;
    const query = 'SELECT * FROM orders WHERE email = ?';

    db.query(query, [userEmail], (err, results) => {
        if (err) {
            console.error('Error executing query:', err);
            res.status(500).json({ emi: 'Database query failed' });
            return;
        }
        if (results.length === 0) {
            res.status(404).json({ message: 'Item not found' });
            return;
        }
        res.json(results);
    });
});

app.post('/api/addNewOrder', (req, res) => {
    const { itemImage, itemName, itemQuantity, itemTotalPrice, email, address, contactNum, status } = req.body;
    const query = 'INSERT INTO orders (itemImage, itemName, itemQuantity, itemTotalPrice, email, address, contactNum, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)';
    const values = [itemImage, itemName, itemQuantity, itemTotalPrice, email, address, contactNum, status];

    db.query(query, values, (err, results) => {
        if (err) {
            console.error('Error executing query:', err);
            res.status(500).json({ emi: 'Database insert failed' });
            return;
        }
        res.status(201).json({ emi: 'Data inserted successfully', id: results.insertId });
    });
});

app.put('/api/updateOrderStatus', (req, res) => {
    const { status, id } = req.body;
    const query = 'UPDATE orders SET status = ? WHERE id = ?';
    const values = [status, id];
    db.query(query, values, (err, results) => {
        if (err) {
            console.error('Error executing query:', err);
            res.status(500).json({ emi: 'Database update failed' });
            return;
        }
        res.status(200).json({ emi: 'Data updated successfully' });
    });
});

app.delete('/api/deleteOrder/:id', (req, res) => {
    const orderId = req.params.id;
    const query = 'DELETE FROM orders WHERE id = ?';
    db.query(query, [orderId], (err, results) => {
        if (err) {
            console.error('Error executing query:', err);
            res.status(500).json({ emi: 'Database delete failed' });
            return;
        }
        res.status(200).json({ emi: 'Data deleted successfully' });
    });
});

//Items DB

app.get('/api/getItems', (req, res) => {
    const query = 'SELECT * FROM items';

    db.query(query, (err, results) => {
        if (err) {
            console.error('Error executing query:', err);
            res.status(500).json({ emi: 'Database query failed' });
            return;
        }
        res.json(results);
    });
});

app.get('/api/getItemQuantity', (req, res) => {
    const query = 'SELECT id, itemName, itemsLeft, numbersSold FROM items';

    db.query(query, (err, results) => {
        if (err) {
            console.error('Error executing query:', err);
            res.status(500).json({ emi: 'Database query failed' });
            return;
        }
        res.json(results);
    });
});

app.get('/api/getItem/:itemName', (req, res) => {
    const itemName = req.params.itemName;
    const query = 'SELECT * FROM items WHERE itemName = ? LIMIT 1';

    db.query(query, [itemName], (err, results) => {
        if (err) {
            console.error('Error executing query:', err);
            res.status(500).json({ emi: 'Database query failed' });
            return;
        }
        if (results.length === 0) {
            res.status(404).json({ message: 'Item not found' });
            return;
        }
        res.json(results[0]);
    });
});

app.get('/api/getItems/:itemClass', (req, res) => {
    const itemClass = req.params.itemClass;
    const query = 'SELECT * FROM items WHERE itemClass = ?';

    db.query(query, [itemClass], (err, results) => {
        if (err) {
            console.error('Error executing query:', err);
            res.status(500).json({ emi: 'Database query failed' });
            return;
        }
        if (results.length === 0) {
            res.status(404).json({ message: 'Item not found' });
            return;
        }
        res.json(results);
    });
});

app.post('/api/addInventoryItem', (req, res) => {
    const { itemImage, itemName, itemDescription, itemClass, itemPrice, itemsLeft, starRating, ratingNumbers, reviewText, numbersSold } = req.body;
    const query = 'INSERT INTO items (itemImage, itemName, itemDescription, itemClass, itemPrice, itemsLeft, starRating, ratingNumbers, reviewText, numbersSold) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)';
    const values = [itemImage, itemName, itemDescription, itemClass, itemPrice, itemsLeft, starRating, ratingNumbers, reviewText, numbersSold];

    db.query(query, values, (err, results) => {
        if (err) {
            console.error('Error executing query:', err);
            res.status(500).json({ emi: 'Database insert failed' });
            return;
        }
        res.status(201).json({ emi: 'Data inserted successfully', id: results.insertId });
    });
});

app.put('/api/updateInventoryItem', (req, res) => {
    const { itemImage, itemName, itemDescription, itemClass, itemPrice, itemsLeft } = req.body;
    const query = 'UPDATE items SET itemImage = ?, itemDescription = ?, itemClass = ?, itemPrice = ?, itemsLeft = ? WHERE itemName = ?';
    const values = [itemImage, itemDescription, itemClass, itemPrice, itemsLeft, itemName];
    db.query(query, values, (err, results) => {
        if (err) {
            console.error('Error executing query:', err);
            res.status(500).json({ emi: 'Database update failed' });
            return;
        }
        res.status(200).json({ emi: 'Data updated successfully' });
    });
});

app.put('/api/updateItemsNumber', (req, res) => {
    const {numbersSold, itemsLeft, id} = req.body;

    const query = 'UPDATE items SET numbersSold = ?, itemsLeft = ? WHERE id = ?';
    const values = [numbersSold, itemsLeft, id];

    db.query(query, values, (err, results) => {
        if (err) {
            console.error('Error executing query:', err);
            res.status(500).json({ emi: 'Database insert failed' });
            return;
        }
        res.status(201).json({ emi: 'Data inserted successfully', id: results.insertId });
    });
});

app.put('/api/updateItemsReviews', (req, res) => {
    const {star, review, reviewText, id, name} = req.body;

    const query = 'UPDATE items SET starRating = (starRating*ratingNumbers+?)/(ratingNumbers+1), ratingNumbers = ratingNumbers + 1, reviewText = CONCAT(reviewText, ?) WHERE itemName = ?';
    const values = [star, reviewText, name];

    db.query(query, values, (err, results) => {
        if (err) {
            console.error('Error executing query:', err);
            res.status(500).json({ emi: 'Database insert failed' });
            return;
        }
        const query2 = 'UPDATE orders SET reviewStatus=?, review=?, star=? WHERE id=?'
        db.query(query2, ['ok', review, star, id], (err, results2) => {
            if (err) {
                console.error('Error executing query:', err);
                res.status(500).json({ emi: 'Database insert failed' });
                return;
            }
        })
        res.status(201).json({ emi: 'Data inserted successfully', id: results.insertId });
    });
});

app.delete('/api/deleteInventoryItem/:id', (req, res) => {
    const itemName = req.params.id;
    const query = 'DELETE FROM items WHERE itemName = ?';
    db.query(query, [itemName], (err, results) => {
        if (err) {
            console.error('Error executing query:', err);
            res.status(500).json({ emi: 'Database delete failed' });
            return;
        }
        res.status(200).json({ emi: 'Data deleted successfully' });
    });
});

app.listen(3001, () => {
    console.log('Server is running on port 3001.');
});