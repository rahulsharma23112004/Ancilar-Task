import React from "react";

function TableData({ data }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Id</th>
          <th>Name</th>
          <th>Email</th>
          <th>Phone</th>
          <th>Company</th>

          <th>City</th>
        </tr>
      </thead>
      <tbody>
        {data.map(item => (
          <tr key={item.id}>
            <td>{item.id}</td>
            <td>{item.name}</td>
            <td>{item.email}</td>
            <td>{item.phone}</td>
            <td>{item.company.name}</td>
            <td>{item.address.city}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default TableData;
