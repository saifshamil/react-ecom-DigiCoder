import DashboardLayout from "../components/DashboardLayout";
import { FaCartPlus } from "react-icons/fa6";
import { RiAccountCircleFill } from "react-icons/ri";
import { FaProductHunt } from "react-icons/fa";
const Dashboard = () => {
  return (
    <div>
      <DashboardLayout>
        <div className="dashboard-card-outer grid grid-cols-1 gap-5 p-5 md:grid-cols-2 xl:grid-cols-3">
          <div className="dashboard-card flex h-50 overflow-hidden rounded-lg bg-white shadow">
            <div className="dashboard-card-icons-outer w-1/2 rounded-full flex items-center justify-center bg-blue-300">
            <FaCartPlus className="text-8xl text-blue-600" />
            </div>
            <div className="w-1/2 flex items-center justify-center flex-col">
            <h1>100+</h1>
            <p>Order Completed</p>
            </div>
          </div>
          <div className="dashboard-card flex h-50 overflow-hidden rounded-lg bg-white shadow">
            <div className="dashboard-card-icons-outer w-1/2 rounded-full flex items-center justify-center bg-blue-300">
            <RiAccountCircleFill className="text-8xl text-blue-600" />
            </div>
            <div className="w-1/2 flex items-center justify-center flex-col">
              <h1>900+</h1>
            <p>User Registerd</p>
            </div>
          </div>
          <div className="dashboard-card flex h-50 overflow-hidden rounded-lg bg-white shadow">
            <div className="dashboard-card-icons-outer w-1/2 rounded-full flex items-center justify-center bg-blue-300">
            <FaProductHunt  className="text-8xl text-blue-600"/>
            </div>
            <div className="w-1/2 flex items-center justify-center flex-col">
              <h1>300+</h1>
            <p>product Listed</p>
            </div>
          </div>
        </div>
      </DashboardLayout>
    </div>
  );
};

export default Dashboard;
