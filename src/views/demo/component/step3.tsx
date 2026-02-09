import {Button} from "shared/ui";

export const Step3 = (props: any) => {
    const { onClick } = props;
    return (
        <div>
            <h1>STEP3</h1>
            <p>STEP3 페이지 입니다</p>
            <Button onClick={onClick}> 다음 </Button>
        </div>
    )
}