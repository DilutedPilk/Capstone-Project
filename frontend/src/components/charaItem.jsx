import { useNavigate } from 'react-router';

export default function Chara({ chara }) {
  const navigate = useNavigate();

  return (
    <div 
      className="text-white w-3xs border-4 border-borderl rounded-xl overflow-hidden shadow-md bg-characard hover:bg-borderl"
      onClick={() => navigate(`/characters/${chara._id}`)}
      role="button"
      >
      <img className="w-full h-50 object-cover bg-white" src={chara.details.image} />
      <div className='text-center'>
        <h3 className="underline text-3xl">{chara.details.name}</h3>
        <br />
        <p>{chara.details.desc}</p>
      </div>
    </div>
  );
}