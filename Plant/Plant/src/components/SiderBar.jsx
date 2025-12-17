import { TbPlant } from "react-icons/tb";
import { GiHamburgerMenu } from "react-icons/gi";
import { CiHome } from "react-icons/ci";
import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { FiBarChart2 } from "react-icons/fi";
import { GoChevronDown } from "react-icons/go";
import { BsFlag } from "react-icons/bs";
import { LuLogOut } from "react-icons/lu";
import { CgProfile } from "react-icons/cg";
import { GrResources } from "react-icons/gr";
import { LuUsersRound } from "react-icons/lu";
import { MdOutlineStorefront } from "react-icons/md";
import { MdOutlineGroups2 } from "react-icons/md";
import { TiWeatherPartlySunny } from "react-icons/ti";

const SideBar = () => {
  const [openItemId, setOpenItemId] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));
  const isAdmin = user?.role === "Admin";
  const isSupervisor = user?.role === "Supervisor";
  
  const toggleSidebarItem = (id) => {
    setOpenItemId((prevId) => (prevId === id ? null : id));
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const sidebarItems = [
    {
      id: 1,
      name: "Reporting",
      icon: <BsFlag />,
      list: [
        { id: 1, url: "/monitoring", name: "Monitoring", icon: <BsFlag /> },
        { id: 2, url: "/tracking", name: "Plant Tracking", icon: <BsFlag /> },
      ],
    },
  ];

  return (
    <>
      {/* Hamburger Menu Button (Mobile) */}
      <div className="lg:hidden p-4" onClick={toggleSidebar}>
        <GiHamburgerMenu className="cursor-pointer text-2xl" />
      </div>

      {/* Sidebar */}
      <aside
        className={`h-screen w-[70%] sm:w-[40%] lg:w-[15%] flex flex-col justify-between border-r border-gray-200 bg-white fixed lg:relative transition-transform duration-300 z-50 ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        <nav className="w-full text-[0.8rem] h-full mt-4 flex flex-col">
          {/* Logo & Close */}
          <div className="flex items-center justify-between px-4 pb-2">
            <div className="flex items-center gap-2">
              <TbPlant className="text-2xl" />
              <span className="text-[0.8rem] font-semibold">GardenZen</span>
            </div>
            <GiHamburgerMenu
              className="cursor-pointer text-xl lg:hidden"
              onClick={toggleSidebar}
            />
          </div>

          <ul className="flex-grow">
            {isAdmin ? (
              <>
                <li>
                  <NavLink
                    to="/users"
                    className={({ isActive }) =>
                      `flex items-center px-6 py-3 hover:bg-gray-100 ${
                        isActive ? "bg-gray-200" : ""
                      }`
                    }
                  >
                    <LuUsersRound />
                    <span className="ml-3">Users</span>
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/merchants"
                    className={({ isActive }) =>
                      `flex items-center px-6 py-3 hover:bg-gray-100 ${
                        isActive ? "bg-gray-200" : ""
                      }`
                    }
                  >
                    <MdOutlineStorefront />
                    <span className="ml-3">Online Merchant</span>
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/manage-groups"
                    className={({ isActive }) =>
                      `flex items-center px-6 py-3 hover:bg-gray-100 ${
                        isActive ? "bg-gray-200" : ""
                      }`
                    }
                  >
                    <MdOutlineGroups2 className="text-xl"/>
                    <span className="ml-3">Groups Management</span>
                  </NavLink>
                </li>
            
              </>
            ) : isSupervisor ? (
              <>
                <li>
                  <NavLink
                    to="/newPlantsInDatabase"
                    className={({ isActive }) =>
                      `flex items-center px-6 py-3 hover:bg-gray-100 ${
                        isActive ? "bg-gray-200" : ""
                      }`
                    }
                  >
                    <FiBarChart2 />
                    <span className="ml-3">Plant Database</span>
                  </NavLink>
                </li>
                <li>
                    <NavLink
                      to="/admin-resources"
                      className={({ isActive }) =>
                        `flex items-center px-6 py-3 hover:bg-gray-100 ${
                          isActive ? "bg-gray-200" : ""
                        }`
                      }
                    >
                      <GrResources />
                      <span className="ml-3">Resources</span>
                    </NavLink>
                  </li>
                  <li>
                  <NavLink
                    to="/manage-plant-database"
                    className={({ isActive }) =>
                      `flex items-center px-6 py-3 hover:bg-gray-100 ${
                        isActive ? "bg-gray-200" : ""
                      }`
                    }
                  >
                    <FiBarChart2 />
                    <span className="ml-3">Manage Plant Database</span>
                  </NavLink>
                </li>
               </>
            ) : (
              <>
                <li>
                  <NavLink
                    to="/home"
                    className={({ isActive }) =>
                      `flex items-center px-6 py-3 hover:bg-gray-100 ${
                        isActive ? "bg-gray-200" : ""
                      }`
                    }
                  >
                    <CiHome />
                    <span className="ml-3">Home</span>
                  </NavLink>
                </li>

                <li>
                  <NavLink
                    to="/plantDatabase"
                    className={({ isActive }) =>
                      `flex items-center px-6 py-3 hover:bg-gray-100 ${
                        isActive ? "bg-gray-200" : ""
                      }`
                    }
                  >
                    <FiBarChart2 />
                    <span className="ml-3">Plant Database</span>
                  </NavLink>
                </li>

                {/* Reporting Dropdown */}
                {sidebarItems.map((item) => (
                  <li key={item.id}>
                    <div
                      className="flex justify-between items-center px-6 py-3 hover:bg-gray-100 cursor-pointer"
                      onClick={() => toggleSidebarItem(item.id)}
                    >
                      <div className="flex items-center">
                        {item.icon}
                        <span className="ml-3">{item.name}</span>
                      </div>
                      <GoChevronDown
                        className={`transition-transform ${
                          openItemId === item.id ? "rotate-180" : ""
                        }`}
                      />
                    </div>
                    {openItemId === item.id && (
                      <ul className="ml-8 mt-1 space-y-1">
                        {item.list.map((subItem) => (
                          <li key={subItem.id}>
                            <NavLink
                              to={subItem.url || "#"}
                              className={({ isActive }) =>
                                `cursor-pointer flex items-center px-6 py-2 hover:bg-gray-200 ${
                                  isActive ? "bg-gray-300" : ""
                                }`
                              }
                            >
                              {subItem.icon}
                              <span className="ml-3">{subItem.name}</span>
                            </NavLink>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}

                <li>
                  <NavLink
                    to="/resources"
                    className={({ isActive }) =>
                      `flex items-center px-6 py-3 hover:bg-gray-100 ${
                        isActive ? "bg-gray-200" : ""
                      }`
                    }
                  >
                    <GrResources />
                    <span className="ml-3">Resources</span>
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/groups"
                    className={({ isActive }) =>
                      `flex items-center px-6 py-3 hover:bg-gray-100 ${
                        isActive ? "bg-gray-200" : ""
                      }`
                    }
                  >
                    <MdOutlineGroups2 className="text-xl"/>
                    <span className="ml-3">Groups</span>
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/weatherUpdates"
                    className={({ isActive }) =>
                      `flex items-center px-6 py-3 hover:bg-gray-100 ${
                        isActive ? "bg-gray-200" : ""
                      }`
                    }
                  >
                    <TiWeatherPartlySunny />
                    <span className="ml-3">Weather</span>
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/stores-for-users"
                    className={({ isActive }) =>
                      `flex items-center px-6 py-3 hover:bg-gray-100 ${
                        isActive ? "bg-gray-200" : ""
                      }`
                    }
                  >
                    <MdOutlineStorefront />
                    <span className="ml-3">Stores</span>
                  </NavLink>
                </li>
              </>
            )}
          </ul>

          {/* Profile & Logout */}
          <div>
            <div className="mt-4 border-t border-gray-200"></div>
            <li className="flex items-center justify-between px-6 py-4 hover:bg-gray-100">
              <CgProfile className="text-2xl cursor-pointer" />
              <Link to="/profile" className="p-[0.5rem]">
                <p className="text-[0.8rem] font-semibold">{user?.name}</p>
                <p className="text-[0.5rem] text-gray-500">{user?.email}</p>
              </Link>
              <Link to="/login" onClick={() => localStorage.removeItem("user")}>
                <LuLogOut className="text-[1rem] cursor-pointer" />
              </Link>
            </li>
          </div>
        </nav>
      </aside>
    </>
  );
};

export default SideBar;
