import { ResponsiveContainer, Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";
import { Card } from "./Card";

const radarData = [
  { area: "Auditoria", v: 95 },
  { area: "Conformidade", v: 90 },
  { area: "Glosas", v: 88 },
  { area: "SCIH/Qualidade", v: 85 },
  { area: "Gestão", v: 82 },
  { area: "Análise", v: 78 },
];

const focusData = [
  { name: "Auditoria", v: 10 },
  { name: "Gestão", v: 8 },
  { name: "SCIH", v: 8 },
  { name: "Qualidade", v: 7 },
];

export function Charts() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card className="p-5">
        <div className="text-xs uppercase tracking-[0.18em] text-slate-400">Mapa de competências (visual)</div>
        <div className="mt-3 h-64">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={radarData}>
              <PolarGrid stroke="rgba(255,255,255,0.10)" />
              <PolarAngleAxis dataKey="area" tick={{ fill: "rgba(226,232,240,0.82)", fontSize: 12 }} />
              <PolarRadiusAxis tick={false} axisLine={false} />
              <Radar dataKey="v" stroke="rgba(34,211,238,0.9)" fill="rgba(124,58,237,0.28)" fillOpacity={1} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
        <p className="mt-3 text-xs text-slate-400">
          Representação visual baseada no currículo (não é métrica clínica).
        </p>
      </Card>

      <Card className="p-5">
        <div className="text-xs uppercase tracking-[0.18em] text-slate-400">Foco por área (visual)</div>
        <div className="mt-3 h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={focusData}>
              <XAxis dataKey="name" tick={{ fill: "rgba(226,232,240,0.78)", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "rgba(226,232,240,0.55)", fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: "rgba(2,6,23,0.95)", border: "1px solid rgba(255,255,255,0.10)", borderRadius: 12, color: "white" }} />
              <Bar dataKey="v" radius={[10,10,0,0]} fill="rgba(34,211,238,0.70)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <p className="mt-3 text-xs text-slate-400">Visualização do foco de atuação por tópicos.</p>
      </Card>
    </div>
  );
}
