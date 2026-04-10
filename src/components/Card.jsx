import React from 'react';
import './Card.css';

export default function Card({ children, type = 'default' }) {
  return (
    <div className={`card card-${type}`}>
      {children}
    </div>
  );
}