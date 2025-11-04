import { ComposedChart, Line, Area, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import AppsDetails from '../Pages/AppsDetails';

// #region Sample data
const appdata = [
  {
    name: '5 Star',
    count: 590,
    pv: 800,
    amt: 1400,
  },
  {
    name: '4 Star',
    uv: 868,
    pv: 967,
    amt: 1506,
  },
  {
    name: '3 Star',
    uv: 1397,
    pv: 1098,
    amt: 989,
  },
  {
    name: '2 Star',
    uv: 1480,
    pv: 1200,
    amt: 1228,
  },
  {
    name: '1 Star',
    uv: 1520,
    pv: 1108,
    amt: 1100,
  },

];

// #endregion
const VerticalComposedChart = () => {
  return (
    <ComposedChart
      layout="vertical"
      style={{ width: '100%', maxWidth: '900px', maxHeight: '70vh', aspectRatio: 1 / 1.618 }}
      responsive
      data={appdata}
      margin={{
        top: 20,
        right: 0,
        bottom: 0,
        left: 0,
      }}
    >
      <CartesianGrid stroke="#f5f5f5" />
      <XAxis type="number" />
      <YAxis dataKey="name" type="category" scale="band" width="auto" />
      <Tooltip />
      <Legend />
      <Bar dataKey="pv" barSize={20} fill="#FF8811" />
    </ComposedChart>
  );
};

export default VerticalComposedChart;