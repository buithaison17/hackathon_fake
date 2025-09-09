import { Input, Modal } from "antd";

interface Props {
	isOpen: boolean;
	closeModal: () => void;
	onEdit: () => void;
	value: string;
	handleInput: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const ModalEdit: React.FC<Props> = ({
	isOpen,
	closeModal,
	value,
	onEdit,
	handleInput,
}) => {
	return (
		<Modal
			title="Sửa phim"
			closable={{ "aria-label": "Custom Close Button" }}
			open={isOpen}
			onOk={onEdit}
			onCancel={closeModal}
		>
			<div className="flex gap-1 mt-4">
				<label htmlFor="input-edit">Tên phim</label>
				<Input name="inputEdit" value={value} onChange={handleInput}></Input>
			</div>
		</Modal>
	);
};
