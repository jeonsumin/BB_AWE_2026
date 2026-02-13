import { useSelector } from "react-redux";
import { layoutSelector } from "app/store/slice/layout-slice.ts";
import { IMAGES } from "shared/constance/images";

export const MobileHeader = () => {
	const layout = useSelector(layoutSelector);

	return (
		<header
			className={`h-[50px] w-full max-w-[var(--maxWidth)] mx-auto flex items-center justify-center bg-white top-0 sticky z-10 ${layout.referrer && "shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)]"}`}
		>
			{layout.routeName ? (
				<div className="flex items-center gap-2 relative w-full">
					<p className="w-full text-xl text-center font-bold">{layout.routeName}</p>
					<div className="absolute right-[16px]" onClick={() => window.history.back()}>
						<img src={IMAGES.ICON_CLOSE} alt="close" />
					</div>
				</div>
			) : (
				<img src={IMAGES.LOGO} alt={"logo"} />
			)}
		</header>
	);
};
