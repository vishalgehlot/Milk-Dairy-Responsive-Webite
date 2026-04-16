import React from 'react';
import './Services.css';

const Services = () => {
  const customers = [
  {
    id: 1,
    name: 'Gangaram Solanki',
    address: 'House No. 111, Street No. 5, Hatod, Indore',
    description: 'Customer lives in Hatod village and sells 3 types of milk: buffalo milk (5 liters), cow milk (3 liters), and goat milk (2 liters).',
    rating: '4.5',
    image: '/Images/img-1.jpg',
  },
  {
    id: 2,
    name: 'Rameshwar Nataji',
    address: 'House No. 24, Street No. 54, Budaniya, Indore',
    description: 'Customer resides in Budaniya village and sells 3 types of milk: buffalo milk (8 liters), cow milk (4 liters), and goat milk (3 liters).',
    rating: '4.0',
    image: '/Images/img-2.jpg',
  },
  {
    id: 3,
    name: 'Ghanshyam Kushwah',
    address: 'House No. 101, Street No. 3, Kanadiya, Indore',
    description: 'Customer lives in Kanadiya village and sells 3 types of milk: buffalo milk (10 liters), cow milk (6 liters), and goat milk (4 liters).',
    rating: '4.7',
    image: '/Images/img-3.jpg',
  },
  {
    id: 4,
    name: 'Antar Singh Seth',
    address: 'House No. 87, Street No. 12, Kadwali, Indore',
    description: 'Customer from Kadwali village sells 3 types of milk: buffalo milk (7 liters), cow milk (5 liters), and goat milk (2 liters).',
    rating: '4.3',
    image: '/Images/img-4.jpg',
  },
  {
    id: 5,
    name: 'Lakhan Patel',
    address: 'House No. 56, Street No. 8, Begamkhedi, Indore',
    description: 'Customer resides in Begamkhedi village and sells 3 types of milk: buffalo milk (6 liters), cow milk (5 liters), and goat milk (3 liters).',
    rating: '4.6',
    image: '/Images/img-5.jpg',
  },
  {
    id: 6,
    name: 'Mohan Singh',
    address: 'House No. 45, Street No. 10, Resham Kendra, Indore',
    description: 'Customer living in Resham Kendra sells 3 types of milk: buffalo milk (9 liters), cow milk (7 liters), and goat milk (5 liters).',
    rating: '4.8',
    image: '/Images/img-6.jpg',
  },
  {
    id: 7,
    name: 'Rajesh Meena',
    address: 'House No. 64, Street No. 15, Newari, Indore',
    description: 'Customer based in Newari village sells 3 types of milk: buffalo milk (6 liters), cow milk (4 liters), and goat milk (3 liters).',
    rating: '4.4',
    image: '/Images/img-7.jpg',
  },
  {
    id: 8,
    name: 'Vikram Sahu',
    address: 'House No. 33, Street No. 2, Agra, Indore',
    description: 'Customer from Agra village sells 3 types of milk: buffalo milk (8 liters), cow milk (6 liters), and goat milk (4 liters).',
    rating: '4.2',
    image: '/Images/img-8.jpg',
  },
  {
    id: 9,
    name: 'Sitaram Patel',
    address: 'House No. 72, Street No. 6, Depalpur, Indore',
    description: 'Customer lives in Depalpur village and sells 3 types of milk: buffalo milk (7 liters), cow milk (5 liters), and goat milk (3 liters).',
    rating: '4.9',
    image: '/Images/img-9.webp',
  },
  {
    id: 10,
    name: 'Amit Tiwari',
    address: 'House No. 21, Street No. 9, Semda, Indore',
    description: 'Customer in Semda village sells 3 types of milk: buffalo milk (9 liters), cow milk (7 liters), and goat milk (5 liters).',
    rating: '4.1',
    image: '/Images/img-10.webp',
  },
];


  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 !== 0;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

    return (
      <div className="stars" style={{color:'gold',  display: 'flex',alignItems:"center", gap:'3px', fontWeight:'bold'}}>
        {Array(fullStars)
          .fill()
          .map((_, i) => (
            <span key={`full-${i}`} className="star">★</span>
          ))}
        {halfStar && <span className="star half">☆</span>}
        {Array(emptyStars)
          .fill()
          .map((_, i) => (
            <span key={`empty-${i}`} className="star empty">☆</span>
          ))}
      </div>
    );
  };

  return (
    <section className="services" id='services'>
      <div className="text-center">
        <h2 className="underline mt-3">Services</h2>
      </div>
      <div className="card-container mt-5">
        {customers.map((customer) => (
          <div className="card" key={customer.id}>
            <img src={customer.image} alt={customer.name} className="card-image" />
            <div className="card-content">
              <h3>{customer.name}</h3>
              <p>{customer.address}</p>
              <p>{customer.description}</p>
              <div className="rating">
                <p>Rating: {renderStars(Number(customer.rating))}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;