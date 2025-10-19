import React from 'react';

import CommandBlock from './components';

const HyprlandSetupGuide = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4 border-b border-gray-700 pb-2">
        Install Hyprland and Key Components
      </h1>
      <p className="text-gray-300 mb-4">
        After the base installation and rebooting into your new system, you need to install Hyprland and the ecosystem around it. This includes the window manager, required Wayland packages, XWayland for compatibility with older apps, a terminal, and a launcher.
      </p>

      <div className="space-y-6">
        <h2 className="text-2xl font-semibold mb-3">Step 1: Install Hyprland and XWayland</h2>
        <p className="text-gray-400 mb-2">
            This command installs Hyprland itself, plus `xorg-xwayland`, which allows X11 applications to run seamlessly within your Wayland session[33].
        </p>
        <CommandBlock
          command="sudo pacman -S hyprland xorg-xwayland"
          description="Install the main Hyprland package and XWayland compatibility layer."
        />
      </div>
      
      <div className="space-y-6 mt-6">
        <h2 className="text-2xl font-semibold mb-3">Step 2: Install Essential Desktop Components</h2>
        <p className="text-gray-400 mb-2">
            A window manager alone isn't enough. You need other tools for a functional desktop:
        </p>
        <ul className="list-disc list-inside bg-gray-800 p-4 rounded-md text-gray-300 mb-4">
            <li><span className="font-bold">xdg-desktop-portal-hyprland:</span> A backend that allows applications (like browsers or screen recorders) to request things from the compositor (like a screenshot or file access)[23].</li>
            <li><span className="font-bold">Waybar:</span> A highly customizable status bar for Wayland compositors like Hyprland.</li>
            <li><span className="font-bold">Wofi or Rofi:</span> An application launcher to start your programs.</li>
            <li><span className="font-bold">Kitty or Alacritty:</span> A fast, GPU-accelerated terminal emulator.</li>
            <li><span className="font-bold">SDDM:</span> A graphical login manager (display manager) to start your Hyprland session.</li>
        </ul>
        <CommandBlock
          command="sudo pacman -S xdg-desktop-portal-hyprland waybar wofi kitty sddm"
          description="Install the portal, status bar, launcher, terminal, and login manager."
        />
      </div>

      <div className="space-y-6 mt-6">
        <h2 className="text-2xl font-semibold mb-3">Step 3: Enable the Login Manager</h2>
        <p className="text-gray-400 mb-2">
          To have SDDM start automatically on boot, you need to enable its systemd service.
        </p>
        <CommandBlock
          command="sudo systemctl enable sddm"
          description="Enable the SDDM service."
        />
        <p className="text-gray-300 mt-2">
          After running this command, you can <code className="bg-gray-700 px-1 rounded">reboot</code>. You will be greeted by the SDDM login screen, where you can select your Hyprland session.
        </p>
      </div>

    </div>
  );
};

export default HyprlandSetupGuide;
