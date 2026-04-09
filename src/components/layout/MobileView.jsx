export const MobileView = ({ hero, calendar, notes }) => {
  return (
    <div className="lg:hidden flex flex-col gap-6 p-4 pb-12">
      <div className="aspect-video w-full">
        {hero}
      </div>
      
      <div className="bg-white rounded-2xl p-6 shadow-lg border border-zinc-100">
        {calendar}
      </div>
      
      <div className="h-[400px]">
        {notes}
      </div>
    </div>
  );
};
