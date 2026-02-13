export const StepByStep = (props: any) => {
	const { step, context } = props;
	const totalSteps = context.length;
	const progress = ((step + 1) / totalSteps) * 100;

	return (
		<section className="flex flex-col w-full h-full">
			{!!progress && (
				<div className={"fixed  flex h-1 w-full bg-[var(--bg-join)] z-10"}>
					<div className={`custom_bg h-1`} style={{ width: `${progress}%` }} />
				</div>
			)}

			<div className="flex flex-col">{context && context[step]}</div>
		</section>
	);
};
