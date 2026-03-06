import { ReactNode } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import BianNumber from "shared/ui/bianNumber";

type Props = {
	headerSlot: ReactNode;
	navigationSlot?: ReactNode;
};

export const Mobile = (props: Props) => {
	const { headerSlot, navigationSlot } = props;
	const layout = useSelector((state: RootState) => state.layout);
	const path = useLocation().pathname;

	return (
		<div className="w-full max-w-[var(--maxWidth)]">
			<div className="max-w-screen-sm mx-auto w-full scrollbar-hide bg-lg-gray-6">
				{layout.hasHeader && headerSlot}
				<div className="w-full scrollbar relative min-h-[calc(100dvh-50px)] bg-red">
					<Outlet />
					{path != "/qr" && <BianNumber />}
				</div>
			</div>
			{layout.hasFooter && navigationSlot}
		</div>
	);
};
