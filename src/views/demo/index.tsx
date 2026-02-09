import {Button, Input, Label, Select, Switch, Checkbox} from "shared/ui";
import {useModal} from "shared/hook";
import {InputField, SelectField, SwitchField} from "shared/ui/form-group-component.tsx";
import {useForm} from "react-hook-form";
import { Step1 } from "./component/step1";
import { Step2 } from "./component/step2";
import { Step3 } from "./component/step3";
import {StepByStep} from "shared/ui/step-by-step.tsx";
import {CreateStepContext} from "shared/ui/StepContext.tsx";
import {useCallback, useState} from "react";

export const Components = () => {
    // const navigate = useNavigate();
    const {control} = useForm();
    const [step, setStep] = useState<number>(0);

    const stepExample = [
        Step1,
        Step2,
        Step3,
    ]
    const {showModal, showAlert} = useModal();

    const stepHandler = useCallback(() => {
        setStep((prev) => prev + 1);
        console.log("stepHanler", step)
        /*if (step === stepContext.length - 1) {
            navigate(ROUTES.SCENARIO, {
                state: {
                    type:type,
                }
            });
            return;
        }*/
    }, [step]);


    const onClick = () => {
        alert("onClick")
    }

    const openAlert = () => {
        showAlert({
            title: "TITLE",
            message: "MESSAGE"
        })
    }

    const openModal = () => {
        showModal({
            title: " ",
            body: <StepByStep step={step} context={CreateStepContext(stepExample,stepHandler, {})} />,
            isLogo: false,
        })
    }
    return (
        <div className="flex justify-center w-full p-5">
            <div className="grid grid-cols-1 w-xl self-center space-y-5">
                <div className="flex flex-col gap-3 bg-gray-100 p-2 rounded-md">
                    <Label> Label </Label>
                </div>

                <div className="flex flex-col gap-3 bg-gray-100 p-2 rounded-md">
                    <Label>Button</Label>
                    <Button onClick={onClick}>Button</Button>
                    <Button onClick={onClick} disabled>Button</Button>
                    <Button onClick={onClick} variant={"outline"}>Button</Button>
                </div>

                <div className="flex flex-col gap-3 bg-gray-100 p-2 rounded-md">
                    <Label> Select </Label>
                    <Select options={[
                        {value: "00", label: "00"},
                        {value: "01", label: "01"},
                        {value: "02", label: "02"},
                    ]} placeholder={"전체"}/>
                </div>

                <div className="flex flex-col gap-3 bg-gray-100 p-2 rounded-md">
                    <Label> Switch </Label>
                    <Switch/>
                </div>
                <div className="flex flex-col gap-3 bg-gray-100 p-2 rounded-md">
                    <Label> Input </Label>
                    <Input placeholder={"내용을 입력해주세요."}/>
                    <Input error placeholder={"내용을 입력해주세요."}/>
                </div>

                <div className="flex flex-col gap-3 bg-gray-100 p-2 rounded-md">
                    <Label> checkBox</Label>
                    <Checkbox label={"lable"}/>
                    <Checkbox defaultChecked label={"lable"}/>
                </div>

                <div className="flex flex-col gap-3 bg-gray-100 p-2 rounded-md">
                    <Label> dialog </Label>
                    <Button onClick={openAlert}>open Alert</Button>
                    <Button onClick={openModal}>open Modal</Button>
                </div>
                <div className="flex flex-col gap-3 bg-gray-100 p-2 rounded-md">
                    <Label> field </Label>
                    <InputField
                        required
                        control={control}
                        name={"username"}
                        label="아이디"
                        placeholder={"아이디를 입력해주세요"}
                    />
                    <InputField
                        required
                        control={control}
                        name={"username"}
                        label="비밀번호 "
                        placeholder={"아이디를 입력해주세요"}
                    />

                    <SelectField
                        horizontal
                        options={[
                            {value: "00", label: "00"},
                            {value: "01", label: "01"},
                            {value: "02", label: "02"},
                        ]}
                        control={control}
                        name={'num'}
                        label={'숫자'}
                    />

                    <SwitchField
                        horizontal
                        control={control}
                        name={"use"}
                        label={"사용 여부"}
                    />

                </div>


            </div>
        </div>
    )
}