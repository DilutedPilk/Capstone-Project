import { useParams, Link } from "react-router";
import { useState, useEffect } from 'react';
import { deleteCharacter } from "../db";
import { useNavigate } from "react-router"

export default function CharacterDetails({ chara }) {
    const { id } = useParams();
    let character = {};
    const navigate = useNavigate();

    async function handleClick(){
        await deleteCharacter(id)
        navigate("/")
    }


    chara.forEach((chara) => {
        if (id == chara._id) {
            character = chara
        }
    })
    const array = Object.values(character)
    const arrayDetails = Object.values(character.details)

    return (
        <div className="min-w-screen flex flex-col justify-center items-center">
            <img className="h-100 w-auto" src={arrayDetails[1]} alt="" />
            <div>{arrayDetails[0]}</div>
            <div className="flex justify-center">
                <button className="p-5 m-5 rounded-xl bg-red-600 w-30 h-15 text-white hover:bg-red-800" onClick={handleClick}>Delete</button>
                <Link to="/"><button className="p-5 m-5 rounded-xl bg-red-400 hover:bg-red-200 w-30 h-15">Home</button></Link>
            </div>
        </div>
    );


    // return (
    //     <div className="min-w-screen flex flex-col justify-center items-center">
    //         <div>{id}</div>
    //         <Link to="/"><button className="p-5 m-5 rounded-xl bg-red-400 w-30 h-15">Home</button></Link>
    //     </div>
    // );

}