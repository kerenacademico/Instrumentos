import { AcousticBoothClient } from "@/components/AcousticBoothClient";
import { SOUND_SYSTEMS } from "@/data/soundSystems";

export default function BafflesRoomPage() {
  return <AcousticBoothClient systems={SOUND_SYSTEMS} />;
}
