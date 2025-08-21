import React, { useState } from "react";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/esm/Container";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/auth";

function Signin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [auth, setAuth] = useAuth("");

  const navigate = useNavigate();

  function userLogin(e) {
    e.preventDefault();
    //call api to send data to database
    const user = { email, password };
    //to access api u can use fetch or axios

    fetch("https://ecomback-1-csz1.onrender.com/user/login-user", {
      method: "post",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify(user),
    }).then((res1) => {
      res1.json().then((res2) => {
        console.log(res2);
        alert(res2.message);
        setAuth({
          ...auth,
          user: res2.user,
          token: res2.token,
        });
        localStorage.setItem("auth", JSON.stringify(res2));
        navigate("/");
      });
    });
  }

  return (
    <div>
      <Container className="text-center mt-5">
        <h3 className="mb-5">Sign in</h3>
        <Form className="w-25 mx-auto d-block" onSubmit={userLogin}>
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
          <Button variant="primary" type="submit" className="my-2">
            Signin
          </Button>
          <Link to="/forgotpass" className="text-decoration-none text-dark ms-3">forgot password?</Link>
        </Form>
      </Container>
    </div>
  );
}

export default Signin;
