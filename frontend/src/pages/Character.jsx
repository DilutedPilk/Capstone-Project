import { useParams, Link } from "react-router";
import { useState, useEffect } from 'react';
import { getCharactersByID } from "../db";

export default function CharacterDetails() {
    const [chara, setChara] = useState();
    const { id } = useParams();

    async function getData() {
        const data = await getCharactersByID(id);
        console.log(data)
        if (data._id === id){
            setChara(data);
        }
    }

    useEffect(() => {
        getData()
        console.log(chara)
    }, [])

    return (
        <div>
            <p>{JSON.stringify(id)}</p>
            <Link to="/">Home</Link>
        </div>
    );
}