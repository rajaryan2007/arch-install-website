import React from 'react';
import CommandBlock from './components';
const DotfilesSetupGuide = () => {
  return (
    <div >
      <h1 className="text-3xl font-bold mb-4 border-b border-gray-700 pb-2">
        Advanced Setup: Automate with Dotfiles
      </h1>
      <p className="text-gray-300 mb-4">
        For a much faster and more automated setup, you can use a curated set of "dotfiles." These are configuration files and scripts that set up a complete desktop environment for you. The `caelestia` dotfiles provide a beautiful Hyprland setup out of the box.
      </p>

      <div className="space-y-6">
        <h2 className="text-2xl font-semibold mb-3">Step 1: Install Prerequisites</h2>
        <p className="text-gray-400 mb-2">
            Before cloning the dotfiles, make sure you have `git` installed. The `caelestia` script uses the `fish` shell, so you need to install that as well.
        </p>
        <CommandBlock
          command="sudo pacman -S git fish"
          description="Install Git and the Fish shell."
        />
      </div>

      <div className="space-y-6 mt-6">
        <h2 className="text-2xl font-semibold mb-3">Step 2: Clone and Run the Install Script</h2>
        <p className="text-gray-400 mb-2">
            These two commands will download the configuration files and run the installation script.
        </p>
        <CommandBlock
          command="git clone https://github.com/caelestia-dots/caelestia.git ~/.local/share/caelestia"
          description="Clone the Caelestia dotfiles repository."
        />
        <CommandBlock
          command="~/.local/share/caelestia/install.fish"
          description="Run the installation script using Fish."
        />
        <p className="text-yellow-400 bg-yellow-900/30 p-3 rounded-md">
          <strong>Warning:</strong> Always be cautious when running scripts from the internet. It's good practice to inspect the script's contents before executing it to understand what changes it will make to your system.
        </p>
      </div>

      <div className="space-y-6 mt-6">
        <h2 className="text-2xl font-semibold mb-3">Step 3: Post-Installation Steps</h2>
        <p className="text-gray-400 mb-2">
          The installation script should handle most of the setup, including installing Hyprland, Waybar, SDDM, and other necessary packages. However, you may still need to enable the display manager manually if the script doesn't do it for you.
        </p>
        <CommandBlock
          command="sudo systemctl enable sddm"
          description="Enable the SDDM login manager to start on boot."
        />
        <p className="text-gray-300 mt-2">
          After this, simply <code className="bg-gray-700 px-1 rounded">reboot</code> your system. You should be greeted by the themed SDDM login screen, ready to launch your new Hyprland environment.
        </p>
      </div>

    </div>
  );
};

export default DotfilesSetupGuide;
