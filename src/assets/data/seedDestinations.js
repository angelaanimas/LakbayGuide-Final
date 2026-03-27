import { db } from "../../firebase.js";
import { doc, setDoc } from "firebase/firestore";
import { destinations } from "./destinations.js";

export const seedDatabase = async () => {
  for (const d of destinations) {
    await setDoc(doc(db, "destinations", d.id), d);
  }
  console.log("✅ Data uploaded!");
};