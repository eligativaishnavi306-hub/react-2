import React, { useState } from 'react';

const Post = (props) => {
  // PART 4: Introducing State
  // likes stores the current count, setLikes updates it. Starts at 0.
  const [likes, setLikes] = useState(0);

  // PART 5: Create handleLikes Function
  const handleLikes = () => {
    setLikes(likes + 1); // Increments the current state by 1
    console.log(likes + 1); // Console logs the value as requested in expectations
  };

  // PART 6: UI Structure Inside Post
  return (
    <div style={{ border: '1px solid #ccc', padding: '16px', margin: '12px', borderRadius: '8px', maxWidth: '300px' }}>
      {/* Displays the image passed from App.jsx */}
      <img 
        src={props.image} 
        alt={props.name} 
        style={{ width: '100%', height: 'auto', borderRadius: '4px' }} 
      />
      
      {/* Displays the name passed from App.jsx */}
      <p><strong>{props.name}</strong></p>
      
      {/* Button that triggers handleLikes on click */}
      <button onClick={handleLikes}>
        likes {likes}
      </button>
    </div>
  );
};

export default Post;