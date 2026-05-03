import React, { use, useState } from "react";
import "./members.css";
import { Button } from "react-bootstrap";
import Modal from "react-bootstrap/Modal";

const Church = () => {


  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    village: "",
  });
  const [churches, setChurches] = useState([]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit =async (e) => {
    e.preventDefault();
    console.log("New Church Added:", formData);
    await fetch("http://localhost:5000/api/church/addchurches", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: formData.name,
        location: formData.village,
    })
    })
      .then((response) => response.json())
      .then((data) => {
        console.log("Success:", data);

        if(data.status == 201){
        console.log("Success:", data);
        alert("Church added successfully 🙏");
        }else{
          alert('something went wrong')
        }
        setShowModal(false)
      })
      .catch((error) => {
        console.error("Error:", error);
      });

    // Reset form
    setFormData({
      name: "",
      village: "",
    });
  }
  const getChurches = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/church/getchurches");
      const data = await response.json();
      if(data.status == 200){
        console.log("Fetched Churches:", data.data);
        setChurches(data.data);
      }else{
        console.error("Failed to fetch churches:", data.message);
      }
    } catch (error) {
      console.error("Error fetching churches:", error);
    }
  };
  useState(() => {
    getChurches();
  }, []);
  return (
    <div className="table-container">
      <h4>👥 Church</h4>
      <div className="form-group flex items-center">
        <div><input type='search' placeholder='Search churches...' className='search-input mx-1' /></div>
        <Button variant="primary" onClick={() => setShowModal(true)} className="mx-4 mt-3 add-new-button">
          ➕ Add New Church
        </Button>

      </div>

      <table>
        <thead>
          <tr>
            <th>Church Name</th>
            <th>Village</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {churches.map((church) => (
            <tr key={church._id}>
              <td>{church.name}</td>
                <td>{church.location}</td>
                <td>
                    <Button variant="warning" size="sm" className="mx-1">
                        Edit
                    </Button>
                </td>
            </tr>
          ))}
        </tbody>
      </table>
      <Modal size="lg" show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Add New Church</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="form-container">

            <form onSubmit={handleSubmit} className="member-form">
                <div className="form-group">
                    <label>Church Name</label>
                    <input
                        type="text"
                        name="name"
                        placeholder="Enter church name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Village</label>
                    <select
                    className="form-control"
                        name="village"
                        value={formData.village}
                        onChange={handleChange}
                        required
                    >
                        <option value="" hidden>Select Village</option>
                        <option value="Bahare">Bahare</option>
                        <option value="Sishne">Sishne</option>
                        <option value="Haladpada">Haladpada</option>
                    </select>
                </div>

              <button type="submit" className="btn btn-warning mt-3">
                Save 
              </button>
            </form>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

    </div>
  );
};

export default Church;
