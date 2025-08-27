import React from 'react'
import './h.css';
export default function Hotel() {
  return (
    <>
      <div className="hotelcard">
  <div className="image">
    <img src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/b08e5223-15af-4174-a2b0-87b47f52607d.png" alt="hotel" />
          <div className="hotel-rating">
               <svg class="icon" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 1.98a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-1.98a1 1 0 00-1.176 0l-2.8 1.98c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
               </svg>
                4.8
          </div>
           <div class="hotel-price">$199/night</div>
        </div>
         <div class="hotel-details">
            <h2 class="hotel-title">Ocean Paradise Resort</h2>
            <div class="hotel-location">
                <svg class="icon" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd"/>
                </svg>
                Malibu, California
            </div>
            <p class="hotel-description">
                Experience luxury at our beachfront resort featuring infinity pools, 
                spa services, and ocean-view suites. Perfect for romantic getaways 
                and family vacations alike.
            </p>
            <div class="hotel-amenities">
                <span class="amenity">Free WiFi</span>
                <span class="amenity">Pool</span>
                <span class="amenity">Spa</span>
                <span class="amenity">Restaurant</span>
                <span class="amenity">Beach Access</span>
            </div>
            
        </div>
  </div>
</>
  
  )
}
