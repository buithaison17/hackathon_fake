import type { Film } from "../reducers/ReducerFilm";

interface Props {
	film: Film;
	openModalDelete: () => void;
	openModalEdit: () => void;
}

export const Item: React.FC<Props> = ({
	film,
	openModalDelete,
	openModalEdit,
}) => {
	return (
		<div className="bg-white rounded-xl p-4 flex flex-col gap-2">
			<div className="text-black text-[18px] font-bold">{film.title}</div>
			<div className="text-gray-400">
				Thêm lúc {film.time} {film.date}
			</div>
			<div className="flex justify-end gap-3">
				<button
					onClick={openModalEdit}
					className="px-4 py-1 bg-gradient-to-r from-[#FD9300] to-[#F78300] rounded-lg"
				>
					Sửa
				</button>
				<button
					onClick={openModalDelete}
					className="px-4 py-1 bg-gradient-to-r from-[#ED3F35] to-[#DC3430] rounded-lg"
				>
					Xóa
				</button>
			</div>
		</div>
	);
};
