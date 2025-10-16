import { useState, useEffect } from "react";
import { Employee } from "@/types/employee";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card } from "./ui/card";
import { calculateTotalSalary } from "@/lib/storage";

interface EmployeeFormProps {
  employee?: Employee;
  onSubmit: (employee: Employee) => void;
  onCancel: () => void;
}

const EmployeeForm = ({ employee, onSubmit, onCancel }: EmployeeFormProps) => {
  const [formData, setFormData] = useState({
    employeeId: "",
    name: "",
    department: "",
    role: "",
    basicSalary: 0,
    allowances: 0,
    deductions: 0,
  });

  useEffect(() => {
    if (employee) {
      setFormData({
        employeeId: employee.employeeId,
        name: employee.name,
        department: employee.department,
        role: employee.role,
        basicSalary: employee.basicSalary,
        allowances: employee.allowances,
        deductions: employee.deductions,
      });
    }
  }, [employee]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const totalSalary = calculateTotalSalary(
      formData.basicSalary,
      formData.allowances,
      formData.deductions
    );

    const employeeData: Employee = {
      id: employee?.id || crypto.randomUUID(),
      ...formData,
      totalSalary,
    };

    onSubmit(employeeData);
  };

  const handleChange = (field: string, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <Card className="p-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="employeeId">Employee ID</Label>
            <Input
              id="employeeId"
              value={formData.employeeId}
              onChange={(e) => handleChange("employeeId", e.target.value)}
              required
              placeholder="EMP001"
            />
          </div>
          <div>
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => handleChange("name", e.target.value)}
              required
              placeholder="John Doe"
            />
          </div>
          <div>
            <Label htmlFor="department">Department</Label>
            <Input
              id="department"
              value={formData.department}
              onChange={(e) => handleChange("department", e.target.value)}
              required
              placeholder="Engineering"
            />
          </div>
          <div>
            <Label htmlFor="role">Role</Label>
            <Input
              id="role"
              value={formData.role}
              onChange={(e) => handleChange("role", e.target.value)}
              required
              placeholder="Software Engineer"
            />
          </div>
          <div>
            <Label htmlFor="basicSalary">Basic Salary</Label>
            <Input
              id="basicSalary"
              type="number"
              value={formData.basicSalary}
              onChange={(e) => handleChange("basicSalary", parseFloat(e.target.value) || 0)}
              required
              min="0"
              step="0.01"
              placeholder="5000.00"
            />
          </div>
          <div>
            <Label htmlFor="allowances">Allowances</Label>
            <Input
              id="allowances"
              type="number"
              value={formData.allowances}
              onChange={(e) => handleChange("allowances", parseFloat(e.target.value) || 0)}
              required
              min="0"
              step="0.01"
              placeholder="500.00"
            />
          </div>
          <div>
            <Label htmlFor="deductions">Deductions</Label>
            <Input
              id="deductions"
              type="number"
              value={formData.deductions}
              onChange={(e) => handleChange("deductions", parseFloat(e.target.value) || 0)}
              required
              min="0"
              step="0.01"
              placeholder="200.00"
            />
          </div>
        </div>
        <div className="flex gap-2 justify-end pt-4">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit">
            {employee ? "Update Employee" : "Add Employee"}
          </Button>
        </div>
      </form>
    </Card>
  );
};

export default EmployeeForm;
