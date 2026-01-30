const UserInput = ({ userId, setUserId }) => {
  return (
    <input
      type="number"
      min="1"
      max="10"
      value={userId}
      onChange={(e) => setUserId(e.target.value)}
    />
  );
};

export default UserInput;
        