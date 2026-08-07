import { useParams, Link } from "react-router";
import { useState } from 'react';

export default function CharacterDetails() {
    const [character, setChara] = useState()
    const { id } = useParams();

    return (
        <div>
            <p>{id}</p>
            <Link to="/">Home</Link>
        </div>
    );
}