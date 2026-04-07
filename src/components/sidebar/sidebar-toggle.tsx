'use client'

// Icon to toggle sidebar -- placed on the top left
import { toggle } from "@/redux/reducers/sidebar-slice";
import React from "react";
import { useDispatch } from "react-redux";
import { Button } from "../ui/button";
import { IconSidebar } from "../ui/icons";
import { cn } from "@/lib/utils";
import type {CnProps} from "@/types/common_types";

function SidebarToggle({className}: CnProps) {

  const dispatch = useDispatch()

  const sidebarHandler = () => {
    dispatch(toggle())
  }

  return (
    <Button
      variant="ghost"
      className={cn(className, '-ml-2 size-9 p-0')}
      onClick={sidebarHandler}
    >
      <IconSidebar className="size-6" />
      <span className="sr-only">Toggle Sidebar</span>
    </Button>
  )
}

export default SidebarToggle;
