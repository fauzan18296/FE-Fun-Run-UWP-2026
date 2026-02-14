import Icon from 'feather-icons-react';
import { formatCurrency, formatDate } from '../../../../utils/Helpers/helpers';

const Leaderboard = ({ participants }) => {
  const getRankClass = (index) => {
    switch(index) {
      case 0: return 'bg-yellow-400 text-black';
      case 1: return 'bg-gray-300 text-black';
      case 2: return 'bg-orange-400 text-black';
      default: return 'bg-gray-100 text-primary';
    }
  };

  if (participants.length === 0) {
    return (
      <div className="text-center py-10 text-gray-500">
        <Icon icon="award" size={48} className="mx-auto mb-4 text-gray-400" />
        <p>Belum ada data peserta</p>
      </div>
    );
  }

  return (
    <div>
      {participants.map((participant, index) => {
        const initials = participant.name
          .split(' ')
          .map(n => n[0])
          .join('')
          .toUpperCase()
          .slice(0, 2);

        return (
          <div key={participant.id} className="flex items-center py-3 border-b border-gray-100 last:border-0">
            <div className={`w-7 h-7 rounded-full ${getRankClass(index)} flex items-center justify-center mr-4 font-bold text-sm`}>
              {index + 1}
            </div>
            <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center mr-4 text-secondary font-bold">
              {initials}
            </div>
            <div className="flex-1">
              <h4 className="text-sm font-medium">{participant.name}</h4>
              <p className="text-xs text-gray-500">
                {participant.shirtSize} • {formatDate(participant.registrationDate)}
              </p>
            </div>
            <div className="font-bold text-primary">
              {formatCurrency(participant.amount)}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Leaderboard;