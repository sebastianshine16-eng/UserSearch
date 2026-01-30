const UserCard = ({ user }) => {
  return (
    <div>
      <p>
        <strong>ID:</strong> {user.id} - {user.name}
      </p>
      <p>Email: {user.email}</p>
    </div>
  );
};

export default UserCard;
