import 'bootstrap/dist/css/bootstrap.min.css';
import axios from "axios";
import { useEffect, useState } from "react";

function App() {
  // State to hold pet list and form data
  const [pets, setPets] = useState([]);
  const [message, setMessage] = useState(null);
  const [petName, setName] = useState("");
  const [petBreed, setBreed] = useState("");
  const [petAge, setAge] = useState("");
  const [petStatus, setStatus] = useState("Available"); // Default status

  useEffect(() => {
    loadPets();
  }, []);

  // Function to load all pets from the API
  const loadPets = () => {
    axios.get("http://localhost:7000/api/viewAllPets")
      .then((res) => setPets(res.data))
      .catch((err) => console.log(err));
  };

  // Function to add a new pet
  const addPet = (event) => {
    event.preventDefault();
    axios.post("http://localhost:7000/api/addPet", {
      name: petName,
      breed: petBreed,
      age: petAge,
      status: petStatus
    })
    .then((res) => {
      setMessage(res.data.status);
      loadPets(); // Reload the list
      // Clear form
      setName("");
      setBreed("");
      setAge("");
      setStatus("Available");
    });
  };

  // Function to delete a pet
  const deletePet = (id) => {
    axios.post("http://localhost:7000/api/deletePet", { id })
      .then((res) => {
        setMessage(res.data.status);
        loadPets(); // Reload the list
      })
      .catch((err) => console.log(err));
  };

  return (
    <div className="container p-3 mt-4">
      <div className="p-3 card bg-light w-75 mx-auto">
        
        {/* Title */}
        <h1 className="mb-4 text-center">Pet Adoption Platform</h1>
        <hr />
        
        {/* Form title */}
        <h3 className="text-center">Add New Pet</h3>
        
        <div className="p-4">
          <form onSubmit={addPet}>
            {/* Form fields for Pet */}
            <input
              placeholder="Pet Name"
              value={petName}
              className="form-control mb-3"
              required
              onChange={(e) => setName(e.target.value)}
            />
            <input
              placeholder="Breed"
              value={petBreed}
              className="form-control mb-3"
              required
              onChange={(e) => setBreed(e.target.value)}
            />
            <input
              placeholder="Age"
              type="number"
              value={petAge}
              className="form-control mb-3"
              required
              onChange={(e) => setAge(e.target.value)}
            />
            <select
              value={petStatus}
              className="form-control mb-3"
              required
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="Available">Available</option>
              <option value="Adopted">Adopted</option>
              <option value="Needs Vet Care">Needs Vet Care</option>
            </select>
            
            <button className="btn btn-primary btn-lg w-100">Add Pet</button>
          </form>
          
          <div className="text-success text-center mt-4 fs-4">
            {message && <span>{message}</span>}
          </div>
          
          <div className="mt-4">
            <h3 className="text-center">Available Pets</h3>
            {/* Table for displaying pets */}
            <table className="table table-bordered table-striped">
              <thead>
                <tr className="bg-light">
                  <th>#</th>
                  <th>Name</th>
                  <th>Breed</th>
                  <th>Age</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {!pets || pets.length === 0 ? (
                  <tr>
                    <td colSpan="6" align="center">
                      No Pets Yet
                    </td>
                  </tr>
                ) : (
                  pets.map((pet, index) => (
                    <tr key={pet._id}>
                      <td>{index + 1}</td>
                      <td>{pet.name}</td>
                      <td>{pet.breed}</td>
                      <td>{pet.age}</td>
                      <td>{pet.status}</td>
                      <td>
                        <button
                          className="btn btn-danger"
                          onClick={() => deletePet(pet._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
        
        <hr />
      </div>
    </div>
  );
}

export default App;