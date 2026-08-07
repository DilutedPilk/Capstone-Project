import Chara from "./charaItem.jsx";

export default function CharaList({ chara }) {
    return (
        <div className="flex flex-wrap justify-evenly mt-5">
            {chara.map((chara) => (
                <Chara  
                    key={chara._id}
                    chara={chara}
                />
            ))}
        </div>
    )
}