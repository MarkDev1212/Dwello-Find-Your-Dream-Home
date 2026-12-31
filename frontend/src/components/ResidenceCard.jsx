import { MapPin, BedDouble, Maximize } from "lucide-react";
import SignUpButton from "./SignUpButton";

const ResidenceCard = ({ image, location, rooms, size, price }) => {
  return (
    <div className="bg-[#DDC7BB] rounded-2xl overflow-hidden shadow-[0_8px_24px_rgba(43,27,18,0.08)] hover:-translate-y-1 transition duration-200 flex flex-col">
      {/* House Image */}
      <img
        src={image}
        alt={location}
        className="w-full h-72 sm:h-80 object-cover"
      />

      {/* Card Content */}
      <div className="p-6 flex flex-col gap-5 flex-1 justify-between">
        {/* Location */}
        <div className="flex items-center gap-2 text-[#2B1B12]">
          <MapPin className="w-5 h-5 shrink-0 fill-[#2B1B12] text-[#DDC7BB]" />
          <h3 className="text-base sm:text-lg font-bold">{location}</h3>
        </div>

        {/* Rooms & Size Details */}
        <div className="flex items-center gap-6 text-sm font-semibold text-[#4F3527]">
          <div className="flex items-center gap-2">
            <span className="bg-[#FBF5F1] p-1.5 rounded-md">
              <BedDouble className="w-4 h-4 text-[#4F3527]" />
            </span>
            <span>{rooms}</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="bg-[#FBF5F1] p-1.5 rounded-md">
              <Maximize className="w-4 h-4 text-[#4F3527]" />
            </span>
            <span>{size}</span>
          </div>
        </div>

        {/* Bottom Row: Button & Price */}
        <div className="flex items-center justify-between pt-1">
          <SignUpButton size="sm" />
          <span className="text-lg sm:text-xl font-extrabold text-[#4F3527]">
            {price}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ResidenceCard;