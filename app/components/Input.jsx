export function Input({ type, name, defaultValue }) {
  return (
    <input
      type={type}
      name={name}
      id={name}
      defaultValue={defaultValue}
      className="border border-gray-300 p-3 rounded-md block w-full"
    />
  );
}
