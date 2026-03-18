"use client";

import { useState } from "react";

interface CoInvestigador {
  nombre_cc: string;
  modalidad: string;
  sede: string;
  facultad: string;
  horas: string;
}

interface MoneyRow {
  entidad: string;
  fresco: string;
  especie: string;
  total: string;
}

interface Prorroga {
  num: string;
  meses: string;
  fecha: string;
  desde: string;
  hasta: string;
}

interface Actividad {
  desc: string;
  obj: string;
}

interface Resultado {
  esperado: string;
  obtenido: string;
  indicador: string;
}

interface Compromiso {
  desc: string;
  estado: string;
  fecha: string;
}

export default function Home() {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [cois, setCois] = useState<CoInvestigador[]>([
    { nombre_cc: "", modalidad: "", sede: "", facultad: "", horas: "" },
  ]);
  const [fuentes, setFuentes] = useState<MoneyRow[]>([
    { entidad: "", fresco: "", especie: "", total: "" },
  ]);
  const [ejecutados, setEjecutados] = useState<MoneyRow[]>([
    { entidad: "", fresco: "", especie: "", total: "" },
  ]);
  const [prorrogas, setProrrogas] = useState<Prorroga[]>([
    { num: "", meses: "", fecha: "", desde: "", hasta: "" },
  ]);
  const [actividades, setActividades] = useState<Actividad[]>([
    { desc: "", obj: "" },
  ]);
  const [resultados, setResultados] = useState<Resultado[]>([
    { esperado: "", obtenido: "", indicador: "" },
  ]);
  const [compromisos, setCompromisos] = useState<Compromiso[]>([
    { desc: "", estado: "", fecha: "" },
  ]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);

    const fd = new FormData(e.currentTarget);
    const base: Record<string, string> = {};
    for (const [k, v] of fd.entries()) base[k] = v as string;

    const payload = {
      ...base,
      coinvestigadores: cois,
      fuentes_financiacion: fuentes,
      dineros_ejecutados: ejecutados,
      prorrogas,
      actividades,
      resultados,
      compromisos,
    };

    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setSubmitted(true);
      } else {
        alert("Error al enviar el formulario. Intente nuevamente.");
      }
    } catch {
      alert("Error de conexión. Intente nuevamente.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="bg-white rounded-xl shadow-lg p-10 text-center max-w-md">
          <div className="text-5xl mb-4">&#10003;</div>
          <h2 className="text-2xl font-bold text-[#134e4a] mb-2">
            Formulario enviado exitosamente
          </h2>
          <p className="text-gray-600 mb-6">
            Su informe final ha sido registrado correctamente.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="bg-[#0f766e] text-white px-6 py-2 rounded-lg font-semibold hover:bg-[#134e4a]"
          >
            Enviar otro formulario
          </button>
        </div>
      </div>
    );
  }

  const inputClass =
    "w-full px-3 py-2 border border-gray-300 rounded-lg bg-white text-sm focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none";
  const labelClass = "text-xs font-semibold text-slate-600 block mb-1";

  return (
    <>
      <header className="bg-gradient-to-br from-[#0f766e] to-[#134e4a] text-white py-7 px-5">
        <h1 className="text-xl font-bold tracking-wide">
          IN-FR-08 &middot; Informe final proyecto de investigación{" "}
          <small className="opacity-80">(Versión 06 &middot; 21/07/2022)</small>
        </h1>
        <p className="text-sm opacity-90 mt-1">
          Este formulario está basado en el formato institucional para informes
          finales.
        </p>
      </header>

      <main className="max-w-[1100px] mx-auto py-6 px-4">
        <form onSubmit={handleSubmit}>
          {/* Información general */}
          <fieldset className="border border-gray-200 rounded-xl p-5 mb-4 bg-white">
            <legend className="font-bold text-[#134e4a] px-2">
              Información general
            </legend>
            <div className="mb-3">
              <label className={labelClass}>Nombre del proyecto *</label>
              <input
                name="nombre_proyecto"
                required
                className={inputClass}
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label className={labelClass}>Convocatoria</label>
                <input
                  name="convocatoria"
                  placeholder="Nombre y año"
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Fecha entrega del informe</label>
                <input name="entrega_fecha" type="date" className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Código</label>
                <input
                  name="codigo"
                  placeholder="Asignado por Vicerrectoría"
                  className={inputClass}
                />
              </div>
            </div>
          </fieldset>

          {/* Grupos de investigación */}
          <fieldset className="border border-gray-200 rounded-xl p-5 mb-4 bg-white">
            <legend className="font-bold text-[#134e4a] px-2">
              Grupos de investigación vinculados
            </legend>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label className={labelClass}>Grupo(s) de investigación</label>
                <input name="grupos" className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Categoría</label>
                <input name="categoria_grupo" className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Año de clasificación</label>
                <input
                  name="anio_clasificacion"
                  type="number"
                  min={2000}
                  max={2100}
                  className={inputClass}
                />
              </div>
            </div>
          </fieldset>

          {/* Investigadores */}
          <fieldset className="border border-gray-200 rounded-xl p-5 mb-4 bg-white">
            <legend className="font-bold text-[#134e4a] px-2">
              Investigadores vinculados
            </legend>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-sm mb-2">
                  Investigador principal
                </h4>
                <div className="mb-2">
                  <label className={labelClass}>Nombre y cédula</label>
                  <input name="ip_nombre_cc" className={inputClass} />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className={labelClass}>Modalidad</label>
                    <select name="ip_modalidad" className={inputClass}>
                      <option value="">Seleccione...</option>
                      <option>Presencial</option>
                      <option>Virtual</option>
                      <option>Distancia</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>Sede</label>
                    <input name="ip_sede" className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Facultad</label>
                    <input name="ip_facultad" className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Horas/semana</label>
                    <input
                      name="ip_horas"
                      type="number"
                      min={0}
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-sm mb-2">
                  Co-investigadores
                </h4>
                {cois.map((coi, i) => (
                  <div
                    key={i}
                    className="grid grid-cols-2 gap-2 mb-3 p-3 bg-gray-50 rounded-lg"
                  >
                    <div className="col-span-2">
                      <label className={labelClass}>Nombre y cédula</label>
                      <input
                        value={coi.nombre_cc}
                        onChange={(e) => {
                          const c = [...cois];
                          c[i].nombre_cc = e.target.value;
                          setCois(c);
                        }}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Modalidad</label>
                      <select
                        value={coi.modalidad}
                        onChange={(e) => {
                          const c = [...cois];
                          c[i].modalidad = e.target.value;
                          setCois(c);
                        }}
                        className={inputClass}
                      >
                        <option value="">Seleccione...</option>
                        <option>Presencial</option>
                        <option>Virtual</option>
                        <option>Distancia</option>
                      </select>
                    </div>
                    <div>
                      <label className={labelClass}>Sede</label>
                      <input
                        value={coi.sede}
                        onChange={(e) => {
                          const c = [...cois];
                          c[i].sede = e.target.value;
                          setCois(c);
                        }}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Facultad</label>
                      <input
                        value={coi.facultad}
                        onChange={(e) => {
                          const c = [...cois];
                          c[i].facultad = e.target.value;
                          setCois(c);
                        }}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Horas/semana</label>
                      <input
                        value={coi.horas}
                        onChange={(e) => {
                          const c = [...cois];
                          c[i].horas = e.target.value;
                          setCois(c);
                        }}
                        type="number"
                        min={0}
                        className={inputClass}
                      />
                    </div>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() =>
                    setCois([
                      ...cois,
                      {
                        nombre_cc: "",
                        modalidad: "",
                        sede: "",
                        facultad: "",
                        horas: "",
                      },
                    ])
                  }
                  className="text-sm bg-slate-600 text-white px-3 py-1.5 rounded-lg"
                >
                  + Agregar co-investigador
                </button>
              </div>
            </div>
          </fieldset>

          {/* Objetivos y tiempo */}
          <fieldset className="border border-gray-200 rounded-xl p-5 mb-4 bg-white">
            <legend className="font-bold text-[#134e4a] px-2">
              Objetivos y tiempo de ejecución
            </legend>
            <div className="mb-3">
              <label className={labelClass}>Objetivos del proyecto</label>
              <textarea name="objetivos" className={inputClass + " min-h-[100px]"} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label className={labelClass}>Duración en meses</label>
                <input
                  name="duracion_meses"
                  type="number"
                  min={0}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Fecha de inicio</label>
                <input name="fecha_inicio" type="date" className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Fecha de terminación</label>
                <input name="fecha_fin" type="date" className={inputClass} />
              </div>
            </div>
          </fieldset>

          {/* Resumen */}
          <fieldset className="border border-gray-200 rounded-xl p-5 mb-4 bg-white">
            <legend className="font-bold text-[#134e4a] px-2">Resumen</legend>
            <label className={labelClass}>
              Máximo 600 palabras: objetivo, métodos, resultados, conclusiones y
              palabras clave
            </label>
            <textarea name="resumen" className={inputClass + " min-h-[150px]"} />
          </fieldset>

          {/* Información financiera */}
          <fieldset className="border border-gray-200 rounded-xl p-5 mb-4 bg-white">
            <legend className="font-bold text-[#134e4a] px-2">
              Información financiera
            </legend>
            <h4 className="font-semibold text-sm mb-2">
              Fuentes de financiación
            </h4>
            {fuentes.map((f, i) => (
              <div key={i} className="grid grid-cols-4 gap-2 mb-2">
                <div>
                  <label className={labelClass}>Entidad</label>
                  <input
                    value={f.entidad}
                    onChange={(e) => {
                      const a = [...fuentes];
                      a[i].entidad = e.target.value;
                      setFuentes(a);
                    }}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Rec. Fresco</label>
                  <input
                    value={f.fresco}
                    onChange={(e) => {
                      const a = [...fuentes];
                      a[i].fresco = e.target.value;
                      setFuentes(a);
                    }}
                    type="number"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Rec. Especie</label>
                  <input
                    value={f.especie}
                    onChange={(e) => {
                      const a = [...fuentes];
                      a[i].especie = e.target.value;
                      setFuentes(a);
                    }}
                    type="number"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Total</label>
                  <input
                    value={f.total}
                    onChange={(e) => {
                      const a = [...fuentes];
                      a[i].total = e.target.value;
                      setFuentes(a);
                    }}
                    type="number"
                    className={inputClass}
                  />
                </div>
              </div>
            ))}
            <button
              type="button"
              onClick={() =>
                setFuentes([
                  ...fuentes,
                  { entidad: "", fresco: "", especie: "", total: "" },
                ])
              }
              className="text-sm bg-slate-600 text-white px-3 py-1.5 rounded-lg mb-4"
            >
              + Agregar entidad financiadora
            </button>

            <h4 className="font-semibold text-sm mb-2 mt-4">
              Dineros ejecutados
            </h4>
            {ejecutados.map((f, i) => (
              <div key={i} className="grid grid-cols-4 gap-2 mb-2">
                <div>
                  <label className={labelClass}>Entidad</label>
                  <input
                    value={f.entidad}
                    onChange={(e) => {
                      const a = [...ejecutados];
                      a[i].entidad = e.target.value;
                      setEjecutados(a);
                    }}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Rec. Fresco</label>
                  <input
                    value={f.fresco}
                    onChange={(e) => {
                      const a = [...ejecutados];
                      a[i].fresco = e.target.value;
                      setEjecutados(a);
                    }}
                    type="number"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Rec. Especie</label>
                  <input
                    value={f.especie}
                    onChange={(e) => {
                      const a = [...ejecutados];
                      a[i].especie = e.target.value;
                      setEjecutados(a);
                    }}
                    type="number"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Total</label>
                  <input
                    value={f.total}
                    onChange={(e) => {
                      const a = [...ejecutados];
                      a[i].total = e.target.value;
                      setEjecutados(a);
                    }}
                    type="number"
                    className={inputClass}
                  />
                </div>
              </div>
            ))}
            <button
              type="button"
              onClick={() =>
                setEjecutados([
                  ...ejecutados,
                  { entidad: "", fresco: "", especie: "", total: "" },
                ])
              }
              className="text-sm bg-slate-600 text-white px-3 py-1.5 rounded-lg"
            >
              + Agregar entidad ejecutora
            </button>
          </fieldset>

          {/* Prórrogas */}
          <fieldset className="border border-gray-200 rounded-xl p-5 mb-4 bg-white">
            <legend className="font-bold text-[#134e4a] px-2">
              Prórrogas autorizadas
            </legend>
            {prorrogas.map((p, i) => (
              <div key={i} className="grid grid-cols-5 gap-2 mb-2">
                <div>
                  <label className={labelClass}>No.</label>
                  <input
                    value={p.num}
                    onChange={(e) => {
                      const a = [...prorrogas];
                      a[i].num = e.target.value;
                      setProrrogas(a);
                    }}
                    type="number"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Tiempo (meses)</label>
                  <input
                    value={p.meses}
                    onChange={(e) => {
                      const a = [...prorrogas];
                      a[i].meses = e.target.value;
                      setProrrogas(a);
                    }}
                    type="number"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Fecha solicitud</label>
                  <input
                    value={p.fecha}
                    onChange={(e) => {
                      const a = [...prorrogas];
                      a[i].fecha = e.target.value;
                      setProrrogas(a);
                    }}
                    type="date"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Desde</label>
                  <input
                    value={p.desde}
                    onChange={(e) => {
                      const a = [...prorrogas];
                      a[i].desde = e.target.value;
                      setProrrogas(a);
                    }}
                    type="date"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Hasta</label>
                  <input
                    value={p.hasta}
                    onChange={(e) => {
                      const a = [...prorrogas];
                      a[i].hasta = e.target.value;
                      setProrrogas(a);
                    }}
                    type="date"
                    className={inputClass}
                  />
                </div>
              </div>
            ))}
            <button
              type="button"
              onClick={() =>
                setProrrogas([
                  ...prorrogas,
                  { num: "", meses: "", fecha: "", desde: "", hasta: "" },
                ])
              }
              className="text-sm bg-slate-600 text-white px-3 py-1.5 rounded-lg"
            >
              + Agregar prórroga
            </button>
          </fieldset>

          {/* Actividades */}
          <fieldset className="border border-gray-200 rounded-xl p-5 mb-4 bg-white">
            <legend className="font-bold text-[#134e4a] px-2">
              Actividades desarrolladas
            </legend>
            {actividades.map((a, i) => (
              <div key={i} className="grid grid-cols-2 gap-3 mb-3">
                <div>
                  <label className={labelClass}>Descripción de la actividad</label>
                  <textarea
                    value={a.desc}
                    onChange={(e) => {
                      const arr = [...actividades];
                      arr[i].desc = e.target.value;
                      setActividades(arr);
                    }}
                    className={inputClass + " min-h-[80px]"}
                  />
                </div>
                <div>
                  <label className={labelClass}>Objetivo de la actividad</label>
                  <textarea
                    value={a.obj}
                    onChange={(e) => {
                      const arr = [...actividades];
                      arr[i].obj = e.target.value;
                      setActividades(arr);
                    }}
                    className={inputClass + " min-h-[80px]"}
                  />
                </div>
              </div>
            ))}
            <button
              type="button"
              onClick={() =>
                setActividades([...actividades, { desc: "", obj: "" }])
              }
              className="text-sm bg-slate-600 text-white px-3 py-1.5 rounded-lg"
            >
              + Agregar actividad
            </button>
          </fieldset>

          {/* Resultados e impactos */}
          <fieldset className="border border-gray-200 rounded-xl p-5 mb-4 bg-white">
            <legend className="font-bold text-[#134e4a] px-2">
              Resultados e impactos
            </legend>
            {resultados.map((r, i) => (
              <div key={i} className="grid grid-cols-3 gap-2 mb-2">
                <div>
                  <label className={labelClass}>Resultado esperado</label>
                  <input
                    value={r.esperado}
                    onChange={(e) => {
                      const a = [...resultados];
                      a[i].esperado = e.target.value;
                      setResultados(a);
                    }}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Resultado obtenido</label>
                  <input
                    value={r.obtenido}
                    onChange={(e) => {
                      const a = [...resultados];
                      a[i].obtenido = e.target.value;
                      setResultados(a);
                    }}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Indicador verificable</label>
                  <input
                    value={r.indicador}
                    onChange={(e) => {
                      const a = [...resultados];
                      a[i].indicador = e.target.value;
                      setResultados(a);
                    }}
                    placeholder="p.ej., artículo publicado"
                    className={inputClass}
                  />
                </div>
              </div>
            ))}
            <button
              type="button"
              onClick={() =>
                setResultados([
                  ...resultados,
                  { esperado: "", obtenido: "", indicador: "" },
                ])
              }
              className="text-sm bg-slate-600 text-white px-3 py-1.5 rounded-lg mb-3"
            >
              + Agregar resultado
            </button>
            <div>
              <label className={labelClass}>Impactos del proyecto</label>
              <textarea name="impactos" className={inputClass + " min-h-[100px]"} />
            </div>
          </fieldset>

          {/* Compromisos */}
          <fieldset className="border border-gray-200 rounded-xl p-5 mb-4 bg-white">
            <legend className="font-bold text-[#134e4a] px-2">
              Compromisos
            </legend>
            {compromisos.map((c, i) => (
              <div key={i} className="grid grid-cols-3 gap-2 mb-2">
                <div>
                  <label className={labelClass}>Compromiso</label>
                  <input
                    value={c.desc}
                    onChange={(e) => {
                      const a = [...compromisos];
                      a[i].desc = e.target.value;
                      setCompromisos(a);
                    }}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Estado</label>
                  <select
                    value={c.estado}
                    onChange={(e) => {
                      const a = [...compromisos];
                      a[i].estado = e.target.value;
                      setCompromisos(a);
                    }}
                    className={inputClass}
                  >
                    <option value="">Seleccione...</option>
                    <option>Cumplido</option>
                    <option>No cumplido</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Fecha de entrega</label>
                  <input
                    value={c.fecha}
                    onChange={(e) => {
                      const a = [...compromisos];
                      a[i].fecha = e.target.value;
                      setCompromisos(a);
                    }}
                    type="date"
                    className={inputClass}
                  />
                </div>
              </div>
            ))}
            <button
              type="button"
              onClick={() =>
                setCompromisos([
                  ...compromisos,
                  { desc: "", estado: "", fecha: "" },
                ])
              }
              className="text-sm bg-slate-600 text-white px-3 py-1.5 rounded-lg"
            >
              + Agregar compromiso
            </button>
          </fieldset>

          {/* Dificultades y observaciones */}
          <fieldset className="border border-gray-200 rounded-xl p-5 mb-4 bg-white">
            <legend className="font-bold text-[#134e4a] px-2">
              Dificultades y observaciones
            </legend>
            <div className="mb-3">
              <label className={labelClass}>Dificultades presentadas</label>
              <textarea
                name="dificultades"
                className={inputClass + " min-h-[100px]"}
              />
            </div>
            <div>
              <label className={labelClass}>Observaciones</label>
              <textarea
                name="observaciones"
                className={inputClass + " min-h-[100px]"}
              />
            </div>
          </fieldset>

          {/* Responsables */}
          <fieldset className="border border-gray-200 rounded-xl p-5 mb-4 bg-white">
            <legend className="font-bold text-[#134e4a] px-2">
              Responsables del proyecto
            </legend>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label className={labelClass}>Investigador principal</label>
                <input name="resp_ip_nombre" className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>
                  Coordinador grupo de investigación
                </label>
                <input name="resp_coord_grupo" className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>
                  Coordinador Centro de investigación
                </label>
                <input name="resp_coord_centro" className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Decano de Facultad</label>
                <input name="resp_decano" className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>
                  Responsable investigación de la sede
                </label>
                <input name="resp_sede" className={inputClass} />
              </div>
            </div>
          </fieldset>

          {/* Actions */}
          <div className="flex gap-3 justify-end mb-8">
            <button
              type="reset"
              className="bg-slate-600 text-white px-5 py-2.5 rounded-lg font-semibold"
            >
              Limpiar
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="bg-[#0f766e] text-white px-6 py-2.5 rounded-lg font-bold hover:bg-[#134e4a] disabled:opacity-50"
            >
              {submitting ? "Enviando..." : "Enviar formulario"}
            </button>
          </div>
        </form>
      </main>
    </>
  );
}
