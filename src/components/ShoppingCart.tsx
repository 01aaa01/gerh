import { HeartIcon, ShoppingCartIcon } from 'lucide-react'

interface Props {
  bgColor: string,
  btnColor: string
}

export const ShoppingCard = ({bgColor, btnColor} : Props) => {
  return (
    <div
      style={{ backgroundColor: bgColor }}
      className="border-[#727272] rounded-4xl p-7 border border-b-4 shadow-[16px_16px_16px_0px_#00000040]"
    >
      <div className="relative mb-6.5">
        <img
          className="w-full border-[#727272] border rounded-4xl"
          src="/images/nike.jpg"
          alt="nike"
        />
        <HeartIcon
          size={32}
          className="text-[#727272] absolute top-10 right-10"
        />
      </div>
      <div className="space-y-4">
        <div className="space-y-2">
          <h2 className="font-mono text-lg leading-[100%] font-semibold">
            NIKE AIR FORCE 1 '07 (white/black)
          </h2>
          <p className="font-mono text-lg leading-[100%] font-semibold">
            $89.99
          </p>
        </div>
        <p className="font-mono">
          I lost left shoe, don't need this one anymore. Please buy it.
        </p>
      </div>
      <button
        style={{ backgroundColor: btnColor }}
        className="border border-[#727272] border-b-4 w-full mt-4 flex items-center gap-10 p-5 rounded-4xl cursor-pointer font-mono text-lg leading-[100%]"
      >
        <ShoppingCartIcon size={40} className="text-[#626161]" />
        Add to cart
      </button>
    </div>
  );
};
