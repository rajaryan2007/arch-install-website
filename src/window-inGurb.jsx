import React from 'react';
import CommandBlock from './components';

const DualBootSetupGuide = () => {
  return (
    <div >
      <h1 className="text-3xl font-bold mb-4 border-b border-gray-700 pb-2">
        Final Step: Add Windows to GRUB for Dual-Boot
      </h1>
      

      <div className="space-y-6">
        <h2 className="text-2xl font-semibold mb-3">Step 1: Install `os-prober`</h2>
        <p className="text-gray-400 mb-2">
          This tool is essential for detecting other operating systems on your machine.
        </p>
        <CommandBlock
          command="sudo pacman -S os-prober"
          description="Install the os-prober package."
        />
      </div>
      
        <div className="space-y-6">
        <h2 className="text-2xl font-semibold mb-3">also Install </h2>
        <p className="text-gray-400 mb-2">
          Also install this
        </p>
        <CommandBlock
          command="sudo grub-install --target=x86_64-efi --efi-directory=/boot/efi"
          description="grub-install"
        />
      </div>

      <div className="space-y-6 mt-6">
        <h2 className="text-2xl font-semibold mb-3">Step 2: Configure GRUB</h2>
        <p className="text-gray-400 mb-2">
          By default, `os-prober` is disabled in GRUB for security reasons. You must enable it by editing the GRUB configuration file.
        </p>
        <CommandBlock
          command="sudo nano /etc/default/grub"
          description="Open the GRUB configuration file in the nano text editor."
        />
        <p className="text-gray-300 mt-2">
          Inside the file, find the line <code className="bg-gray-700 px-1 rounded">#GRUB_DISABLE_OS_PROBER=false</code>, and uncomment it by removing the <code className="bg-gray-700 px-1 rounded">#</code> at the beginning. If the line doesn't exist, add <code className="bg-gray-700 px-1 rounded">GRUB_DISABLE_OS_PROBER=false</code> to the file. You can also set the menu timeout:
        </p>
        <ul className="list-disc list-inside bg-gray-800 p-4 rounded-md text-gray-300">
            <li><code className="text-yellow-300">GRUB_DISABLE_OS_PROBER=false</code></li>
            <li><code className="text-yellow-300">GRUB_TIMEOUT=5</code> (sets a 5-second delay)</li>
        </ul>
        <p className="text-gray-300 mt-2">Press <code className="bg-gray-700 px-1 rounded">Ctrl+X</code>, then <code className="bg-gray-700 px-1 rounded">Y</code>, then <code className="bg-gray-700 px-1 rounded">Enter</code> to save and exit.</p>
      </div>

      <div className="space-y-6 mt-6">
        <h2 className="text-2xl font-semibold mb-3">Step 3: Generate the New GRUB Configuration</h2>
        <p className="text-gray-400 mb-2">
          Now, run the command to regenerate the GRUB configuration file. It will automatically use `os-prober` to find Windows and add it to the boot menu.
        </p>
        <CommandBlock
          command="sudo grub-mkconfig -o /boot/grub/grub.cfg"
          description="Generate the grub.cfg file."
        />
        <p className="text-gray-300 mt-2">
          You should see output indicating that it found "Windows Boot Manager" on one of your partitions.
        </p>
        <p className="text-yellow-400 bg-yellow-900/30 p-3 rounded-md mt-4">
          <strong>Note:</strong> The `grub-install` command is for installing the bootloader itself and is usually not needed just to update the menu. The `grub-mkconfig` command is the one that updates the boot entries.
        </p>
      </div>
      
      <p className="text-green-400 font-semibold text-center text-lg mt-8">
        That's it! Reboot your computer, and you should now see the GRUB menu with an option to boot into "Windows Boot Manager".
      </p>

    </div>
  );
};

export default DualBootSetupGuide;
