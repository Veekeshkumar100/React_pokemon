import { useEffect, useState } from "react";
import { PokemonCard } from "./PokemonCardData.jsx";
export const Pokemon=()=>{
    const [pokemon,setPokemon]=useState([]); 
    const [loading,setLoading]=useState(true);
    const [error,setError]=useState(null);
    const [search,setSearch]=useState("")
    
  const Api="https://pokeapi.co/api/v2/pokemon?limit=24";

   const fetchPokemonData=async()=>{
    try{
        const res=await fetch(Api); 
      const data=await res.json()
    //   console.log(data);
     const detailedPokemonData=data.results.map(async(curElement)=>{
            const res =await fetch(curElement.url);
           const data =await res.json();
           return data;
     })
    //  console.log(detailedPokemonData)
   const detailResponse= await Promise.all(detailedPokemonData);
//    console.log(detailResponse);
                setPokemon(detailResponse);
                setLoading(false)
    }
    catch(err){
        console.log(err)
                setLoading(false)
                setError(err);

    }   
    
   }


  useEffect(()=>{
    fetchPokemonData();
  })
    const searchData = pokemon.filter((curPokemon) =>
    curPokemon.name.toLowerCase().includes(search.toLowerCase())
  );
//   console.log(searchData)
//   const searchPokemon= pokemon.filter((curElem)=>{
//     curElem.name.toLowerCase().includes(search.toLowerCase())
// })
// console.log(searchPokemon);


if(loading){
    return(
        <div>
            <h1>loading...</h1>
        </div>
    )
}
if(error){
    return(
        <div>
            <h1>{error.message}</h1>
        </div>
    )
}

if(searchData){
    return(
      <section className="container">
        <header>
            <h1>Leys catch Pokemon</h1>
               </header>

               <div className="pokemon-search">
                <input type="text" placeholder="search pokemon" value={search} onChange={(e)=>{setSearch(e.target.value)}}/>
               </div>
            <div>   
             <ul className="cards">
                {
                    // pokemon.map((curElem)=>{
                    searchData.map((curElem)=>{
                        console.log(curElem);
                    return(
                        <PokemonCard key={curElem.id} pokemonData={curElem} />
                    )})
                }
             </ul>
            </div>
            
     
      </section>
    )
    }
}