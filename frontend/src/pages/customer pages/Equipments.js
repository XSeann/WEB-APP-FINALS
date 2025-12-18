import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

import Navbar from '../../components/Navbar';

import './Equipments.css';


const Equipments = () => {
    const [allItems, setAllItems] = useState([]);


    useEffect(() => {
        const fetchItems = async () => {
            try {
                const response = await fetch('http://localhost:3001/api/getItems/Equipment');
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
        <div className="store-equipment-container">
            <Navbar />
            <div className='store-equipment-body'>
                <h2 className="store-equipment-title">Equipments</h2>

                <div className="items-equipment-grid-store">
                    {allItems.map((item) => (
                        <div key={item.itemName} className="item-equipment-card-store">
                            <div className="item-equipment-card-content">
                                <img
                                    src={item.itemImage}
                                    alt={item.itemName}
                                    className="item-equipment-image-store"
                                />

                                <h3 className="item-equipment-name-store">
                                    {item.itemName}
                                </h3>

                                <p className="item-equipment-price-store">
                                    ₱{item.itemPrice}
                                </p>

                                <div className="item-equipment-meta-store">
                                    <span className="item-equipment-starRating-store">
                                    ⭐ {item.starRating}
                                    </span>
                                    <span className="item-equipment-numbersSold-store">
                                    Sold: {item.numbersSold}
                                    </span>
                                </div>
                            </div>  
                            <Link
                            to={`/store/${item.itemName}`}
                            className="item-equipment-buy-store"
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

export default Equipments;