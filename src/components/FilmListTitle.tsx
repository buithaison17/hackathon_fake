import type React from "react";

interface Props {
	total: number;
}

export const FilmListTitle: React.FC<Props> = ({ total }) => {
	return (
		<div className="bg-gradient-to-r from-[#797FDB] to-[#7F6BBE] shadow-xl  p-4 text-center rounded-xl ">
			<div className="text-[20px] font-bold">Danh sách phim</div>
			<div>{total} phim</div>
		</div>
	);
};
