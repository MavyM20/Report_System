import "./App.css";
import BarChart from "./components/BarChart";
import Tables from "./components/Tables";
import PieChart from "./components/PieChart";
import LineChart from "./components/LineChart";

function App() {
  return (
    <>
      <div className="flex w-[80%] ml-[10%] justify-center  flex-col">
        <div className="w-full flex justify-center">
          <h1 className="top-0 w-auto text-4xl text-2 font-bold text-gray-800">
            {" "}
            Dashboard Report System{" "}
          </h1>
        </div>
        <Tables />
        <BarChart />
        <PieChart />
        <LineChart />
      </div>
    </>
  );
}

export default App;
