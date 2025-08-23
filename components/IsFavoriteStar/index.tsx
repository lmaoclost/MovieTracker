import AntDesign from '@expo/vector-icons/AntDesign';

export default function IsFavoriteStar({ isFavorite }: { isFavorite: boolean }) {
  if (isFavorite) {
    return <AntDesign name="star" size={24} color="#FFD700" />
  }
  return <AntDesign name="staro" size={24} color="#FFD700" />
}