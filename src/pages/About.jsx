import { Link } from "react-router-dom";

export default function About() {
  return (
    <div className="text-center">
      <h1 className="text-2xl font-bold mb-2">About This App</h1>
      <p>This application demonstrates multiple pages with navigation.</p>
      <Link to="/" className="text-blue-500">Go Back Home</Link>
    </div>
  );
}
