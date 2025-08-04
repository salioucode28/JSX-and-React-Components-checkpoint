import React from 'react';
import Name from './components/Name';
import Price from './components/Price';
import Description from './components/Description';
import Image from './components/Image';
import Card from 'react-bootstrap/Card';

const firstName = "Abdou";

function App() {
  return (
    <div className="d-flex flex-column align-items-center mt-5">
      <Card style={{ width: '22rem' }} className="shadow rounded">
        <Image />
        <Card.Body>
          <Name />
          <Price />
          <Description />
        </Card.Body>
      </Card>

      <div className="mt-4 text-center">
        <h4>{firstName ? `👋 Hello, ${firstName}` : "👋 Hello, there!"}</h4>
        {firstName && (
          <img
            
            alt="Command"
            width="100"
            className="mt-2 rounded-circle"
          />
        )}
      </div>
    </div>

    
  );
}


const product = {
  // ...
  image: "https://m.media-amazon.com/images/I/61kNY4p9bBL._AC_SL1500_.jpg" // URL valide
};

export default App;
