import React, { useEffect, useState } from "react";
import Col from "react-bootstrap/esm/Col";
import Container from "react-bootstrap/esm/Container";
import Adminmenu from "../assets/Adminmenu";
import CategoryForm from "../assets/CategoryForm";
import Row from "react-bootstrap/esm/Row";
import { useAuth } from "../context/auth";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";

function CreateCategory() {
  const [name, setName] = useState("");
  const [auth] = useAuth();
  const [categories, setCategories] = useState([]);
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const [selected,setSelected] = useState("");
  const [updateName,setUpdateName] = useState("")

  function handleSubmit(e) {
    e.preventDefault();
    const data = name;
    fetch("https://ecomback-1-csz1.onrender.com/category/create-category", {
      method: "post",
      headers: {
        "Content-type": "application/json",
        "authorization": auth.token,
      },
      body: JSON.stringify({ name: data }),
    }).then((res1) => {
      res1.json().then((res2) => {
        console.log(res2);
        alert(res2.message);
      });
    });
  }

  function getAllcategories() {
    fetch("https://ecomback-1-csz1.onrender.com/category/getallcategories").then((res1) => {
      res1.json().then((res2) => {
        console.log(res2);
        setCategories(res2.categories);
      });
    });
  }

  useEffect(() => {
    getAllcategories();
  }, []);

  function handleUpdate(e){
    e.preventDefault();
    const data = {name:updateName};
    fetch(`https://ecomback-1-csz1.onrender.com/category/update-category/${selected._id}`,{
      method:"put",
      headers:{
        "authorization":auth.token,
        "content-type":"application/json"
      },
      body:JSON.stringify(data)
    }).then((res1)=>{
      res1.json().then((res2)=>{
        console.log(res2);
        setSelected(null);
        setUpdateName("");
        setShow(false);
        getAllcategories();
      })
    })
    
  }
  
  function handleDelete(id){
    fetch(`https://ecomback-1-csz1.onrender.com/category/delete-category/${id}`,{
      method:"delete",
      headers:{
        "authorization":auth.token
      }
    }).then((res1)=>{
      res1.json().then((res2)=>{
        console.log(res2);
        getAllcategories();
      })
    })
  }
  
  return (
    <div>
      <Container>
        <Row>
          <Col md={3}>
            <Adminmenu></Adminmenu>
          </Col>
          <Col md={9}>
            <CategoryForm
              handleSubmit={handleSubmit}
              value={name}
              setValue={setName}
            ></CategoryForm>
            <table className="table w-50 mx-auto d-block">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Activity</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((category, index) => {
                  return (
                    <tr key={index}>
                      <td>{category.name}</td>
                      <td>
                        {" "}
                        <Button variant="primary" onClick={()=>{handleShow();setUpdateName(category.name);setSelected(category)}}>
                          Edit
                        </Button>
                        <Modal show={show} onHide={handleClose}>
                          <Modal.Header closeButton>
                            <Modal.Title>Update Category</Modal.Title>
                          </Modal.Header>
                          <Modal.Body>
                            <CategoryForm value={updateName} setValue={setUpdateName} handleSubmit={handleUpdate}></CategoryForm>
                          </Modal.Body>
                          <Modal.Footer>
                            <Button variant="secondary" onClick={handleClose}>
                              Close
                            </Button>
                            <Button variant="primary" onClick={handleClose}>
                              Save Changes
                            </Button>
                          </Modal.Footer>
                        </Modal>
                        <Button variant="danger" className="ms-3" onClick={()=>handleDelete(category._id)}>Delete</Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default CreateCategory;
