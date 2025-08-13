import React from "react";
import { data } from "../data/db";

const Tables = () => {
  const { Client, Product, Orders } = data;
  return (
    <>
      <div className="flex w-full justify-center flex-col items-center">
        <h2>Clients</h2>
        <table className="w-[500px]">
          <thead>
            <tr className="bg-amber-400">
              <th>ClientId</th>
              <th>Name</th>
              <th>LastName</th>
              <th>Identification</th>
            </tr>
          </thead>
          <tbody>
            {Client.map((client) => (
              <tr key={client.ClientId} className="bg-blue-400">
                <td>{client.ClientId}</td>
                <td>{client.Name}</td>
                <td>{client.LastName}</td>
                <td>{client.Identification}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div>
        <h2>Products</h2>
        <table>
          <thead>
            <tr>
              <th>ProductId</th>
              <th>Name</th>
              <th>Reference</th>
            </tr>
          </thead>
          <tbody>
            {Product.map((product) => (
              <tr key={product.ProductId}>
                <td>{product.ProductId}</td>
                <td>{product.Name}</td>
                <td>{product.Reference}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div>
        <h2>Orders</h2>
        <table>
          <thead>
            <tr>
              <th>OrderId</th>
              <th>ClientId</th>
              <th>ProductId</th>
              <th>Quantity</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            {Orders.map((order) => (
              <tr key={order.OrderId}>
                <td>{order.OrderId}</td>
                <td>{order.ClientId}</td>
                <td>{order.ProductId}</td>
                <td>{order.Quantity}</td>
                <td>{order.Total.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default Tables;
