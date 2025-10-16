import { useState } from "react";
import { Employee } from "@/types/employee";
import { Card } from "./ui/card";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Calculator } from "lucide-react";

interface PayrollCalculatorProps {
  employees: Employee[];
}

const PayrollCalculator = ({ employees }: PayrollCalculatorProps) => {
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);

  const handleEmployeeSelect = (employeeId: string) => {
    const employee = employees.find((emp) => emp.id === employeeId);
    setSelectedEmployee(employee || null);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  return (
    <Card className="p-6">
      <div className="flex items-center gap-2 mb-6">
        <Calculator className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-semibold">Payroll Calculator</h3>
      </div>

      <div className="space-y-6">
        <div>
          <Label htmlFor="employee-select">Select Employee</Label>
          <Select onValueChange={handleEmployeeSelect}>
            <SelectTrigger id="employee-select">
              <SelectValue placeholder="Choose an employee" />
            </SelectTrigger>
            <SelectContent>
              {employees.map((employee) => (
                <SelectItem key={employee.id} value={employee.id}>
                  {employee.name} ({employee.employeeId})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {selectedEmployee && (
          <div className="space-y-4 pt-4 border-t border-border">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Employee ID</p>
                <p className="font-medium">{selectedEmployee.employeeId}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Name</p>
                <p className="font-medium">{selectedEmployee.name}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Department</p>
                <p className="font-medium">{selectedEmployee.department}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Role</p>
                <p className="font-medium">{selectedEmployee.role}</p>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-border">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Basic Salary</span>
                <span className="font-medium">{formatCurrency(selectedEmployee.basicSalary)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-accent">+ Allowances</span>
                <span className="font-medium text-accent">{formatCurrency(selectedEmployee.allowances)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-destructive">- Deductions</span>
                <span className="font-medium text-destructive">{formatCurrency(selectedEmployee.deductions)}</span>
              </div>
              <div className="flex justify-between items-center pt-3 border-t-2 border-primary">
                <span className="text-lg font-semibold">Total Salary</span>
                <span className="text-2xl font-bold text-primary">{formatCurrency(selectedEmployee.totalSalary)}</span>
              </div>
            </div>
          </div>
        )}

        {!selectedEmployee && employees.length > 0 && (
          <p className="text-center text-muted-foreground py-8">
            Select an employee to calculate their payroll
          </p>
        )}

        {employees.length === 0 && (
          <p className="text-center text-muted-foreground py-8">
            No employees available. Add employees first.
          </p>
        )}
      </div>
    </Card>
  );
};

export default PayrollCalculator;
