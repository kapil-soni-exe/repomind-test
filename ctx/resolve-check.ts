import { getUser } from "./users";

export async function showId(id: string) {
  const user = getUser(id);
  return user.id;
}
