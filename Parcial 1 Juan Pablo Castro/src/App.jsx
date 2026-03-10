import './App.css';
import { useState, useEffect } from 'react';
import {DigimonCard} from "./components/DigimonCard"

const App = () => {

  const [search,setSearch] = useState ("");
  const [query,setQuery] = useState ("");
  const [characters,setCharacters] = useState ([]);
  const [loading,setLoading] = useState (false);
  const [error, setError] = useState ("");

  const handleSearch = (e) => {
	e.preventdefault();

	if (search.trim () === ""){
		setError ("Escribe un nombre para buscar");
		Return;
	}
	setError ("");
	setQuery (search);
  };

  useEffect (() => {

	if (query === "") return;

	const getCharacters = async () => {

		setLoading (true);

		try{

			const response = await fetch(
				'https://digi-api.com/api/v1/digimon?pageSize=10=${query}'
			);
			const data = await response.json ();

			if(!response.ok){
				setCharacters ([]);
				setError ("no se encuentran resultados");
				return;
			}
			setCharacters (data.Results);

		} catch (err){
			setError("Error al encontrar la api");
		}
		setLoading(false);
	};

	getCharacters();
}, [query]);

	const clearResults = () =>{
		setSearch("");
		setQuery("");
		setCharacters([]);
		setError("");
	};

	return (
		<div>

			<h1>Buscador de Digimones</h1>

			{/*Formulario*/}

			<form onSubmit={handleSearch}>
			=<input type="Text" placeholder='Buscar Personaje'value={search} onChange={(e)=>setSearch(e.target.value)}/>
			<button type='Submit'>Buscar</button>
			<button type='Button' onClick={clearResults}>Limpiar</button>
			</form>

			{/*Mensaje Inicial*/}

			{query === "" && !loading && <p>Busca Tu digimon</p>}

			{/*Loading*/}

			{loading && <p>Cargando</p>}

			{/*Error*/}

			{Error && <p>{Error}</p>}

			{/*Lista de personajes*/}

			<div>

				{characters.map((character) => (
					<DigimonCard
					image={character.image}
					name={character.name}
					/>
				))}

			</div>
		</div>
	);
  };


export default App;