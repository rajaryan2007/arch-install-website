import React from 'react';

const BootFromUSBGuide = () => {
  return (
    <div >
      <h1 className="text-3xl font-bold mb-4 border-b border-gray-700 pb-2">
        Boot From Your USB Pendrive
      </h1>
      
      <div className="space-y-6">
        {/* Step 3: Configure BIOS/UEFI to Boot from USB */}
        <div>
          <h2 className="text-2xl font-semibold mb-3">Step 3: Enter BIOS/UEFI and Set Boot Order</h2>
          <p className="text-gray-300 mb-3">
            With your bootable USB drive ready, the next step is to configure your computer to boot from it. This is done in the BIOS or UEFI firmware settings.
          </p>
          <p className="text-gray-400 mb-4">
            Follow these instructions:
          </p>
          <ol className="list-decimal list-inside space-y-3 bg-gray-800 p-4 rounded-md">
            <li>
              Plug the Arch Linux USB drive into a USB port on your computer.
            </li>
            <li>
              Restart your computer. As it powers on, press the designated key to enter the BIOS/UEFI setup. Common keys include <code className="bg-gray-700 text-yellow-400 px-2 py-1 rounded">Del</code>, <code className="bg-gray-700 text-yellow-400 px-2 py-1 rounded">F2</code>, <code className="bg-gray-700 text-yellow-400 px-2 py-1 rounded">F10</code>, <code className="bg-gray-700 text-yellow-400 px-2 py-1 rounded">F12</code>, or <code className="bg-gray-700 text-yellow-400 px-2 py-1 rounded">Esc</code>.
              <span className="block text-sm text-gray-500 mt-1">
                (This key is often displayed on the boot screen. If not, check your motherboard's manual.)
              </span>
            </li>
            <li>
              Once in the BIOS/UEFI menu, find the 'Boot' or 'Boot Order' section.
            </li>
            <li>
              Change the boot priority to make your USB drive the first device in the boot order. It may be listed as 'USB HDD', 'Removable Device', or by the brand name of your USB drive.
            </li>
            <li>
              Save your changes and exit the BIOS/UEFI setup. Your computer will restart and boot into the Arch Linux installation environment from the USB drive.
            </li>
          </ol>
        </div>
      </div>
    </div>
  );
};

export default BootFromUSBGuide;
