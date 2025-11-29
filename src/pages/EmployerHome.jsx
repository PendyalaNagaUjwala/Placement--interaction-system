import DashboardEmployer from "../components/DashboardEmployer";

export default function EmployerHome() {
  return (
    <DashboardEmployer
      name="Employer"
      email="Employerklu@gmail.com"
      jobs={[
        {
          title: 'Software Engineer',
          department: 'Engineering',
          applications: 15,
          date: '2024-01-15'
        },
        {
          title: 'Data Analyst',
          department: 'Analytics',
          applications: 8,
          date: '2024-01-09'
        }
      ]}
    />
  );
}