import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { syntheticHospitalData } from '../../data/projects';

export function HospitalVisualSnapshot() {
  return (
    <div className="relative flex h-32 w-full flex-col justify-end overflow-hidden bg-gradient-to-br from-[#EEF6F3] via-[#DDECE7]/70 to-white px-4 pb-2 pt-8 sm:h-36">
      <div className="h-24 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={syntheticHospitalData.bedCapacityByWard}
            margin={{ top: 4, right: 6, left: 6, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#CBD5E1" vertical={false} />
            <XAxis
              dataKey="ward"
              tick={{ fontSize: 10, fill: '#334155' }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                borderRadius: 8,
                borderColor: '#CBD5E1',
                fontSize: 11,
              }}
            />
            <Bar dataKey="occupied" name="Occupied" stackId="a" fill="#0B253A" />
            <Bar
              dataKey="available"
              name="Available"
              stackId="a"
              fill="#087F8C"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
