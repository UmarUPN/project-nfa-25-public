import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { logout, useDecodeToken } from "../_service/auth";
import { useEffect, useState } from "react";

export default function AdminLayout() {
  const navigate = useNavigate();
  const token = localStorage.getItem("accessToken");
  const userInfo = JSON.parse(localStorage.getItem("userInfo") || "{}");
  const decodedData = useDecodeToken(token);

  const [openMenu, setOpenMenu] = useState(false);


  const location = useLocation();

  const getPageTitle = () => {
    const path = location.pathname;

    if (path.includes("/admin/users")) return "Dashboard Users";
    if (path.includes("/admin/items")) return "Dashboard Items";
    if (path.includes("/admin/categories")) return "Dashboard Categories";
    if (path.includes("/admin/rentals")) return "Dashboard Rentals";
    if (path.includes("/admin/rental_details")) return "Dashboard Rental Details";
    if (path.includes("/admin/returns")) return "Dashboard Returns";

    return "Dashboard Admin";
  };

  useEffect(() => {
    if (!token || !decodedData) {
      navigate("/login");
      return;
    }

    const role = userInfo.role;
    if (!role || role !== "admin") {
      navigate("/");
    }
  }, [token, decodedData, navigate]);

  const handleLogout = async () => {
    try {
      if (token) {
        await logout({ token });
      }
    } catch (err) {
      console.error("Logout error:", err);
    } finally {
      localStorage.removeItem("userInfo");
      localStorage.removeItem("accessToken");
      navigate("/login");
    }
  };

  return (
    <>
      <div className="antialiased bg-gray-50 dark:bg-gray-900">
        <nav className="bg-white border-b border-gray-200 px-4 py-2.5 dark:bg-gray-800 dark:border-gray-700 fixed left-0 right-0 top-0 z-50">
          {openMenu && (
            <div
              onClick={() => setOpenMenu(false)}
            />
          )}

          <div className="flex flex-wrap items-center justify-between">
            <div className="flex items-center justify-start">
              <button
                onClick={() => setOpenMenu(!openMenu)}
                className="p-2 mr-2 text-gray-600 rounded-lg cursor-pointer md:hidden hover:text-gray-900 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700"
              >

                <svg
                  aria-hidden="true"
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h6a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                    clipRule="evenodd"
                  ></path>
                </svg>
                <svg
                  aria-hidden="true"
                  className="hidden w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  ></path>
                </svg>
                <span className="sr-only">Toggle sidebar</span>
              </button>

              <div className="flex items-center space-x-2">
                <Link to="/">
                  <img 
                    src="/image/Logo.png" 
                    alt="Logo" 
                    className="w-10 h-10 cursor-pointer"
                  />
                </Link>
                <h1 className="text-lg font-bold text-green-700">OutRent</h1>
              </div>
            </div>
            <div className="flex items-center lg:order-2">
              <button
                type="button"
                className="flex items-center gap-2 px-3 py-1 mx-3 text-sm bg-green-900 rounded-full md:mr-0 focus:ring-4 focus:ring-gray-300 dark:focus:ring-gray-600"
                id="user-menu-button"
                aria-expanded="false"
                data-dropdown-toggle="dropdown"
              >
                <img
                  className="w-8 h-8 rounded-full"
                  src="https://cdn-icons-png.freepik.com/512/9703/9703596.png"
                  alt="user photo"
                />
                <span className="hidden font-semibold text-white md:block">
                  {userInfo?.name || "No Name"}
                </span>
              </button>
              <div
                className="z-50 hidden w-56 my-4 text-base list-none bg-white divide-y divide-gray-100 rounded shadow dark:bg-gray-700 dark:divide-gray-600 rounded-xl"
                id="dropdown"
              >
                <div className="px-4 py-3">
                  <span className="block text-sm font-semibold text-gray-900 dark:text-white">
                    {userInfo?.name || "No Name"}
                  </span>
                  <span className="block text-sm text-gray-900 truncate dark:text-white">
                    {userInfo?.email || "No Email"}
                  </span>

                </div>
                <ul
                  className="py-1 text-gray-700 dark:text-gray-300"
                  aria-labelledby="dropdown"
                >
                  <button
                    onClick={handleLogout}
                    className="block w-full px-4 py-2 text-sm text-left hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                  >
                    Sign out
                  </button>

                </ul>
              </div>
            </div>
          </div>
        </nav>

        <aside
          className={`fixed top-0 left-0 z-30 w-64 h-screen transition-transform bg-white border-r border-gray-200 pt-14
          ${openMenu ? "translate-x-0" : "-translate-x-full"} 
          md:translate-x-0
          `}
        >

          <div className="h-full px-3 py-5 overflow-y-auto bg-white dark:bg-gray-800">
            <ul className="space-y-2">
              <li>
                <NavLink
                  to="/admin"
                  end
                  className={({ isActive }) =>
                    `flex items-center p-2 text-base font-medium transition duration-75 rounded-lg group
                    ${isActive ? 'bg-gray-100 dark:bg-gray-700' : 'hover:bg-gray-100 dark:hover:bg-gray-700'}`
                  }>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"><path fill="currentColor" d="M3 13h8V3H3zm0 8h8v-6H3zm10 0h8V11h-8zm0-18v6h8V3z" /></svg>
                  <span className="ml-3">Dashboard</span>
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/admin/users"
                  className={({ isActive }) =>
                    `flex items-center p-2 text-base font-medium transition duration-75 rounded-lg group
                    ${
                      isActive
                        ? 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white'
                        : 'text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`
                  }
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M16 17v2H2v-2s0-4 7-4s7 4 7 4m-3.5-9.5A3.5 3.5 0 1 0 9 11a3.5 3.5 0 0 0 3.5-3.5m3.44 5.5A5.32 5.32 0 0 1 18 17v2h4v-2s0-3.63-6.06-4M15 4a3.4 3.4 0 0 0-1.93.59a5 5 0 0 1 0 5.82A3.4 3.4 0 0 0 15 11a3.5 3.5 0 0 0 0-7" />
                  </svg>
                  <span className="ml-3">Users</span>
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/admin/items"
                  className={({ isActive }) =>
                    `flex items-center p-2 text-base font-medium transition duration-75 rounded-lg group
                    ${
                      isActive
                        ? 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white'
                        : 'text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`
                  }
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 16 16">
                    <path fill="currentColor" fillRule="evenodd" d="M0 2.4C0 1.56 0 1.14.163.82C.307.538.536.308.819.164C1.14.001 1.56.001 2.399.001h2.2c.84 0 1.26 0 1.58.163c.282.144.512.373.656.656c.163.321.163.741.163 1.58v2.2c0 .84 0 1.26-.163 1.58a1.5 1.5 0 0 1-.656.656c-.321.163-.741.163-1.58.163h-2.2c-.84 0-1.26 0-1.58-.163a1.5 1.5 0 0 1-.656-.656C0 5.859 0 5.439 0 4.6zM2.4 1h2.2c.437 0 .704 0 .904.017a1.3 1.3 0 0 1 .216.034l.007.003a.5.5 0 0 1 .222.226l.009.032c.008.034.017.09.025.184c.016.2.017.467.017.904v2.2c0 .437 0 .704-.017.904a1.3 1.3 0 0 1-.034.216l-.003.006v.001a.5.5 0 0 1-.219.218s-.004.002-.007.004l-.032.009a1 1 0 0 1-.184.025c-.2.016-.467.017-.904.017H2.4c-.437 0-.704 0-.904-.017a1.3 1.3 0 0 1-.216-.034l-.007-.004a.5.5 0 0 1-.218-.218L1.05 5.72l-.009-.032a1 1 0 0 1-.025-.184C1.001 5.304 1 5.037 1 4.6V2.4c0-.437 0-.704.017-.904a1.3 1.3 0 0 1 .034-.216l.004-.008a.5.5 0 0 1 .218-.218l.007-.003l.032-.009a1 1 0 0 1 .184-.025c.2-.016.467-.017.904-.017M9 2.4c0-.84 0-1.26.163-1.58c.144-.282.373-.512.656-.656c.321-.163.741-.163 1.58-.163h2.2c.84 0 1.26 0 1.58.163c.282.144.512.373.656.656c.164.321.164.741.164 1.58v2.2c0 .84 0 1.26-.164 1.58a1.5 1.5 0 0 1-.656.656c-.321.163-.741.163-1.58.163h-2.2c-.84 0-1.26 0-1.58-.163a1.5 1.5 0 0 1-.656-.656C9 5.859 9 5.439 9 4.6zM11.4 1h2.2c.436 0 .704 0 .904.017a1.3 1.3 0 0 1 .216.034l.008.003a.5.5 0 0 1 .22.226l.01.032c.008.034.017.09.025.184c.016.2.017.467.017.904v2.2c0 .437 0 .704-.017.904a1.3 1.3 0 0 1-.034.216l-.002.005l-.001.002a.5.5 0 0 1-.218.218h-.002l-.002.002l-.004.002l-.032.009a1 1 0 0 1-.184.025c-.2.016-.467.017-.904.017h-2.2c-.436 0-.704 0-.904-.017a1.3 1.3 0 0 1-.216-.034l-.007-.004a.5.5 0 0 1-.218-.218h-.001l-.003-.007l-.009-.032a1 1 0 0 1-.025-.184c-.016-.2-.017-.467-.017-.904V2.4c0-.437 0-.704.017-.904a1.3 1.3 0 0 1 .034-.216l.004-.008a.5.5 0 0 1 .218-.218l.007-.003l.032-.009a1 1 0 0 1 .184-.025c.2-.016.467-.017.904-.017M9.16 9.82c-.163.321-.163.741-.163 1.58v2.2c0 .84 0 1.26.163 1.58c.144.282.373.512.656.656c.321.164.741.164 1.58.164h2.2c.84 0 1.26 0 1.58-.164c.282-.144.512-.373.656-.656c.164-.321.164-.741.164-1.58v-2.2c0-.84 0-1.26-.164-1.58a1.5 1.5 0 0 0-.656-.656c-.321-.163-.741-.163-1.58-.163h-2.2c-.84 0-1.26 0-1.58.163a1.5 1.5 0 0 0-.656.656m4.44.181h-2.2c-.436 0-.704 0-.904.017a1.3 1.3 0 0 0-.216.034l-.006.003h-.001a.5.5 0 0 0-.218.218l-.001.002l-.003.006l-.009.032a1 1 0 0 0-.025.184c-.016.2-.017.467-.017.904v2.2c0 .436 0 .704.017.904a1.3 1.3 0 0 0 .034.216l.004.007a.5.5 0 0 0 .225.222l.032.009c.034.008.09.017.184.025c.2.016.467.017.904.017h2.2c.436 0 .704 0 .904-.017a1.3 1.3 0 0 0 .216-.034l.004-.002l.004-.002a.5.5 0 0 0 .218-.218l.003-.007l.009-.032a1 1 0 0 0 .025-.184c.016-.2.017-.467.017-.904v-2.2c0-.436 0-.704-.017-.904a1.3 1.3 0 0 0-.034-.216l-.003-.008a.5.5 0 0 0-.218-.217l-.008-.004l-.032-.009a1 1 0 0 0-.184-.025c-.2-.016-.467-.017-.904-.017M0 11.4c0-.84 0-1.26.163-1.58c.144-.282.373-.512.656-.656c.321-.163.741-.163 1.58-.163h2.2c.84 0 1.26 0 1.58.163c.282.144.512.373.656.656c.163.321.163.741.163 1.58v2.2c0 .84 0 1.26-.163 1.58a1.5 1.5 0 0 1-.656.656C5.858 16 5.438 16 4.599 16h-2.2c-.84 0-1.26 0-1.58-.164a1.5 1.5 0 0 1-.656-.656C0 14.859 0 14.439 0 13.6zM2.4 10h2.2c.437 0 .704 0 .904.017a1.3 1.3 0 0 1 .216.034l.006.003h.001a.5.5 0 0 1 .222.226l.009.032c.008.034.017.09.025.184c.016.2.017.467.017.904v2.2c0 .436 0 .704-.017.904a1.3 1.3 0 0 1-.034.216l-.003.007a.5.5 0 0 1-.219.219s-.004.002-.007.003l-.032.009a1 1 0 0 1-.184.025c-.2.016-.467.017-.904.017H2.4c-.437 0-.704 0-.904-.017a1.3 1.3 0 0 1-.216-.034l-.007-.003a.5.5 0 0 1-.218-.218l-.004-.008l-.009-.032a1 1 0 0 1-.025-.184c-.016-.2-.017-.467-.017-.904v-2.2c0-.436 0-.704.017-.904a1.3 1.3 0 0 1 .034-.216l.004-.007a.5.5 0 0 1 .218-.218l.007-.004l.032-.009a1 1 0 0 1 .184-.025c.2-.016.467-.017.904-.017" clipRule="evenodd" />
                  </svg>
                  <span className="ml-3">Items</span>
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/admin/categories"
                  className={({ isActive }) =>
                    `flex items-center p-2 text-base font-medium transition duration-75 rounded-lg group
                    ${
                      isActive
                        ? 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white'
                        : 'text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`
                  }
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 32 32">
                    <path fill="currentColor" d="M14 25h14v2H14zm-6.83 1l-2.58 2.58L6 30l4-4l-4-4l-1.42 1.41zM14 15h14v2H14zm-6.83 1l-2.58 2.58L6 20l4-4l-4-4l-1.42 1.41zM14 5h14v2H14zM7.17 6L4.59 8.58L6 10l4-4l-4-4l-1.42 1.41z" />
                  </svg>
                  <span className="ml-3">Categories</span>
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/admin/rentals"
                  className={({ isActive }) =>
                    `flex items-center p-2 text-base font-medium transition duration-75 rounded-lg group
                    ${
                      isActive
                        ? 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white'
                        : 'text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`
                  }
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
                    <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5">
                      <path d="M19 10.5V10c0-3.771 0-5.657-1.172-6.828S14.771 2 11 2S5.343 2 4.172 3.172S3 6.229 3 10v4.5c0 3.287 0 4.931.908 6.038q.25.304.554.554C5.57 22 7.212 22 10.5 22M7 7h8m-8 4h4" />
                      <path d="m18 18.5l-1.5-.55V15.5m-4.5 2a4.5 4.5 0 1 0 9 0a4.5 4.5 0 0 0-9 0" />
                    </g>
                  </svg>
                  <span className="ml-3">Rentals</span>
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/admin/rental_details"
                  className={({ isActive }) =>
                    `flex items-center p-2 text-base font-medium transition duration-75 rounded-lg group
                    ${
                      isActive
                        ? 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white'
                        : 'text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`
                  }
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
                    <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 5h8m-8 4h5m-5 6h8m-8 4h5M3 5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zm0 10a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" />
                  </svg>
                  <span className="ml-3">Rental Details</span>
                </NavLink>
              </li>

              <li>
                <Link
                  to={"/admin/returns"}
                  className="flex items-center p-2 text-base font-medium text-gray-900 transition duration-75 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 dark:text-white group"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 48 48">
                    <g fill="none" stroke="#000" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4">
                      <path d="M12.9998 8L6 14L12.9998 21" />
                      <path d="M6 14H28.9938C35.8768 14 41.7221 19.6204 41.9904 26.5C42.2739 33.7696 36.2671 40 28.9938 40H11.9984" />
                    </g>
                  </svg>
                  <span className="ml-3">Returns</span>
                </Link>
              </li>
              <li>
                <button
                  onClick={handleLogout}
                  className="flex items-center p-2 m-8 text-base font-medium text-red-700 transition duration-75 bg-red-300 rounded-lg m mt hover:bg-red-400 dark:hover:bg-red-700 dark:text-white group"
                >
                  <span className="ml-3">Logout</span>
                </button>
              </li>
            </ul>
          </div>
        </aside>

        <main className="min-h-screen p-4 pt-20 pb-10 bg-gray-100 md:ml-64">
            <div className="h-auto px-2 pt-2 pb-4 bg-white border-2 border-gray-300 rounded-lg dark:border-white">
              <div className="flex items-center p-8 text-3xl font-medium text-gray-600 transition duration-75 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 dark:text-white group">
                <span className="ml-3">{getPageTitle()}</span>
              </div>
              <Outlet />
            </div>
        </main>
      </div>
    </>
  );
}
