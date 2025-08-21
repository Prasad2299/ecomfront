import React, { useEffect, useState } from "react";
import Container from "react-bootstrap/esm/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Adminmenu from "../assets/Adminmenu";

function Users() {
  const [users, setUsers] = useState([]);
  function getUsers() {
    fetch("https://ecomback-1-csz1.onrender.com/user/allusers").then((res1) => {
      res1.json().then((res2) => {
        console.log(res2);
        setUsers(res2.users);
      });
    });
  }
  useEffect(() => {
    getUsers();
  }, []);
  return (
    <div>
      <Container>
        <Row>
          <Col md={3}>
            <Adminmenu></Adminmenu>
          </Col>

          <Col md={9}>
            <h3 className="text-center mt-4">All Users</h3>
            <table className="table m-5">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Address</th>
                  <th>Phone</th>
                </tr>
              </thead>

              <tbody>
                {users.map((user, index) => {
                  return (
                    <tr>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>{user.address}</td>
                      <td>{user.phone}</td>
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

export default Users;
