export const DesktopView = ({ hero, calendar, notes }) => {
  return (
    <div className="hidden lg:grid grid-cols-12 gap-8 h-full max-w-7xl mx-auto p-8">
      <div className="col-span-4 flex flex-col gap-8">
        <div className="aspect-[3/4] w-full">
          {hero}
        </div>
        <div className="flex-1">
          {notes}
        </div>
      </div>
      
      <div className="col-span-8 bg-white rounded-3xl p-10 shadow-xl border border-zinc-100 flex flex-col">
        {calendar}
      </div>
    </div>
  );
};
