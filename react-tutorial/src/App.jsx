import './App.css'

function Profile() {
  return (
    <div className="newspaper-container">
      <div className="newspaper-article">
        <h1 className="headline">The Brilliant Mind of Katherine Johnson</h1>
        <img
          src="https://i.imgur.com/MK3eW3Am.jpg"
          alt="Katherine Johnson"
          className="profile-image"
        />
        <p className="caption">Katherine Johnson, NASA Mathematician</p>
        <p className="article-text">
          Known for her extraordinary mathematical skills, Katherine Johnson
          played a crucial role in NASA’s early space missions. Her precise
          calculations helped launch astronauts safely into orbit and return
          them home. Johnson’s story continues to inspire generations of
          scientists and mathematicians around the world.
        </p>
      </div>
    </div>
  );
}

export default Profile;
