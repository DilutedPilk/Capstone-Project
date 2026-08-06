import Chara from "./charaItem.jsx";

export default function CharaList({ chara }) {
    return (
        <div>
            {chara.map((chara) => (
                <Chara  
                    key={chara._id}
                    chara={chara}
                />
            ))}
        </div>
    )
}