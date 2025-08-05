<script setup lang="ts">
import {Icon} from '@iconify/vue'
import {Button} from '@/components/ui/button'
import {DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger} from '@/components/ui/dropdown-menu'

const colorMode = useColorMode()
const {isDropDown, isGhost} = defineProps<{ isDropDown?: boolean; isGhost?: boolean }>()
const handleSwitchMode = (theme?: "dark" | "light" | "system") => {
  if (theme) {
    colorMode.preference = theme
  } else {
    colorMode.preference = colorMode.preference === 'dark' ? 'light' : 'dark'
  }
}
</script>

<template>
  <DropdownMenu v-if="isDropDown">
    <DropdownMenuTrigger as-child>
      <Button variant="outline">
        <Icon icon="radix-icons:moon"
              class="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0"/>
        <Icon icon="radix-icons:sun"
              class="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100"/>
        <span class="sr-only">Toggle theme</span>
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end">
      <DropdownMenuItem @click="()=>handleSwitchMode('light')">
        Light
      </DropdownMenuItem>
      <DropdownMenuItem @click="()=>handleSwitchMode('dark')">
        Dark
      </DropdownMenuItem>
      <DropdownMenuItem @click="()=>handleSwitchMode('system')">
        System
      </DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
  <Button @click="()=>handleSwitchMode()" v-else size="icon"
          :variant="isGhost?'ghost':'default'">
    <Icon icon="radix-icons:moon"
          class="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0"/>
    <Icon icon="radix-icons:sun"
          class="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100"/>
  </Button>
</template>