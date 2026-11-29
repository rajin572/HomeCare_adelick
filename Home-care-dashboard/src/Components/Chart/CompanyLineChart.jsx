import { FadeLoader } from "react-spinners";
import {
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  CartesianGrid,
  Line,
} from "recharts";

const Company_Line_Chart = ({ ratio, ratioFetching }) => {
  return (
    <div className="w-full h-96 ">
      {ratioFetching ? (
        <div className=" h-full bg-primary-color/40 backdrop-blur w-full flex justify-center items-center">
          <FadeLoader color="#19363D" />
        </div>
      ) : (
        <ResponsiveContainer>
          <LineChart
            data={ratio}
            margin={{ top: 5, right: 0, left: 0, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#00000040" />
            <XAxis dataKey="name" />
            <YAxis domain={[0, 50]} />
            <Tooltip />

            <Line
              type="monotone"
              dataKey="user"
              stroke="#19363D" // Blue for serviceUser
              strokeWidth={4}
              dot={{
                r: 0,
                stroke: "#19363D",
                strokeWidth: 0,
                fill: "#00000040",
              }} // Blue dots with white fill
              activeDot={{ r: 10 }} // Active dot style
            />
            <Line
              type="monotone"
              dataKey="carer"
              stroke="#326471" // Teal for service users
              strokeWidth={4}
              dot={{
                r: 0,
                stroke: "#326471",
                strokeWidth: 0,
                fill: "#00000040",
              }} // Teal dots with white fill
              activeDot={{ r: 10 }}
            />
            <Line
              type="monotone"
              dataKey="employee"
              stroke="#559BAC" // Yellow for employees
              strokeWidth={4}
              dot={{
                r: 0,
                stroke: "#559BAC",
                strokeWidth: 0,
                fill: "#00000040",
              }} // Yellow dots with white fill
              activeDot={{ r: 10 }}
            />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  );
};

export default Company_Line_Chart;
