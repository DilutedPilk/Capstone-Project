export default function Chara({ chara }) {
  const navigate = useNavigate();

  return (
    <div>
      <img  src={chara.details.img} />
      <div>
        <h3>{chara.details.name}</h3>
        <br />
        <p>{chara.details.desc}</p>
      </div>
    </div>
  );
}