import ArchInstallGuide from "./arch-image"
import ArchInstallScriptGuide from "./archinstall"
import BootFromUSBGuide from "./boot"
import PartitionAndMountGuide from "./mount-disk"
import WifiConnectGuide from "./wifi"
import HyprlandSetupGuide from "./install-way-hypr"
import DotfilesSetupGuide from "./installing-dotfile"
import DualBootSetupGuide from "./window-inGurb"


function App() {
  
  return (
   <div className='max-w shadow-xl mx-auto font-sans  h-auto bg-black text-white text-xl p-4 m-2 md-:p10 rounded-lg shadow-xl' >
    <ArchInstallGuide/>
    <BootFromUSBGuide/>
    <WifiConnectGuide/>
    <PartitionAndMountGuide/>
    <ArchInstallScriptGuide/>
    <HyprlandSetupGuide/>
    <DotfilesSetupGuide/>
    <DualBootSetupGuide/>
    </div>
  )
}

export default App
