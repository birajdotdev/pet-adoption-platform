import ProfileDropDown from "./ProfileDropDown";

const Profile = ({
  name,
  role,
}: {
  name: string | undefined;
  role: string | undefined;
}) => {
  return (
    <div className="flex items-center gap-2">
      <ProfileDropDown name={name} />
      <div className="flex flex-col">
        <h1 className="text-xl font-medium">{name}</h1>
        <span className="text-slate-600">{role}</span>
      </div>
    </div>
  );
};

export default Profile;
