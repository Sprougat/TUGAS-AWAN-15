import React from 'react';
import { Users } from 'lucide-react';

const TeamMembers = () => {
  const teamMembers = [
    { name: 'Raflado Almaqdis', nim: '2311102099' },
    { name: 'Sinta Sarwo', nim: '2311102132' },
    { name: 'Azaria Nanda Putri', nim: '2311102147' },
    { name: 'Kevin Yudhistira', nim: '2311102252' }
  ];

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <Users className="w-5 h-5 text-blue-600" />
          <h2 className="text-xl font-semibold text-gray-800">Anggota Kelompok</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {teamMembers.map((member, idx) => (
            <div key={idx} className="bg-white rounded-lg p-4 shadow-sm">
              <p className="font-semibold text-gray-800">{member.name}</p>
              <p className="text-gray-600 text-sm">{member.nim}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TeamMembers;