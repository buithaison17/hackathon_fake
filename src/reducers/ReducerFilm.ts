export interface Film {
	id: number;
	title: string;
	time: string;
	date: string;
}

type Action =
	| { type: "ADD"; payload: string }
	| { type: "DELETE"; payload: number }
	| { type: "EDIT"; payload: { id: number; title: string } };

export interface FilmState {
	films: Film[];
}

const getTime = (): string => {
	const date = new Date();
	const hours = date.getHours().toString().padStart(2, "0");
	const minutes = date.getMinutes().toString().padStart(2, "0");
	return `${hours}:${minutes}`;
};

const getDate = (): string => {
	const date = new Date();
	const day = date.getDate().toString().padStart(2, "0");
	const month = (date.getMonth() + 1).toString().padStart(2, "0");
	const year = date.getFullYear();
	return `${day} tháng ${month} năm ${year}`;
};

export const reducer = (list: FilmState, action: Action): FilmState => {
	switch (action.type) {
		case "ADD": {
			const film: Film = {
				id: list.films.length + 1,
				title: action.payload,
				time: getTime(),
				date: getDate(),
			};
			return { ...list, films: [...list.films, film] };
		}
		case "DELETE":
			return {
				...list,
				films: list.films.filter((film) => film.id !== action.payload),
			};
		case "EDIT":
			return {
				...list,
				films: list.films.map((film) =>
					film.id === action.payload.id
						? { ...film, title: action.payload.title }
						: film
				),
			};
	}
};
