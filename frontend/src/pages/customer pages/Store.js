import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

import Navbar from '../../components/Navbar';

import './Store.css';


const Store = () => {
    const [allItems, setAllItems] = useState([]);


    useEffect(() => {
        const fetchItems = async () => {
            try {
                const response = await fetch('http://localhost:3001/api/getItems');
                const data = await response.json();
                setAllItems(data);
            } catch (error) {
                setAllItems([]);
                console.error('Error fetching items:', error);
            }
        };
        fetchItems();
    }, []);

    return (
        <div className="store-container">
            <Navbar />
            <div className='store-body'>
                <h2 className="store-title">Store</h2>

                <div className="items-grid-store">
                    {allItems.map((item) => (
                        <div key={item.itemName} className="item-card-store">
                            <div className="item-card-content">
                                <img
                                    src={item.itemImage}
                                    alt={item.itemName}
                                    className="item-image-store"
                                />

                                <h3 className="item-name-store">
                                    {item.itemName}
                                </h3>

                                <p className="item-price-store">
                                    ₱{item.itemPrice}
                                </p>

                                <div className="item-meta-store">
                                    <span className="item-starRating-store">
                                    ⭐ {item.starRating}
                                    </span>
                                    <span className="item-numbersSold-store">
                                    Sold: {item.numbersSold}
                                    </span>
                                </div>
                            </div>  
                            <Link
                            to={`/store/${item.itemName}`}
                            className="item-buy-store"
                            >
                            View / Buy
                            </Link>
                        </div>
                    ))}
                </div>    

            </div>
        </div>
    );
}

export default Store;