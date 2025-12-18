import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

import Navbar from '../../components/Navbar';

import './Drinks.css';


const Drinks = () => {
    const [allItems, setAllItems] = useState([]);


    useEffect(() => {
        const fetchItems = async () => {
            try {
                const response = await fetch('http://localhost:3001/api/getItems/Drink');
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
        <div className="store-drink-container">
            <Navbar />
            <div className='store-drink-body'>
                <h2 className="store-drink-title">Store</h2>

                <div className="items-drink-grid-store">
                    {allItems.map((item) => (
                        <div key={item.itemName} className="item-drink-card-store">
                            <div className="item-drink-card-content">
                                <img
                                    src={item.itemImage}
                                    alt={item.itemName}
                                    className="item-drink-image-store"
                                />

                                <h3 className="item-drink-name-store">
                                    {item.itemName}
                                </h3>

                                <p className="item-drink-price-store">
                                    ₱{item.itemPrice}
                                </p>

                                <div className="item-drink-meta-store">
                                    <span className="item-drink-starRating-store">
                                    ⭐ {item.starRating}
                                    </span>
                                    <span className="item-drink-numbersSold-store">
                                    Sold: {item.numbersSold}
                                    </span>
                                </div>
                            </div>  
                            <Link
                            to={`/store/${item.itemName}`}
                            className="item-drink-buy-store"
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

export default Drinks;