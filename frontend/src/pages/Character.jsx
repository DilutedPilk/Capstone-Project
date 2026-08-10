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
            if (!character.details.age){
                character.details.age = "undefined"
            } else if (!character.details.gender) {
                character.details.gender = "undefined"
            } else if (!character.details.desc) {
                character.details.desc = "undefined"
            }
        }
    })
    const array = Object.values(character)
    const arrayDetails = Object.values(character.details)
    console.log(array)
    console.log(arrayDetails)

    return (
        <div className="min-w-screen flex flex-col justify-center items-center m-5">
            <img className="h-100 w-auto rounded-lg shadow-lg" src={arrayDetails[1]} alt="" />
            <div className="text-4xl">{arrayDetails[0]}</div>
            <div>Age: {arrayDetails[3]}</div>
            <div>Gender: {arrayDetails[2]}</div>
            <div>Description: {arrayDetails[4]}</div>
            <div className="flex justify-center">
                <button className="p-5 m-5 rounded-xl bg-red-600 w-30 h-15 text-white hover:bg-red-800 shadow-md" onClick={handleClick}>Delete</button>
                <Link to="/"><button className="p-5 m-5 rounded-xl bg-red-400 hover:bg-red-200 w-30 h-15 shadow-md">Home</button></Link>
            </div>
        </div>
    );


}