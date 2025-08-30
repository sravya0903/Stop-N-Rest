
import React from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './TopDestinations.css';  

const destinations = [
  {
    name: 'Bangalore',
    image:
      'https://cdn.britannica.com/56/177656-050-04529521/Glass-House-conservatory-building-Lalbagh-Botanical-Garden.jpg',
  },
  {
    name: 'Hyderabad',
    image:
      'https://www.coxandkings.co.uk/-/media/cox-and-kings/images/page-header-images/destinations/indian-subcontinent/india/central-india/india-charminar-hyderabad-shutterstock1046605465.jpg?w=1920&h=940',
  },
  {
    name: 'Coorg',
    image: 'https://cdn.guidetour.in/wp-content/uploads/2018/01/Coorg-tourism.jpg',
  },
  {
    name: 'Mysuru',
    image: 'https://karnatakatourism.org/wp-content/uploads/2020/05/Mysore-Palace_0.jpg',
  },
];

export default function TopDestinations() {
  const navigate = useNavigate();

  
  const handleExplore = async (city) => {
    try {
      const res = await axios.get(
        `http://localhost:8082/hotels/search?city=${encodeURIComponent(city)}`
      );
      const hotels = res.data;

      if (!hotels || hotels.length === 0) {
        alert(`No hotels found in ${city}.`);
        return;
      }

      navigate('/hotellisting', { state: { hotels, location: city } });
    } catch (err) {
      console.error('Error fetching hotels', err);
      alert('Failed to fetch hotels. Please try again.');
    }
  };

  return (
    <div className="top-destinations-section">
      <h2 className="section-title">Top destinations for your next vacation</h2>

      <div className="destination-cards-container">
        {destinations.map((place) => (
          <div className="destination-card" key={place.name}>
            <img src={place.image} alt={place.name} className="destination-image" />
            <h3>{place.name}</h3>

            <button
              className="explore-button"
              onClick={() => handleExplore(place.name)}
            >
              Explore
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
