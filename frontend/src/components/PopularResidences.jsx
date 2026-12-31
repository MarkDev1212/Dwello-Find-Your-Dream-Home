import home1 from "../assets/home1.png";
import home2 from "../assets/home2.png";
import home3 from "../assets/home3.png";
import ResidenceCard from "./ResidenceCard";

const residenceData = [
  {
    id: 1,
    image: home1,
    location: "San Francisco, California",
    rooms: "4 Rooms",
    size: "3,500 sq ft",
    price: "$2,500,000",
  },
  {
    id: 2,
    image: home2,
    location: "Beverly Hills, California",
    rooms: "3 Rooms",
    size: "1,500 sq ft",
    price: "$850,000",
  },
  {
    id: 3,
    image: home3,
    location: "Palo Alto, California",
    rooms: "6 Rooms",
    size: "4,000 sq ft",
    price: "$3,700,000",
  },
];

const PopularResidences = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
      {/* Section Heading */}
      <div className="text-center mb-12 lg:mb-14">
        <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#2B1B12]">
          Our Popular Residences
        </h2>
      </div>

      {/* Responsive 3-Column Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {residenceData.map((item) => (
          <ResidenceCard
            key={item.id}
            image={item.image}
            location={item.location}
            rooms={item.rooms}
            size={item.size}
            price={item.price}
          />
        ))}
      </div>
    </section>
  );
};

export default PopularResidences;