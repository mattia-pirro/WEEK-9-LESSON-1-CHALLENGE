import './Button.css'

const Button = ({ testo }) => {
  return (
    <>
      <div>
        <button className="button">{testo}</button>
      </div>
    </>
  )
}

export default Button