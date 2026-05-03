import React, { useEffect, useState } from "react";
import "./members.css";
import { Button } from "react-bootstrap";
import Modal from "react-bootstrap/Modal";
const Members = () => {
 
  const [showModal, setShowModal] = useState(false);
  const [membersList, setMembers] = useState([]);
  const [gawparivar, setGawparivar] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    middleName: "",
    surname: "",
    mobile: "",
    church: "",
    gavparivar: "",
    familyHead: "",
    relationWithFamilyHead: "",
    birthDate: "",
    education: "",
    baptism: "",
    confirmation: "",
    marriage: "",
    marriedInChurch: "",
    sex: ""
  });
  const [familyHeads, setFamilyHeads] = useState([]);
const [churches, setChurches] = useState([]);
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit =async (e) => {
    e.preventDefault();
    console.log("New Member Added:", formData);

      await fetch("http://localhost:5000/api/member/addmember", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          middleName: formData.middleName,
          surname: formData.surname,
          mobile: formData.mobile,
          church: formData.church,
          gavparivar: formData.gavparivar,
          familyHead: formData.familyHead,
          relationWithFamilyHead: formData.relationWithFamilyHead,
          birthDate: formData.birthDate,
          education: formData.education,
          baptism: formData.baptism  == "Yes" ? true : false,
          confirmation: formData.confirmation == "Yes" ? true : false,
          marriage: formData.marriage,
          marriedInChurch: formData.marriedInChurch == "Yes" ? true : false,
          sex: formData.sex
        })
      })
        .then((response) => response.json())
        .then((data) => {
          console.log("Success:", data);
          if(data.status == 201){
            console.log("Success:", data);
            alert("Member added successfully 🙏")
            }else{
              alert('something went wrong')
              }
              setShowModal(false) 
              getMembers();
        })
        .catch((error) => {
          console.error("Error:", error);
        });
    setFormData({
      name: "",
      middleName: "",
      surname: "",
      mobile: "",
      church: "",
      gavparivar: "",
      familyHead: false,
      familyHeadId: "",
      relationWithFamilyHead: "",
      birthDate: "",
      education: "",
      baptism: "",
      confirmation: "",
      marriage: "",
      marriedInChurch: "",
      sex: ""
    });
  }
  const getMembers = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/member/getmembers");
      const data = await response.json();
      if(data.status == 200){
        console.log("Fetched Members data:", data.data);
        setMembers(data.data);
      }else{
        console.error("Failed to fetch members:", data.message);
      }
    } catch (error) {
      console.error("Error fetching members:", error);
    }
  };  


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

  useEffect(() => {
    getChurches();
    getMembers();
  }, []);

  const handleCheckboxChange = (e) => {
    setFormData({
      ...formData,
      familyHead: e.target.checked,
      relationWithFamilyHead: e.target.checked ? "Self" : ""
    });
  }
  useEffect(() => {

const filterOptions = async (e) => {
  let url = `http://localhost:5000/api/master/filteroptions?church=${formData.church}`;
  try {
    const response = await fetch(url,{
      method: "GET",
      headers: {
        "Content-Type": "application/json"
      }
    });

    const data = await response.json();
    
    if (data.status === 200) {
      console.log("Filtered Members:", data.data);
      setGawparivar(data.data);
    } else {
      console.error("Failed to fetch filtered members:", data.message);

    }
  } catch (error) {
    console.error("Error fetching filtered members:", error);
  }
}
filterOptions();
},[formData.church])
const fileterOptionsByGawparivar = async (id) => {
  console.log("Filtering family heads for Gavparivar ID:", id);
  let url = `http://localhost:5000/api/master/filterfamilyheads?gavparivar=${id}`;
  try {
    const response = await fetch(url,{
      method: "GET",
      headers: {
        "Content-Type": "application/json"
      }
    });

    const data = await response.json();
    
    if (data.status === 200) {
      console.log("Filtered Members:", data.data);
      setFamilyHeads(data.data);
    } else {
      console.error("Failed to fetch filtered members:", data.message);
    }
  } catch (error) {
    console.error("Error fetching filtered members:", error);
  }
}
useEffect(() => {
  console.log("Selected Gavparivar:", formData.gavparivar);
  if(formData.gavparivar){
    fileterOptionsByGawparivar(formData.gavparivar);
  }
},[formData.gavparivar])

  return (
    <div className="table-container">
      <h4>👥 Church Members</h4>
      <div className="form-group flex items-center">
        <div><input type='search' placeholder='Search members...' className='search-input mx-1' /></div>
        <Button variant="primary" onClick={() => setShowModal(true)} className="mx-4 mt-3 add-new-button">
          ➕ Add New Member
        </Button>

      </div>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Middle Name</th>
            <th>Surname</th>
            <th>Mobile Number</th>
            <th>Church Name</th>
            <th>Gavparivar Name</th>
          </tr>
        </thead>

        <tbody>
          {membersList.map((member) => (
            <tr key={member.id}>
              <td>{member.name}</td>
              <td>{member.middleName}</td>
              <td>{member.surname}</td>
              <td>{member.mobile}</td>
              <td>{member.church?.name}</td>
              <td>{member.gavparivar?.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <Modal size="lg" show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Add New Member</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="form-container">

            <form onSubmit={handleSubmit} className="member-form">
              <div className="form-group flex">
                <div className="col-md-5  mx-4"> <label>This Person is the Family Head ?</label>
                  <input
                    type="checkbox"
                    size='lg'
                    name="familyHead"
                    defaultChecked= {false}
                    checked={formData.familyHead === true}
                    onChange={(e) => handleCheckboxChange(e)}
                  />
                </div>
                <div className="col-md-5  mx-4">
                  <label>Sex</label>
                  <select
                  className="form-control m-1"
                    name="sex"
                    value={formData.sex}
                    onChange={handleChange}
                    required
                  >
                    <option value="" hidden>Select Sex</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
              <div className="form-group flex">
                <div className="col-md-5 m-1 mx-4"> <label>First Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  /></div>
                <div className="col-md-5 m-1 mx-4">
                  <label>Middle Name</label>
                  <input
                    type="text"
                    name="middleName"
                    value={formData.middleName}
                    onChange={handleChange}
                  />
                </div>

              </div>
              <div className="form-group flex">
                <div className="col-md-5 m-1 mx-4">
                  <label>Surname</label>
                  <input
                    type="text"
                    name="surname"
                    value={formData.surname}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col-md-5 m-1 mx-4">
                  <label>Mobile Number</label>
                  <input
                    type="tel"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                    pattern="[0-9]{10}"
                    required
                  />
                </div>
              </div>

              <div className="form-group flex">
                

                <div className="col-md-5 m-1 mx-4">
                  <label>Church Name</label>
                  <select
                  className="form-control m-1"
                    name="church"
                    value={formData.church}
                    onChange={handleChange}
                    required
                  >
                    <option value="" hidden>Select Church</option>
                    {churches.map((church) => (
                      <option key={church._id} value={church._id}>{church.name}</option>
                    ))}
                  </select>
                </div>
                <div className="col-md-5 m-1 mx-4">
                  <label>Gavparivar Name</label>
                  <select
                  className="form-control m-1"
                    name="gavparivar"
                    onChange={handleChange}
                    required
                  >
                    <option value="" hidden>Select Gavparivar</option>
                    {gawparivar?.map((parivar) => (
                      <option key={parivar._id} value={parivar._id}>{parivar.name}</option>
                    ))}
                  </select>
                </div>
                 
              </div>
            {formData.familyHead == false ? <div className="form-group flex">
                <div className="col-md-5 m-1 mx-4">
                  <lable>Family Head</lable>
                  <select
                  className="form-control m-1"
                    name="familyHeadId"
                  
                    onChange={handleChange}
                  >
                    <option value="" hidden>Select Family Head</option>
                    {familyHeads?.map((head) => (
                      <option key={head._id} value={head._id}>{head.name} {head.surname}</option>
                    ))}
                  </select>
                </div>
                <div className="col-md-5 m-1 mx-4">
                  <label>Reltion With family Head</label>
                  <select
                  className="form-control m-1"
                    name="relationWithFamilyHead"
                    value={formData.relationWithFamilyHead}
                    onChange={handleChange}
                  >
                    <option value="" hidden>Select Relation</option>
                    <option value="Self">Self</option>
                    <option value="Spouse">Spouse</option>
                    <option value="daughter">daughter</option>
                    <option value="son">son</option>
                    <option value="grandson">grandson</option>
                    <option value="granddaughter">granddaughter</option>
                    <option value="father">father</option>
                    <option value="mother">mother</option>
                    <option value="Sibling">Sibling</option>
                  </select>
                </div>
              </div>: null}
              <div className="form-group flex">
                 <div className="col-md-5 m-1 mx-4">
                  <label>Birth Date</label>
                  <input
                    type="date"
                    name="birthDate"
                    value={formData.birthDate}
                    onChange={handleChange}
                    
                    required
                  />
                </div>
                  <div className="col-md-5 m-1 mx-4">
                  <label>Education</label>
                  <input
                    type="text"
                    name="education"
                    value={formData.education}
                    onChange={handleChange}
                    
                  />
                </div>
              </div>
              <div className="form-group flex">
                  <div className="col-md-5 m-1 mx-4">
                  <label>Baptism</label>
                  <select
                  className="form-control m-1"
                    name="baptism"
                    value={formData.baptism}
                    onChange={handleChange}
                    required
                  >
                    <option value="" hidden>Select Baptism Status</option>
                    <option value="Yes">Yes</option>
                    <option value="No">No</option>
                  </select>
                </div>
                {/* <div className="col-md-5 m-1 mx-4">
                  <label>Communion</label>
                  <select
                  className="form-control m-1"
                    name="communion"
                    value={formData.communion}
                    onChange={handleChange}
                    required
                  >
                    <option value="" hidden>Select Communion Status</option>
                    <option value="Yes">Yes</option>
                    <option value="No">No</option>
                  </select>
                </div> */}
                <div className="col-md-5 m-1 mx-4">
                  <label>Confirmation</label>
                  <select
                  className="form-control m-1"
                    name="confirmation"
                    value={formData.confirmation}
                    onChange={handleChange}
                    required
                  >
                    <option value="" hidden>Select Confirmation Status</option>
                    <option value="Yes">Yes</option>
                    <option value="No">No</option>
                  </select>
                </div>
              </div>
              <div className="form-group flex">
                
                <div className="col-md-5 m-1 mx-4">
                  <label>Marriage</label>
                  <select
                  className="form-control m-1"
                    name="marriage"
                    value={formData.marriage}
                    onChange={handleChange}
                    required
                  >
                    <option value="" hidden>Select Marriage Status</option>
                    <option value="Married">Married</option>
                    <option value="Single">Single</option>
                    <option value="Divorced">Divorced</option>
                    <option value="Widowed">Widowed</option>
                  </select>
                </div>
                {formData.marriage == "Married" ? (
                  <div className="col-md-5 m-1 mx-4">
                    <label>Married In Church?</label>
                    <select
                    className="form-control m-1"
                      name="marriedInChurch"
                      value={formData.marriedInChurch}
                      onChange={handleChange}
                      required
                    >
                      <option value="" hidden>Select Option</option>
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </select>
                  </div>
                ) : null}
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

export default Members;
