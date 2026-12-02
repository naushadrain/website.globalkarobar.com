import { IImages } from "../../../../types/global.types";

interface Props {
  colors: IImages[];
  selectedIndex: number;
  onSelect: (index: number) => void;
}

export default function ColorSelector({ colors, selectedIndex, onSelect }: Props) {
  if (!colors?.filter((color) => color.code) ?.length) return null;
  return (
    <div>
      <p className="text-sm font-medium text-gray-700 mb-2">Color</p>
      <div className="flex gap-3">
        {colors?.map((color, index) => (
          <button
            key={index}
            onClick={() => onSelect(index)}
            className={`
              w-8 h-8 rounded-full border-2 transition
              ${selectedIndex === index
                ? "border-black scale-110"
                : "border-gray-300"}
            `}
            style={{ backgroundColor: color.code }}
            title={color.code}
          />
        ))}
      </div>
    </div>
  );
}
