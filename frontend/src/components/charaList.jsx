import Chara from "./charaItem.jsx";

export default function CharaList({ chara }) {
    return (
        <div>
            <h2 className="text-center text-lg underline m-5">Other Characters</h2>
            <div className="flex flex-wrap justify-evenly mt-5">
            {chara.map((chara) => (
                <Chara  
                    key={chara._id}
                    chara={chara}
                />
            ))}
            </div>
        </div>
    )
}