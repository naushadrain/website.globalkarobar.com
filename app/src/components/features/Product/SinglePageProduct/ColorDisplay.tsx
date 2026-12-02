
interface ColorDisplayProps {
  color: { code?: string } | null | undefined;
}

export default function ColorDisplay({ color }: ColorDisplayProps) {
  if (!color?.code) return null;

  return (
    <div className="text-sm font-medium text-gray-700">
      Color:{" "}
      <span className="inline-flex items-center gap-2">
        <span
          className="inline-block b w-4 h-4 rounded-full border border-gray-800"
          style={{ backgroundColor: color.code }}
        />
        {/* {color.code} */}
      </span>
    </div>
  );
}