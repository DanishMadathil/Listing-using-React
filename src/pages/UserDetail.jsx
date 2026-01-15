import { useParams, useNavigate } from "react-router-dom";

export default function UserDetail() {
  const { id } = useParams(); 
  const navigate = useNavigate();

  const mockUsers = [
    { id: 1, name: "Arjun", email: "Arjun@example.com" },
    { id: 2, name: "Sachin", email: "Sachin@example.com" },
    { id: 3, name: "Jerin", email: "Jerin@example.com" },
     { id: 4, name: "Akhi", email: "akhil@example.com" },
    { id: 5, name: "Samson", email: "samson@example.com" },
    { id: 6, name: "Vijay", email: "vijay@example.com" },
    { id: 7, name: "Surya", email: "surya@example.com" },
  ];

  const user = mockUsers.find((u) => u.id === parseInt(id));

  return (
    <div>
      {user ? (
        <>
          <h2 className="text-xl font-bold">{user.name}</h2>
          <p className="mb-4">{user.email}</p>
        </>
      ) : (
        <p>User not found</p>
      )}

      <button
        onClick={() => navigate(-1)}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Go Back
      </button>
    </div>
  );
}
