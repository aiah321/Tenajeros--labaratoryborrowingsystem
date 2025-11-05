import React from "react";
import { Table } from "react-bootstrap";

const ItemTable = ({ items }) => {
  return (
    <Table striped bordered hover>
      <thead>
        <tr>
          <th>#</th>
          <th>Item Name</th>
          <th>Quantity</th>
          <th>Date Added</th>
        </tr>
      </thead>
      <tbody>
        {items.length === 0 ? (
          <tr>
            <td colSpan="4" className="text-center">
              No items added yet
            </td>
          </tr>
        ) : (
          items.map((item, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{item.name}</td>
              <td>{item.quantity}</td>
              <td>{item.dateAdded}</td>
            </tr>
          ))
        )}
      </tbody>
    </Table>
  );
};

export default ItemTable;
