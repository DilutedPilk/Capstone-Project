import { useParams, Link } from "react-router";

export default function CharacterDetails() {

    const { id } = useParams();

    return (
        <div>
            <p>{id}</p>
            <Link to="/">Home</Link>
        </div>
    );
}