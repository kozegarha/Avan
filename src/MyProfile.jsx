function MyProfile(props) {
  return (
    <div className="profile">
      <h1>سلام {props.name} 🌸</h1>
      <p>مهارت من: {props.skill}</p>
    </div>
  );
}

export default MyProfile;