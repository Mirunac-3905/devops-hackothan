import { useState, useEffect } from "react";
import { Employee, PayrollSummary } from "@/types/employee";
import { getEmployees, addEmployee, updateEmployee, deleteEmployee } from "@/lib/storage";
import Header from "@/components/Header";
import StatCard from "@/components/StatCard";
import EmployeeForm from "@/components/EmployeeForm";
import EmployeeTable from "@/components/EmployeeTable";
import PayrollCalculator from "@/components/PayrollCalculator";
import { Button } from "@/components/ui/button";
import { Users, DollarSign, TrendingUp, Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | undefined>();
  const { toast } = useToast();

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = () => {
    const data = getEmployees();
    setEmployees(data);
  };

  const calculateSummary = (): PayrollSummary => {
    const totalEmployees = employees.length;
    const totalPayroll = employees.reduce((sum, emp) => sum + emp.totalSalary, 0);
    const averageSalary = totalEmployees > 0 ? totalPayroll / totalEmployees : 0;

    return { totalEmployees, totalPayroll, averageSalary };
  };

  const handleSubmit = (employee: Employee) => {
    if (editingEmployee) {
      updateEmployee(employee.id, employee);
      toast({
        title: "Employee Updated",
        description: `${employee.name} has been updated successfully.`,
      });
    } else {
      addEmployee(employee);
      toast({
        title: "Employee Added",
        description: `${employee.name} has been added successfully.`,
      });
    }
    loadEmployees();
    setShowForm(false);
    setEditingEmployee(undefined);
  };

  const handleEdit = (employee: Employee) => {
    setEditingEmployee(employee);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    const employee = employees.find((emp) => emp.id === id);
    deleteEmployee(id);
    toast({
      title: "Employee Deleted",
      description: `${employee?.name} has been removed from the system.`,
      variant: "destructive",
    });
    loadEmployees();
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingEmployee(undefined);
  };

  const summary = calculateSummary();

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* Dashboard Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatCard
            title="Total Employees"
            value={summary.totalEmployees}
            icon={Users}
          />
          <StatCard
            title="Total Payroll"
            value={formatCurrency(summary.totalPayroll)}
            icon={DollarSign}
          />
          <StatCard
            title="Average Salary"
            value={formatCurrency(summary.averageSalary)}
            icon={TrendingUp}
          />
        </div>

        {/* Payroll Calculator */}
        <div className="mb-8">
          <PayrollCalculator employees={employees} />
        </div>

        {/* Employee Management */}
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-foreground">Employee Management</h2>
            {!showForm && (
              <Button onClick={() => setShowForm(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Add Employee
              </Button>
            )}
          </div>

          {showForm && (
            <EmployeeForm
              employee={editingEmployee}
              onSubmit={handleSubmit}
              onCancel={handleCancel}
            />
          )}

          <EmployeeTable
            employees={employees}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </div>
      </main>
    </div>
  );
};

export default Index;
