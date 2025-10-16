export interface Employee {
  id: string;
  employeeId: string;
  name: string;
  department: string;
  role: string;
  basicSalary: number;
  allowances: number;
  deductions: number;
  totalSalary: number;
}

export interface PayrollSummary {
  totalEmployees: number;
  totalPayroll: number;
  averageSalary: number;
}
