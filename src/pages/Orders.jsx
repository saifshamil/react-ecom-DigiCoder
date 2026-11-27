import { useEffect, useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import axios from "axios";

const Orders = () => {
  const [orders,setOrders] = useState([])

  const fetchOrders = async()=>{
    try{
     const res = await axios.get('/data/orders.json')
  
     setOrders(res.data)
    } catch(err){
      console.log(err)
    }
  }
  useEffect(()=>{
    fetchOrders()
  },[])
  return (
    <div>
      <DashboardLayout>
        <div className="order-header h-50 w-full bg-white rounded-2xl p-5 flex items-center justify-between">
          <h1>All Orders</h1>
          <div className="order-search flex gap-3">
            <input type="search" placeholder="search..." className="h-10 w-62.5 rounded-2xl border-2 px-2.5" />
            <button className="h-10 w-25 rounded-2xl border-2 bg-blue-500">Search</button>
          </div>
        </div>
        <div className="mt-6 overflow-hidden rounded-2xl bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-160 border text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500 border">
                <tr className="">
                  <th scope="col" className="px-6 py-4">Sr No.</th>
                  <th scope="col" className="px-6 py-4">Order Date</th>
                  <th scope="col" className="px-6 py-4">Email</th>
                  <th scope="col" className="px-6 py-4">Status</th>
                  <th scope="col" className="px-6 py-4">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {orders.length ? orders.map((order, index) => (
                  <tr key={order.id ?? order._id ?? index} className="text-gray-700 hover:bg-gray-50">
                    <td className="whitespace-nowrap px-6 py-4">{index + 1}</td>
                    <td className="whitespace-nowrap px-6 py-4">{order.orderDate ?? order.orederDate ?? "—"}</td>
                    <td className="px-6 py-4">{order.email ?? order.customer_Email ?? "—"}</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                        {order.status ?? "Unknown"}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button type="button" className="font-medium text-blue-600 hover:text-blue-800">View</button>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan="5" className="px-6 py-10 text-center text-gray-500">No orders found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </DashboardLayout>
    </div>
  );
};

export default Orders;
