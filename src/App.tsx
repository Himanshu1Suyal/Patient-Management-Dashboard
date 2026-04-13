import AddPatient from "./components/AddPatient";
import PatientGrid from "./components/PatientGrid";
import PatientSummary from "./components/PatientSummary";
import { usePatientCount } from "./hooks/usePatientCount";
import { usePatients } from "./hooks/usePatients";
import "./App.css";

function App() {
  const { patients, addPatient } = usePatients();
  const count = usePatientCount(patients);

  return (
    <div className="app">
      <header>
        <h1>Patient Management Dashboard</h1>
        <PatientSummary count={count} />
      </header>
      <main>
        <AddPatient onAdd={addPatient} />
        <PatientGrid patients={patients} />
      </main>
    </div>
  );
}

export default App;
