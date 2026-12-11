import Image from "next/image";

function ChocolateDrop({ visible, className }: { visible: boolean; className: string }) {
    return (
        <Image
            src="/images/sweetberry-drop.webp"
            alt=""
            width={41}
            height={47}
            unoptimized
            loading="eager"
            className={`absolute h-auto w-[4.5%] origin-top opacity-0 motion-reduce:animate-none motion-reduce:opacity-0 ${
                visible ? "animate-chocolate-fall" : ""
            } ${className}`}
        />
    );
}

export default function LoadingScreen({ visible }: { visible: boolean }) {
    return (
        <div
            className={`fixed inset-0 z-9999 grid place-items-center bg-[#FCE9EA] motion-reduce:transition-none ${
                visible
                    ? "pointer-events-auto visible opacity-100"
                    : "pointer-events-none invisible opacity-0 [transition:opacity_160ms_ease-out,visibility_0s_linear_160ms]"
            }`}
            role="status"
            aria-hidden={!visible}
        >
            <span className="sr-only">Loading…</span>
            <div
                className="relative aspect-300/302 w-[clamp(150px,30vw,220px)] select-none pointer-events-none"
                aria-hidden="true"
            >
                <Image
                    src="/images/sweetberry-loader.webp"
                    alt=""
                    width={300}
                    height={302}
                    unoptimized
                    loading="eager"
                    className="block h-full w-full object-contain"
                />
                <ChocolateDrop
                    visible={visible}
                    className="left-[65.7%] top-[79.5%] [--drop-size:1] [animation-delay:0ms]"
                />
                <ChocolateDrop
                    visible={visible}
                    className="left-[25.5%] top-[65%] [--drop-size:0.80] [animation-delay:550ms]"
                />
                <ChocolateDrop
                    visible={visible}
                    className="left-[76.3%] top-[56.5%] [--drop-size:0.72] [animation-delay:1100ms]"
                />
            </div>
        </div>
    );
}
