<script setup lang="ts">

import {buttonVariants} from "~/components/ui/button";

const route = useRoute();
</script>

<template>
  <header class="flex justify-between items-center p-4 border-b border-zinc-500">
    <h1 class="text-xl font-semibold">Logo</h1>
    <nav class="flex gap-4 items-center">
      <NuxtLink :class="''+buttonVariants({variant: route.path=== '/'?'default':'link'})" to="/">Home</NuxtLink>
      <NuxtLink :class="''+buttonVariants({variant: route.path=== '/posts'?'default':'link'})" to="/posts">Posts</NuxtLink>
    </nav>
    <ModeToggle/>
  </header>
</template>

