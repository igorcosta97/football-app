// services/firebase/userService.ts
import { User } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { db } from "./firebaseConfig";

export async function saveUserAddress(
  user: User,
  address: {
    rua: string;
    numero: string;
    bairro: string;
    cidade: string;
    estado: string;
    cep: string;
  }
) {
  if (!user) throw new Error("Usuário não logado");

  const userAddressRef = doc(db, "users", user.uid); // 'users' é a coleção

  await setDoc(userAddressRef, {
    address,
  }, { merge: true }); // merge=true mantém outros dados do usuário
}
