import { Employee } from "@/types/employee";

const STORAGE_KEY = "payroll_employees";

export const getEmployees = (): Employee[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveEmployees = (employees: Employee[]): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
};

export const addEmployee = (employee: Employee): void => {
  const employees = getEmployees();
  employees.push(employee);
  saveEmployees(employees);
};

export const updateEmployee = (id: string, updatedEmployee: Employee): void => {
  const employees = getEmployees();
  const index = employees.findIndex((emp) => emp.id === id);
  if (index !== -1) {
    employees[index] = updatedEmployee;
    saveEmployees(employees);
  }
};

export const deleteEmployee = (id: string): void => {
  const employees = getEmployees();
  const filtered = employees.filter((emp) => emp.id !== id);
  saveEmployees(filtered);
};

export const calculateTotalSalary = (basicSalary: number, allowances: number, deductions: number): number => {
  return basicSalary + allowances - deductions;
};
