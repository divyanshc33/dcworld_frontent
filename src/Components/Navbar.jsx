import { NavLink } from 'react-router-dom';
import { useEffect, useState } from 'react';

const STRAPI_URL = "http://localhost:1337";

export default function Navbar() {
  const [pages, setPages] = useState([]);

  const linkStyle = ({ isActive }) =>
    `transition-colors duration-200 ${
      isActive
        ? 'text-blue-600 font-bold border-b-2 border-blue-600'
        : 'text-gray-600 hover:text-blue-500'
    }`;

  useEffect(() => {
    const fetchPages = async () => {
      try {
        const res = await fetch(`${STRAPI_URL}/api/pages`);
        const json = await res.json();
        setPages(json.data);
      } catch (err) {
        console.error("Navbar fetch error:", err);
      }
    };

    fetchPages();
  }, []);

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
        {/* LOGO */}
        <div className="text-xl font-bold text-gray-800">
           DCFS | FreelancingServices
        </div>

        {/* DYNAMIC LINKS */}
        <ul className="flex space-x-8">
          {pages.map((page) => (
            <li key={page.id}>
              <NavLink
                to={page.slug === "home" ? "/" : `/${page.slug}`}
                className={linkStyle}
              >
                {page.title}
              </NavLink>
            </li>
          ))}
        </ul>

      </div>
    </nav>
  );
}