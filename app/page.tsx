import { ComingSoon } from "@/components/coming-soon";
import { LaunchHome } from "@/components/launch-home";
import { COMING_SOON_MODE } from "@/lib/config";

export default function Home() {
  return COMING_SOON_MODE ? <ComingSoon /> : <LaunchHome />;
}
