import { FilmListTitle } from "./FilmListTitle";
import { Header } from "./Header";
import { Input, Pagination } from "antd";
import { Item } from "./Item";
import React, { useEffect, useReducer, useState } from "react";
import { reducer } from "../reducers/ReducerFilm";
import type { Film, FilmState } from "../reducers/ReducerFilm";
import { ModalDelete } from "./ModalDelete";
import { ModalEdit } from "./ModalEdit";

const init = (initialState: FilmState): FilmState => {
	const datas = localStorage.getItem("films");
	return { films: datas ? JSON.parse(datas) : initialState.films };
};

export const FilmManagement = () => {
	const [list, dispatch] = useReducer(reducer, { films: [] }, init);
	const [inputState, setInputState] = useState({ inputAdd: "", inputEdit: "" });
	const [idAction, setIdAction] = useState(-1);
	const [isModalDelete, setIsModalDelete] = useState(false);
	const [isModalEdit, setIsModalEdit] = useState(false);
	const [currentPage, setCurrentPage] = useState(1);
	const pageRow: number = 6;
	const currentItem: Film[] = list.films.slice(
		(currentPage - 1) * pageRow,
		currentPage * pageRow
	);
	useEffect(() => {
		localStorage.setItem("films", JSON.stringify(list.films));
	}, [list.films]);
	const handleInput = (e: React.ChangeEvent<HTMLInputElement>): void => {
		const { name, value } = e.target;
		setInputState({ ...inputState, [name]: value });
	};
	const onAdd = (): void => {
		if (!inputState.inputAdd.trim()) return;
		dispatch({ type: "ADD", payload: inputState.inputAdd });
		setInputState({ ...inputState, inputAdd: "" });
	};
	const onDelete = (): void => {
		dispatch({ type: "DELETE", payload: idAction });
		const newFilms: Film[] = list.films.filter((film) => film.id !== idAction);
		const newTotalPage = Math.ceil(newFilms.length / pageRow);
		if (currentPage > newTotalPage) {
			setCurrentPage(newTotalPage || 1);
		}
		closeModalDelete();
	};
	const onEdit = (): void => {
		if (!inputState.inputEdit.trim()) return;
		dispatch({
			type: "EDIT",
			payload: { id: idAction, title: inputState.inputEdit },
		});
		closeModalEdit();
	};
	const openModalDelete = (id: number) => {
		setIsModalDelete(true);
		setIdAction(id);
	};
	const closeModalDelete = (): void => {
		setIsModalDelete(false);
		setIdAction(-1);
	};
	const openModalEdit = (id: number) => {
		const film = list.films.find((film) => film.id === id);
		if (film) {
			setInputState({ ...inputState, inputEdit: film.title });
		}
		setIsModalEdit(true);
		setIdAction(id);
	};
	const closeModalEdit = (): void => {
		setIsModalEdit(false);
		setIdAction(-1);
	};
	return (
		<div className="container min-h-[100vh] p-4 m-auto bg-gradient-to-r from-[#677AE4] to-[#7450A9] text-white">
			<Header></Header>
			<div className="mt-5 bg-white rounded-xl p-4">
				<label htmlFor="name-film" className="text-black">
					Tên phim
				</label>
				<div className="flex justify-between gap-3 mt-1">
					<Input
						name="inputAdd"
						value={inputState.inputAdd}
						onChange={handleInput}
						placeholder="Nhập tên phim chuẩn bị chiếu"
						id="name-film"
						className="w-[90%]"
					/>
					<button
						onClick={onAdd}
						className="bg-[#CCCCCC] px-2 py-1 rounded-lg "
					>
						Thêm phim
					</button>
				</div>
			</div>
			<div>
				<div className="mt-5">
					<FilmListTitle total={list.films.length}></FilmListTitle>
					<div className="grid grid-cols-3 gap-3 mt-5">
						{currentItem.map((film) => (
							<Item
								key={film.id}
								film={film}
								openModalDelete={() => openModalDelete(film.id)}
								openModalEdit={() => openModalEdit(film.id)}
							></Item>
						))}
					</div>
				</div>
			</div>
			<ModalDelete
				isOpen={isModalDelete}
				closeModal={closeModalDelete}
				id={idAction}
				films={list.films}
				onDelete={onDelete}
			></ModalDelete>
			<ModalEdit
				isOpen={isModalEdit}
				closeModal={closeModalEdit}
				value={inputState.inputEdit}
				onEdit={onEdit}
				handleInput={handleInput}
			></ModalEdit>
			{list.films.length > 0 && (
				<div className="mt-4 flex justify-end">
					<Pagination
						current={currentPage}
						showQuickJumper
						pageSize={pageRow}
						total={list.films.length}
						onChange={(page) => setCurrentPage(page)}
					/>
				</div>
			)}
		</div>
	);
};
