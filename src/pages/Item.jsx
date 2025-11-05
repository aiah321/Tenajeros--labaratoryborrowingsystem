import React, { useState, useEffect } from "react";
import { Button, Table, Breadcrumb } from "react-bootstrap";
import axios from "axios";
import ItemModal from "../components/ItemModal";

const Item = () => {
  const [show, setShow] = useState(false);
  const [items, setItems] = useState([]);

  const handleShow = () => setShow(true);
  const handleClose = () => setShow(false);

  // Fetch all items
  const fetchItems = async () => {
    try {
      const res = await axios.get("http://localhost:8080/item");
      setItems(res.data);
    } catch (err) {
      console.error("Error fetching items:", err);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  return (
    <div className="p-4">
      <Breadcrumb>
        <Breadcrumb.Item active>Item Management</Breadcrumb.Item>
      </Breadcrumb>

      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>Item List</h3>
        <Button onClick={handleShow}>+ Add Item</Button>
      </div>

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>#</th>
            <th>Item Name</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          {items.length > 0 ? (
            items.map((item, index) => (
              <tr key={item.id || index}>
                <td>{index + 1}</td>
                <td>{item.name}</td>
                <td>{item.description}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={3} className="text-center">
                No items found
              </td>
            </tr>
          )}
        </tbody>
      </Table>

      <ItemModal
        show={show}
        handleClose={handleClose}
        fetchItems={fetchItems}
      />
    </div>
  );
};

export default Item;
