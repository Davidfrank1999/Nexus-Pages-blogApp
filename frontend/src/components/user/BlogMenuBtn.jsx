"use client"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { MoreVertical, Edit3, Trash2, UploadCloud } from "lucide-react"

export default function BlogMenuBtn({ post, onEdit, onDelete, onTogglePublish, deletingId }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="
                absolute top-2 right-2 z-20
                p-2 rounded-full
                text-black
                bg-gray-200 border-none outline-none
                transition-all duration-200
                hover:bg-gray-400/30 hover:scale-105
                active:scale-95
            "
          >
          <MoreVertical size={18} />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        className="w-40 bg-white shadow-lg border border-gray-200 rounded-lg"
        align="end"
      >
        <DropdownMenuGroup>
          <DropdownMenuItem
            onClick={() => onEdit(post._id)}
            className="cursor-pointer"
          >
            <Edit3 size={14} className="mr-2 text-blue-500" />
            Edit Blog
          </DropdownMenuItem>

          <DropdownMenuItem
            onClick={() => onTogglePublish(post._id)}
            className="cursor-pointer"
          >
            <UploadCloud size={14} className="mr-2 text-green-500" />
            {post.published ? "Unpublish" : "Publish"}
          </DropdownMenuItem>

          <DropdownMenuSeparator />

          <DropdownMenuItem
            onClick={() => onDelete(post._id)}
            disabled={deletingId === post._id}
            className="cursor-pointer text-red-600 focus:text-red-600 focus:bg-red-100"
          >
            <Trash2 size={14} className="mr-2 text-red-500" />
            Delete
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
