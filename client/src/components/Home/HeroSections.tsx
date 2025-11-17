import { HeroBackground, Logo3d } from "../../asset";

export const HeroSection = (): JSX.Element => {
    return (
        <section className="relative h-screen">
            {/* Background Image */}
            <div className="absolute inset-0">
                <img
                    src={"https://media.assettype.com/businessindia%2F2025-01-28%2Fo66uasj3%2FMumbai-Marothan-2025-opt.jpeg"}
                    alt="Fitness Race Arena"
                    className="w-full h-full object-cover filter grayscale"
                />
                <div className="absolute inset-0 bg-black bg-opacity-50"></div>
            </div>
            {/* Centered 3D Logo */}
            <div className="absolute inset-0 flex items-center justify-center z-10">
                <img
                    src={Logo3d}
                    alt="Clublympics 3D Logo"
                    className="hero-float  w-[70%] max-w-lg mb-[250px] sm:mb-1 h-auto object-contain drop-shadow-[0_20px_35px_rgba(0,0,0,0.45)]"
                />
            </div>
            {/* Orange Overlay Box */}
            <div className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-orange-400 p-8 md:p-12 z-20">
                <h1 className="text-2xl md:text-4xl font-black text-black leading-tight max-w-xs tracking-tight">
                    THE NATIONAL HYBRID FITNESS  CHAMPIONSHIP
                </h1>
                <p className="text-black mt-4 text-sm font-medium max-w-xs tracking-wide">
                    Run • Strength • Compete
                </p>
            </div>
        </section>
    );
};
