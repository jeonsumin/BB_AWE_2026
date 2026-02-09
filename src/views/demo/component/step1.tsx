import {Button} from "shared/ui";

export const Step1 = (props: any) => {
    const { onClick } = props;
    return (
        <div>
            <h1>STEP1</h1>
            <p>STEP1 페이지 입니다</p>
            <Button onClick={onClick}> 다음 </Button>
        </div>
    )
}