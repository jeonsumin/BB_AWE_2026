import {ComponentType, ReactNode} from "react";

type StepComponentProps = {
    onClick: () => void;
    type: any;
    zone?: string;
}
type StepComponent = ComponentType<StepComponentProps>;


export const CreateStepContext = (
    stepComponents: StepComponent[],
    onStepClick: () => void,
    type: any,
    zone?: string
): ReactNode[] => {
    return stepComponents.map((StepComponent, index) => (
        <StepComponent
            key={`step-${index}`}
            type={type}
            zone={zone}
            onClick={onStepClick}
        />
    ));
};
