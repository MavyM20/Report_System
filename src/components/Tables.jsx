import React from "react";
import { data } from "../data/db";
import * as XLSX from "xlsx";

const downloadExcel = (data, fileName) => {
  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");
  XLSX.writeFile(workbook, `${fileName}.xlsx`);
};

const Tables = () => {
  const { Client, Product, Orders } = data;

  const TableWrapper = ({ title, data, filename, children }) => (
    <div className="w-full flex flex-col items-center my-8">
      <div className="w-[500px] flex flex-row items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
        <button
          className="border-2 border-solid border-gray-300 px-3.5 bg-gray-50"
          onClick={() => downloadExcel(data, filename)}
        >
          Download Data
        </button>
      </div>

      <div className="overflow-x-auto shadow-lg rounded-lg border border-gray-200">
        {children}
      </div>
    </div>
  );

  const tableBaseClasses =
    "min-w-[500px] bg-white border-collapse text-sm text-gray-700";

  return (
    <div className="flex flex-col items-center bg-gray-50 min-h-screen py-10">
      {/* Clients */}
      <TableWrapper title="Clients" data={Client} filename={"Client"}>
        <table className={tableBaseClasses}>
          <thead className="bg-amber-400 text-white">
            <tr>
              <th className="px-4 py-2">ClientId</th>
              <th className="px-4 py-2">Name</th>
              <th className="px-4 py-2">LastName</th>
              <th className="px-4 py-2">Identification</th>
            </tr>
          </thead>
          <tbody>
            {Client.map((client, index) => (
              <tr
                key={client.ClientId}
                className={index % 2 === 0 ? "bg-blue-50" : "bg-blue-100"}
              >
                <td className="px-4 py-2">{client.ClientId}</td>
                <td className="px-4 py-2">{client.Name}</td>
                <td className="px-4 py-2">{client.LastName}</td>
                <td className="px-4 py-2">{client.Identification}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </TableWrapper>

      {/* Products */}
      <TableWrapper title="Products" data={Product} filename={"Product"}>
        <table className={tableBaseClasses}>
          <thead className="bg-green-500 text-white">
            <tr>
              <th className="px-4 py-2">ProductId</th>
              <th className="px-4 py-2">Name</th>
              <th className="px-4 py-2">Reference</th>
            </tr>
          </thead>
          <tbody>
            {Product.map((product, index) => (
              <tr
                key={product.ProductId}
                className={index % 2 === 0 ? "bg-green-50" : "bg-green-100"}
              >
                <td className="px-4 py-2">{product.ProductId}</td>
                <td className="px-4 py-2">{product.Name}</td>
                <td className="px-4 py-2">{product.Reference}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </TableWrapper>

      {/* Orders */}
      <TableWrapper title="Orders" data={Orders} filename={"Orders"}>
        <table className={tableBaseClasses}>
          <thead className="bg-purple-500 text-white">
            <tr>
              <th className="px-4 py-2">OrderId</th>
              <th className="px-4 py-2">ClientId</th>
              <th className="px-4 py-2">ProductId</th>
              <th className="px-4 py-2">Quantity</th>
              <th className="px-4 py-2">Total</th>
            </tr>
          </thead>
          <tbody>
            {Orders.map((order, index) => (
              <tr
                key={order.OrderId}
                className={index % 2 === 0 ? "bg-purple-50" : "bg-purple-100"}
              >
                <td className="px-4 py-2">{order.OrderId}</td>
                <td className="px-4 py-2">{order.ClientId}</td>
                <td className="px-4 py-2">{order.ProductId}</td>
                <td className="px-4 py-2">{order.Quantity}</td>
                <td className="px-4 py-2">
                  {order.Total.toLocaleString("es-CO", {
                    style: "currency",
                    currency: "COP",
                  })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </TableWrapper>
    </div>
  );
};

export default Tables;
