import { useState } from 'react';
import { AdminLayout } from '../../components/Layout/AdminLayout';
import { DataTable } from '../../components/admin/DataTable';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { Select } from '../../components/ui/select';

const TerritoryManagement = () => {
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedClub, setSelectedClub] = useState('');

  const [territories, setTerritories] = useState([
    { city: 'Delhi', club: 'Fitness Warriors', assignedDate: 'Nov 1, 2025', assignedBy: 'Admin' },
    { city: 'Mumbai', club: 'Mumbai Titans', assignedDate: 'Oct 15, 2025', assignedBy: 'Admin' },
    { city: 'Bangalore', club: 'Bangalore Beasts', assignedDate: 'Sep 20, 2025', assignedBy: 'Admin' },
  ]);

  const cities = [
    { value: 'Delhi', label: 'Delhi' },
    { value: 'Mumbai', label: 'Mumbai' },
    { value: 'Bangalore', label: 'Bangalore' },
  ];

  const clubs = [
    'Fitness Warriors',
    'Mumbai Titans',
    'Bangalore Beasts',
    'Delhi Dragons',
    'Mumbai Mavericks',
    'Bangalore Bulls',
  ];

  const handleAssign = () => {
    if (!selectedCity || !selectedClub) {
      alert('Please select both city and club');
      return;
    }

    const newTerritories = territories.map(t =>
      t.city === selectedCity
        ? { ...t, club: selectedClub, assignedDate: new Date().toLocaleDateString(), assignedBy: 'Admin' }
        : t
    );

    setTerritories(newTerritories);
    alert(`Territory assigned successfully! ${selectedCity} → ${selectedClub}`);
    setSelectedCity('');
    setSelectedClub('');
  };

  const columns = [
    { header: 'City', accessor: 'city' },
    { header: 'Winning Club', accessor: 'club' },
    { header: 'Assigned Date', accessor: 'assignedDate' },
    { header: 'Assigned By', accessor: 'assignedBy' },
  ];

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <h1 className="font-medium text-black text-[32px] tracking-[-0.80px] mb-2">
            Territory Management
          </h1>
          <p className="font-medium text-black text-base tracking-[-0.28px] opacity-60">
            Assign city territories to winning clubs
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="bg-white rounded-3xl border border-solid border-[#e8e8e8]">
            <CardContent className="p-8">
              <h2 className="font-medium text-black text-xl tracking-[-0.32px] mb-6">
                Assign Territory
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block font-medium text-black text-sm tracking-[-0.24px] mb-2">
                    Select City
                  </label>
                  <Select value={selectedCity} onChange={(e) => setSelectedCity(e.target.value)}>
                    <option value="">Choose city...</option>
                    {cities.map((city) => (
                      <option key={city.value} value={city.value}>{city.label}</option>
                    ))}
                  </Select>
                </div>

                <div>
                  <label className="block font-medium text-black text-sm tracking-[-0.24px] mb-2">
                    Select Winning Club
                  </label>
                  <Select value={selectedClub} onChange={(e) => setSelectedClub(e.target.value)}>
                    <option value="">Choose club...</option>
                    {clubs.map((club) => (
                      <option key={club} value={club}>{club}</option>
                    ))}
                  </Select>
                </div>

                <Button
                  onClick={handleAssign}
                  className="w-full bg-[#144796] text-white rounded-[20px] h-12"
                >
                  Assign Territory
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-[#f9f9f9] rounded-3xl border border-solid border-[#e8e8e8]">
            <CardContent className="p-8">
              <h2 className="font-medium text-black text-xl tracking-[-0.32px] mb-6">
                Territory Map
              </h2>
              <div className="bg-white rounded-2xl p-12 flex items-center justify-center min-h-[300px]">
                <div className="text-center">
                  <div className="text-6xl mb-4">🗺️</div>
                  <p className="font-medium text-black text-lg tracking-[-0.28px] opacity-50">
                    Territory Map Visualization
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <h2 className="font-medium text-black text-xl tracking-[-0.32px] mb-4">
            Territory History
          </h2>
          <DataTable columns={columns} data={territories} />
        </div>
      </div>
    </AdminLayout>
  );
};

export default TerritoryManagement;
