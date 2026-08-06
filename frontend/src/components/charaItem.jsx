export default function Chara({ chara }) {

  return (
    <div className="text-white w-3xs">
      <img src={chara.details.image} />
      <div>
        <h3 className="underline text-3xl">{chara.details.name}</h3>
        <br />

        <p>{chara.details.desc}</p>
      </div>
    </div>
  );
}