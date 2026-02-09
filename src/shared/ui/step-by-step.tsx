export const StepByStep = (props: any) => {
    const {step, context} = props;
    const totalSteps = context.length;
    const progress = ((step + 1) / totalSteps) * 100;

    return (
        <section className="flex flex-col w-full relative">
            {!!progress &&
                <div className={"fixed left-0 flex h-1 w-full bg-[var(--bg-join)] z-10"}>
                    <div className={`custom_bg h-1`}
                         style={{width: `${progress}%`}}/>
                </div>
            }

            <div className="flex flex-col  min-h-[100dvh] pb-[40px] ">
                {context && context[step]}
            </div>

        </section>
    )
}