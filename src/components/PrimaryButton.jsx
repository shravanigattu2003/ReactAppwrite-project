const PrimaryButton = (props) => {
  return (
    <>
    
    <button
      type={props?.type === "submit" ? "submit" : "button"}
      className="big-linear-to-br from-[#ce212f] to-rose-500 px-3 py-2 text-white"
      onClick={props.onClick}>
    
      {props.children}
    </button>
    </>
  )
}

export default PrimaryButton;
