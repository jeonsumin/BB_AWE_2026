import { ReactNode } from "react";
import { Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

type Props = {
	headerSlot: ReactNode;
	navigationSlot?: ReactNode;
};

export const Mobile = (props: Props) => {
	const { headerSlot, navigationSlot } = props;
	const layout = useSelector((state: RootState) => state.layout);
	return (
		<div className="w-full text-[var(--bk)] max-w-[var(--maxWidth)] mx-auto">
			{layout.hasHeader && headerSlot}
			<div className="max-w-screen-sm mx-auto flex flex-col bg-white">
				<main>
					<Outlet />
				</main>
			</div>
			{layout.hasFooter && navigationSlot}
		</div>
	);
};
