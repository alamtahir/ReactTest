import "./User.css";

function User({ userObject }) {
  const { name, id, subject } = userObject;

  return (
    
    <div className="user-card">
      <h2>{name}</h2>

      <p><strong>Age:</strong> {id}</p>

      <p>
        <strong>Subjects:</strong>{" "}
        {subject.map((sub) => sub.cname).join(", ")}
      </p>
    </div>
  );
}

export default User;
