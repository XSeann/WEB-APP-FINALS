import { useState, useEffect, useMemo } from 'react';
import axios from 'axios';

import Navbar from '../../components/Navbar';

import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Legend
} from 'recharts';

import './Admin.css';

const Admin = () => {
    const [items, setItems] = useState([]);

    /** Things that we need:
     * total sales regardless of item class
     * total sales per class
     * total sales per item
     * total revenue of all items
     * total revenue per class
     * total revenue per item
     * total numbers of rating of all items
     * total numbers of rating per class
     * total numbers of rating per item
     * total average rating of all items
     * total average rating per class
     * total average rating per item
     */

    const {
        totalSales,
        totalRevenue,
        totalRatings,
        avgRatingAll,
        salesPerClass,
        salesPerItem,
        revenuePerClass,
        revenuePerItem,
        ratingsPerClass,
        ratingsPerItem
    } = useMemo(() => {

        let totalSales = 0;
        let totalRevenue = 0;
        let totalRatings = 0;
        let ratingSum = 0;

        const salesPerClass = {};
        const salesPerItem = {};
        const revenuePerClass = {};
        const revenuePerItem = {};
        const ratingsPerClass = {};
        const ratingsPerItem = {};

        items.forEach(item => {
        const sold = Number(item.numbersSold);
        const price = Number(item.itemPrice);
        const ratings = Number(item.ratingNumbers);
        const avgRating = Number(item.starRating);

        totalSales += sold;
        totalRevenue += sold * price;
        totalRatings += ratings;
        ratingSum += avgRating * ratings;

        // SALES
        salesPerClass[item.itemClass] =
            (salesPerClass[item.itemClass] || 0) + sold;

        salesPerItem[item.itemName] =
            (salesPerItem[item.itemName] || 0) + sold;

        // REVENUE
        revenuePerClass[item.itemClass] =
            (revenuePerClass[item.itemClass] || 0) + sold * price;

        revenuePerItem[item.itemName] =
            (revenuePerItem[item.itemName] || 0) + sold * price;

        // RATINGS
        if (!ratingsPerClass[item.itemClass]) {
            ratingsPerClass[item.itemClass] = { total: 0, count: 0 };
        }
        ratingsPerClass[item.itemClass].total += avgRating * ratings;
        ratingsPerClass[item.itemClass].count += ratings;

        ratingsPerItem[item.itemName] = {
            totalRatings: ratings,
            avgRating: avgRating
        };
        });

        return {
        totalSales,
        totalRevenue,
        totalRatings,
        avgRatingAll: totalRatings ? (ratingSum / totalRatings).toFixed(2) : 0,

        salesPerClass: Object.entries(salesPerClass).map(([cls, val]) => ({
            class: cls,
            totalSales: val
        })),

        salesPerItem: Object.entries(salesPerItem).map(([name, val]) => ({
            name,
            totalSales: val
        })),

        revenuePerClass: Object.entries(revenuePerClass).map(([cls, val]) => ({
            class: cls,
            totalRevenue: val
        })),

        revenuePerItem: Object.entries(revenuePerItem).map(([name, val]) => ({
            name,
            totalRevenue: val
        })),

        ratingsPerClass: Object.entries(ratingsPerClass).map(([cls, val]) => ({
            class: cls,
            totalRatings: val.count,
            avgRating: (val.total / val.count).toFixed(2)
        })),

        ratingsPerItem: Object.entries(ratingsPerItem).map(([name, val]) => ({
            name,
            totalRatings: val.totalRatings,
            avgRating: val.avgRating
        }))
        };
    }, [items]);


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
    }, []);

    console.log(items)

    return (
        <div className="admin-dashboard">
            <Navbar />

            <div className="dashboard-body">
                <h2>Admin Dashboard</h2>

                {/* OVERVIEW */}
                <div className="dashboard-overview">
                <div className="overview-card">
                    <h4>Total Sales</h4>
                    <p>{totalSales}</p>
                </div>
                <div className="overview-card">
                    <h4>Total Revenue</h4>
                    <p>₱{totalRevenue}</p>
                </div>
                <div className="overview-card">
                    <h4>Total Ratings</h4>
                    <p>{totalRatings}</p>
                </div>
                <div className="overview-card">
                    <h4>Average Rating</h4>
                    <p>⭐ {avgRatingAll}</p>
                </div>
                </div>

                {/* SALES PER CLASS CHART */}
                <section className="dashboard-section">
                <h3>Sales Per Class</h3>
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={salesPerClass}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="class" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="totalSales" />
                    </BarChart>
                </ResponsiveContainer>
                </section>

                 {/* SALES DISTRIBUTION */}
                <section className="dashboard-section">
                <h3>Sales Distribution</h3>
                <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                    <Tooltip />
                    <Legend />
                    <Pie
                        data={salesPerClass}
                        dataKey="totalSales"
                        nameKey="class"
                        outerRadius={100}
                        label
                    />
                    </PieChart>
                </ResponsiveContainer>
                </section>

                <section className="dashboard-section">
                <h3>Sales Per Item</h3>
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={salesPerItem}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="totalSales" />
                    </BarChart>
                </ResponsiveContainer>
                </section>

                {/* REVENUE PER CLASS CHART */}
                <section className="dashboard-section">
                <h3>Revenue Per Class</h3>
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={revenuePerClass}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="class" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="totalRevenue" />
                    </BarChart>
                </ResponsiveContainer>
                </section>

                {/* REVENUE PER ITEM CHART */}
                <section className="dashboard-section">
                <h3>Revenue Per Item</h3>
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={revenuePerItem}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="totalRevenue" />
                    </BarChart>
                </ResponsiveContainer>
                </section>

                {/* RATINGS PER CLASS CHART */}
                <section className="dashboard-section">
                <h3>Ratings Per Class</h3>
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={ratingsPerClass}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="class" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="avgRating" />
                    </BarChart>
                </ResponsiveContainer>
                </section>

                {/* RATINGS PER ITEM CHART */}
                <section className="dashboard-section">
                <h3>Ratings Per Item</h3>
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={ratingsPerItem}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="avgRating" />
                    </BarChart>
                </ResponsiveContainer>
                </section>

            </div>
        </div>
    );
}

export default Admin;