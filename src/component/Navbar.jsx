import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectCartCount } from "../assets/Redux1/Cartslice";
function Navbar() {
  const cartCount = useSelector(selectCartCount);

  return (
    <nav
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '15px 30px',
        backgroundColor: '#333',
        color: '#fff',
      }}
    >
      <h2>Fashion Store</h2>

      <div
        style={{
          display: 'flex',
          gap: '20px',
          alignItems: 'center',
        }}
      >
        <Link
          to="/mens"
          style={{ color: 'white', textDecoration: 'none' }}
        >
          Men
        </Link>

        <Link
          to="/womens"
          style={{ color: 'white', textDecoration: 'none' }}
        >
          Women
        </Link>

        <Link
          to="/kids"
          style={{ color: 'white', textDecoration: 'none' }}
        >
          Kids
        </Link>

        <Link
          to="/cart"
          style={{
            color: 'white',
            textDecoration: 'none',
            fontWeight: 'bold',
          }}
        >
          🛒 Cart ({cartCount})
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;