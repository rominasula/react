import { useParams, useNavigate } from "react-router-dom";

function User() {
  const params = useParams();
  const navigate = useNavigate();

  return (
    <div>
      <h2>User Page</h2>
      <p>User ID: {params.id}</p>
      <button onClick={() => navigate(-1)}>Go Back</button>
    </div>
  );
}

export default User;
