import aboutHouse from "../assets/Mask group.png";

const stats = [
  { id: 1, number: "8K+", label: "Houses Available" },
  { id: 2, number: "6K+", label: "Houses Sold" },
  { id: 3, number: "2K+", label: "Trusted Agents" },
];

const AboutStats = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 pt-44 md:pt-32 pb-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 lg:gap-16">
        
        {/* Left Image */}
        <div>
          <img
            src={aboutHouse}
            alt="Luxury modern home with pool"
            className="w-full h-72 sm:h-96 object-cover rounded-2xl shadow-sm"
          />
        </div>

        {/* Right Text & Stats */}
        <div className="flex flex-col gap-5 text-center lg:text-left">
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#2B1B12] leading-tight">
            We Help You To Find <br className="hidden sm:block" /> Your Dream Home
          </h2>

          <p className="text-sm sm:text-base font-medium text-[#4F3527] leading-relaxed max-w-lg mx-auto lg:mx-0">
            From cozy cottages to luxurious estates, our dedicated team guides you
            through every step of the journey, ensuring your dream home becomes a reality
          </p>

          {/* 3 Stats Grid */}
          <div className="grid grid-cols-3 gap-4 sm:gap-10 pt-4">
            {stats.map((item) => (
              <div key={item.id}>
                <h3 className="text-2xl sm:text-4xl font-extrabold text-[#4F3527]">
                  {item.number}
                </h3>
                <p className="text-xs sm:text-sm font-semibold text-[#4F3527] mt-1">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutStats;