import { useEffect, useState } from "react";
import { db, Screen } from "./db";
import ScreenCard from "./components/ScreenCard";

export default function App() {
  const [screens, setScreens] = useState<Screen[]>([]);

  useEffect(() => {
    const loadScreens = async () => {
      const all = await db.screens.toArray();

      // Creates 10 screens if the array is empty
      if (all.length === 0) {
        const defaultScreens: Screen[] = [];
        for (let i = 1; i <= 10; i++) {
          defaultScreens.push({
            number: i,
            assignedTime: 60,
            notes: "",
            paid: false,
          });
        }
        await db.screens.bulkAdd(defaultScreens);
        setScreens(await db.screens.toArray());
      } else {
        setScreens(all);
      }
    };

    loadScreens();
  }, []);

  return (
    <div className="grid grid-cols-2 gap-2 p-4 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-5">
      {screens.map((screen) => (
        <ScreenCard key={screen.id} screen={screen} />
      ))}
    </div>
  );
}
