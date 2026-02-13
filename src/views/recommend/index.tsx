import { useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "shared/constance/routes";
import { useLayout } from "shared/hook";
import { StepByStep } from "shared/ui/step-by-step";
import { CreateStepContext } from "shared/ui/step-context";
import { Step1 } from "./components/Step1";
import { Step2 } from "./components/Step2";
import { Step3 } from "./components/Step3";

const Survey = () => {
	const navigate = useNavigate();
	const [step, setStep] = useState(0);
	const stepContext = [Step1, Step2, Step3];
	const type = "survey";
	const zone = "recommend";

	useLayout({
		hasFooter: false,
	});

	const stepHandler = useCallback(() => {
		if (step === 2) {
			navigate(ROUTES.DASHBOARD);
			return;
		}
		setStep((prev) => prev + 1);
	}, [step, navigate]);

	return (
		<div className="bg-[#F0ECE4] min-h-[calc(100dvh-50px)] pb-10">
			<StepByStep step={step} context={CreateStepContext(stepContext, stepHandler, zone, type)} />
		</div>
	);
};

export default Survey;
