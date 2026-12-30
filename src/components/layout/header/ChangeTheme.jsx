// "use client";
// import React from "react";
// import { Palette } from "lucide-react";
// import { Button } from "@/components/dashboard-ui/button";
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuGroup,
//   DropdownMenuLabel,
//   DropdownMenuRadioGroup,
//   DropdownMenuRadioItem,
//   DropdownMenuTrigger,
// } from "@/components/dashboard-ui/dropdown-menu";

// export default function ChangeTheme() {
//   const [position, setPosition] = React.useState("default");
//   return (
//     <DropdownMenu>
//       <DropdownMenuTrigger asChild>
//         <Button variant="outline" size="icon-xs" aria-label="Toggle theme">
//           <Palette />
//         </Button>
//       </DropdownMenuTrigger>
//       <DropdownMenuContent align="end" sideOffset={8} className="min-w-37.5">
//         <DropdownMenuGroup>
//           <DropdownMenuLabel>Theme Color</DropdownMenuLabel>
//           <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
//             <DropdownMenuRadioItem value="default" className={'capitalize'}>
//               <span className="w-2 h-2 rounded-full bg-[#353535]"></span>
//               default
//             </DropdownMenuRadioItem>
//             <DropdownMenuRadioItem value="underground" className={'capitalize'}>
//               <span className="w-2 h-2 rounded-full bg-[#49785B]"></span>
//               underground
//             </DropdownMenuRadioItem>
//             <DropdownMenuRadioItem value="roseGarden" className={'capitalize'}>
//               <span className="w-2 h-2 rounded-full bg-[#E60053]"></span>
//               rose garden
//             </DropdownMenuRadioItem>
//           </DropdownMenuRadioGroup>
//         </DropdownMenuGroup>
//       </DropdownMenuContent>
//     </DropdownMenu>
//   );
// }
"use client";

import React from "react";
import { Palette } from "lucide-react";
import { Button } from "@/components/dashboard-ui/button";
import { useTheme } from "@/hooks/useTheme";
import { themes } from "@/lib/themes";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/dashboard-ui/dropdown-menu";

export default function ChangeTheme() {
  const { preset, changePreset } = useTheme();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon-xs" aria-label="Toggle theme">
          <Palette />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className="max-h-[var(--radix-dropdown-menu-content-available-height)] min-w-37.5 overflow-y-auto"
      >
        <DropdownMenuGroup>
          <DropdownMenuLabel>Theme Color</DropdownMenuLabel>

          <DropdownMenuRadioGroup value={preset} onValueChange={changePreset}>
            {Object.entries(themes).map(([key, theme]) => (
              <DropdownMenuRadioItem key={key} value={key}>
                <span
                  className="size-2 rounded-full"
                  style={{ backgroundColor: theme.preview }}
                />
                {theme.name}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

