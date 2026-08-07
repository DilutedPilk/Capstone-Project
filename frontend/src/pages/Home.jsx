import CharaList from "../components/charaList.jsx";
import CreateCharacterForm from "../components/createChara.jsx";

export default function Home({ chara }) {

  return (
    <div>
      <div className="text-center">
        <h2 className="text-lg underline m-5">Your Characters</h2>
        <p className="text-gray-400 m-3">This is where your characters would be with a carosel had I added auth.</p>
        <p className="text-gray-400 m-3">For now, there is a form to make a character</p>
        <CreateCharacterForm />
      </div>
      <hr />
      <CharaList chara={chara} />
    </div>
  );
}