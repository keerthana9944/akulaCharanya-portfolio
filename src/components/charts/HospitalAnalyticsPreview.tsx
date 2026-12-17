import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ComposedChart,
  Line,
  Area,
} from 'recharts';
import { BedDouble, Activity, Users, Clock } from 'lucide-react';
import { syntheticHospitalData } from '../../data/projects';

export function HospitalAnalyticsPreview() {
  const icons = [BedDouble, Activity, Users, Clock];

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-[#F8FAFC] px-5 py-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#087F8C]">
            Hospital Operations Analytics
          </p>
          <h3 className="font-heading text-base font-bold text-[#0B253A]">
            Resource Utilization &amp; Patient Flow Overview
          </h3>
        </div>
        <span className="rounded-md border border-[#BFE7DC] bg-[#DFF3ED] px-2.5 py-1 text-[11px] font-semibold text-[#0B253A]">
          Illustrative Visualization — Synthetic Demonstration Data
        </span>
      </div>

      <div className="p-5 sm:p-6">
        {/* Top KPI Indicators */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {syntheticHospitalData.summaryCards.map((card, idx) => {
            const Icon = icons[idx] ?? Activity;
            return (
              <div
                key={card.label}
                className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[#64748B]">{card.label}</span>
                  <Icon className="h-4 w-4 text-[#087F8C]" aria-hidden="true" />
                </div>
                <p className="mt-2 font-heading text-2xl font-extrabold text-[#0B253A]">
                  {card.value}
                </p>
                <p className="mt-0.5 text-[11px] text-[#64748B]">{card.subtext}</p>
              </div>
            );
          })}
        </div>

        {/* Charts grid */}
        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          {/* Bed & ICU Capacity */}
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
            <div className="mb-3 flex items-center justify-between">
              <h4 className="font-heading text-sm font-bold text-[#0B253A]">
                Bed Occupancy &amp; ICU Capacity (Synthetic)
              </h4>
              <span className="text-[11px] text-[#64748B]">Occupied vs. Available</span>
            </div>
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={syntheticHospitalData.bedCapacityByWard}
                  margin={{ top: 8, right: 8, left: -18, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                  <XAxis
                    dataKey="ward"
                    tick={{ fontSize: 11, fill: '#475569' }}
                    axisLine={{ stroke: '#CBD5E1' }}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: '#475569' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: 8,
                      borderColor: '#E2E8F0',
                      fontSize: 12,
                    }}
                  />
                  <Bar
                    dataKey="occupied"
                    name="Occupied Beds"
                    stackId="beds"
                    fill="#0B253A"
                    radius={[0, 0, 0, 0]}
                  />
                  <Bar
                    dataKey="available"
                    name="Available Beds"
                    stackId="beds"
                    fill="#087F8C"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Emergency Cases, Discharges & Waiting Time */}
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
            <div className="mb-3 flex items-center justify-between">
              <h4 className="font-heading text-sm font-bold text-[#0B253A]">
                Emergency Cases, Discharges &amp; Wait Time (Synthetic)
              </h4>
              <span className="text-[11px] text-[#64748B]">7-Day Illustrative Trend</span>
            </div>
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart
                  data={syntheticHospitalData.flowTrends}
                  margin={{ top: 8, right: 8, left: -18, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                  <XAxis
                    dataKey="day"
                    tick={{ fontSize: 11, fill: '#475569' }}
                    axisLine={{ stroke: '#CBD5E1' }}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: '#475569' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: 8,
                      borderColor: '#E2E8F0',
                      fontSize: 12,
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="emergencyCases"
                    name="Emergency Cases"
                    fill="#DFF3ED"
                    stroke="#087F8C"
                    strokeWidth={2}
                  />
                  <Line
                    type="monotone"
                    dataKey="discharges"
                    name="Discharges"
                    stroke="#0B253A"
                    strokeWidth={2}
                    dot={{ r: 3 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="avgWaitMins"
                    name="Avg Wait (min)"
                    stroke="#64748B"
                    strokeDasharray="4 4"
                    strokeWidth={2}
                    dot={{ r: 2.5 }}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Staff availability bars */}
        <div className="mt-5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="font-heading text-sm font-bold text-[#0B253A]">
              Clinical Staff Availability Overview (Synthetic)
            </h4>
            <span className="text-[11px] text-[#64748B]">Active vs. Scheduled Staffing</span>
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {syntheticHospitalData.staffAvailability.map((staff) => {
              const pct = Math.round((staff.active / staff.scheduled) * 100);
              return (
                <div
                  key={staff.group}
                  className="rounded-lg bg-white p-3 ring-1 ring-slate-200"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#0B253A]">{staff.group}</span>
                    <span className="font-medium text-[#087F8C]">
                      {staff.active}/{staff.scheduled}
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-[#087F8C]"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
