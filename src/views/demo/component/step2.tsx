import {Button} from "shared/ui";

export const Step2 = (props: any) => {
    const { onClick } = props;
    return (
        <div>
            <h1>STEP2</h1>
            <p>STEP2 페이지 입니다</p>
            <Button onClick={onClick}> 다음 </Button>
        </div>
    )
}