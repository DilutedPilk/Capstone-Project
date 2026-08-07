import CharaList from "../components/charaList.jsx";

export default function Home({ chara }) {

  return (
    <div>
      <div className="text-center">
        <h2 className="text-lg underline m-5">Your Characters</h2>
        <p className="text-gray-400 m-3">This is where your characters would be with a carosel had I added auth but I am not doing that.</p>
      </div>
      <hr />
      <CharaList chara={chara} />
    </div>
  );
}