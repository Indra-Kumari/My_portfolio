type ButtonProps = {
  value: string;
};
function Button({ value }: ButtonProps) {
  return (
    <span><button data-aos="zoom-in"
    rel="noopener noreferrer"
      type="button"
      className="hover:scale-105">
      {value}
    </button></span>
  );
}
export default Button;