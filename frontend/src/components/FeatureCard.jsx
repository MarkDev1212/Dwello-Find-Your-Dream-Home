const FeatureCard = ({ icon: Icon, title, description }) => {
  return (
    <div className="bg-[#DDC7BB] rounded-2xl p-6 sm:p-7 shadow-[0_6px_20px_rgba(43,27,18,0.06)] hover:-translate-y-1 transition duration-200">
      {/* Icon Box */}
      <div className="w-14 h-14 bg-[#FBF5F1] rounded-xl flex items-center justify-center mb-5 text-[#2B1B12]">
        <Icon className="w-7 h-7 stroke-[2.2]" />
      </div>

      {/* Card Text */}
      <h3 className="text-lg font-bold text-[#2B1B12] mb-2.5">{title}</h3>
      <p className="text-xs sm:text-[13px] font-medium text-[#4F3527] leading-relaxed">
        {description}
      </p>
    </div>
  );
};

export default FeatureCard;