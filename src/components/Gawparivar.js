import React, { useEffect, useState } from "react";
import "./members.css";
import { Button } from "react-bootstrap";
import Modal from "react-bootstrap/Modal";

const Gawparivar = () => {

  const [showModal, setShowModal] = useState(false);
  const [churches, setChurches] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    church: "",
  });
  const [gawparivar, setGawparivar] = useState([]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit =async (e) => {
    e.preventDefault();
    await fetch("http://localhost:5000/api/gawparivar/addgawparivar", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: formData.name,
        church: formData.church,
      })
    })
      .then((response) => response.json())
      .then((data) => {
        console.log("Success:", data);
        if (data.status == 201) {
          console.log("Success:", data);
          alert("Gawparivar added successfully 🙏");
        } else {
          alert('something went wrong')
        }
        getgawparivar();
        setShowModal(false)
        setFormData({
          name: "",
          church: ""
        });
      })
      .catch((error) => {
        console.error("Error:", error);
      });

  }
  const getgawparivar = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/gawparivar/getgawparivar");
      const data = await response.json();
      if (data.status == 200) {
        console.log("Fetched Gawparivar:", data.data);
        setGawparivar(data.data);
      }
      else {
        console.error("Failed to fetch gawparivar:", data.message);
      }
    } catch (error) {
      console.error("Error fetching gawparivar:", error);
    }
  };



  const getChurches = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/church/getchurches");
      const data = await response.json();
      if (data.status == 200) {
        console.log("Fetched Churches:", data.data);
        setChurches(data.data);
      }
      else {
        console.error("Failed to fetch churches:", data.message);
      }
    } catch (error) {
      console.error("Error fetching churches:", error);
    }
  };
  useEffect(() => {
    getChurches();
    getgawparivar();
  }, []);

  return (
    <div className="table-container">
      <h4>👥 Gavparivar</h4>
      <div className="form-group flex items-center">
        <div><input type='search' placeholder='Search gawparivar...' className='search-input mx-1' /></div>
        <Button variant="primary" onClick={() => setShowModal(true)} className="mx-4 mt-3 add-new-button">
          ➕ Add New Gawparivar
        </Button>

      </div>

      <table>
        <thead>
          <tr>
            <th>Gawparivar Name Name</th>
            <th>Church</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {gawparivar.map((parivar) => (
            <tr key={parivar._id}>
              <td>{parivar?.name}</td>
              <td>{parivar?.churchDetails.name}</td>
              <td>
                <Button variant="warning" size="sm" className="mx-1">
                  Edit
                </Button>
                <Button variant="danger" size="sm" className="mx-1">
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <Modal size="lg" show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Add New Gawparivar</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="form-container">

            <form onSubmit={handleSubmit} className="member-form">
              <div className="form-group">
                <label>Gawparivar Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter gawparivar name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Church</label>
                <select name="church" onChange={handleChange} className="form-control" required>
                  <option value="" hidden>Select Church</option>
                  {churches.map((church) => (
                    <option key={church._id} value={church._id}>{church.name}</option>
                  ))}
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

export default Gawparivar;
