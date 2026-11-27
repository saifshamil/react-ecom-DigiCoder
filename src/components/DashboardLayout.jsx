import { NavLink, useNavigate } from "react-router-dom";
import { RiAccountCircleFill } from "react-icons/ri";

const DashboardLayout = ({children}) => {
  const navigate = useNavigate();

  return (
    <>
      <div className="DashboardLayout-container flex h-screen w-full overflow-hidden">
        <div className="sidebar h-screen w-70 bg-blue-300 relative">
          <div className="logo h-17.5 w-full bg-white border-r border-b flex items-center justify-center gap-3">
            <span className="text-2xl font-bold bg-red-400 p-2 rounded-full text-white">
              AD
            </span>
            <h1 className="font-bold text-2xl">Dashboard</h1>
          </div>
          <div className="menu h-75 w-full p-2.5">
            <ul className="flex flex-col bg-gray-400 p-4 gap-4">
              <NavLink
                to="/Dashboard"
                className={({ isActive }) =>
                  `navlink block rounded px-4 py-3 ${isActive ? "active" : ""}`
                }
              >
                DashBoard
              </NavLink>
              <NavLink
                to="/orders"
                className={({ isActive }) =>
                  `navlink block rounded px-4 py-3 ${isActive ? "active" : ""}`
                }
              >
                Orders
              </NavLink>
              <NavLink
                to="/products"
                className={({ isActive }) =>
                  `navlink block rounded px-4 py-3 ${isActive ? "active" : ""}`
                }
              >
                Products
              </NavLink>
              <NavLink
                to="/users"
                className={({ isActive }) =>
                  `navlink block rounded px-4 py-3 ${isActive ? "active" : ""}`
                }
              >
                Users
              </NavLink>
              <NavLink
                to="/contacts"
                className={({ isActive }) =>
                  `navlink block rounded px-4 py-3 ${isActive ? "active" : ""}`
                }
              >
                Contacts
              </NavLink>
            </ul>
          </div>
          <div className="logout absolute inset-x-5 bottom-5">
            <button
              type="button"
              onClick={() => navigate("/Login")}
              className="flex h-12 w-full items-center justify-center rounded border border-red-500 bg-blue-500 text-2xl font-bold"
            >
              LogOut
            </button>
          </div>
        </div>
        <div className="main flex-1 h-screen w-full bg-gray-300">
          <div className="header h-17.5 w-full bg-white shadow-2xl flex items-center justify-between p-2.5">
            <h1 className="text-2xl font-bold p-4">Welcome Back ! Admin</h1>
            <div className="admin-avatar flex items-center cursor-pointer justify-around h-[70%] w-40">
                 <RiAccountCircleFill className="text-4xl" />
                 <p className="text-2xl">Admin</p>
            </div>
          </div>
          <div className="content overflow-y-auto h-[h-screen - 17.5] w-full p-5">
            {children}
          </div>
        </div>
      </div>
    </>
  );
};

export default DashboardLayout;
