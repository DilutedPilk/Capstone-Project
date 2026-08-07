import { useParams, Link } from "react-router";
import { useState, useEffect } from 'react';
import { getCharactersByID } from "../db";

export default function CharacterDetails({ chara }) {
    const { id } = useParams();
    let character = {};


    chara.forEach((chara) => {
        if (id == chara._id) {
            character = chara
        }
    })
    console.log(character)
    const array = Object.values(character)
    const arrayDetails = Object.values(character.details)
    console.log(arrayDetails)

    return (
        <div className="min-w-screen flex flex-col justify-center items-center">
            <img className="h-100 w-auto" src={arrayDetails[1]} alt="" />
            <div>{arrayDetails[0]}</div>
            <Link to="/"><button className="p-5 m-5 rounded-xl bg-red-400 w-30 h-15">Home</button></Link>
        </div>
    );


    // return (
    //     <div className="min-w-screen flex flex-col justify-center items-center">
    //         <div>{id}</div>
    //         <Link to="/"><button className="p-5 m-5 rounded-xl bg-red-400 w-30 h-15">Home</button></Link>
    //     </div>
    // );

}