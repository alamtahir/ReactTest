function Profile(props) {
    return (
      <div>
        <h3>User Details</h3>
        <p>Name: {props.name}</p>
        <p>Age: {props.age}</p>
      </div>
    );
  }
  
  export default Profile;
  