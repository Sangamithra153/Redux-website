import React from 'react';
import { Link } from 'react-router-dom';

function Categorysection() {
  const categories = [
    {
      id: 1,
      name: 'Men',
      image:
        'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg',
      path: '/mens',
    },
    {
      id: 2,
      name: 'Women',
      image:
        'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg',
      path: '/Womens',
    },
    {
      id: 3,
      name: 'Kids',
      image:
        'https://images.pexels.com/photos/1620760/pexels-photo-1620760.jpeg',
      path: '/kids',
    },
  ];

  return (
    <div style={{ padding: '30px' }}>
      <h1 style={{ textAlign: 'center' }}>
        Shop By Category
      </h1>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '20px',
          marginTop: '30px',
        }}
      >
        {categories.map((category) => (
          <Link
            key={category.id}
            to={category.path}
            style={{
              textDecoration: 'none',
              color: 'black',
            }}
          >
            <div
              style={{
                border: '1px solid #ddd',
                borderRadius: '10px',
                overflow: 'hidden',
                textAlign: 'center',
                cursor: 'pointer',
              }}
            >
              <img
                src={category.image}
                alt={category.name}
                style={{
                  width: '100%',
                  height: '300px',
                  objectFit: 'cover',
                }}
              />

              <h2>{category.name}</h2>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Categorysection;