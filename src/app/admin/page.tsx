"use client";

import { useEffect, useState } from "react";

interface Submission {
  id: number;
  form_data: Record<string, unknown>;
  created_at: string;
}

export default function AdminPage() {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Submission | null>(null);

  useEffect(() => {
    fetch("/api/submissions")
      .then((r) => r.json())
      .then((data) => {
        setSubmissions(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  function downloadCSV() {
    if (submissions.length === 0) return;
    const allKeys = new Set<string>();
    submissions.forEach((s) => {
      Object.keys(s.form_data).forEach((k) => {
        if (typeof s.form_data[k] === "string") allKeys.add(k);
      });
    });
    const keys = ["id", "created_at", ...Array.from(allKeys)];
    const rows = submissions.map((s) =>
      keys
        .map((k) => {
          if (k === "id") return s.id;
          if (k === "created_at") return s.created_at;
          const v = s.form_data[k];
          return typeof v === "string" ? `"${v.replace(/"/g, '""')}"` : "";
        })
        .join(",")
    );
    const csv = [keys.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "respuestas_infr08.csv";
    a.click();
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Cargando respuestas...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-gradient-to-br from-[#0f766e] to-[#134e4a] text-white py-5 px-5">
        <div className="max-w-[1200px] mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-xl font-bold">Panel de Administración</h1>
            <p className="text-sm opacity-80">
              IN-FR-08 &middot; {submissions.length} respuesta(s) recibida(s)
            </p>
          </div>
          <div className="flex gap-3">
            <a
              href="/"
              className="bg-white/20 text-white px-4 py-2 rounded-lg text-sm"
            >
              Ver formulario
            </a>
            <button
              onClick={downloadCSV}
              className="bg-white text-[#134e4a] px-4 py-2 rounded-lg text-sm font-semibold"
            >
              Descargar CSV
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1200px] mx-auto py-6 px-4">
        {submissions.length === 0 ? (
          <div className="bg-white rounded-xl p-10 text-center text-gray-500">
            No hay respuestas todavía.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-1 space-y-2">
              {submissions.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setSelected(s)}
                  className={`w-full text-left p-4 rounded-lg border ${
                    selected?.id === s.id
                      ? "bg-teal-50 border-teal-400"
                      : "bg-white border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <p className="font-semibold text-sm truncate">
                    {(s.form_data.nombre_proyecto as string) || "Sin nombre"}
                  </p>
                  <p className="text-xs text-gray-500">
                    {new Date(s.created_at).toLocaleString("es-CO")}
                  </p>
                  <p className="text-xs text-gray-400">
                    IP: {(s.form_data.ip_nombre_cc as string) || "—"}
                  </p>
                </button>
              ))}
            </div>
            <div className="md:col-span-2">
              {selected ? (
                <div className="bg-white rounded-xl border border-gray-200 p-6">
                  <h2 className="text-lg font-bold text-[#134e4a] mb-4">
                    {(selected.form_data.nombre_proyecto as string) ||
                      "Sin nombre"}
                  </h2>
                  <pre className="text-xs bg-gray-50 p-4 rounded-lg overflow-auto max-h-[600px]">
                    {JSON.stringify(selected.form_data, null, 2)}
                  </pre>
                </div>
              ) : (
                <div className="bg-white rounded-xl border border-gray-200 p-10 text-center text-gray-400">
                  Seleccione una respuesta para ver el detalle.
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
