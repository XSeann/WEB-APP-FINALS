import { useState, useEffect, useContext } from 'react';
import { UserContext } from '../../App';
import axios from 'axios';

import Navbar from '../../components/Navbar';
import './Profile.css'

const Profile = () => {
    const {user} = useContext(UserContext);
    const [orders, setOrders] = useState([]);
    const [starState, setStarState] = useState([false, false, false, false, false])
    const [starStateDone, setStarStateDone] = useState([false, false, false, false, false])
    const [star, setStar] = useState(0);
    const [review, setReview] = useState('');
    const [reviewPos, setReviewPos] = useState(0)
    const [reviewDonePos, setReviewDonePos] = useState(0)
    const [reviewSuccess, setReviewSuccess] = useState(false)
    const [reviewErr, setReviewErr] = useState(false)
    const [cancelSuccess, setCancelSuccess] = useState(0);

    const starChecker = (pos) => {
        if (pos === 1 && !starState[0] || pos === 1 && starState[1]) {
            setStarState([true, false, false, false, false])
            setStar(1)
        }
        else if (pos === 2 && !starState[1] || pos === 2 && starState[2]) {
            setStarState([true, true, false, false, false])
            setStar(2)
        }
        else if (pos === 3 && !starState[2] || pos === 3 && starState[3]) {
            setStarState([true, true, true, false, false])
            setStar(3)
        }
        else if (pos === 4 && !starState[3] || pos === 4 && starState[4]) {
            setStarState([true, true, true, true, false])
            setStar(4)
        }
        else if (pos === 5 && !starState[4]) {
            setStarState([true, true, true, true, true])
            setStar(5)
        }
        else {
            setStarState([false, false, false, false, false])
            setStar(0)
        }
    }

    const starDoneGenerate = (num, id) => {
        setReviewDonePos(id)
        if (num === 1) {
            setStarStateDone([true, false, false, false, false])
        }
        if (num === 2) {
            setStarStateDone([true, true, false, false, false])
        }
        if (num === 3) {
            setStarStateDone([true, true, true, false, false])
        }
        if (num === 4) {
            setStarStateDone([true, true, true, true, false])
        }
        if (num === 5) {
            setStarStateDone([true, true, true, true, true])
        }
    }

    const reviewPosReset = (id) => {
        setReviewPos(id)
        setStarState([false, false, false, false, false])
        setStar(0)
        setReview('')
        setReviewErr(false)
    }

    const submitReview = async (id, name) => {
        

        if (star < 1 || review.length < 1) {
            setReviewErr(true)
            return
        }

        try {
            
            const response = await axios.put(`http://localhost:3001/api/updateItemsReviews`, {
                id: id,
                name: name,
                star: star,
                review: review,
                reviewText: [user.user, star, review, 'space'].toString()
            });
            setReviewSuccess(true)
            setReviewErr(false)
        } catch (error) {
            setReviewSuccess(false)
            setReviewErr(true)
        }
    }

    const cancelOrder = async (id) => {
        setCancelSuccess(prev => prev+1);
        try {
            const response = await axios.delete(`http://localhost:3001/api/deleteOrder/${id}`);
        } catch (error) {
            alert('Error Cancelling order. Please try again.');
        }
    }

    useEffect(() => {
        const getOrder = async () => {
            try {
                const response = await axios.get(`http://localhost:3001/api/getOrders/${user.user}`);
                let dd = []
                for (let i = response.data.length-1; i >= 0; i--) {
                    dd.push(response.data[i])
                }
                setOrders(dd)
            } catch (error) {
                setOrders([])
            }
        }

        getOrder();
    }, [cancelSuccess, reviewSuccess])

    useEffect(() => {
        if (reviewSuccess || reviewErr) {
            const timer = setTimeout(() => {
            setReviewSuccess(false);
            setReviewErr(false);
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [reviewErr, reviewSuccess]);
    //{}

    console.log(orders)

    return(
        <div className="profile-container">
            <Navbar />
            <div className="profile-body">
                <h2 className="profile-title">My Orders</h2>
                {reviewSuccess && (
                    <div className="review-success">
                        Review sent successfully.
                    </div>
                )}
                {orders && orders.map((item) => (
                    <div key={item.id} className="order-card">
                        {/* Item Header */}
                        <div className="order-header">
                            <img
                            src={item.itemImage}
                            alt={item.itemName}
                            className="order-image"
                            />
                            <div className="order-info">
                                <h3>{item.itemName}</h3>
                                <p className="order-price">₱{item.itemTotalPrice}</p>
                                <p className={`order-status ${item.status.toLowerCase()}`}>
                                    Status: {item.status}
                                </p>
                            </div>
                        </div>

                        {/* Order Details */}
                        <div className="order-details">
                            <p><strong>Quantity:</strong> {item.itemQuantity}</p>
                            <p><strong>Email:</strong> {item.email}</p>
                            <p><strong>Address:</strong> {item.address}</p>
                            <p><strong>Contact:</strong> {item.contactNum}</p>
                            <p><strong>Review Status:</strong> {item.reviewStatus}</p>
                        </div>
                        
                        {/* Actions */}
                        <div className="order-actions">
                            {item.status !== 'Ok' && (
                            <button className="btn danger" onClick={() => cancelOrder(item.id)}>
                                Cancel Order
                            </button>
                            )}

                            {item.status === 'Ok' && item.reviewStatus !== 'ok' && reviewPos !== item.id && (
                            <button className="btn primary" onClick={() => reviewPosReset(item.id)}>
                                Review Order
                            </button>
                            )}
                        </div>
                        
                        {/* Review Box Undone*/}
                        {item.status === 'Ok' && item.reviewStatus !== 'ok' && reviewPos === item.id && (
                            <div className="order-review-box">
                                <div className="order-review-stars">
                                    {[1,2,3,4,5].map((num, index) => (
                                    <label className="container">
                                        <input
                                        key={num}
                                        type="checkbox"
                                        checked={starState[index]}
                                        onChange={() => starChecker(num)}
                                        />
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className='star'>
                                        {starState[index] ?
                                        <path d="M341.5 45.1C337.4 37.1 329.1 32 320.1 32C311.1 32 302.8 37.1 298.7 45.1L225.1 
                                        189.3L65.2 214.7C56.3 216.1 48.9 222.4 46.1 231C43.3 239.6 45.6 249 51.9 255.4L166.3 
                                        369.9L141.1 529.8C139.7 538.7 143.4 547.7 150.7 553C158 558.3 167.6 559.1 175.7 
                                        555L320.1 481.6L464.4 555C472.4 559.1 482.1 558.3 489.4 553C496.7 547.7 500.4 538.8 
                                        499 529.8L473.7 369.9L588.1 255.4C594.5 249 596.7 239.6 593.9 231C591.1 222.4 583.8 
                                        216.1 574.8 214.7L415 189.3L341.5 45.1z"/> :
                                        <path d="M320.1 32C329.1 32 337.4 37.1 341.5 45.1L415 189.3L574.9 214.7C583.8 216.1 
                                        591.2 222.4 594 231C596.8 239.6 594.5 249 588.2 255.4L473.7 369.9L499 529.8C500.4 538.7 
                                        496.7 547.7 489.4 553C482.1 558.3 472.4 559.1 464.4 555L320.1 481.6L175.8 555C167.8 
                                        559.1 158.1 558.3 150.8 553C143.5 547.7 139.8 538.8 141.2 529.8L166.4 369.9L52 
                                        255.4C45.6 249 43.4 239.6 46.2 231C49 222.4 56.3 216.1 65.3 214.7L225.2 189.3L298.8 
                                        45.1C302.9 37.1 311.2 32 320.2 32zM320.1 108.8L262.3 222C258.8 228.8 252.3 233.6 244.7 
                                        234.8L119.2 254.8L209 344.7C214.4 350.1 216.9 357.8 215.7 365.4L195.9 490.9L309.2 
                                        433.3C316 429.8 324.1 429.8 331 433.3L444.3 490.9L424.5 365.4C423.3 357.8 425.8 350.1 
                                        431.2 344.7L521 254.8L395.5 234.8C387.9 233.6 381.4 228.8 377.9 222L320.1 108.8z"/>
                                        }
                                        </svg>
                                    </label>
                                    ))}
                                </div>

                                <textarea
                                    className="itemReview"
                                    placeholder="Write your review here..."
                                    value={review}
                                    onChange={(e) => setReview(e.target.value)}
                                />

                                {reviewErr && (
                                    <div className="review-err">
                                        Please fill the stars and review.
                                    </div>
                                )}

                                <button
                                    className="btn submit-review-btn"
                                    onClick={() => submitReview(item.id, item.itemName)}
                                >
                                    Submit Review
                                </button>
                            </div>
                        )}

                        {/* Actions */}
                        <div className="order-actions">
                            {item.status === 'Ok' && item.reviewStatus === 'ok' && reviewDonePos !== item.id && (
                            <button className="btn primary" onClick={() => starDoneGenerate(item.star, item.id)}>
                                Show Review
                            </button>
                            )}
                        </div>

                        {/* Review Box Done */}
                        {item.status === 'Ok' && item.reviewStatus === 'ok' && reviewDonePos === item.id && (
                            <div className="order-review-box">
                                <div className="order-review-stars">
                                    {[1,2,3,4,5].map((num, index) => (
                                    <svg key={num} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className={starStateDone[index] ? 'star-done-fill':'star-done-nofill'}>
                                        {starStateDone[index] ?
                                        <path d="M341.5 45.1C337.4 37.1 329.1 32 320.1 32C311.1 32 302.8 37.1 298.7 45.1L225.1 
                                        189.3L65.2 214.7C56.3 216.1 48.9 222.4 46.1 231C43.3 239.6 45.6 249 51.9 255.4L166.3 
                                        369.9L141.1 529.8C139.7 538.7 143.4 547.7 150.7 553C158 558.3 167.6 559.1 175.7 
                                        555L320.1 481.6L464.4 555C472.4 559.1 482.1 558.3 489.4 553C496.7 547.7 500.4 538.8 
                                        499 529.8L473.7 369.9L588.1 255.4C594.5 249 596.7 239.6 593.9 231C591.1 222.4 583.8 
                                        216.1 574.8 214.7L415 189.3L341.5 45.1z"/> :
                                        <path d="M320.1 32C329.1 32 337.4 37.1 341.5 45.1L415 189.3L574.9 214.7C583.8 216.1 
                                        591.2 222.4 594 231C596.8 239.6 594.5 249 588.2 255.4L473.7 369.9L499 529.8C500.4 538.7 
                                        496.7 547.7 489.4 553C482.1 558.3 472.4 559.1 464.4 555L320.1 481.6L175.8 555C167.8 
                                        559.1 158.1 558.3 150.8 553C143.5 547.7 139.8 538.8 141.2 529.8L166.4 369.9L52 
                                        255.4C45.6 249 43.4 239.6 46.2 231C49 222.4 56.3 216.1 65.3 214.7L225.2 189.3L298.8 
                                        45.1C302.9 37.1 311.2 32 320.2 32zM320.1 108.8L262.3 222C258.8 228.8 252.3 233.6 244.7 
                                        234.8L119.2 254.8L209 344.7C214.4 350.1 216.9 357.8 215.7 365.4L195.9 490.9L309.2 
                                        433.3C316 429.8 324.1 429.8 331 433.3L444.3 490.9L424.5 365.4C423.3 357.8 425.8 350.1 
                                        431.2 344.7L521 254.8L395.5 234.8C387.9 233.6 381.4 228.8 377.9 222L320.1 108.8z"/>
                                        }
                                    </svg>
                                    ))}
                                </div>

                                <div className='review-done-txt'>
                                    {item.review}
                                </div>
                            </div>
                        )}
                        
                    </div>
                ))}
                {!orders.length && (
                    <div className="orders-empty">
                    You haven&apos;t ordered yet.
                    </div>
                )}
            </div>
        </div>
    )

} 

export default Profile