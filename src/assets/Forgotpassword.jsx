import React, { useState } from "react";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/esm/Container";
import { useNavigate } from "react-router-dom";

function Forgotpassword() {
  const [email,setEmail] = useState("")
  const [answer,setAnswer] = useState("")
  const [newPassword,setNewPassword] = useState("")
  const navigate = useNavigate()

  function chngepassword(e) {
    e.preventDefault();
    //call api to send data to database
    const user = { email, newPassword, answer };
    //to access api u can use fetch or axios

    fetch("https://ecomback-1-csz1.onrender.com/user/forgotpass", {
      method: "post",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify(user),
    }).then((res1) => {
      res1.json().then((res2) => {
        console.log(res2);
        alert(res2.message);
        navigate("/signin");
      });
    });
  }

  return (
    <div>
      <Container className="text-center mt-5">
        <h3 className="mb-5">Change Password Form</h3>
        <Form className="w-25 mx-auto d-block" onSubmit={chngepassword}>
          <Form.Group className="mb-3" controlId="formGroupEmail">
            <Form.Control
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
          <Form.Group className="mb-3" controlId="formGroupPassword">
            <Form.Control
              type="password"
              placeholder="Password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
          </Form.Group>
          <Button variant="primary" type="submit" className="my-2">
            Change password
          </Button>
        </Form>
      </Container>
    </div>
  );
}

export default Forgotpassword;
