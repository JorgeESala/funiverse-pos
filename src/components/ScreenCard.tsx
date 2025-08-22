import { useEffect, useState } from "react";
import {
  Card,
  Label,
  Textarea,
  TextInput,
  Checkbox,
  Button,
} from "flowbite-react";
import { db, Screen } from "../db";

interface ScreenCardProps {
  screen: Screen;
}

export default function ScreenCard({ screen }: ScreenCardProps) {
  const [hours, setHours] = useState(Math.floor(screen.assignedTime / 60));
  const [minutes, setMinutes] = useState(screen.assignedTime % 60);
  const [start, setStart] = useState<number | undefined>(screen.start);
  const [paused, setPaused] = useState<number | undefined>(screen.paused);
  const [remainingTime, setRemainingTime] = useState(screen.assignedTime * 60);
  const [notes, setNotes] = useState(screen.notes);
  const [paid, setPaid] = useState(screen.paid);
  const inicialColor = "!bg-gray-700";
  const pausedColor = "!bg-blue-500";
  const startedColor = "!bg-green-600";
  const finishedColor = "!bg-red-900";
  // const [color, setColor] = useState<string>("bg-black-200");

  const totalAssignedTime = hours * 60 + minutes;

  const saveChanges = async (updates: Partial<Screen>) => {
    if (!screen.id) return;
    await db.screens.update(screen.id, updates);
  };

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;

    if (start) {
      interval = setInterval(() => {
        const now = Date.now();
        const secondsPassed = Math.floor((now - start) / 1000);
        let remaining = totalAssignedTime * 60 - secondsPassed;
        if (remaining <= 0) remaining = 0;
        setRemainingTime(remaining);
      }, 1000);
    } else if (paused) {
      setRemainingTime(paused);
    } else {
      setRemainingTime(totalAssignedTime * 60);
    }

    return () => clearInterval(interval);
  }, [start, totalAssignedTime, paused]);

  const formatTime = (seconds: number) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
  };

  const handleStart = () => {
    const now = Date.now();

    if (paused !== undefined) {
      // Si estaba pausado, ajusta el start para que el contador siga desde ahí
      const adjustedStart = now - (totalAssignedTime * 60 - paused) * 1000;
      setStart(adjustedStart);
      setPaused(undefined);
      saveChanges({
        start: adjustedStart,
        paused: undefined,
        assignedTime: totalAssignedTime,
      });
    } else {
      // Si es un inicio normal
      setStart(now);
      setPaused(undefined);
      saveChanges({
        start: now,
        paused: undefined,
        assignedTime: totalAssignedTime,
      });
    }

    // changeColor("bg-green-600");
  };

  const handlePause = () => {
    setPaused(remainingTime);
    setStart(undefined);
    saveChanges({ start: undefined, paused: remainingTime });
  };

  const handleStop = () => {
    setStart(undefined);
    setPaused(undefined);
    setRemainingTime(totalAssignedTime * 60);
    saveChanges({ start: undefined, paused: undefined });
  };

  const handleTimeChange = () => {
    saveChanges({ assignedTime: totalAssignedTime });
    setRemainingTime(totalAssignedTime * 60);
  };

  // const changeColor = (newColor: string) => {
  //   setColor(newColor);
  // };

  return (
    <Card
      className={`w-full rounded-xl p-3 shadow-lg ${
        remainingTime === 0
          ? finishedColor
          : start
            ? startedColor // en marcha
            : paused
              ? pausedColor // pausado
              : inicialColor // color inicial
      }`}
    >
      <h2 className="text-md font-bold text-white">Pantalla {screen.number}</h2>

      <div className="flex flex-col gap-1 text-sm">
        <Label className="text-white" htmlFor={`hours-${screen.id}`}>
          Horas
        </Label>
        <TextInput
          id={`hours-${screen.id}`}
          type="number"
          value={hours}
          min={0}
          onChange={(e) => setHours(Number(e.target.value))}
          onBlur={handleTimeChange}
        />

        <Label className="text-white" htmlFor={`minutes-${screen.id}`}>
          Minutos
        </Label>
        <TextInput
          id={`minutes-${screen.id}`}
          type="number"
          value={minutes}
          min={0}
          max={59}
          onChange={(e) => setMinutes(Number(e.target.value))}
          onBlur={handleTimeChange}
        />

        <p className="font-bold text-white">
          Tiempo restante: {formatTime(remainingTime)}
        </p>

        <div className="flex gap-1">
          <Button size="xs" onClick={handleStart} disabled={!!start}>
            Iniciar
          </Button>
          <Button size="xs" onClick={handlePause} disabled={!start}>
            Pausar
          </Button>
          <Button size="xs" color="red" onClick={handleStop}>
            Detener
          </Button>
        </div>
      </div>

      <div className="mt-1 flex flex-col gap-1 text-sm">
        <Label className="text-white" htmlFor={`notes-${screen.id}`}>
          Notas
        </Label>
        <Textarea
          id={`notes-${screen.id}`}
          value={notes}
          onChange={(e) => {
            setNotes(e.target.value);
            saveChanges({ notes: e.target.value });
          }}
          rows={2}
          placeholder="Notas de la pantalla..."
        />
      </div>

      <div className="mt-1 flex items-center gap-2 text-sm">
        <Checkbox
          id={`paid-${screen.id}`}
          checked={paid}
          onChange={(e) => {
            setPaid(e.target.checked);
            saveChanges({ paid: e.target.checked });
          }}
        />
        <Label className="text-white" htmlFor={`paid-${screen.id}`}>
          Pagado
        </Label>
      </div>
    </Card>
  );
}
