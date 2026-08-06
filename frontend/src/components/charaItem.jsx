export default function Chara({ chara }) {

  return (
    <div className="text-white w-3xs border-4 border-borderl rounded-xl overflow-hidden">
      <img className="w-full h-50 object-cover"src={chara.details.image} />
      <div >
        <h3 className="underline text-3xl">{chara.details.name}</h3>
        <br />

        <p>{chara.details.desc}</p>
      </div>
    </div>
  );
}