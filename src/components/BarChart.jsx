import { useRef } from "react";
import { data as db } from "../data/db";
import { Bar } from "react-chartjs-2";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const options = {
  responsive: true,
  plugins: {
    legend: { position: "top" },
    title: { display: false, text: "Reporte de Ventas por Cliente y Producto" },
  },
};

const labels = db.Client.map((c) => c.Name);

const clientsInd = [1, 2, 3, 4, 5];

const ordersPerClients = (clientId) =>
  db.Orders.filter((order) => order.ClientId === clientId);

const ordersPerProduct = (productId, filtOrdPerClient) =>
  filtOrdPerClient.filter((order) => order.ProductId === productId);

const productsSellsPerClient = (filterorders) =>
  filterorders.reduce((acc, order) => acc + order.Quantity, 0);

const datasets = db.Product.map((product) => {
  const dataArray = clientsInd.map((client) =>
    productsSellsPerClient(
      ordersPerProduct(product.ProductId, ordersPerClients(client))
    )
  );

  return {
    label: product.Name,
    data: dataArray,
    backgroundColor: `rgba(${Math.floor(Math.random() * 255)}, ${Math.floor(
      Math.random() * 255
    )}, ${Math.floor(Math.random() * 255)}, 0.5)`,
    borderColor: "rgba(#fff)",
  };
});

const chartData = {
  labels,
  datasets,
};

const BarChart = () => {
  const chartRef = useRef(null);

  const downloadChart = () => {
    const link = document.createElement("a");
    link.href = chartRef.current.toBase64Image();
    link.download = "chart.png";
    link.click();
  };

  return (
    <div style={{ width: "80%", margin: "30px auto" }}>
      <div className=" flex flex-row items-center justify-between p-3.5">
        <h2 className=" w-[45%] text-center text-2 font-bold text-gray-800">
          Reporte de Ventas por Cliente y Producto
        </h2>
        <button
          className="border-2 border-solid  border-gray-300 px-3.5 bg-gray-50 text-gray-800"
          onClick={downloadChart}
        >
          Download Chart
        </button>
      </div>
      <Bar options={options} data={chartData} ref={chartRef} />
    </div>
  );
};

export default BarChart;
