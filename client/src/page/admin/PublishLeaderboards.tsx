import { useState } from 'react';
import { Eye, CheckCircle } from 'lucide-react';
import { AdminLayout } from '../../components/Layout/AdminLayout';
import { DataTable } from '../../components/admin/DataTable';
import { Button } from '../../components/ui/button';

const PublishLeaderboards = () => {
  const [pendingLeaderboards, setPendingLeaderboards] = useState([
    { id: 1, event: 'Delhi Championship', date: 'Dec 15, 2025', status: 'Draft' },
    { id: 2, event: 'Mumbai Circuit', date: 'Jan 5, 2026', status: 'Review' },
  ]);

  const [publishedLeaderboards] = useState([
    { id: 3, event: 'Delhi Practice Run', publishedDate: 'Nov 2, 2025' },
    { id: 4, event: 'Mumbai Qualifier', publishedDate: 'Nov 1, 2025' },
  ]);

  const handlePublish = (row: any) => {
    if (window.confirm(`Publish leaderboard for "${row.event}"?`)) {
      setPendingLeaderboards(pendingLeaderboards.filter(l => l.id !== row.id));
      alert('Leaderboard published successfully!');
    }
  };

  const pendingColumns = [
    { header: 'Event Name', accessor: 'event' },
    { header: 'Event Date', accessor: 'date' },
    {
      header: 'Status',
      accessor: 'status',
      render: (value: string) => (
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
          value === 'Review' ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-700'
        }`}>
          {value}
        </span>
      ),
    },
  ];

  const publishedColumns = [
    { header: 'Event Name', accessor: 'event' },
    { header: 'Published Date', accessor: 'publishedDate' },
  ];

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <h1 className="font-medium text-black text-[32px] tracking-[-0.80px] mb-2">
            Publish Leaderboards
          </h1>
          <p className="font-medium text-black text-base tracking-[-0.28px] opacity-60">
            Review and publish leaderboards for completed events
          </p>
        </div>

        <div>
          <h2 className="font-medium text-black text-xl tracking-[-0.32px] mb-4">
            Pending Leaderboards
          </h2>
          <DataTable
            columns={pendingColumns}
            data={pendingLeaderboards}
            actions={(row) => (
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  className="rounded-[16px]"
                  onClick={() => alert(`Preview leaderboard for ${row.event}`)}
                >
                  <Eye className="w-4 h-4 mr-1" />
                  Preview
                </Button>
                <Button
                  size="sm"
                  className="rounded-[16px] bg-green-600 text-white hover:bg-green-700"
                  onClick={() => handlePublish(row)}
                >
                  <CheckCircle className="w-4 h-4 mr-1" />
                  Publish
                </Button>
              </div>
            )}
          />
        </div>

        <div>
          <h2 className="font-medium text-black text-xl tracking-[-0.32px] mb-4">
            Published Leaderboards
          </h2>
          <DataTable
            columns={publishedColumns}
            data={publishedLeaderboards}
            actions={(row) => (
              <Button
                size="sm"
                variant="outline"
                className="rounded-[16px]"
                onClick={() => window.location.href = '/leaderboards'}
              >
                View Public
              </Button>
            )}
          />
        </div>
      </div>
    </AdminLayout>
  );
};

export default PublishLeaderboards;
