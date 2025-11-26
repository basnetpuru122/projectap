import React from 'react';

const About: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 text-primary">About A.P. Enterprises</h1>
      
      <div className="card mb-8 p-6">
        <h2 className="text-2xl font-semibold mb-4 text-primary">Our Mission</h2>
        <p className="text-gray-700 mb-4">
          At A.P. Enterprises, we are committed to providing exceptional import/export services 
          and multi-selling solutions that empower businesses to expand their global reach and 
          maximize their potential in international markets.
        </p>
      </div>
      
      <div className="card mb-8 p-6">
        <h2 className="text-2xl font-semibold mb-4 text-primary">Our Vision</h2>
        <p className="text-gray-700 mb-4">
          To be the leading facilitator of international trade, connecting businesses worldwide 
          through innovative solutions, reliable partnerships, and unwavering commitment to 
          excellence and customer satisfaction.
        </p>
      </div>
      
      <div className="card mb-8 p-6">
        <h2 className="text-2xl font-semibold mb-4 text-primary">Our Team</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((member) => (
            <div key={member} className="text-center">
              <div className="bg-gray-200 h-48 rounded-lg mb-4 mx-auto"></div>
              <h3 className="text-xl font-semibold">Team Member {member}</h3>
              <p className="text-gray-600">Position Title</p>
              <p className="text-gray-700 mt-2">
                Experienced professional with expertise in international trade and business development.
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;