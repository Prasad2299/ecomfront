import React, { useState } from "react";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/esm/Container";
import { Link, useNavigate } from "react-router-dom";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [answer, setAnswer] = useState("");
  const navigate = useNavigate()

  function addUser(e) {
    e.preventDefault();
    //call api to send data to database
    const user = { name, email, password, address, phone, answer };
    //to access api u can use fetch or axios

    fetch("https://ecomback-1-csz1.onrender.com/user/create-user", {
      method: "post",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify(user),
    }).then((res1) => {
      res1.json().then((res2) => {
        console.log(res2);
        alert(res2.message)
        navigate("/signin")
      });
    });
  }
  return (
    <div>
      <Container className="text-center mt-5">
        <h3 className="mb-5">User Registration Form</h3>
        <Form className="w-25 mx-auto d-block" onSubmit={addUser}>
          <Form.Group className="mb-3" controlId="formGroupName">
            <Form.Control
              type="text"
              placeholder="Enter name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="formGroupEmail">
            <Form.Control
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="formGroupPassword">
            <Form.Control
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="formGroupAddress">
            <Form.Control
              type="text"
              placeholder="Enter address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="formGroupPhone">
            <Form.Control
              type="text"
              placeholder="Enter phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="formGroupAnswer">
            <Form.Control
              type="text"
              placeholder="Which is your favorite sports?"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
            />
          </Form.Group>
          <Button variant="primary" type="submit" className="my-2">
            Signup
          </Button>
        </Form>
      </Container>
    </div>
  );
}

export default Signup;
