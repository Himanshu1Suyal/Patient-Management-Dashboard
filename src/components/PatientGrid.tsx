import { useMemo, useState } from "react";
import { type Patient } from "../types/Patient";

interface Props {
  patients: Patient[];
}

export default function PatientGrid({ patients }: Props) {
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return patients.filter(
      (p) =>
        p.patientName.toLowerCase().includes(q) ||
        p.diagnosis.toLowerCase().includes(q)
    );
  }, [search, patients]);

  return (
    <div className="patient-grid">
      <input
        className="search"
        type="text"
        placeholder="Search by name or diagnosis..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {patients.length === 0 ? (
        <p className="status">Still loading...</p>
      ) : (
        <>
          <h2>Patient Records</h2>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Diagnosis</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length > 0 ? (
                filtered.map((p) => (
                  <tr key={p.patientId}>
                    <td>{p.patientId}</td>
                    <td>{p.patientName}</td>
                    <td>{p.diagnosis}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={3} style={{ textAlign: "center" }}>
                    No matching records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}