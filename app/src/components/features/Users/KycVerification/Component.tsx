export const Section = ({ title, children }: { title: string; children: any }) => (
  <div className="bg-white shadow rounded p-6 space-y-4">
    <h2 className="text-lg font-semibold border-b pb-2">{title}</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{children}</div>
  </div>
);
