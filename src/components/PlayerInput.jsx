export default function PlayerInput({ symbol, ...props }) {
  return (
    <>
      <li>
        <span>
          <input {...props} />
        </span>

        <span>{symbol}</span>
      </li>
    </>
  );
}
