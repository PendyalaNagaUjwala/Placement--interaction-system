import DashboardOfficer from "../components/DashboardOfficer";

export default function OfficerHome() {
  return (
    <DashboardOfficer
      name="Officer"
      email="Officerklu@gmail.com"
      stats={{
        students: 245,
        companies: 28,
        rate: '87%',
        salary: '$78K'
      }}
      departments={[
        { name: 'Computer Science', count: 45 },
        { name: 'Engineering', count: 32 },
        { name: 'Mathematics', count: 54 }
      ]}
      companies={[
        { name: 'TechCorp Inc.', placements: 12, salary: '$85K' },
        { name: 'DataSystems Ltd.', placements: 9, salary: '$78K' },
        { name: 'InnovateX', placements: 6, salary: '$72K' },
        { name: 'ServerTech', placements: 5, salary: '$65K' },
        { name: 'DesignStudio', placements: 4, salary: '$58K' }
      ]}
    />
  );
}