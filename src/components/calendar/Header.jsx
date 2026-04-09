import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '../ui/Button';
import { MONTHS } from '../../utils/dateHelpers';

export const Header = ({ month, year, onPrev, onNext }) => {
  return (
    <div className="flex items-center justify-between mb-8">
      <div className="flex flex-col">
        <h1 className="text-5xl font-black tracking-tighter text-zinc-900 leading-none">
          {MONTHS[month]}
        </h1>
        <span className="text-lg font-medium text-zinc-400 tracking-[0.3em] mt-1 ml-1">
          {year}
        </span>
      </div>
      
      <div className="flex items-center gap-2">
        <Button variant="outline" size="icon" onClick={onPrev} className="rounded-full">
          <ChevronLeft className="w-5 h-5" />
        </Button>
        <Button variant="outline" size="icon" onClick={onNext} className="rounded-full">
          <ChevronRight className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
};
