

import React from 'react';
import CommandBlock from './components';



const ArchInstallScriptGuide = () => {
  return (
    <div >
      <h1 className="text-3xl font-bold mb-4 border-b border-gray-700 pb-2">
         The Guided Installer
      </h1>
      <p className="text-gray-300 mb-4">
        Instead of manually partitioning and formatting, you can use the official <code className="bg-gray-700 px-1 rounded">archinstall</code> script. This provides a user-friendly, menu-driven interface that handles most of the setup for you.
      </p>

      <div className="space-y-6">
        <h2 className="text-2xl font-semibold mb-3">Step 9: Launch the Guided Installer</h2>
        <CommandBlock
          command="archinstall"
          description="Run this single command to start the guided installation process."
        />

        <div>
          <h3 className="text-xl font-semibold mb-2">Navigating the Interface</h3>
          <p className="text-gray-400 mb-4">
            You will be presented with a text-based UI. Here’s how to use it:
          </p>
          <ul className="list-disc list-inside space-y-3 bg-gray-800 p-4 rounded-md text-gray-300">
            <li>
              Use the <span className="font-bold text-yellow-400">Arrow Keys</span> (Up/Down) to navigate through the options.
            </li>
            <li>
              Press <span className="font-bold text-yellow-400">Enter</span> to select an option and configure it.
            </li>
            <li>
              As you mentioned, you can use the <span className="font-bold text-yellow-400">/</span> key to <span className="font-bold">search</span> within long lists, such as the list of available desktop environments or packages.
            </li>
            <li>
              Follow the prompts for each section, including disk configuration, setting the root password, creating a user account, and selecting a desktop environment (like KDE, GNOME, or a window manager).
            </li>
          </ul>
        </div>

        <div>
            <h3 className="text-xl font-semibold mb-2">Finalizing the Installation</h3>
            <p className="text-gray-300">
                After you have configured all the necessary options, select the "Install" option from the main menu. The script will then partition the drive, format it, install the system, and configure it based on your selections. Once it's finished, you can reboot into your new Arch Linux system.
            </p>
        </div>
      </div>
    </div>
  );
};

export default ArchInstallScriptGuide;
