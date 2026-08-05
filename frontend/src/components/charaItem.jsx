export default function Item({ chara }) {
  const navigate = useNavigate();

  return (
    <div>
      <img  src={chara.img} />
      <div>
        <h3>{chara.name}</h3>
        <br />
        <p>{chara.description}</p>
      </div>
    </div>
  );
}