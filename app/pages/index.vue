<script setup lang="ts">
interface Post {
  id: number
  title: string
  body: string
}

useSeoMeta({
  title: 'Nuxt | Home',
  ogTitle: 'Nuxt | Home',
  description: 'This is my amazing site, let me tell you all about it.',
  ogDescription: 'This is my amazing site, let me tell you all about it.',
  ogImage: 'https://example.com/image.png',
  twitterCard: 'summary_large_image',
})
const {data: posts} = await useFetch('https://jsonplaceholder.typicode.com/posts')
</script>

<template>
  <div>
    <h1 class="text-5xl font-semibold">Hello from Home</h1>
    <div class="grid grid-cols-3 gap-4 p-4">
      <div v-for="post in posts as Post[]" class="border border-zinc-500 p-3 rounded-md flex flex-col gap-2"
           :key="post.id">
        <div class="flex justify-center items-center">{{ post.title }}</div>
        <div>{{ post.body }}</div>
      </div>
    </div>
  </div>
</template>

