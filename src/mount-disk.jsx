

import CommandBlock from './components';


const PartitionAndMountGuide = () => {
  return (
    <div >
      <h1 className="text-3xl font-bold mb-4 border-b border-gray-700 pb-2">
        Partition, Format, and Mount Drives
      </h1>
      
      <div className="space-y-6">
       
        <div>
          <h2 className="text-2xl font-semibold mb-3">Step 4: Prepare the Installation Environment</h2>
          <CommandBlock
            command="pacman -Syy"
            description="First, synchronize the package databases."
          />
          <CommandBlock
            command="lsblk"
            description="List the block devices to identify your target drive (e.g., /dev/nvme0n1 or /dev/sda)."
          />
        </div>

        
        <div>
          <h2 className="text-2xl font-semibold mb-3">Step 5: Partition the Disk</h2>
          <p className="text-gray-400 mb-2">
            Warning: This step will erase the target disk. Use cfdisk for an interactive partitioning tool. Replace <code className="bg-gray-700 px-1 rounded">/dev/nvme0n5</code> with your drive identifier from the previous step.
          </p>
          <CommandBlock
            command="cfdisk /dev/nvme0n1"
            description="Start the partitioning tool. You need to create at least two partitions for a UEFI system:"
          />
          <ul className="list-disc list-inside bg-gray-800 p-4 rounded-md text-gray-300">
            <li>A 1GB <span className="font-bold">EFI System</span> partition.</li>
            <li>A <span className="font-bold">Linux filesystem</span> partition using the remaining space.</li>
          </ul>
        </div>

        {/* Step 6: Format Partitions */}
        <div>
          <h2 className="text-2xl font-semibold mb-3">Step 6: Format the Partitions</h2>
          <p className="text-gray-400 mb-2">
            Format the partitions you just created. Assuming your EFI partition is <code className="bg-gray-700 px-1 rounded">nvme0n1p5</code> and your root is <code className="bg-gray-700 px-1 rounded">nvme0n1p2</code> (adjust if your numbers are different):
          </p>
          <CommandBlock
            command="mkfs.fat -F32 /dev/nvme0n1p5"
            description="Format the EFI partition as FAT32."
          />
          <CommandBlock
            command="mkfs.ext4 /dev/nvme0n1p6"
            description="Format the root partition as ext4."
          />
        </div>
        
        {/* Step 7: Mount File Systems */}
        <div>
          <h2 className="text-2xl font-semibold mb-3">Step 7: Mount the File Systems</h2>
          <p className="text-gray-400 mb-2">
            Mount the newly formatted partitions to prepare for the Arch Linux installation.
          </p>
          <CommandBlock
            command="mount /dev/nvme0n1p6 /mnt"
            description="Mount the root filesystem."
          />
          <CommandBlock
            command="mkdir -p /mnt/boot/efi"
            description="Create the directory for the EFI partition."
          />
          <CommandBlock
            command="mount /dev/nvme0n1p5 /mnt/boot/efi"
            description="Mount the EFI partition."
          />
        </div>

        {/* Step 8: Install Arch Linux Base System */}
        <div>
          <h2 className="text-2xl font-semibold mb-3">Step 8: Install the Base System</h2>
          <p className="text-gray-400 mb-2">
            after just normal write archinstall
          </p>
          <CommandBlock
            command="archinstall"
            description="this command will to select place"
          />
        </div>
      </div>
    </div>
  );
};

export default PartitionAndMountGuide;
