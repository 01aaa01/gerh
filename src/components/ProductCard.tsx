import { Heart, ShoppingCart } from "lucide-react";

interface ProductCardProps {
    image: string;
    title: string;
    price: string;
    description: string;
    cardColor: string;
    buttonColor: string;
}

export function ProductCard({
    image,
    title,
    price,
    description,
    cardColor,
    buttonColor,
}: ProductCardProps) {
    return (
        <div
            className={`relative p-5 rounded-[32px] border-[3px] border-[#727272] w-full max-w-[320px] flex flex-col gap-5 shadow-4xl ${cardColor}`}
        >
            {/* Image Container */}
            <div className="relative bg-white rounded-[24px] border-[3px] border-[#727272] h-56 flex items-center justify-center overflow-hidden">
                <button className="absolute top-4 right-4 z-10">
                    <Heart className="w-6 h-6 text-black" />
                </button>
                <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover mix-blend-multiply"
                />
            </div>

            {/* Content */}
            <div className="flex flex-col gap-1">
                <h3 className="font-bold text-base uppercase leading-tight font-sans tracking-tight text-black">
                    {title}
                </h3>
                <p className="font-bold text-base text-black">{price}</p>
                <p className="text-[11px] text-black leading-snug font-medium opacity-100 max-w-[90%]">
                    {description}
                </p>
            </div>

            {/* Button */}
            <button
                className={`mt-auto w-full py-3.5 px-4 rounded-[14px] border-[3px] border-[#727272] flex items-center justify-center gap-2 font-bold text-xs uppercase ${buttonColor} shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-black`}
            >
                <ShoppingCart className="w-5 h-5" />
                Add to cart
            </button>
        </div>
    );
}
