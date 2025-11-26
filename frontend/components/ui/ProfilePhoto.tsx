interface ProfilePhotoProps {
  photoUrl?: string | null;
  alt?: string;
  className?: string;
}

export const ProfilePhoto = (props: ProfilePhotoProps) => {
  const { photoUrl, alt = "Photo de profil", className = "w-full h-full object-cover" } = props;
  const imageUrl = photoUrl
    ? `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}${photoUrl}`
    : "/icon-profile-default-navbar.svg";

  return <img src={imageUrl} alt={alt} className={className} />;
};
