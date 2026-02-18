function Profilecard(props) {
  return (
    <article>
      <h2>{props.id}</h2>
      <h1>{props.name}</h1>
      <p>{props.designation}</p>
    </article>
  )
}

export default Profilecard
