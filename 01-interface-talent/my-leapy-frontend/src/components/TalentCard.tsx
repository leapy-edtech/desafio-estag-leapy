"use client";
import React from "react";

type Talent = {
  id: string;
  phone_number?: string;
  department?: string;
  current_status?: string;
  target_role_id?: number | null;
  leader_id?: number | null;
  graduation_course?: string | null;
  start_date?: string | null;
};

export default function TalentCard({ talent }: { talent: Talent }) {
  return (
    <div className="border rounded-md p-4 shadow-sm bg-white/5">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="text-lg font-semibold text-white break-words">{talent.id}</div>
          <div className="text-sm text-slate-300">{talent.graduation_course || "Curso: —"}</div>
          <div className="text-sm text-slate-300">Início: {talent.start_date ? new Date(talent.start_date).toLocaleDateString() : "—"}</div>
          <div className="mt-2 text-sm text-slate-300">Fone: {talent.phone_number || "—"}</div>
          <div className="mt-1 text-sm text-slate-300">Depto: {talent.department || "—"}</div>
        </div>

        <div className="flex flex-col items-end gap-2">
          <div className="text-xs px-2 py-1 rounded bg-slate-700 text-white">{talent.current_status || "—"}</div>
          <div className="text-xs text-slate-400">Role: {talent.target_role_id ?? "—"}</div>
          <div className="text-xs text-slate-400">Leader: {talent.leader_id ?? "—"}</div>
        </div>
      </div>
    </div>
  );
}
