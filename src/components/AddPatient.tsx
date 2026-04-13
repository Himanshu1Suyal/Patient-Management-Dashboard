import { useState } from "react";
import { type Patient } from "../types/Patient";

interface Props {
  onAdd: (patient: Patient) => void;
}

export default function AddPatient({ onAdd }: Props) {
  const [patientId, setPatientId] = useState("");
  const [patientName, setPatientName] = useState("");
  const [diagnosis, setDiagnosis] = useState("");
  const [errors, setErrors] = useState<{ id?: string; name?: string }>({});

  const validate = () => {
    const newErrors: { id?: string; name?: string } = {};
    if (Number(patientId) < 0) newErrors.id = "Patient ID cannot be negative.";
    if (!patientName.trim()) newErrors.name = "Patient name cannot be empty.";
    return newErrors;
  };

  const handleSubmit = () => {
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    onAdd({ patientId: Number(patientId), patientName, diagnosis });
    setPatientId("");
    setPatientName("");
    setDiagnosis("");
    setErrors({});
  };

  return (
    <div className="add-patient">
      <h2>Add Patient</h2>

      <label>Patient ID</label>
      <input
        type="number"
        value={patientId}
        onChange={(e) => setPatientId(e.target.value)}
        placeholder="Enter patient ID"
      />
      {errors.id && <span className="error">{errors.id}</span>}

      <label>Patient Name</label>
      <input
        type="text"
        value={patientName}
        onChange={(e) => setPatientName(e.target.value)}
        placeholder="Enter patient name"
      />
      {errors.name && <span className="error">{errors.name}</span>}

      <label>Diagnosis</label>
      <input
        type="text"
        value={diagnosis}
        onChange={(e) => setDiagnosis(e.target.value)}
        placeholder="Enter diagnosis"
      />

      <button onClick={handleSubmit}>Add Patient</button>
    </div>
  );
}