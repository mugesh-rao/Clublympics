import { useState } from 'react';
import { Share2, Eye } from 'lucide-react';
import { AthleteLayout } from '../../components/Layout/AthleteLayout';
import { DataTable } from '../../components/admin/DataTable';
import { Button } from '../../components/ui/button';
import { Select } from '../../components/ui/select';

const Results = () => {
  const [eventFilter, setEventFilter] = useState('all');
  const [yearFilter, setYearFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const results = [
    {
      event: 'Bangalore Qualifier',
      date: 'Sep 10, 2025',
      time: '46:32',
      rank: 12,
      total: 150,
      category: 'Men',
      year: '2025',
    },
    {
      event: 'Delhi Practice Run',
      date: 'Aug 5, 2025',
      time: '48:15',
      rank: 25,
      total: 200,
      category: 'Men',
      year: '2025',
    },
    {
      event: 'Mumbai Test Event',
      date: 'Jul 12, 2025',
      time: '50:22',
      rank: 38,
      total: 180,
      category: 'Men',
      year: '2025',
    },
  ];

  const handleShare = (result: any) => {
    alert(`Share result: ${result.event} - Time: ${result.time}, Rank: ${result.rank}/${result.total}`);
  };

  const handleViewDetails = (result: any) => {
    alert(`Detailed breakdown for ${result.event}:

1.5km Run: 8:30
Indian Club Swings: 12:45
KB Snatch-to-Press: 10:20
Dumbbell Thrusters: 9:15
1.5km Run: 8:42`);
  };

  const columns = [
    { header: 'Event Name', accessor: 'event' },
    { header: 'Date', accessor: 'date' },
    { header: 'Time', accessor: 'time', render: (value: string) => (
      <span className="font-bold text-[#144796]">{value}</span>
    )},
    { header: 'Rank', accessor: 'rank', render: (value: number, row: any) => (
      <span className="font-medium">{value}/{row.total}</span>
    )},
    { header: 'Category', accessor: 'category' },
  ];

  return (
    <AthleteLayout>
      <div className="space-y-6">
        <div>
          <h1 className="font-medium text-black text-[32px] tracking-[-0.80px] mb-2">
            My Results
          </h1>
          <p className="font-medium text-black text-base tracking-[-0.28px] opacity-60">
            View your performance across all events
          </p>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block font-medium text-black text-sm tracking-[-0.24px] mb-2">
              Event
            </label>
            <Select value={eventFilter} onChange={(e) => setEventFilter(e.target.value)}>
              <option value="all">All Events</option>
              <option value="bangalore">Bangalore Qualifier</option>
              <option value="delhi">Delhi Practice Run</option>
              <option value="mumbai">Mumbai Test Event</option>
            </Select>
          </div>
          <div>
            <label className="block font-medium text-black text-sm tracking-[-0.24px] mb-2">
              Year
            </label>
            <Select value={yearFilter} onChange={(e) => setYearFilter(e.target.value)}>
              <option value="all">All Years</option>
              <option value="2025">2025</option>
              <option value="2024">2024</option>
            </Select>
          </div>
          <div>
            <label className="block font-medium text-black text-sm tracking-[-0.24px] mb-2">
              Category
            </label>
            <Select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
              <option value="all">All Categories</option>
              <option value="men">Men</option>
              <option value="women">Women</option>
            </Select>
          </div>
        </div>

        {/* Results Table */}
        <DataTable
          columns={columns}
          data={results}
          actions={(row) => (
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                className="rounded-[16px]"
                onClick={() => handleViewDetails(row)}
              >
                <Eye className="w-4 h-4 mr-1" />
                Details
              </Button>
              <Button
                size="sm"
                className="rounded-[16px] bg-[#144796] text-white hover:bg-[#144796]/90"
                onClick={() => handleShare(row)}
              >
                <Share2 className="w-4 h-4 mr-1" />
                Share
              </Button>
            </div>
          )}
        />

        {/* Performance Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-3xl border border-solid border-[#e8e8e8] p-6 text-center">
            <p className="font-medium text-black text-sm tracking-[-0.24px] opacity-60 mb-2">
              Best Time
            </p>
            <p className="font-medium text-black text-3xl tracking-[-0.80px] text-[#144796]">
              46:32
            </p>
            <p className="font-medium text-black text-xs tracking-[-0.24px] opacity-50 mt-1">
              Bangalore Qualifier
            </p>
          </div>
          <div className="bg-white rounded-3xl border border-solid border-[#e8e8e8] p-6 text-center">
            <p className="font-medium text-black text-sm tracking-[-0.24px] opacity-60 mb-2">
              Average Rank
            </p>
            <p className="font-medium text-black text-3xl tracking-[-0.80px] text-[#144796]">
              25
            </p>
            <p className="font-medium text-black text-xs tracking-[-0.24px] opacity-50 mt-1">
              Across 3 events
            </p>
          </div>
          <div className="bg-white rounded-3xl border border-solid border-[#e8e8e8] p-6 text-center">
            <p className="font-medium text-black text-sm tracking-[-0.24px] opacity-60 mb-2">
              Total Events
            </p>
            <p className="font-medium text-black text-3xl tracking-[-0.80px] text-[#144796]">
              3
            </p>
            <p className="font-medium text-black text-xs tracking-[-0.24px] opacity-50 mt-1">
              Completed in 2025
            </p>
          </div>
        </div>
      </div>
    </AthleteLayout>
  );
};

export default Results;
