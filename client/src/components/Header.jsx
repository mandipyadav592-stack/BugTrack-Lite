import { HomeIcon } from "lucide-react";

export default function Header() {
  return (
    <h1 className="text-xl font-bold text-indigo tracking-wider">
      BugTrack Lite
      <HomeIcon className="h-5 w-5" />
    </h1>
  );
}