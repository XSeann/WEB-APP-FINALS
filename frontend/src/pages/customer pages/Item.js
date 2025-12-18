import { useState, useEffect, useContext } from 'react';
import { useParams } from 'react-router-dom';
import { UserContext } from '../../App';
import axios from 'axios';

import Navbar from '../../components/Navbar';
import StarRate from '../../components/StarRate';
import './Item.css'

const Item = () => {
    const { user } = useContext(UserContext);

    const [singleItem, setSingleItem] = useState();
    const [itemBuyQuantity, setItemBuyQuantity] = useState(1);
    const [userInfo, setUserInfo] = useState(null);
    const [buySuccess, setBuySuccess] = useState(false);
    const [buyError, setBuyError] = useState(false);
    const { itemName } = useParams();

    const itemBuyLimiter = (mode) => {
        if (mode === 'add' && itemBuyQuantity < singleItem.itemsLeft) {
            setItemBuyQuantity(prev => prev + 1)
        }
        if (mode === 'minus' && itemBuyQuantity > 1) {
            setItemBuyQuantity(prev => prev - 1)
        }
    }

    const sendOrder = async (e) => {
        e.preventDefault()
        const totalPrice = itemBuyQuantity * singleItem.itemPrice
        try {
            const response = await axios.post(`http://localhost:3001/api/addNewOrder`, {
                itemImage: singleItem.itemImage,
                itemName: singleItem.itemName,
                itemQuantity: itemBuyQuantity,
                itemTotalPrice: totalPrice,
                email: userInfo.user,
                address: userInfo.address,
                contactNum: userInfo.contactNumber,
                status: 'On The Way'
            });
            setBuySuccess(true);
        } catch (error) {
            setBuyError(true); 
            console.error('Error updating item:', error);
        }
    };

    useEffect(() => {
        const fetchItem = async () => {
            if (!itemName) return;
            try {
                const res = await fetch(`http://localhost:3001/api/getItem/${itemName}`);
                if (res.status === 404) {
                    setSingleItem(null);
                    return;
                }
                let data = await res.json();
                data.reviewText = data.reviewText.split('space')
                data.reviewText.splice(-1,1)
                for (let i = 0; i < data.reviewText.length; i++) {
                    let arr = data.reviewText[i].split(',')
                    arr.splice(-1,1)
                    data.reviewText[i] = arr
                }
                setSingleItem(data);
            } catch (error) {
                console.error('Error fetching item:', error);
                setSingleItem(null);
            }
        };

        const getUserInfo = async () => {
            try {
                const response = await axios.get(`http://localhost:3001/api/getInfo/${user.user}`);
                setUserInfo(response.data)
            } catch (error) {
                console.error('Error updating item:', error);
            }
        };

        fetchItem();
        getUserInfo();  
    }, []);

    if (singleItem === undefined) {
        return <div className="item-container">Loading...</div>;
    }

    if (singleItem === null) {
        return <div className="item-container">Item not found.</div>;
    }

    return (
        <div className="item-container">
            <Navbar />
            <div className="item-detail">
                {/* Top section */}
                <div className="item-top">
                     <img
                        src={singleItem.itemImage}
                        alt={singleItem.itemName}
                        className="item-image-large"
                    />
                    <div className="item-info">
                        <h2>{singleItem.itemName}</h2>
                        <p className="item-price">₱{singleItem.itemPrice}</p>

                        <div className="item-meta">
                            <p>In stock: {singleItem.itemsLeft}</p>
                            <p>Sold: {singleItem.numbersSold}</p>
                            <p>Rating: ⭐ {singleItem.starRating}</p>
                            <p>Rated by: {singleItem.ratingNumbers}</p>
                            <p className="item-class">
                            Class: {singleItem.itemClass}
                            </p>
                        </div>
                        {/* Buy controls */}
                        <div className="item-buy">
                            <button onClick={() => itemBuyLimiter('minus')}>−</button>
                            <span className="item-quantity">{itemBuyQuantity}</span>
                            <button onClick={() => itemBuyLimiter('add')}>+</button>
                        </div>

                        <form onSubmit={sendOrder}>
                            <button type="submit" className="buy-btn">
                            Buy
                            </button>
                        </form>
                        {/* Success / Error messages */}
                        {buySuccess && (
                            <div className="buy-success">
                            Item successfully purchased!
                            </div>
                        )}

                        {buyError && (
                            <div className="buy-error">
                            Failed to buy item. Please try again.
                            </div>  
                        )}
                    </div>
                </div>
                
                {/* Description */}
                <div className="item-description-box">
                    <h3>Description</h3>
                    <p>{singleItem.itemDescription}</p>
                </div>

                {/* Reviews */}
                <div className="item-reviews">
                    <h3>Customer Reviews</h3>

                    {singleItem.reviewText.map((item, index) => (
                    <div key={index} className="item-review">
                        <p className="review-email">{item[0]}</p>
                        <StarRate pos={parseInt(item[1])} />
                        <div className="review-txt">
                        {item[2]}
                        </div>
                    </div>
                    ))}
                    {!singleItem.reviewText.length && (
                    <p className="no-reviews">No reviews yet.</p>
                    )}
                </div>
            </div>
        </div>
    );

}

export default Item;