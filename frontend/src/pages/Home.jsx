import CharaList from "../components/charaList.jsx";

export default function Home({ chara }) {

  return (
    <div>
      <CharaList chara={chara} />
    </div>
  );
}