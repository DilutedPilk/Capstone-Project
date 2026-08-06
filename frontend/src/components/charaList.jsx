import Chara from "./charaItem.jsx";

export default function CharaList({ chara }) {
    return (
        <ul>
            {chara.map((chara) => 
                <Chara  
                    key={chara._id}
                    chara={chara}
                />
            )}
        </ul>
    )
}