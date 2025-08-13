import { data as db } from "../data/db";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Pie } from "react-chartjs-2";
import { useRef } from "react";

ChartJS.register(ArcElement, Tooltip, Legend);

const clientsInd = [1, 2, 3, 4, 5];

const ordersPerClients = (clientId) =>
  db.Orders.filter((order) => order.ClientId === clientId);

const totalPerClient = (filterorders) =>
  filterorders.reduce((acc, order) => acc + order.Total, 0);

const dataArray = clientsInd.map((client) =>
  totalPerClient(ordersPerClients(client))
);

export const data = {
  labels: db.Client.map((c) => c.Name),

  datasets: [
    {
      label: "Total Gastado",
      data: dataArray,
      backgroundColor: [
        "rgba(255, 99, 132, 0.2)",
        "rgba(54, 162, 235, 0.2)",
        "rgba(255, 206, 86, 0.2)",
        "rgba(75, 192, 192, 0.2)",
        "rgba(153, 102, 255, 0.2)",
      ],
      borderColor: [
        "rgba(255, 99, 132, 1)",
        "rgba(54, 162, 235, 1)",
        "rgba(255, 206, 86, 1)",
        "rgba(75, 192, 192, 1)",
        "rgba(153, 102, 255, 1)",
      ],
      borderWidth: 1,
    },
  ],
};

const PieChart = () => {
  const chartRef = useRef(null);

  const downloadChart = () => {
    const link = document.createElement("a");
    link.href = chartRef.current.toBase64Image();
    link.download = "chart.png";
    link.click();
  };

  return (
    <div className="mx-[30px] my-auto">
      <div className=" flex flex-row items-center justify-between p-3.5">
        <h2 className=" w-[50%] text-center text-1 font-bold text-gray-800">
          Reporte de Gastos por cliente
        </h2>
        <button
          className="border-2 border-solid  border-gray-300 px-3.5 bg-gray-50 text-gray-800"
          onClick={downloadChart}
        >
          Download Chart
        </button>
      </div>
      <div style={{ width: "300px", margin: "30px auto" }}>
        <Pie data={data} />
      </div>
    </div>
  );
};

export default PieChart;
