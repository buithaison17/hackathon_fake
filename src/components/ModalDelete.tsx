import { Modal } from "antd";
import type { Film } from "../reducers/ReducerFilm";

interface Props {
	isOpen: boolean;
	closeModal: () => void;
	id: number;
	films: Film[];
	onDelete: () => void;
}

export const ModalDelete: React.FC<Props> = ({
	isOpen,
	closeModal,
	id,
	films,
	onDelete,
}) => {
	const film = films.find((film) => film.id === id);
	return (
		<Modal
			title="Xóa phim"
			closable={{ "aria-label": "Custom Close Button" }}
			open={isOpen}
			onOk={onDelete}
			onCancel={closeModal}
		>
			<div className="p-4 text-center flex flex-col gap-1">
				<h1 className="text-[25px] font-bold">Xác nhận xóa phim</h1>
				<div>
					Bạn có chắc chắn muốn xóa phim "
					<span className="font-bold">{film?.title}</span>" không?
				</div>
				<div>Hành động này không thể hoàn tác</div>
			</div>
		</Modal>
	);
};
