import MountLogger from "./MountLogger";
import Two from "./Two";
import UserProfile from "./UserProfile";
import NoteSaver from "./NoteSaver";
import NetworkStatus from "./NetworkStatus";
import Countdown from "./Countdown";
import SearchBox from "./SearchBox";

import First from "./Another/First";
import First2 from "./Another/First2";
import First3 from "./Another/First3";

export default function MyApp() {
  return (
    <>
      <MountLogger />
      <Two />
      <UserProfile />
      <NoteSaver />
      <NetworkStatus />
      <Countdown />
      <SearchBox />

      <br />
      <br />
      <br />
      <br />
      <br />

      <First />
      <First2 />
      <First3 />
    </>
  );
}
