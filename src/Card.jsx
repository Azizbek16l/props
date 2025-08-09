

function Card({rasm,ism,prof}) {
  return (
    <div className="card">
        <img src={rasm} />
        <h2>{ism}</h2>
        <p>{prof}</p>
    </div>
  )
}

export default Card