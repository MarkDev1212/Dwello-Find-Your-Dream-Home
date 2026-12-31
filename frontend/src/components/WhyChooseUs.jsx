import { MapPinned, UserPen, ClipboardList, Handshake } from "lucide-react";
import FeatureCard from "./FeatureCard";

const features = [
  {
    id: 1,
    icon: MapPinned,
    title: "Expert Guidance",
    description:
      "Benefit from our team's seasoned expertise for a smooth buying experience",
  },
  {
    id: 2,
    icon: UserPen,
    title: "Personalized Service",
    description:
      "Our services adapt to your unique needs, making your journey stress-free",
  },
  {
    id: 3,
    icon: ClipboardList,
    title: "Transparent Process",
    description:
      "Stay informed with our clear and honest approach to buying your home",
  },
  {
    id: 4,
    icon: Handshake,
    title: "Exceptional Support",
    description:
      "Providing peace of mind with our responsive and attentive customer service",
  },
];

const WhyChooseUs = () => {
  return (
    <section id="service" className="max-w-7xl mx-auto px-6 py-16">
      {/* Section Header */}
      <div className="text-center max-w-xl mx-auto mb-14">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-[#2B1B12] mb-4">
          Why Choose Us
        </h2>
        <p className="text-sm sm:text-base font-medium text-[#4F3527] leading-relaxed">
          Elevating Your Home Buying Experience with Expertise, Integrity,
          and Unmatched Personalized Service
        </p>
      </div>

      {/* 4 Cards Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((item) => (
          <FeatureCard
            key={item.id}
            icon={item.icon}
            title={item.title}
            description={item.description}
          />
        ))}
      </div>
    </section>
  );
};

export default WhyChooseUs;