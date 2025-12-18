import { useEffect, useState } from 'react';
import axios from 'axios';
import Navbar from '../../components/Navbar';
import './Inventory.css';

const Inventory = () => {
    const [itemImage, setItemImage] = useState(null);
    const [itemName, setItemName] = useState('');
    const [itemDesc, setItemDesc] = useState('');
    const [itemPrice, setItemPrice] = useState(0);
    const [itemsLeft, setItemsLeft] = useState(0);
    const [itemClass, setItemClass] = useState('');
    const [newItemAdded, setNewItemAdded] = useState(0);

    const [items, setItems] = useState([]);
    const [updateToggle, setUpdateToggle] = useState(false);
    const [newUpdate, setNewUpdate] = useState(0);
    const [deletedItems, setDeletedItems] = useState(0);
    const [successMsg, setSuccessMsg] = useState('');
    const [errorMsg, setErrorMsg] = useState('');

    const convertImg = (e) => {
        const file = e.target.files[0];

        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setItemImage(reader.result);
            }
            reader.readAsDataURL(file);
        }
    }

    const SubmitNewProduct = async (e) => {
        e.preventDefault();

        if (!itemImage || !itemName || !itemDesc || itemPrice <= 0 || itemsLeft <= 0) {
            setErrorMsg('Failed to add item. Please Fill All the Fields.');
            setSuccessMsg('');
            return;
        }

        try {
            const response = await axios.post('http://localhost:3001/api/addInventoryItem', {
                itemImage: itemImage,
                itemName: itemName,
                itemDescription: itemDesc,
                itemClass: itemClass,
                itemPrice: itemPrice,
                itemsLeft: itemsLeft,
                starRating: 0,
                ratingNumbers: 0,
                reviewText: '',
                numbersSold: 0
            })
            setItemImage(null);
            setItemName('');
            setItemDesc('');
            setItemClass('');
            setItemPrice(0);
            setItemsLeft(0);
            setSuccessMsg('Item successfully added to inventory.');
            setErrorMsg('');
            setNewItemAdded(prev => prev + 1);
        } catch (error) {
            setErrorMsg('Failed to add item. Please try again.');
            setSuccessMsg('');
            console.error('Error adding new product:', error);
        }
    }

    const modifyItem = (itemImage, itemName, itemDescription, itemClass, itemPrice, itemsLeft) => {
        setUpdateToggle(true);
        setItemImage(itemImage);
        setItemName(itemName);
        setItemDesc(itemDescription);
        setItemClass(itemClass);
        setItemPrice(itemPrice);
        setItemsLeft(itemsLeft);
        console.log('Modify item:', itemName);
    }

    const cancelUpdate = () => {
        setUpdateToggle(false);
        setItemImage(null);
        setItemName('');
        setItemDesc('');
        setItemClass('');
        setItemPrice(0);
        setItemsLeft(0);
    }

    const updateInventoryItem = async (e) => {
        e.preventDefault();
        if (!itemImage || !itemName || !itemDesc || !itemClass || itemPrice <= 0 || itemsLeft <= 0) {
            setErrorMsg('Failed to update item. Please Fill All the Fields.');
            setSuccessMsg('');
            return;
        }

        try {
            const response = await axios.put('http://localhost:3001/api/updateInventoryItem', {
                itemImage: itemImage,
                itemName: itemName,
                itemDescription: itemDesc,
                itemClass: itemClass,
                itemPrice: itemPrice,
                itemsLeft: itemsLeft
            });
            cancelUpdate();
            setSuccessMsg('Item successfully updated.');
            setErrorMsg('');
            setNewUpdate(prev => prev + 1);
        } catch (error) {
            setErrorMsg('Failed to update item.');
            setSuccessMsg('');
            console.error('Error updating item:', error);
        }
        
    }

    const deleteInventoryItem = async (itemName) => {
        try {
            const response = await axios.delete(`http://localhost:3001/api/deleteInventoryItem/${itemName}`);
            setDeletedItems(prev => prev + 1);
            setSuccessMsg('Item successfully deleted.');
            setErrorMsg('');
        } catch (error) {
            setErrorMsg('Failed to delete item.');
            setSuccessMsg('');
            console.error('Error deleting item:', error);
        }
    }

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get('http://localhost:3001/api/getItems');
                setItems(response.data);
                console.log('Fetched items:', response.data);
            } catch (error) {
                console.error('Error fetching items:', error);
            }
        };
        fetchData();
    }, [newItemAdded, newUpdate, deletedItems]);

    useEffect(() => {
        if (successMsg || errorMsg) {
            const timer = setTimeout(() => {
            setSuccessMsg('');
            setErrorMsg('');
            }, 10000);
            return () => clearTimeout(timer);
        }
    }, [successMsg, errorMsg]);

    return (
        <div className="inventory-container">
            <Navbar />
            <div className="inventory-body">
                <h2 className="inventory-title">Inventory Management</h2>

                {/* FORM CARD */}
                <div className="inventory-form-card">
                    <h3>{updateToggle ? 'Update Item' : 'Add New Item'}</h3>
                    {successMsg && (
                    <div className="inventory-alert success">
                        {successMsg}
                    </div>
                    )}

                    {errorMsg && (
                    <div className="inventory-alert error">
                        {errorMsg}
                    </div>
                    )}
                    <form
                    className="inventory-form"
                    onSubmit={updateToggle ? updateInventoryItem : SubmitNewProduct}
                    >
                        <div className="inventory-form-group">
                            <label>Item Image</label>
                            <input type="file" onChange={convertImg} />
                        </div>

                        <div className="inventory-form-group">
                            <label>Item Name</label>
                            <input
                            type="text"
                            value={itemName}
                            onChange={(e) => setItemName(e.target.value)}
                            />
                        </div>

                        <div className="inventory-form-group">
                            <label>Description</label>
                            <textarea
                            value={itemDesc}
                            onChange={(e) => setItemDesc(e.target.value)}
                            />
                        </div>

                        <div className="inventory-form-row">
                            <div className="inventory-form-group">
                            <label>Item Class</label>
                            <input
                                type="text"
                                value={itemClass}
                                onChange={(e) => setItemClass(e.target.value)}
                            />
                            </div>

                            <div className="inventory-form-group">
                            <label>Price (₱)</label>
                            <input
                                type="number"
                                value={itemPrice}
                                onChange={(e) => setItemPrice(e.target.value)}
                            />
                            </div>

                            <div className="inventory-form-group">
                            <label>Stock</label>
                            <input
                                type="number"
                                value={itemsLeft}
                                onChange={(e) => setItemsLeft(e.target.value)}
                            />
                            </div>
                        </div>

                        <div className="inventory-form-actions">
                            <button type="submit" className="btn-primary">
                            {updateToggle ? 'Update Item' : 'Submit Item'}
                            </button>

                            {updateToggle && (
                            <button
                                type="button"
                                className="btn-secondary"
                                onClick={cancelUpdate}
                            >
                                Cancel
                            </button>
                            )}
                        </div>
                    </form>
                </div>
                {/* INVENTORY LIST */}
                <h3 className="inventory-list-title">Current Inventory</h3>

                <div className="inventory-items-list">
                    {items.map((item) => (
                    <div key={item.itemName} className="inventory-item-card">

                        <img
                        src={item.itemImage}
                        alt={item.itemName}
                        className="inventory-item-image"
                        />

                        <div className="inventory-item-details">
                        <h4>{item.itemName}</h4>
                        <p className="inventory-desc">{item.itemDescription}</p>
                        <p><strong>₱{item.itemPrice}</strong></p>
                        <p>Stock: {item.itemsLeft}</p>

                        <div className="inventory-item-actions">
                            <button
                            className="btn-update"
                            onClick={() =>
                                modifyItem(
                                item.itemImage,
                                item.itemName,
                                item.itemDescription,
                                item.itemClass,
                                item.itemPrice,
                                item.itemsLeft
                                )
                            }
                            >
                            Update
                            </button>

                            <button
                            className="btn-delete"
                            onClick={() => deleteInventoryItem(item.itemName)}
                            >
                            Delete
                            </button>
                        </div>
                        </div>

                    </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
export default Inventory;