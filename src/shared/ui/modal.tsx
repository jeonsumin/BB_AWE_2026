import { ReactNode } from "react";
import { X } from "lucide-react";

type Props = {
	title?: string;
	isLogo?: boolean;
	body?: ReactNode;
	closeModal?: () => void;
	titleImgSrc?: string;
};

export const Modal = ({ title, isLogo, body, closeModal, titleImgSrc }: Props) => (
	<>
		<div className={"fixed left-0 top-0 h-[100dvh] w-full bg-white z-[99999] flex flex-col"}>
			<div className={`modal_header ${isLogo ? "logo" : ""} flex items-center justify-center px-[16px] h-[50px]`}>
				<div className="flex items-center gap-2">
					{titleImgSrc && <img src={titleImgSrc} alt="titleImg" />}
					<h1 className="text-foreground text-[16px] font-fz-da-hei-b02s">{title}</h1>
				</div>
				<button className="absolute right-[16px]" onClick={closeModal} aria-label="닫기">
					<X size={20} className="text-[var(--bk)]" />
				</button>
			</div>
			<div className="scrollbar overflow-y-auto flex-1">{body}</div>
		</div>
	</>
);
