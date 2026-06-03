import { CircleDollarSign, MessageSquareHeart, Navigation } from "lucide-react";

export default async function Giving() {
  return (
    <div>
      {/* Hero Section */}
      <div className="relative flex justify-center items-center py-42 text-white bg-[url('/teamwork.jpg')] bg-center bg-cover">
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-steelblue/70"></div>

        {/* Content */}
        <h1 className="relative">Partner with Us</h1>

        {/* Curved bottom SVG */}
        <svg
          className="absolute -bottom-px w-full translate-y-px"
          viewBox="0 0 1440 320"
        >
          <path
            fill="white"
            d="M0,176L48,186.7C96,197,192,219,288,234.7C384,251,480,261,576,256C672,251,768,229,864,218.7C960,208,1056,208,1152,213.3C1248,219,1344,229,1392,234.7L1440,240L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          ></path>
        </svg>
      </div>

      <div className="px-32 py-20 flex flex-col gap-4 font-sans">
        <div className="flex shadow-xl/20 rounded-2xl overflow-hidden">
          <div className="bg-plum p-10">
            <Navigation color="white" size={96} />
          </div>
          <div className="px-4 py-8">
            <h2>Navigate to our Page</h2>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. In
            fermentum porta neque, ut interdum nunc venenatis et. Phasellus
            ornare eget est ac faucibus. Nam sodales leo nec dui pellentesque
            efficitur. Proin sit amet nisi velit. Praesent ultrices efficitur
            varius. Aenean nec urna convallis, consequat lectus sed, aliquam
            sapien.
          </div>
        </div>
        <div className="flex shadow-xl/20 rounded-2xl overflow-hidden">
          <div className="bg-plum p-10">
            <CircleDollarSign color="white" size={96} />
          </div>
          <div className="px-4 py-8">
            <h2>Submit Payment</h2>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. In
            fermentum porta neque, ut interdum nunc venenatis et. Phasellus
            ornare eget est ac faucibus. Nam sodales leo nec dui pellentesque
            efficitur. Proin sit amet nisi velit. Praesent ultrices efficitur
            varius. Aenean nec urna convallis, consequat lectus sed, aliquam
            sapien.
          </div>
        </div>
        <div className="flex shadow-xl/20 rounded-2xl overflow-hidden">
          <div className="bg-plum p-10">
            <MessageSquareHeart color="white" size={96} />
          </div>
          <div className="px-4 py-8">
            <h2>Stay Connected</h2>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. In
            fermentum porta neque, ut interdum nunc venenatis et. Phasellus
            ornare eget est ac faucibus. Nam sodales leo nec dui pellentesque
            efficitur. Proin sit amet nisi velit. Praesent ultrices efficitur
            varius. Aenean nec urna convallis, consequat lectus sed, aliquam
            sapien.
          </div>
        </div>
      </div>
    </div>
  );
}
