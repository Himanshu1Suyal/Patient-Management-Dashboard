import { type Patient } from "../types/Patient";

export function usePatientCount(patients: Patient[]) : number {
    return patients.length;
}