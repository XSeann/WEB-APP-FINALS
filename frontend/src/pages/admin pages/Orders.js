import { useState, useEffect } from 'react';
import axios from 'axios';

import Navbar from '../../components/Navbar'
import './Orders.css'

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [itemQuantity, setItemQuantity] = useState([]);
    const [orderSuccess, setOrderSuccess] = useState(0);
    const [successMsg, setSuccessMsg] = useState('');
    const [errorMsg, setErrorMsg] = useState('');


    const itemDiminished = async (id, itemNum, itemNumSold) => {
        console.log(id, itemNum)
        try {
            const response = await axios.put(`http://localhost:3001/api/updateItemsNumber`, {
                id: id,
                itemsLeft: itemNum,
                numbersSold: itemNumSold
            });

            setSuccessMsg('Order marked as sent successfully.');
            setErrorMsg('');
            
        } catch (error) {
            setErrorMsg('Failed to update order status.');
            setSuccessMsg('');
        }
    }

    const orderSent = async (id, quantity, name) => {
        setOrderSuccess(prev => prev+1);
        let itemNum;
        let itemId;
        let itemNumSold;
        for (let i = 0; i < itemQuantity.length; i++) {
            if (itemQuantity[i].itemName === name) {
                itemNum = itemQuantity[i].itemsLeft - quantity
                itemId = itemQuantity[i].id
                itemNumSold = itemQuantity[i].numbersSold + quantity
            }
        }
        try {
            const response = await axios.put(`http://localhost:3001/api/updateOrderStatus`, {
                id: id,
                status: 'Ok'
            });

            itemDiminished(itemId, itemNum, itemNumSold)

        } catch (error) {
            setErrorMsg('Failed to update order status.');
            setSuccessMsg('');
        }
    }

    useEffect(() => {
        const getOrders = async () => {
            try {
                const response = await axios.get(`http://localhost:3001/api/getOrders/`);
                let dd = []
                for (let i = response.data.length-1; i >= 0; i--) {
                    dd.push(response.data[i])
                }
                setOrders(dd)
            } catch (error) {
                setOrders([])
            }
        }

        const getItemQuantity = async () => {
            try {
                const response = await axios.get(`http://localhost:3001/api/getItemQuantity`);
                setItemQuantity(response.data)
            } catch (error) {
                setItemQuantity([])
            }
        }

        getOrders();
        getItemQuantity();
    }, [orderSuccess])

    useEffect(() => {
        if (successMsg || errorMsg) {
            const timer = setTimeout(() => {
            setSuccessMsg('');
            setErrorMsg('');
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [successMsg, errorMsg]);

    //{}

    return(
        <div className="orders-container">
            <Navbar />
            <div className="orders-body">
                <h2 className="orders-title">Customer Orders</h2>

                {/* Alerts */}
                {successMsg && (
                    <div className="orders-alert success">
                    {successMsg}
                    </div>
                )}

                {errorMsg && (
                    <div className="orders-alert error">
                    {errorMsg}
                    </div>
                )}
                {orders && orders.map((item) => (
                    <div key={item.id} className="orders-card">
                        <img
                            src={item.itemImage}
                            alt={item.itemName}
                            className="orders-item-image"
                        />

                        <div className="orders-info">
                            <h3 className="orders-item-name">{item.itemName}</h3>

                            <p><strong>Quantity:</strong> {item.itemQuantity}</p>
                            <p><strong>Total:</strong> ₱{item.itemTotalPrice}</p>
                            <p><strong>Email:</strong> {item.email}</p>
                            <p><strong>Address:</strong> {item.address}</p>
                            <p><strong>Contact:</strong> {item.contactNum}</p>

                            <p className={`orders-status ${item.status === 'Ok' ? 'ok' : 'pending'}`}>
                                Status: {item.status}
                            </p>
                            {item.status !== 'Ok' && (
                            <button
                                className="orders-action-btn"
                                onClick={() =>
                                orderSent(item.id, item.itemQuantity, item.itemName)
                                }
                            >
                                Mark as Sent
                            </button>
                            )}
                        </div>
                    </div>
                ))}
                {!orders.length && (
                    <div className="orders-empty">No Orders Yet...</div>
                )}
            </div>
        </div>
    )
}

export default Orders