import React, { useState } from 'react';
import { Link } from 'react-router-dom'; 
import './GroupsWidget.css';

export default function GroupsWidget({ groups }) {
  const [hoveredGroupId, setHoveredGroupId] = useState(null);

  return (
    <div className="groups-widget">
      <h3 className="widget-title">Групи товарів</h3>
      <div className="groups-list">
        {groups.map(group => (
         
          <Link 
            to={`/products/group/${group.id}`} 
            key={group.id} 
            className="group-card-link" 
          >
            <div
              className="group-card"
              onMouseEnter={() => setHoveredGroupId(group.id)}
              onMouseLeave={() => setHoveredGroupId(null)}
            >
              <img src={group.imageUrl} alt={group.name} className="group-image" />
              <div className="group-info">
                <h4 className="group-name">{group.name}</h4>
                {}
                {hoveredGroupId === group.id && (
                  <p className="group-description">{group.description}</p>
                )}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

