interface Props {
  count: number;
}

export default function PatientSummary({ count }: Props) {
  return (
    <div className="summary">
      <span>Total Patients:</span>
      <strong>{count}</strong>
    </div>
  );
}