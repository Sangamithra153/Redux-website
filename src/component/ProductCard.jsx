import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  addItem,
  decrementItem,
  selectCartItems,
}  from "../assets/Redux1/Cartslice";

function ProductCard({ product }) {
  const dispatch = useDispatch();

  const cartItems = useSelector(selectCartItems);

  const cartItem = cartItems.find(
    (item) => item.id === product.id
  );

  const qty = cartItem ? cartItem.qty : 0;

  return (
    <div
      className="product-card"
      style={{
        border: '1px solid #ddd',
        borderRadius: '10px',
        padding: '15px',
        textAlign: 'center',
      }}
    >
      <img
        src={product.url}
        alt={product.name}
        style={{
          width: '100%',
          height: '250px',
          objectFit: 'cover',
          borderRadius: '8px',
        }}
      />

      <h3>{product.name}</h3>

      <p>₹{product.price}</p>

      {qty === 0 ? (
        <button
          onClick={() => dispatch(addItem(product))}
          style={{
            padding: '8px 15px',
            cursor: 'pointer',
          }}
        >
          Add to Cart
        </button>
      ) : (
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '10px',
          }}
        >
          <button
            onClick={() => dispatch(decrementItem(product.id))}
            style={{
              padding: '5px 10px',
              cursor: 'pointer',
            }}
          >
            -
          </button>

          <span>{qty}</span>

          <button
            onClick={() => dispatch(addItem(product))}
            style={{
              padding: '5px 10px',
              cursor: 'pointer',
            }}
          >
            +
          </button>
        </div>
      )}
    </div>
  );
}

export default ProductCard;