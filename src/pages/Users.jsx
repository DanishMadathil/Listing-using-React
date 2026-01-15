import { Link } from "react-router-dom";

export default function Users() {
  const users = [
    { id: 1, name: "Arjun", email: "arjun@example.com" },
    { id: 2, name: "Sachin", email: "sachin@example.com" },
    { id: 3, name: "Jerin", email: "jerin@example.com" },
    { id: 4, name: "Akhi", email: "akhil@example.com" },
    { id: 5, name: "Samson", email: "samson@example.com" },
    { id: 6, name: "Vijay", email: "vijay@example.com" },
    { id: 7, name: "Surya", email: "surya@example.com" },




  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Users List</h1>
      <ul className="space-y-2">
        {users.map((user) => (
          <li key={user.id}>
            <Link
              to={`/users/${user.id}`}
              className="text-blue-600 hover:underline"
            >
              {user.name} ({user.email})
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
