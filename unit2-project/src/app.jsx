import React from 'react';
import Post from './post.jsx'; // Importing the child component
import './App.css'; // Importing styles

// Importing the three required images
import image1 from './assets/img1.jpeg';
import image2 from './assets/img2.jpeg';
import image3 from './assets/img3.jpeg';

function App() {
  return (
    <div className="posts">
      <h1>Mini Image Feed</h1>
      
      {/* Rendering Post 3 times with unique image and name props */}
      <Post image={image1} name="cousins" />
      <Post image={image2} name="bro" />
      <Post image={image3} name="me" />
    </div>
  );
}

export default App;