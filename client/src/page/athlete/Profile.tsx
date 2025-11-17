import { useState } from 'react';
import { Camera, Save, User } from 'lucide-react';
import { AthleteLayout } from '../../components/Layout/AthleteLayout';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Select } from '../../components/ui/select';

const Profile = () => {
  const [formData, setFormData] = useState({
    name: 'Rahul Sharma',
    dob: '1995-05-15',
    age: '28',
    gender: 'Male',
    email: 'rahul@example.com',
    phone: '+91 9876543210',
    city: 'Delhi',
    club: 'Fitness Warriors',
    emergencyName: 'Priya Sharma',
    emergencyPhone: '+91 9876543211',
  });

  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <AthleteLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <h1 className="font-medium text-black text-[32px] tracking-[-0.80px] mb-2">
            My Profile
          </h1>
          <p className="font-medium text-black text-base tracking-[-0.28px] opacity-60">
            Update your personal information
          </p>
        </div>

        {saved && (
          <div className="bg-green-50 border border-green-200 rounded-3xl p-4 flex items-center gap-3">
            <Save className="w-5 h-5 text-green-600" />
            <p className="font-medium text-green-700 text-sm tracking-[-0.24px]">
              Profile updated successfully!
            </p>
          </div>
        )}

        {/* Profile Photo */}
        <Card className="bg-white rounded-3xl border border-solid border-[#e8e8e8]">
          <CardContent className="p-8">
            <h2 className="font-medium text-black text-xl tracking-[-0.32px] mb-6">
              Profile Photo
            </h2>
            <div className="flex items-center gap-6">
              <div className="w-32 h-32 bg-[#144796]/10 rounded-full flex items-center justify-center text-6xl relative group">
                <User className="w-16 h-16 text-[#144796]" />
                <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                  <Camera className="w-8 h-8 text-white" />
                </div>
              </div>
              <div>
                <p className="font-medium text-black text-base tracking-[-0.28px] mb-2">
                  Upload a new photo
                </p>
                <p className="font-medium text-black text-sm tracking-[-0.24px] opacity-60 mb-4">
                  JPG, PNG or GIF (Max 2MB)
                </p>
                <Button className="bg-[#144796] text-white rounded-[20px]">
                  Upload Photo
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Personal Information */}
        <Card className="bg-white rounded-3xl border border-solid border-[#e8e8e8]">
          <CardContent className="p-8">
            <h2 className="font-medium text-black text-xl tracking-[-0.32px] mb-6">
              Personal Information
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block font-medium text-black text-sm tracking-[-0.24px] mb-2">
                    Full Name *
                  </label>
                  <Input
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block font-medium text-black text-sm tracking-[-0.24px] mb-2">
                    Date of Birth *
                  </label>
                  <Input
                    type="date"
                    required
                    value={formData.dob}
                    onChange={(e) => setFormData({...formData, dob: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block font-medium text-black text-sm tracking-[-0.24px] mb-2">
                    Age *
                  </label>
                  <Input
                    type="number"
                    required
                    value={formData.age}
                    onChange={(e) => setFormData({...formData, age: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block font-medium text-black text-sm tracking-[-0.24px] mb-2">
                    Gender *
                  </label>
                  <Select
                    required
                    value={formData.gender}
                    onChange={(e) => setFormData({...formData, gender: e.target.value})}
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block font-medium text-black text-sm tracking-[-0.24px] mb-2">
                    Email *
                  </label>
                  <Input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block font-medium text-black text-sm tracking-[-0.24px] mb-2">
                    Phone *
                  </label>
                  <Input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block font-medium text-black text-sm tracking-[-0.24px] mb-2">
                    City *
                  </label>
                  <Select
                    required
                    value={formData.city}
                    onChange={(e) => setFormData({...formData, city: e.target.value})}
                  >
                    <option value="Delhi">Delhi</option>
                    <option value="Mumbai">Mumbai</option>
                    <option value="Bangalore">Bangalore</option>
                  </Select>
                </div>
                <div>
                  <label className="block font-medium text-black text-sm tracking-[-0.24px] mb-2">
                    Club
                  </label>
                  <Input
                    value={formData.club}
                    onChange={(e) => setFormData({...formData, club: e.target.value})}
                  />
                </div>
              </div>

              <div className="border-t border-solid border-[#e8e8e8] pt-6 mt-6">
                <h3 className="font-medium text-black text-lg tracking-[-0.28px] mb-4">
                  Emergency Contact
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-medium text-black text-sm tracking-[-0.24px] mb-2">
                      Contact Name
                    </label>
                    <Input
                      value={formData.emergencyName}
                      onChange={(e) => setFormData({...formData, emergencyName: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block font-medium text-black text-sm tracking-[-0.24px] mb-2">
                      Contact Phone
                    </label>
                    <Input
                      type="tel"
                      value={formData.emergencyPhone}
                      onChange={(e) => setFormData({...formData, emergencyPhone: e.target.value})}
                    />
                  </div>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full md:w-auto bg-[#144796] text-white rounded-[20px] h-12 px-8"
              >
                <Save className="w-5 h-5 mr-2" />
                Save Changes
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </AthleteLayout>
  );
};

export default Profile;
