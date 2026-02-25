export const StepByStep = (props: any) => {
	const { step, context } = props;
	const totalSteps = context.length;
	const progress = ((step + 1) / totalSteps) * 100;

	return (
		<section className="flex flex-col w-full relative">
			{!!progress && (
				<div className={"fixed left-0 flex h-1 w-full bg-[#E6E1D6] z-10"}>
					<div className={` custom_bg h-1 fixed`} style={{ width: `${progress}%` }} />
				</div>
			)}

			<div className="flex flex-col ">
				{context && context[step]}
			</div>
		</section>
	);
};
